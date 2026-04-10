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
        <svg className="empty-state-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/></svg>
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
