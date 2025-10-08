// frontend/src/api/index.ts
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ----- Types -----
export interface AuthResponse {
  token: string;
  user: {
    _id: string;
    username: string;
    email: string;
  };
}

export interface UserProfile {
  _id: string;
  username: string;
  displayName?: string;
  email: string;
  bio?: string;
  avatar?: string;
  following: string[];
  followers: string[];
  favoriteMovies: string[];
}

export interface WatchlistItem {
  _id: string;
  movieId: string;
  title: string;
  poster_path: string;
  user: string;
  added_date: string;
}

export interface List {
  _id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  user: string;
  movies: {
    movieId: string;
    title: string;
    poster_path: string;
    added_date: string;
  }[];
}

// ----- Auth API -----
export const authAPI = {
  register: async (username: string, email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', { username, email, password });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getProfile: async (): Promise<UserProfile> => {
    const response = await api.get<UserProfile>('/users/profile');
    return response.data;
  },
};

// ----- User API -----
export const userAPI = {
  getUser: async (username: string): Promise<UserProfile> => {
    const response = await api.get<UserProfile>(`/users/${username}`);
    return response.data;
  },

  updateProfile: async (data: { displayName?: string; bio?: string; avatar?: string }): Promise<UserProfile> => {
    const response = await api.put<UserProfile>('/users/profile', data);
    return response.data;
  },

  followUser: async (userId: string): Promise<{ following: boolean }> => {
    const response = await api.post<{ following: boolean }>(`/users/${userId}/follow`);
    return response.data;
  },

  addFavoriteMovie: async (movieId: string): Promise<UserProfile> => {
    const response = await api.post<UserProfile>(`/users/favorites/${movieId}`);
    return response.data;
  },
};

// ----- Watchlist API -----
export const watchlistAPI = {
  getWatchlist: async (): Promise<WatchlistItem[]> => {
    const response = await api.get<WatchlistItem[]>('/watchlist');
    return response.data;
  },

  addToWatchlist: async (movieData: { movieId: string; title: string; poster_path: string }): Promise<WatchlistItem> => {
    const response = await api.post<WatchlistItem>('/watchlist', movieData);
    return response.data;
  },

  removeFromWatchlist: async (movieId: string): Promise<{ message: string }> => {
    const response = await api.delete<{ message: string }>(`/watchlist/${movieId}`);
    return response.data;
  },
};

// ----- Lists API -----
export const listsAPI = {
  getLists: async (): Promise<List[]> => {
    const response = await api.get<List[]>('/lists');
    return response.data;
  },

  createList: async (data: { name: string; description?: string; isPublic?: boolean }): Promise<List> => {
    const response = await api.post<List>('/lists', data);
    return response.data;
  },

  addMovieToList: async (listId: string, movieData: { movieId: string; title: string; poster_path: string }): Promise<List> => {
    const response = await api.post<List>(`/lists/${listId}/movies`, movieData);
    return response.data;
  },

  removeMovieFromList: async (listId: string, movieId: string): Promise<List> => {
    const response = await api.delete<List>(`/lists/${listId}/movies/${movieId}`);
    return response.data;
  },
};

// Default export
export default {
  auth: authAPI,
  user: userAPI,
  watchlist: watchlistAPI,
  lists: listsAPI,
};
