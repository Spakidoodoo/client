import { Link } from 'react-router-dom';
import { Play, Music, Users, Mic } from 'lucide-react';

const WelcomeHero = () => {
  return (
    <div className="relative bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 rounded-2xl p-8 lg:p-12 mb-12 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-20 h-20 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-8 left-8 w-16 h-16 border-2 border-white rounded-full"></div>
        <div className="absolute top-1/2 right-1/4 w-12 h-12 border-2 border-white rounded-full"></div>
      </div>

      <div className="relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <Music className="w-12 h-12 text-white" />
            <h1 className="text-4xl lg:text-6xl font-bold text-white">ÀLÙJÓ</h1>
          </div>

          <h2 className="text-2xl lg:text-4xl font-bold text-white mb-4">
            Where Music Lives, and Talents Grow
          </h2>

          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Discover amazing music from talented artists around the world. 
            Create playlists, follow your favorites, and join a vibrant community of music lovers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/register"
              className="flex items-center gap-2 px-8 py-4 bg-white text-emerald-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Play className="w-5 h-5" />
              Start Listening
            </Link>
            <Link
              to="auth/login"
              className="flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-emerald-700 transition-colors"
            >
              <Users className="w-5 h-5" />
              Sign In
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Discover Music</h3>
              <p className="text-emerald-100">
                Explore trending tracks, new releases, and personalized recommendations.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Connect</h3>
              <p className="text-emerald-100">
                Follow artists, create playlists, and share your favorite music with friends.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white">Create</h3>
              <p className="text-emerald-100">
                Upload your music, grow your fanbase, and get discovered by new listeners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHero;