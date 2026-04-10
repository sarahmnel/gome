export default function ViewTabs({ activeView, setActiveView }) {
  const tabs = [
    { key: 'journal', label: 'Journal' },
    { key: 'stats', label: 'Stats' },
    { key: 'hype', label: 'Hype Me' },
  ];

  return (
    <nav className="view-tabs">
      {tabs.map(t => (
        <button
          key={t.key}
          className={`view-tab ${activeView === t.key ? 'view-tab--active' : ''}`}
          onClick={() => setActiveView(t.key)}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
