import { useState, useEffect } from 'react';
import { Music, Heart, Clock, List } from 'lucide-react';
import { useAuthStore } from '../store/authStore.js';

const LibraryPage = ({ tab = 'playlists' }) => {
  const [activeTab, setActiveTab] = useState(tab);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    setActiveTab(tab);
  }, [tab]);

  const tabs = [
    { id: 'playlists', label: 'Playlists', icon: List },
    { id: 'liked', label: 'Liked Songs', icon: Heart },
    { id: 'recent', label: 'Recently Played', icon: Clock },
    { id: 'following', label: 'Following', icon: Music },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'liked':
        return (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No liked songs yet</h2>
            <p className="text-gray-400">Songs you like will appear here</p>
          </div>
        );
      case 'recent':
        return (
          <div className="text-center py-16">
            <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No recent activity</h2>
            <p className="text-gray-400">Your recently played songs will appear here</p>
          </div>
        );
      case 'following':
        return (
          <div className="text-center py-16">
            <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Not following anyone yet</h2>
            <p className="text-gray-400">Artists you follow will appear here</p>
          </div>
        );
      default:
        return (
          <div className="text-center py-16">
            <List className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">No playlists yet</h2>
            <p className="text-gray-400 mb-6">Create your first playlist to get started</p>
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              Create Playlist
            </button>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Your Library</h1>
        <p className="text-gray-400">
          Your playlists, liked songs, and followed artists
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-800/30 rounded-lg p-1 overflow-x-auto">
        {tabs.map((tabItem) => (
          <button
            key={tabItem.id}
            onClick={() => setActiveTab(tabItem.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium whitespace-nowrap transition-all ${
              activeTab === tabItem.id
                ? 'bg-emerald-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <tabItem.icon className="w-4 h-4" />
            {tabItem.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {renderContent()}
      </div>
    </div>
  );
};
export default LibraryPage;