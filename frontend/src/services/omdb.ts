export interface OMDBMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

export interface OMDBMovieDetails {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: {
    Source: string;
    Value: string;
  }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: string;
}

export interface OMDBSearchResponse {
  Search: OMDBMovie[];
  totalResults: string;
  Response: string;
}

const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || '';
const OMDB_BASE_URL = 'https://www.omdbapi.com';

class OMDBService {
  private async fetchOMDB<T>(params: Record<string, string>): Promise<T> {
    const queryParams = new URLSearchParams({
      apikey: OMDB_API_KEY,
      ...params
    });
    const url = `${OMDB_BASE_URL}/?${queryParams}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`OMDB API error: ${response.statusText}`);
    }

    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'OMDB API error');
    }

    return data;
  }

  async searchMovies(query: string, page: number = 1): Promise<OMDBSearchResponse> {
    return this.fetchOMDB<OMDBSearchResponse>({
      s: query,
      page: page.toString(),
      type: 'movie'
    });
  }

  async getMovieDetails(imdbId: string): Promise<OMDBMovieDetails> {
    return this.fetchOMDB<OMDBMovieDetails>({
      i: imdbId,
      plot: 'full'
    });
  }

  async getPopularMovies(page: number = 1): Promise<OMDBSearchResponse> {
    // OMDB doesn't have a direct "popular movies" endpoint, 
    // so we'll search for common words to get recent/popular movies
    return this.searchMovies('love|action|the', page);
  }

  async getMoviesByYear(year: string, page: number = 1): Promise<OMDBSearchResponse> {
    return this.fetchOMDB<OMDBSearchResponse>({
      y: year,
      page: page.toString(),
      type: 'movie'
    });
  }

  // Helper method to convert OMDB movie to a format similar to TMDB for easier frontend transition
  convertToCommonFormat(movie: OMDBMovieDetails) {
    return {
      id: movie.imdbID,
      title: movie.Title,
      overview: movie.Plot,
      poster_path: movie.Poster !== 'N/A' ? movie.Poster : '',
      release_date: movie.Released,
      vote_average: parseFloat(movie.imdbRating) || 0,
      vote_count: parseInt(movie.imdbVotes.replace(/,/g, '')) || 0,
      genres: movie.Genre.split(', ').map(name => ({ name })),
      runtime: parseInt(movie.Runtime) || 0,
      tagline: movie.Awards,
      backdrop_path: movie.Poster !== 'N/A' ? movie.Poster : '', // OMDB doesn't provide backdrop images
      production_companies: movie.Production ? [{ name: movie.Production }] : [],
      status: 'Released',
      budget: movie.BoxOffice ? parseInt(movie.BoxOffice.replace(/[^0-9]/g, '')) : 0,
      revenue: 0, // OMDB doesn't provide revenue information
    };
  }
}

export const omdbService = new OMDBService();