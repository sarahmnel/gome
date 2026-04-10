import KudoCard from './KudoCard';

export default function KudoList({ kudos, onToggleFavorite, onDelete, onTagClick }) {
  if (kudos.length === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-state-icon" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>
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
