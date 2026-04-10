import { useState } from 'react';
import TagPill from './TagPill';

const CATEGORY_LABELS = {
  'win': 'win',
  'funny-moment': 'funny',
  'sweet-moment': 'sweet',
  'proud-moment': 'proud',
  'story': 'story',
  'quote': 'quote',
  'gratitude': 'grateful',
  'realization': 'realization',
  'milestone': 'milestone',
};

function formatCategory(cat) {
  return CATEGORY_LABELS[cat] || cat;
}

function formatDate(dateStr) {
  const now = new Date();
  const d = new Date(dateStr);
  const diffMs = now - d;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return 'just now';
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  // Show date for anything older
  const sameYear = d.getFullYear() === now.getFullYear();
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

export default function KudoCard({ kudo, onToggleFavorite, onDelete, onTagClick }) {
  const [showTags, setShowTags] = useState(false);
  const hasTags = kudo.skillTags.length > 0 || kudo.feelingTags.length > 0;

  return (
    <div className={`kudo-card ${kudo.favorite ? 'kudo-card--fav' : ''}`}>
      <div className="kudo-card-header">
        <span className="kudo-card-date">{formatDate(kudo.createdAt)}</span>
        <div className="kudo-card-actions">
          <button
            className={`kudo-fav-btn ${kudo.favorite ? 'kudo-fav-btn--active' : ''}`}
            onClick={() => onToggleFavorite(kudo.id)}
            title={kudo.favorite ? 'Unfavorite' : 'Favorite'}
          >
            {kudo.favorite ? '\u2605' : '\u2606'}
          </button>
          <button
            className="kudo-delete-btn"
            onClick={() => onDelete(kudo.id)}
            title="Delete"
          >
            {'\u00d7'}
          </button>
        </div>
      </div>
      {kudo.photoUrl && (
        <img src={kudo.photoUrl} alt="" className="kudo-card-photo" />
      )}
      <p className="kudo-card-text">{kudo.text}</p>
      {hasTags && (
        <button className="kudo-tags-toggle" onClick={() => setShowTags(!showTags)}>
          {showTags ? 'Hide tags' : 'View tags'}
        </button>
      )}
      {showTags && (
        <div className="kudo-card-details">
          {(kudo.category || kudo.people?.length > 0) && (
            <div className="kudo-card-meta">
              {kudo.category && kudo.category !== 'moment' && (
                <span className="kudo-category">{formatCategory(kudo.category)}</span>
              )}
              {kudo.people?.map(p => (
                <span key={p} className="kudo-person" onClick={() => onTagClick(p, 'person')}>
                  {p}
                </span>
              ))}
            </div>
          )}
          <div className="kudo-card-tags">
            {kudo.skillTags.map(t => (
              <TagPill key={t} tag={t} type="skill" onClick={() => onTagClick(t, 'skill')} />
            ))}
            {kudo.feelingTags.map(t => (
              <TagPill key={t} tag={t} type="feeling" onClick={() => onTagClick(t, 'feeling')} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
