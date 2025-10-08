export interface Profile {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Movie {
  imdbId: string;
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  writer: string;
  actors: string;
  plot: string;
  language: string;
  country: string;
  awards: string;
  poster: string;
  ratings: {
    source: string;
    value: string;
  }[];
  metascore: string;
  imdbRating: string;
  imdbVotes: string;
  type: string;
  dvd?: string;
  boxOffice?: string;
  production?: string;
  website?: string;
  watchCount: number;
  listCount: number;
  lastUpdated: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface DiaryEntry {
  id: string;
  user_id: string;
  movie_id: number;
  watched_date: string;
  rating?: number;
  review?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  movie?: Movie;
  profile?: Profile;
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  movie_id: number;
  added_at: string;
  priority?: number;
  movie?: Movie;
}

export interface Follow {
  id: string;
  follower_id: string;
  following_id: string;
  created_at: string;
  follower?: Profile;
  following?: Profile;
}

export interface Like {
  id: string;
  user_id: string;
  diary_entry_id: string;
  created_at: string;
  profile?: Profile;
}

export interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender?: Profile;
  recipient?: Profile;
}

export interface UserPreferences {
  user_id: string;
  favorite_genres: number[];
  watched_movie_ids: number[];
  updated_at: string;
}

export interface Movie {
  imdbId: string;
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  writer: string;
  actors: string;
  plot: string;
  language: string;
  country: string;
  awards: string;
  poster: string;
  ratings: {
    source: string;
    value: string;
  }[];
  metascore: string;
  imdbRating: string;
  imdbVotes: string;
  type: string;
  dvd?: string;
  boxOffice?: string;
  production?: string;
  website?: string;
  watchCount: number;
  listCount: number;
  lastUpdated: string;
}
