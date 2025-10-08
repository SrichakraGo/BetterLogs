import { useState, useEffect, FormEvent } from 'react';
import { Search } from 'lucide-react';
import { OMDBMovie } from '../services/omdb';
import { omdbService } from '../services/omdb';
import { MovieGrid } from '../components/movies/MovieGrid';

export const Discover = () => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState<OMDBMovie[]>([]);
  const [popularMovies, setPopularMovies] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const data = await omdbService.getPopularMovies();
        setPopularMovies(data.Search || []);
      } catch (error) {
        console.error('Error loading popular movies:', error);
      }
    };
    loadPopular();
  }, []);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setHasSearched(true);
    try {
      const data = await omdbService.searchMovies(query);
      setSearchResults(data.Search || []);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-6">Discover Movies</h1>

          <form onSubmit={handleSearch} className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for movies..."
                className="w-full px-4 py-4 pl-12 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <button
                type="submit"
                disabled={loading || !query.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>
        </div>

        {hasSearched && (
          <div className="mb-12">
            {searchResults.length > 0 ? (
              <MovieGrid movies={searchResults} title="Search Results" />
            ) : (
              <div className="text-center py-12">
                <p className="text-slate-400 text-lg">No movies found. Try a different search.</p>
              </div>
            )}
          </div>
        )}

        {!hasSearched && <MovieGrid movies={popularMovies} title="Popular Movies" />}
      </div>
    </div>
  );
};
