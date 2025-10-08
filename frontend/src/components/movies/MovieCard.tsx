import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { OMDBMovie } from '../../services/omdb';

interface MovieCardProps {
  movie: OMDBMovie;
}

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group block bg-slate-800/50 rounded-lg overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all duration-300 hover:scale-105"
    >
      <div className="aspect-[2/3] overflow-hidden bg-slate-900">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-poster.png'}
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-white text-sm line-clamp-2 mb-1">
          {movie.Title}
        </h3>
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>{movie.Year}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <span>IMDB</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
