import { useState, useEffect, useCallback } from 'react';
import type { Character as CharacterType, Info } from './types';
import { getCharacters } from './api/characterService';
import Character from './components/Character';
import SkeletonCard from './components/SkeletonCard';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import { SkeletonTheme } from 'react-loading-skeleton';
import './index.css';

function App() {
  const [characters, setCharacters] = useState<CharacterType[]>([]);
  const [pageInfo, setPageInfo] = useState<Info | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [nameFilter, setNameFilter] = useState('');
  const [debouncedName, setDebouncedName] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedName(nameFilter);
    }, 500);
    return () => clearTimeout(timer);
  }, [nameFilter]);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCharacters({
        page: currentPage,
        name: debouncedName,
        status: statusFilter,
      });
      setCharacters(data.results);
      setPageInfo(data.info);
    } catch (err) {
      setError('Failed to fetch characters. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [currentPage, debouncedName, statusFilter]);

  useEffect(() => {
    if (nameFilter !== debouncedName) return;

    fetchCharacters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [fetchCharacters, nameFilter, debouncedName]);

  const handleStatusChange = (status: string) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleClearFilters = useCallback(() => {
    setNameFilter('');
    setStatusFilter('');
    setCurrentPage(1);
  }, []);

  const handleNameChange = (name: string) => {
    setNameFilter(name);
    setCurrentPage(1);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Rick and Morty Explorer</h1>
        <p>Explore all the characters from your favorite show</p>
      </header>

      <main className="app-main">
        <Filters
          name={nameFilter}
          status={statusFilter}
          onNameChange={handleNameChange}
          onStatusChange={handleStatusChange}
          disabled={loading}
        />

        {loading ? (
          <SkeletonTheme baseColor="#1e293b" highlightColor="#334155">
            <div className="character-grid">
              {Array.from({ length: 8 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          </SkeletonTheme>
        ) : error ? (
          <div className="error-container">
            <p>{error}</p>
            <button onClick={fetchCharacters} className="retry-button">Retry</button>
          </div>
        ) : characters.length === 0 ? (
          <div className="empty-container">
            <div className="empty-icon">🔍</div>
            <h3>No results found</h3>
            <p>We couldn't find any characters matching your current filters.</p>
            <button
              onClick={handleClearFilters}
              className="clear-filters-btn"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="character-grid">
              {characters.map((char) => (
                <Character key={char.id} character={char} />
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={pageInfo?.pages || 0}
              onPageChange={setCurrentPage}
              disabled={loading}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
