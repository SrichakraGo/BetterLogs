import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Calendar, Clock } from 'lucide-react';
import { OMDBMovieDetails, omdbService } from '../services/omdb';

export const Movie = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<OMDBMovieDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovie = async () => {
      if (!id) return;
      try {
        const data = await omdbService.getMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error('Error loading movie:', error);
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-white text-xl">Movie not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Backdrop / Poster Top Section */}
      <div className="relative h-96 md:h-[500px]">
        <div className="absolute inset-0">
          <img
            src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.png'}
            alt={movie.Title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-64 relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="flex-shrink-0">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.png'}
              alt={movie.Title}
              className="w-full md:w-64 rounded-lg shadow-2xl"
            />
          </div>

          {/* Movie Info */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {movie.Title}
            </h1>
            {movie.Ratings && movie.Ratings.length > 0 && (
              <p className="text-slate-400 italic mb-4">{movie.Ratings[0].Value}</p>
            )}

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-slate-300">
              {movie.Released && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(movie.Released).getFullYear()}</span>
                </div>
              )}
              {movie.Runtime && (
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{movie.Runtime}</span>
                </div>
              )}
              {movie.imdbRating && (
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span>{movie.imdbRating}</span>
                </div>
              )}
            </div>

            {/* Genres */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {movie.Genre.split(', ').map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>

            {/* Overview / Plot */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-3">Overview</h2>
              <p className="text-slate-300 leading-relaxed">{movie.Plot}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Add to Watchlist
              </button>
              <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Log Entry
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
