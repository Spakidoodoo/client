// src/pages/HomePage.jsx
import { useDiscovery } from '../config/useDiscovery.js';
import { useAuthStore, selectUser } from '../store/authStore.js';
import TrendingSection from '../components/discovery/TrendingSection.jsx';
import EditorPicksSection from '../components/discovery/EditorPicksSection.jsx';
import NewReleasesSection from '../components/discovery/NewReleasesSection.jsx';
import RecommendedSection from '../components/discovery/RecommendedSection.jsx';
import WelcomeHero from '../components/discovery/WelcomeHero.jsx';
import LoadingSkeleton from '../components/common/LoadingSkeleton.jsx';

const HomePage = () => {
  const user = useAuthStore(selectUser);
  const { trending, editorPicks, newReleases, recommended, isLoading, error } = useDiscovery();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-bold text-white mb-4">Something went wrong</h2>
        <p className="text-gray-400 mb-6">We couldn't load the latest music. Please try refreshing the page.</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          Refresh Page
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      {user && (
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            {getGreeting()}, {user.displayName || 'Music Lover'}!
          </h1>
          <p className="text-gray-400">
            Discover new sounds and enjoy your favorite music.
          </p>
        </div>
      )}

      {/* Welcome Hero (for non-authenticated users) */}
      {!user && <WelcomeHero />}

      {/* Loading State */}
      {isLoading && (
        <div className="space-y-8">
          <LoadingSkeleton />
        </div>
      )}

      {/* Content Sections */}
      {!isLoading && (
        <>
          {/* Trending Section */}
          {trending?.data && (
            <TrendingSection data={trending.data} />
          )}

          {/* Editor's Picks */}
          {editorPicks?.data && (
            <EditorPicksSection data={editorPicks.data} />
          )}

          {/* New Releases */}
          {newReleases?.data && (
            <NewReleasesSection data={newReleases.data} />
          )}

          {/* Personalized Recommendations (for authenticated users) */}
          {user && recommended?.data && (
            <RecommendedSection data={recommended.data} />
          )}

          {/* Call to action for non-authenticated users */}
          {!user && (
            <div className="text-center py-16 px-4">
              <div className="max-w-lg mx-auto">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Ready to dive deeper?
                </h2>
                <p className="text-gray-400 mb-8">
                  Create an account to get personalized recommendations, create playlists, and follow your favorite artists.
                </p>
                <div className="flex gap-4 justify-center">
                  <a
                    href="/register"
                    className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
                  >
                    Get Started
                  </a>
                  <a
                    href="/login"
                    className="px-8 py-3 border border-gray-600 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Sign In
                  </a>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;



// src/components/discovery/NewReleasesSection.jsx

// src/components/discovery/RecommendedSection.jsx


// src/components/discovery/WelcomeHero.jsx


export { WelcomeHero };