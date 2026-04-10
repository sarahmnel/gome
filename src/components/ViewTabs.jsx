export default function ViewTabs({ activeView, setActiveView }) {
  const tabs = [
    { key: 'journal', label: 'journal' },
    { key: 'stats', label: 'stats' },
    { key: 'hype', label: 'hype me' },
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
