import { useQuery } from '@tanstack/react-query';
import { usePlayerStore, selectCurrentTrack } from '../store/playerStore';
import { useAuthStore, selectUser } from '../store/authStore';
import { useSearchParams } from 'react-router-dom';
import { useDiscovery } from '../config/useDiscovery';
import { formatPlayCount } from '../utils/formatTime';
import  LoadingSkeleton from '../components/common/LoadingSkeleton';
import  ErrorBoundary from '../components/common/ErrorBoundary';
import  TrackCard from '../components/common/TrackCard';

import  TrendingSection from '../components/discovery/TrendingSection';
import  EditorPicksSection from '../components/discovery/EditorPicksSection';
import  NewReleasesSection from '../components/discovery/NewReleasesSection';
import  WelcomeHero from '../components/discovery/WelcomeHero';



// import {
//   TrendingSection,
//   EditorPicksSection,
//   NewReleasesSection,
//   RecommendedSection,
//   WelcomeHero
// } from '../components/discovery';

const DiscoverPage = () => {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'trending';
  const user = useAuthStore(selectUser);
  const currentTrack = usePlayerStore(selectCurrentTrack);

  // Fetch discovery data
  const {
    trending,
    editorPicks,
    newReleases,
    recommended,
    isLoading,
    error,
    refetch
  } = useDiscovery();

  // Dynamic content padding when player is active
  const contentStyle = {
    paddingBottom: currentTrack ? '6rem' : '1rem'
  };

  const renderContent = () => {
    if (isLoading) return <LoadingSkeleton />;
    if (error) return <ErrorFallback onRetry={refetch} />;

    switch (activeTab) {
      case 'trending':
        return <TrendingSection data={trending.data} />;
      case 'editor-picks':
        return <EditorPicksSection data={editorPicks.data} />;
      case 'new-releases':
        return <NewReleasesSection data={newReleases.data} />;
      case 'recommended':
        return user ? (
          <RecommendedSection data={recommended.data} />
        ) : (
          <GuestRecommendationCTA />
        );
      default:
        return <DefaultDiscoveryView />;
    }
  };

  return (
    <div className="px-4 py-6" style={contentStyle}>
      <div className="max-w-7xl mx-auto">
        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {['trending', 'editor-picks', 'new-releases'].map((tab) => (
            <TabButton
              key={tab}
              active={activeTab === tab}
              tab={tab}
            />
          ))}
          {user && (
            <TabButton
              active={activeTab === 'recommended'}
              tab="recommended"
            />
          )}
        </div>

        {/* Main Content */}
        <ErrorBoundary>
          {!user && activeTab === 'trending' && (
            <WelcomeHero className="mb-8" />
          )}
          {renderContent()}
        </ErrorBoundary>
      </div>
    </div>
  );
};

// Sub-components for better organization
const TabButton = ({ active, tab }) => {
  const [_, setSearchParams] = useSearchParams();
  
  const tabLabels = {
    trending: 'Trending',
    'editor-picks': "Editor's Picks",
    'new-releases': 'New Releases',
    recommended: 'For You'
  };

  return (
    <button
      onClick={() => setSearchParams({ tab })}
      className={`whitespace-nowrap px-4 py-2 rounded-full transition-colors ${
        active
          ? 'bg-emerald-600 text-white'
          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
      }`}
    >
      {tabLabels[tab]}
    </button>
  );
};

const ErrorFallback = ({ onRetry }) => (
  <div className="text-center py-12">
    <h2 className="text-xl font-bold text-white mb-4">
      Failed to load content
    </h2>
    <button
      onClick={onRetry}
      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
    >
      Retry
    </button>
  </div>
);

const GuestRecommendationCTA = () => (
  <div className="text-center py-16 px-4">
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-white mb-4">
        Personalized Recommendations
      </h2>
      <p className="text-gray-400 mb-8">
        Sign in to get recommendations based on your listening history and preferences.
      </p>
      <div className="flex gap-4 justify-center">
        <a
          href="/login"
          className="px-8 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
        >
          Sign In
        </a>
      </div>
    </div>
  </div>
);

const DefaultDiscoveryView = () => (
  <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
    {Array.from({ length: 10 }).map((_, i) => (
      <TrackCard key={i} skeleton />
    ))}
  </div>
);

export default DiscoverPage;