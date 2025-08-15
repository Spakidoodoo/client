// src/components/player/NowPlaying.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MoreHorizontal, ExternalLink } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';
import { useLikeTrack } from '../../hooks/api/useTracks.js';

const NowPlaying = () => {
  const { currentTrack } = usePlayerStore();
  const [showMore, setShowMore] = useState(false);
  const likeMutation = useLikeTrack();

  if (!currentTrack) return null;

  const handleLikeClick = () => {
    likeMutation.mutate(currentTrack.id);
  };

  return (
    <div className="flex items-center gap-3 min-w-0">
      {/* Track artwork */}
      <div className="relative flex-shrink-0">
        <div className="w-14 h-14 bg-gray-700 rounded overflow-hidden">
          {currentTrack.coverUrl ? (
            <img
              src={currentTrack.coverUrl}
              alt={currentTrack.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500 to-emerald-700">
              <span className="text-white text-lg font-bold">
                {currentTrack.title?.charAt(0) || '♪'}
              </span>
            </div>
          )}
        </div>

        {/* Playing indicator */}
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-gray-950 rounded-full flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
        </div>
      </div>

      {/* Track info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            {/* Track title */}
            <Link
              to={`/track/${currentTrack.id}`}
              className="block text-sm font-medium text-white hover:underline truncate"
              title={currentTrack.title}
            >
              {currentTrack.title}
            </Link>

            {/* Artist name */}
            <Link
              to={`/artist/${currentTrack.artist?.id}`}
              className="block text-xs text-gray-400 hover:text-white hover:underline truncate mt-0.5"
              title={currentTrack.artist?.stageName}
            >
              {currentTrack.artist?.stageName || 'Unknown Artist'}
            </Link>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {/* Like button */}
        <button
          onClick={handleLikeClick}
          disabled={likeMutation.isPending}
          className={`p-2 rounded-full transition-all ${
            currentTrack.isLiked
              ? 'text-red-500 hover:text-red-400'
              : 'text-gray-400 hover:text-white'
          } ${likeMutation.isPending ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'}`}
          title={currentTrack.isLiked ? 'Remove from liked songs' : 'Add to liked songs'}
        >
          <Heart className={`w-4 h-4 ${currentTrack.isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* More options */}
        <div className="relative">
          <button
            onClick={() => setShowMore(!showMore)}
            className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
            title="More options"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {/* More options dropdown */}
          {showMore && (
            <>
              {/* Backdrop */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowMore(false)}
              />
              
              {/* Menu */}
              <div className="absolute bottom-full right-0 mb-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-50 overflow-hidden">
                <Link
                  to={`/track/${currentTrack.id}`}
                  onClick={() => setShowMore(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Go to track
                </Link>
                
                <Link
                  to={`/artist/${currentTrack.artist?.id}`}
                  onClick={() => setShowMore(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Go to artist
                </Link>

                <button
                  onClick={() => {
                    // TODO: Add to playlist functionality
                    setShowMore(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors w-full text-left"
                >
                  <Heart className="w-4 h-4" />
                  Add to playlist
                </button>

                <button
                  onClick={() => {
                    // TODO: Share functionality
                    navigator.clipboard?.writeText(window.location.origin + `/track/${currentTrack.id}`);
                    setShowMore(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors w-full text-left"
                >
                  <ExternalLink className="w-4 h-4" />
                  Copy link
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NowPlaying;