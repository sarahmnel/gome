import KudoCard from './KudoCard';

export default function KudoList({ kudos, onToggleFavorite, onDelete, onTagClick }) {
  if (kudos.length === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-state-icon" width="28" height="28" viewBox="0 0 28 28"><circle cx="10" cy="10" r="4" fill="currentColor" opacity="0.5"/><circle cx="20" cy="18" r="2.5" fill="currentColor" opacity="0.35"/><circle cx="6" cy="22" r="1.8" fill="currentColor" opacity="0.25"/></svg>
        <h3 className="empty-state-title">nothing here yet</h3>
        <p className="empty-state-text">
          a win, a funny moment, a thing that made your day — drop it above.
        </p>
      </div>
    );
  }

  return (
    <div className="kudo-list">
      {kudos.map(k => (
        <KudoCard
          key={k.id}
          kudo={k}
          onToggleFavorite={onToggleFavorite}
          onDelete={onDelete}
          onTagClick={onTagClick}
        />
      ))}
    </div>
  );
}
