import { useParams } from 'react-router-dom';

export const Profile = () => {
  const { username } = useParams<{ username: string }>();

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-slate-900 rounded-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            {username || 'User Profile'}
          </h1>
          <p className="text-slate-400">Profile details coming soon...</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">0</div>
            <div className="text-slate-400">Films Watched</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">0</div>
            <div className="text-slate-400">Followers</div>
          </div>
          <div className="bg-slate-900 rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">0</div>
            <div className="text-slate-400">Following</div>
          </div>
        </div>
      </div>
    </div>
  );
};
