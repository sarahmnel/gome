import { useState, useMemo } from 'react';
import TagPill from './TagPill';

const HYPE_INTROS = [
  'Remember this?',
  'Don\'t forget this one:',
  'This made you happy:',
  'You kept this for a reason:',
  'Look what happened:',
  'This one\'s a keeper:',
  'Yeah, this was a good one:',
  'Glad you wrote this down:',
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function HypeView({ allKudos }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const picks = useMemo(() => {
    if (allKudos.length === 0) return [];

    // Weight favorites 3x
    const weighted = [];
    allKudos.forEach(k => {
      weighted.push(k);
      if (k.favorite) { weighted.push(k); weighted.push(k); }
    });

    // Shuffle and pick up to 5 unique
    const shuffled = [...weighted].sort(() => Math.random() - 0.5);
    const seen = new Set();
    const result = [];
    for (const k of shuffled) {
      if (seen.has(k.id)) continue;
      seen.add(k.id);
      result.push(k);
      if (result.length >= 5) break;
    }
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allKudos, refreshKey]);

  if (allKudos.length === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-state-icon" width="28" height="28" viewBox="0 0 28 28"><circle cx="18" cy="6" r="4" fill="currentColor" opacity="0.5"/><circle cx="8" cy="14" r="2.5" fill="currentColor" opacity="0.35"/><circle cx="22" cy="22" r="1.8" fill="currentColor" opacity="0.25"/></svg>
        <h3 className="empty-state-title">Nothing here yet</h3>
        <p className="empty-state-text">
          Save your first moment and come back here when you need a smile.
        </p>
      </div>
    );
  }

  return (
    <div className="hype-view">
      <div className="hype-header">
        <h2 className="hype-title">The good stuff</h2>
        <p className="hype-subtitle">You saved these for a reason.</p>
        <button className="hype-refresh" onClick={() => setRefreshKey(k => k + 1)}>
          Show me more
        </button>
      </div>
      <div className="hype-cards">
        {picks.map(k => (
          <div key={k.id} className="hype-card">
            <span className="hype-intro">{pickRandom(HYPE_INTROS)}</span>
            <p className="hype-text">{k.text}</p>
            <div className="hype-tags">
              {k.skillTags.map(t => <TagPill key={t} tag={t} type="skill" />)}
              {k.feelingTags.map(t => <TagPill key={t} tag={t} type="feeling" />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
