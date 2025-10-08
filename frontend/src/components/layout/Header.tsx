import { Link } from 'react-router-dom';
import { Film, Search, User, LogOut, MessageCircle, BarChart3 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Header = () => {
  const { user, profile, signOut } = useAuth();

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-white font-bold text-xl">
              <Film className="w-6 h-6 text-blue-500" />
              <span>BetterLogs</span>
            </Link>

            {user && (
              <nav className="hidden md:flex items-center gap-6">
                <Link
                  to="/discover"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  Discover
                </Link>
                <Link
                  to="/feed"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  <BarChart3 className="w-4 h-4" />
                  Feed
                </Link>
                <Link
                  to="/diary"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Diary
                </Link>
                <Link
                  to="/watchlist"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Watchlist
                </Link>
                <Link
                  to="/chat"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat
                </Link>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  to={`/profile/${profile?.username || user.id}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">{profile?.display_name || 'Profile'}</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="text-slate-300 hover:text-white transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
