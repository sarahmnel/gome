import { useState, useEffect, useCallback, useMemo } from 'react';
import { loadKudos, saveKudos } from '../lib/storage';

export function useKudos() {
  const [allKudos, setAllKudos] = useState(() => loadKudos());
  const [searchText, setSearchText] = useState('');
  const [tagFilter, setTagFilter] = useState(null);
  const [saving, setSaving] = useState(false);

  // Persist on every change
  useEffect(() => {
    saveKudos(allKudos);
  }, [allKudos]);

  // Tag first, then save — AI processes before the card appears
  const addKudo = useCallback(async (text) => {
    setSaving(true);

    let skillTags = [];
    let feelingTags = [];
    let aiTagged = false;
    let data = null;

    try {
      const res = await fetch('/api/tag-kudo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        data = await res.json();
        skillTags = data.skillTags || [];
        feelingTags = data.feelingTags || [];
        aiTagged = true;
      }
    } catch {
      // AI unavailable — save without tags
    }

    const kudo = {
      id: 'kudo_' + Date.now(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
      skillTags,
      feelingTags,
      category: data?.category || 'moment',
      people: data?.people || [],
      aiTagged,
      favorite: false,
    };

    setAllKudos(prev => [kudo, ...prev]);
    setSaving(false);
    return kudo;
  }, []);

  const toggleFavorite = useCallback((id) => {
    setAllKudos(prev =>
      prev.map(k => (k.id === id ? { ...k, favorite: !k.favorite } : k))
    );
  }, []);

  const deleteKudo = useCallback((id) => {
    setAllKudos(prev => prev.filter(k => k.id !== id));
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

    // Monthly counts (last 6 months)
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
    addKudo,
    toggleFavorite,
    deleteKudo,
    searchText,
    setSearchText,
    tagFilter,
    setTagFilter,
  };
}
