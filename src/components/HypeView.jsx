import { useState, useMemo } from 'react';
import TagPill from './TagPill';

const HYPE_INTROS = [
  'Remember when you...',
  'You absolutely crushed it:',
  'This was all you:',
  'Don\'t forget this one:',
  'You made this happen:',
  'Look what you did:',
  'Proof you\'re a badass:',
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
        <p className="empty-state-emoji">&#128170;</p>
        <h3 className="empty-state-title">Nothing to hype yet</h3>
        <p className="empty-state-text">
          Add your first win and come back here when you need a boost.
        </p>
      </div>
    );
  }

  return (
    <div className="hype-view">
      <div className="hype-header">
        <h2 className="hype-title">You're doing amazing</h2>
        <p className="hype-subtitle">Here's proof.</p>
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
