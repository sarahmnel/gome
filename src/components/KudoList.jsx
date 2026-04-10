import KudoCard from './KudoCard';

export default function KudoList({ kudos, onToggleFavorite, onDelete, onTagClick }) {
  if (kudos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-emoji">&#127775;</p>
        <h3 className="empty-state-title">Nothing here yet</h3>
        <p className="empty-state-text">
          A win, a funny moment, a thing that made your day — drop it above.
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
