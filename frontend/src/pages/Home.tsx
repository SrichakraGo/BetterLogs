import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { OMDBMovie, omdbService } from '../services/omdb';
import { MovieGrid } from '../components/movies/MovieGrid';
import { useAuth } from '../hooks/useAuth';

export const Home = () => {
  const { user } = useAuth();
  const [trending, setTrending] = useState<OMDBMovie[]>([]);
  const [popular, setPopular] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        // OMDb doesn't have a trending endpoint, so we fake trending with popular searches
        const trendingData = await omdbService.getPopularMovies();
        const popularData = await omdbService.getPopularMovies(2);
        setTrending(trendingData.Search.slice(0, 12));
        setPopular(popularData.Search.slice(0, 12));
      } catch (error) {
        console.error('Error loading movies:', error);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="relative h-96 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Track films you've watched.
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Save those you want to see. Tell your friends what's good.
            </p>
            {!user && (
              <Link
                to="/register"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <MovieGrid movies={trending} title="Trending This Week" />
        <MovieGrid movies={popular} title="Popular Movies" />
      </div>
    </div>
  );
};
