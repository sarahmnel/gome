import { formatTagLabel } from '../lib/constants';
import TagPill from './TagPill';

export default function StatsPanel({ stats, onTagClick }) {
  if (stats.total === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-state-icon" width="28" height="28" viewBox="0 0 28 28"><circle cx="14" cy="8" r="4" fill="currentColor" opacity="0.5"/><circle cx="22" cy="16" r="2.5" fill="currentColor" opacity="0.35"/><circle cx="8" cy="20" r="1.8" fill="currentColor" opacity="0.25"/></svg>
        <h3 className="empty-state-title">no stats yet</h3>
        <p className="empty-state-text">
          start saving moments and patterns will emerge here.
        </p>
      </div>
    );
  }

  const maxSkill = stats.topSkills[0] ? stats.topSkills[0][1] : 1;
  const maxFeeling = stats.topFeelings[0] ? stats.topFeelings[0][1] : 1;
  const maxMonthly = Math.max(...Object.values(stats.monthlyCounts), 1);

  return (
    <div className="stats-panel">
      {/* Summary row */}
      <div className="stats-summary">
        <div className="stats-number-card">
          <span className="stats-big-number">{stats.total}</span>
          <span className="stats-label">total moments</span>
        </div>
        <div className="stats-number-card">
          <span className="stats-big-number">{stats.favorites}</span>
          <span className="stats-label">favorites</span>
        </div>
        {stats.superpower && (
          <div className="stats-number-card stats-superpower">
            <span className="stats-label">your superpower</span>
            <span className="stats-superpower-tag">
              <TagPill tag={stats.superpower} type="skill" onClick={() => onTagClick(stats.superpower, 'skill')} />
            </span>
          </div>
        )}
      </div>

      {/* Skill themes */}
      {stats.topSkills.length > 0 && (
        <div className="stats-section">
          <h3 className="stats-section-title">top skill themes</h3>
          <div className="stats-bars">
            {stats.topSkills.map(([tag, count]) => (
              <div key={tag} className="stats-bar-row" onClick={() => onTagClick(tag, 'skill')}>
                <span className="stats-bar-label">{formatTagLabel(tag)}</span>
                <div className="stats-bar-track">
                  <div
                    className="stats-bar-fill stats-bar-fill--skill"
                    style={{ width: `${(count / maxSkill) * 100}%` }}
                  />
                </div>
                <span className="stats-bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feeling themes */}
      {stats.topFeelings.length > 0 && (
        <div className="stats-section">
          <h3 className="stats-section-title">top feeling themes</h3>
          <div className="stats-bars">
            {stats.topFeelings.map(([tag, count]) => (
              <div key={tag} className="stats-bar-row" onClick={() => onTagClick(tag, 'feeling')}>
                <span className="stats-bar-label">{formatTagLabel(tag)}</span>
                <div className="stats-bar-track">
                  <div
                    className="stats-bar-fill stats-bar-fill--feeling"
                    style={{ width: `${(count / maxFeeling) * 100}%` }}
                  />
                </div>
                <span className="stats-bar-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Monthly activity */}
      <div className="stats-section">
        <h3 className="stats-section-title">monthly moments</h3>
        <div className="stats-monthly">
          {Object.entries(stats.monthlyCounts).map(([month, count]) => (
            <div key={month} className="stats-month-col">
              <div className="stats-month-bar-wrap">
                <div
                  className="stats-month-bar"
                  style={{ height: `${(count / maxMonthly) * 100}%` }}
                />
              </div>
              <span className="stats-month-count">{count}</span>
              <span className="stats-month-label">{month.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
