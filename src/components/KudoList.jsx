import KudoCard from './KudoCard';

export default function KudoList({ kudos, onToggleFavorite, onDelete, onTagClick }) {
  if (kudos.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-emoji">&#127775;</p>
        <h3 className="empty-state-title">No wins yet</h3>
        <p className="empty-state-text">
          Type your first kudo above. Big or small — if it felt good, write it down.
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
