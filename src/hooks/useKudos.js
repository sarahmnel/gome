import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase, PHOTOS_BUCKET } from '../lib/supabase';
import { loadKudos, saveKudos } from '../lib/storage';

const useSupabase = !!supabase;

export function useKudos() {
  const [allKudos, setAllKudos] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [tagFilter, setTagFilter] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load on mount
  useEffect(() => {
    if (useSupabase) {
      fetchMoments();
    } else {
      setAllKudos(loadKudos());
      setLoaded(true);
    }
  }, []);

  // Save to localStorage when not using Supabase
  useEffect(() => {
    if (!useSupabase && loaded) {
      saveKudos(allKudos);
    }
  }, [allKudos, loaded]);

  async function fetchMoments() {
    const { data, error } = await supabase
      .from('moments')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to fetch moments:', error);
      setAllKudos(loadKudos()); // fallback
    } else {
      setAllKudos((data || []).map(transformRow));
    }
    setLoaded(true);
  }

  function transformRow(row) {
    return {
      id: row.id,
      text: row.text,
      createdAt: row.created_at,
      skillTags: row.skill_tags || [],
      feelingTags: row.feeling_tags || [],
      category: row.category || 'moment',
      people: row.people || [],
      photoUrl: row.photo_url || null,
      aiTagged: row.ai_tagged || false,
      favorite: row.favorite || false,
    };
  }

  // Upload photo to Supabase Storage
  async function uploadPhoto(file) {
    if (!useSupabase) return null;
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from(PHOTOS_BUCKET)
      .upload(fileName, file);

    if (error) {
      console.error('Photo upload failed:', error);
      return null;
    }

    const { data: urlData } = supabase.storage
      .from(PHOTOS_BUCKET)
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  }

  // Add a moment — AI tags first, then saves
  const addKudo = useCallback(async (text, photoFile) => {
    setSaving(true);

    let skillTags = [];
    let feelingTags = [];
    let category = 'moment';
    let people = [];
    let aiTagged = false;

    // AI tagging
    try {
      const res = await fetch('/api/tag-kudo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const data = await res.json();
        skillTags = data.skillTags || [];
        feelingTags = data.feelingTags || [];
        category = data.category || 'moment';
        people = data.people || [];
        aiTagged = true;
      }
    } catch {
      // AI unavailable
    }

    // Upload photo if provided
    let photoUrl = null;
    if (photoFile) {
      photoUrl = await uploadPhoto(photoFile);
    }

    if (useSupabase) {
      const { data: inserted, error } = await supabase
        .from('moments')
        .insert({
          text: text.trim(),
          skill_tags: skillTags,
          feeling_tags: feelingTags,
          category,
          people,
          photo_url: photoUrl,
          ai_tagged: aiTagged,
          favorite: false,
        })
        .select()
        .single();

      if (error) {
        console.error('Failed to save moment:', error);
      } else {
        setAllKudos(prev => [transformRow(inserted), ...prev]);
      }
    } else {
      const kudo = {
        id: 'kudo_' + Date.now(),
        text: text.trim(),
        createdAt: new Date().toISOString(),
        skillTags,
        feelingTags,
        category,
        people,
        photoUrl,
        aiTagged,
        favorite: false,
      };
      setAllKudos(prev => [kudo, ...prev]);
    }

    setSaving(false);
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    setAllKudos(prev =>
      prev.map(k => (k.id === id ? { ...k, favorite: !k.favorite } : k))
    );

    if (useSupabase) {
      const current = allKudos.find(k => k.id === id);
      if (current) {
        await supabase.from('moments').update({ favorite: !current.favorite }).eq('id', id);
      }
    }
  }, [allKudos]);

  const deleteKudo = useCallback(async (id) => {
    setAllKudos(prev => prev.filter(k => k.id !== id));

    if (useSupabase) {
      await supabase.from('moments').delete().eq('id', id);
    }
  }, []);

  // Filtered kudos
  const kudos = useMemo(() => {
    let filtered = allKudos;
    if (searchText) {
      const q = searchText.toLowerCase();
      filtered = filtered.filter(k =>
        k.text.toLowerCase().includes(q) ||
        (k.people || []).some(p => p.toLowerCase().includes(q)) ||
        (k.category || '').toLowerCase().includes(q)
      );
    }
    if (tagFilter) {
      filtered = filtered.filter(k => {
        if (tagFilter.type === 'skill') return k.skillTags.includes(tagFilter.tag);
        if (tagFilter.type === 'feeling') return k.feelingTags.includes(tagFilter.tag);
        return true;
      });
    }
    return filtered;
  }, [allKudos, searchText, tagFilter]);

  // Stats
  const stats = useMemo(() => {
    const skillCounts = {};
    const feelingCounts = {};
    allKudos.forEach(k => {
      k.skillTags.forEach(t => { skillCounts[t] = (skillCounts[t] || 0) + 1; });
      k.feelingTags.forEach(t => { feelingCounts[t] = (feelingCounts[t] || 0) + 1; });
    });

    const topSkills = Object.entries(skillCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    const topFeelings = Object.entries(feelingCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);

    const superpower = topSkills[0] ? topSkills[0][0] : null;

    const monthlyCounts = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      monthlyCounts[key] = 0;
    }
    allKudos.forEach(k => {
      const d = new Date(k.createdAt);
      const key = d.toLocaleString('default', { month: 'short', year: 'numeric' });
      if (key in monthlyCounts) monthlyCounts[key]++;
    });

    return {
      total: allKudos.length,
      favorites: allKudos.filter(k => k.favorite).length,
      topSkills,
      topFeelings,
      superpower,
      monthlyCounts,
    };
  }, [allKudos]);

  return {
    kudos,
    allKudos,
    stats,
    saving,
    loaded,
    addKudo,
    toggleFavorite,
    deleteKudo,
    searchText,
    setSearchText,
    tagFilter,
    setTagFilter,
  };
}
