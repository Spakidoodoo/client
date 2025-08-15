import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Heart, Share2, MoreHorizontal, Music, Users, Calendar } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import { useAuthStore } from '../store/authStore';
// import { TrackCard } from '../components/common/TrackCard';
// import { LoadingSkeleton } from '../components/common/LoadingSkeleton';

const ArtistPage = () => {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tracks');

  const { currentTrack, isPlaying, playTrack, pauseTrack } = usePlayerStore();
  const { user, isAuthenticated } = useAuthStore();

  // Mock data - replace with actual API calls
  useEffect(() => {
    const fetchArtistData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setArtist({
          id: id,
          stageName: 'Sample Artist',
          displayName: 'Sample Artist Real Name',
          bio: 'A passionate musician creating beautiful melodies that touch the soul. With over 5 years of experience in the music industry, this artist has captured hearts worldwide.',
          coverUrl: null,
          followers: 12500,
          totalPlays: 250000,
          verified: true,
          joinedDate: '2022-03-15',
          location: 'Los Angeles, CA'
        });

        setTracks([
          {
            id: 1,
            title: 'Sample Track 1',
            duration: 240,
            plays: 15000,
            likes: 1200,
            createdAt: '2024-01-15'
          },
          {
            id: 2,
            title: 'Sample Track 2',
            duration: 180,
            plays: 8500,
            likes: 750,
            createdAt: '2024-01-10'
          }
        ]);

        setAlbums([
          {
            id: 1,
            title: 'Sample Album',
            coverUrl: null,
            releaseDate: '2024-01-01',
            trackCount: 10
          }
        ]);

      } catch (error) {
        console.error('Error fetching artist:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArtistData();
  }, [id]);

  const handleFollow = async () => {
    if (!isAuthenticated) return;
    
    try {
      // API call to follow/unfollow artist
      setIsFollowing(!isFollowing);
      // Update follower count
      setArtist(prev => ({
        ...prev,
        followers: prev.followers + (isFollowing ? -1 : 1)
      }));
    } catch (error) {
      console.error('Error following artist:', error);
    }
  };

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      playTrack(tracks[0]);
    }
  };

  if (loading) {
    return <ArtistPageSkeleton />;
  }

  if (!artist) {
    return (
      <div className="container-responsive py-12 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Artist Not Found</h1>
        <p className="text-gray-400 mb-8">The artist you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      {/* Artist Header */}
      <div className="relative">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-600/20 to-transparent h-96"></div>
        
        <div className="container-responsive py-12 relative z-10">
          <motion.div 
            className="flex flex-col md:flex-row gap-8 items-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Artist Image */}
            <div className="flex-shrink-0">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-700 overflow-hidden shadow-2xl">
                {artist.coverUrl ? (
                  <img 
                    src={artist.coverUrl} 
                    alt={artist.stageName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Users className="w-24 h-24 text-gray-500" />
                  </div>
                )}
              </div>
            </div>

            {/* Artist Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-4xl md:text-6xl font-bold text-white truncate">
                  {artist.stageName}
                </h1>
                {artist.verified && (
                  <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                )}
              </div>

              <p className="text-xl text-gray-300 mb-4">{artist.displayName}</p>
              
              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-6">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {artist.followers.toLocaleString()} followers
                </span>
                <span className="flex items-center gap-1">
                  <Play className="w-4 h-4" />
                  {artist.totalPlays.toLocaleString()} total plays
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined {new Date(artist.joinedDate).getFullYear()}
                </span>
              </div>

              {/* Bio */}
              <p className="text-gray-300 mb-8 max-w-2xl leading-relaxed">
                {artist.bio}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePlayAll}
                  className="btn-primary px-8 py-3 flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Play All
                </motion.button>

                {isAuthenticated && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFollow}
                    className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                      isFollowing 
                        ? 'bg-gray-700 text-white hover:bg-gray-600' 
                        : 'btn-outline'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isFollowing ? 'fill-red-500 text-red-500' : ''}`} />
                    {isFollowing ? 'Following' : 'Follow'}
                  </motion.button>
                )}

                <button className="p-3 text-gray-400 hover:text-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>

                <button className="p-3 text-gray-400 hover:text-white transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="container-responsive">
        {/* Tab Navigation */}
        <div className="flex space-x-8 border-b border-gray-700 mb-8">
          {['tracks', 'albums', 'about'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-2 font-medium transition-colors relative ${
                activeTab === tab
                  ? 'text-emerald-400 border-b-2 border-emerald-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="pb-12"
          >
            {activeTab === 'tracks' && (
              <div className="space-y-4">
                {tracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="bg-gray-800/40 hover:bg-gray-700/40 rounded-lg p-4 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 w-8 text-gray-400 group-hover:text-white">
                        {currentTrack?.id === track.id && isPlaying ? (
                          <button onClick={() => pauseTrack()}>
                            <Pause className="w-5 h-5" />
                          </button>
                        ) : (
                          <button onClick={() => playTrack(track)}>
                            <Play className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-white truncate">{track.title}</h4>
                        <p className="text-sm text-gray-400">
                          {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-gray-400">
                        <span className="text-sm">{track.plays.toLocaleString()} plays</span>
                        <button className="hover:text-red-400 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'albums' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {albums.map((album) => (
                  <Link
                    key={album.id}
                    to={`/album/${album.id}`}
                    className="bg-gray-800/40 rounded-lg p-4 hover:bg-gray-700/40 transition-colors group"
                  >
                    <div className="aspect-square bg-gray-600 rounded-lg mb-3 overflow-hidden">
                      {album.coverUrl ? (
                        <img 
                          src={album.coverUrl} 
                          alt={album.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Music className="w-8 h-8 text-gray-500" />
                        </div>
                      )}
                    </div>
                    <h4 className="font-medium text-white truncate group-hover:text-emerald-400">
                      {album.title}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {album.trackCount} tracks • {new Date(album.releaseDate).getFullYear()}
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {activeTab === 'about' && (
              <div className="max-w-4xl">
                <div className="bg-gray-800/40 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">About {artist.stageName}</h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    {artist.bio}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Statistics</h4>
                      <div className="space-y-2 text-gray-400">
                        <p>Followers: {artist.followers.toLocaleString()}</p>
                        <p>Total Plays: {artist.totalPlays.toLocaleString()}</p>
                        <p>Tracks: {tracks.length}</p>
                        <p>Albums: {albums.length}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-white mb-2">Info</h4>
                      <div className="space-y-2 text-gray-400">
                        <p>Joined: {new Date(artist.joinedDate).toLocaleDateString()}</p>
                        {artist.location && <p>Location: {artist.location}</p>}
                        <p>Status: {artist.verified ? 'Verified Artist' : 'Artist'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// Loading skeleton for artist page
const ArtistPageSkeleton = () => (
  <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
    <div className="container-responsive py-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full skeleton"></div>
        <div className="flex-1 space-y-4">
          <div className="skeleton h-12 w-64"></div>
          <div className="skeleton h-6 w-32"></div>
          <div className="skeleton h-4 w-96"></div>
          <div className="skeleton h-4 w-80"></div>
          <div className="skeleton h-10 w-32"></div>
        </div>
      </div>
    </div>
  </div>
);

export default ArtistPage;