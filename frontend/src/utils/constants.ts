export const getMoviePoster = (poster: string | null | undefined) => {
  if (!poster || poster === 'N/A') return '/placeholder-movie.png';
  return poster;
};

export const RATING_SCALE = 10;
export const MIN_RATING = 0;
export const MAX_RATING = 10;
