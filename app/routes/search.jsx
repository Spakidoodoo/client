// src/pages/SearchPage.jsx
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Music, User, Disc } from 'lucide-react';
import { useSearch } from '../hooks/api/useSearch.js';
import  LoadingSkeleton  from '../components/common/LoadingSkeleton.jsx';
import  TrackCard  from '../components/common/TrackCard.jsx';
import { usePlayerStore } from '../store/playerStore.js';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { query, setQuery, filters, setFilters, results, isLoading, isSearching } = useSearch();
  const [activeTab, setActiveTab] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  
  const playTrack = usePlayerStore((state) => state.playTrack);

  // Initialize search from URL params
  useEffect(() => {
    const urlQuery = searchParams.get('q');
    if (urlQuery && urlQuery !== query) {
      setQuery(urlQuery);
    }
  }, [searchParams, query, setQuery]);

  // Update URL when query changes
  useEffect(() => {
    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  }, [query, setSearchParams]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handlePlayAll = (tracks) => {
    if (tracks && tracks.length > 0) {
      playTrack(tracks[0], tracks, 0);
    }
  };

  const tabs = [
    { id: 'all', label: 'All', icon: Search },
    { id: 'tracks', label: 'Songs', icon: Music },
    { id: 'artists', label: 'Artists', icon: User },
    { id: 'albums', label: 'Albums', icon: Disc },
  ];

  const getTabCount = (tab) => {
    if (!results) return 0;
    switch (tab) {
      case 'tracks': return results.tracks?.length || 0;
      case 'artists': return results.artists?.length || 0;
      case 'albums': return results.albums?.length || 0;
      default: return (results.tracks?.length || 0) + (results.artists?.length || 0) + (results.albums?.length || 0);
    }
  };

  const renderResults = () => {
    if (!query) {
      return (
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Search ÀLÙJÓ</h2>
          <p className="text-gray-400">Find your favorite songs, artists, and albums</p>
        </div>
      );
    }

    if (isLoading) {
      return <LoadingSkeleton />;
    }

    if (!results || (
      (!results.tracks || results.tracks.length === 0) &&
      (!results.artists || results.artists.length === 0) &&
      (!results.albums || results.albums.length === 0)
    )) {
      return (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">No results found</h2>
          <p className="text-gray-400">Try searching with different keywords</p>
        </div>
      );
    }

    // Render based on active tab
    switch (activeTab) {
      case 'tracks':
        return renderTracks();
      case 'artists':
        return renderArtists();
      case 'albums':
        return renderAlbums();
      default:
        return renderAllResults();
    }
  };

  const renderTracks = () => {
    const tracks = results?.tracks || [];
    if (tracks.length === 0) return null;

    return (
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Songs</h2>
          <button
            onClick={() => handlePlayAll(tracks)}
            className="px-6 py-2 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-colors"
          >
            Play All
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {tracks.map((track, index) => (
            <TrackCard
              key={track.id}
              track={track}
              index={index}
              queue={tracks}
            />
          ))}
        </div>
      </section>
    );
  };

  const renderArtists = () => {
    const artists = results?.artists || [];
    if (artists.length === 0) return null;

    return (
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Artists</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {artists.map((artist) => (
            <div key={artist.id} className="group cursor-pointer">
              <div className="bg-gray-800/40 hover:bg-gray-800/60 rounded-lg p-4 transition-all">
                <div className="w-full aspect-square mb-4 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">
                      {artist.stageName?.charAt(0)}
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-white text-center truncate group-hover:text-emerald-400 transition-colors">
                  {artist.stageName}
                </h3>
                <p className="text-xs text-gray-400 text-center mt-1">Artist</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderAlbums = () => {
    const albums = results?.albums || [];
    if (albums.length === 0) return null;

    return (
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Albums</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {albums.map((album) => (
            <div key={album.id} className="group cursor-pointer">
              <div className="bg-gray-800/40 hover:bg-gray-800/60 rounded-lg p-4 transition-all">
                <div className="w-full aspect-square mb-4 bg-gray-700 rounded-lg overflow-hidden">
                  {album.coverUrl ? (
                    <img
                      src={album.coverUrl}
                      alt={album.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
                      <Disc className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-white truncate group-hover:text-emerald-400 transition-colors">
                  {album.title}
                </h3>
                <p className="text-xs text-gray-400 truncate mt-1">
                  {album.artist?.stageName} • Album
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderAllResults = () => {
    return (
      <div className="space-y-12">
        {renderTracks()}
        {renderArtists()}
        {renderAlbums()}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Search</h1>
        
        {/* Search Input */}
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
          {isSearching && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Search Stats */}
        {results && query && (
          <div className="flex items-center justify-between">
            <p className="text-gray-400">
              {getTabCount('all')} results for "{query}"
            </p>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Filters</h3>
          {/* Filter controls would go here */}
          <p className="text-gray-400 text-sm">Filters coming soon...</p>
        </div>
      )}

      {/* Tabs */}
      {query && results && (
        <div className="flex gap-1 bg-gray-800/30 rounded-lg p-1">
          {tabs.map((tab) => {
            const count = getTabCount(tab.id);
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {count > 0 && (
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeTab === tab.id ? 'bg-emerald-700' : 'bg-gray-600'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Results */}
      <div>
        {renderResults()}
      </div>
    </div>
  );
};

export default SearchPage;
