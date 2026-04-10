import { useState, useMemo } from 'react';
import { useKudos } from './hooks/useKudos';
import ViewTabs from './components/ViewTabs';
import KudoInput from './components/KudoInput';
import FilterBar from './components/FilterBar';
import KudoList from './components/KudoList';
import StatsPanel from './components/StatsPanel';
import HypeView from './components/HypeView';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState('journal');
  const {
    kudos, allKudos, stats, saving,
    addKudo, toggleFavorite, deleteKudo,
    searchText, setSearchText,
    tagFilter, setTagFilter,
  } = useKudos();

  const skyTheme = useMemo(() => Math.floor(Math.random() * 5), []);

  function handleTagClick(tag, type) {
    if (type === 'person') {
      setSearchText(tag);
      setTagFilter(null);
    } else {
      setTagFilter({ tag, type });
    }
    setActiveView('journal');
  }

  return (
    <div className="app">
      {/* Golden hour cloud background */}
      <div className={`sky sky-theme-${skyTheme}`} aria-hidden="true">
        <div className="sky-gradient" />
        <div className="cloud cloud-1" />
        <div className="cloud cloud-2" />
        <div className="cloud cloud-3" />
        <div className="cloud cloud-4" />
        <div className="cloud cloud-5" />
        <div className="cloud cloud-6" />
        <div className="cloud cloud-7" />
      </div>

      <div className="app-content">
        <header className="app-header">
          <h1 className="app-title">Gome<span className="sparkle" aria-hidden="true"></span></h1>
          <p className="app-subtitle">where the good stuff lives</p>
          {allKudos.length > 0 && (
            <p className="app-counter">{allKudos.length} moment{allKudos.length !== 1 ? 's' : ''} saved</p>
          )}
        </header>

        <ViewTabs activeView={activeView} setActiveView={setActiveView} />

        <main className="app-main">
          {activeView === 'journal' && (
            <>
              <KudoInput onSubmit={addKudo} saving={saving} />
              <FilterBar
                searchText={searchText}
                setSearchText={setSearchText}
                tagFilter={tagFilter}
                setTagFilter={setTagFilter}
              />
              <KudoList
                kudos={kudos}
                onToggleFavorite={toggleFavorite}
                onDelete={deleteKudo}
                onTagClick={handleTagClick}
              />
            </>
          )}

          {activeView === 'stats' && (
            <StatsPanel stats={stats} onTagClick={handleTagClick} />
          )}

          {activeView === 'hype' && (
            <HypeView allKudos={allKudos} />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
