import TagPill from './TagPill';

export default function FilterBar({ searchText, setSearchText, tagFilter, setTagFilter }) {
  return (
    <div className="filter-bar">
      <input
        className="filter-search"
        type="text"
        placeholder="Search your moments..."
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
      />
      {tagFilter && (
        <div className="filter-active">
          <span className="filter-label">Filtered by:</span>
          <TagPill tag={tagFilter.tag} type={tagFilter.type} />
          <button className="filter-clear" onClick={() => setTagFilter(null)}>
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
