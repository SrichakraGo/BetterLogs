import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import api from '../services/api';

interface User {
  _id: string;
  username: string;
  email: string;
}

interface Profile {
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

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, username: string, displayName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      loadProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const loadProfile = async () => {
    try {
      const profileData = await api.auth.getProfile();
      setProfile(profileData);
      setUser({
        _id: profileData._id,
        username: profileData.username,
        email: profileData.email
      });
    } catch (error) {
      console.error('Error loading profile:', error);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, username: string, displayName: string) => {
    try {
      const { token, user } = await api.auth.register(username, email, password);
      localStorage.setItem('token', token);
      setUser(user);
      
      // Update profile with displayName after registration
      await api.user.updateProfile({ displayName });
      await loadProfile();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Error during signup');
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { token, user } = await api.auth.login(email, password);
      localStorage.setItem('token', token);
      setUser(user);
      await loadProfile();
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Error during login');
    }
  };

  const signOut = async () => {
    api.auth.logout();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
