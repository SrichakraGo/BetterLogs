import { OMDBMovie } from '../../services/omdb';
import { MovieCard } from './MovieCard';

interface MovieGridProps {
  movies: OMDBMovie[];
  title?: string;
}

export const MovieGrid = ({ movies, title }: MovieGridProps) => {
  if (movies.length === 0) return null;

  return (
    <div className="mb-12">
      {title && <h2 className="text-2xl font-bold text-white mb-6">{title}</h2>}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
};
