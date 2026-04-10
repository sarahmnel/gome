import { getTagColor, formatTagLabel } from '../lib/constants';

export default function TagPill({ tag, type, onClick }) {
  const color = getTagColor(tag, type);
  return (
    <span
      className={`tag-pill ${onClick ? 'tag-clickable' : ''}`}
      style={{ background: color.bg, color: color.text }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {formatTagLabel(tag)}
    </span>
  );
}
