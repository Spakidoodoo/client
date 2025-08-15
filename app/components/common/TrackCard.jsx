// src/components/common/TrackCard.jsx
import { useState } from 'react';
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePlayerStore } from '../../store/playerStore.js';
import { useLikeTrack } from '../../hooks/api/useTracks.js';
import { formatTime, formatPlayCount } from '../../utils/formatTime.js';

const TrackCard = ({ track, index, queue, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const { currentTrack, isPlaying, playTrack, pause, play } = usePlayerStore();
  const likeMutation = useLikeTrack();

  const { addToQueue } = usePlayerStore();
  const [isInQueue, setIsInQueue] = useState(false);

  const isCurrentTrack = currentTrack?.id === track.id;
  const isCurrentlyPlaying = isCurrentTrack && isPlaying;

  const handlePlayClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isCurrentTrack) {
      if (isPlaying) {
        pause();
      } else {
        play();
      }
    } else {
      playTrack(track, queue || [track], index || 0);
    }
  };

  const handleLikeClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    likeMutation.mutate(track.id);
  };

  const handleMenuClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  return (
    <div
      className={`group relative bg-gray-800/40 hover:bg-gray-800/60 rounded-lg p-4 transition-all duration-200 cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowMenu(false);
      }}
      onClick={() => {
        // Navigate to track page on card click
        // This will be handled by Link wrapper if needed
      }}
    >
      {/* Track Cover */}
      <div className="relative mb-3">
        <div className="aspect-square w-full bg-gray-700 rounded-lg overflow-hidden">
          {track.coverUrl ? (
            <img
              src={track.coverUrl}
              alt={track.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {track.title?.charAt(0) || '♪'}
              </span>
            </div>
          )}
        </div>

        {/* Play Button Overlay */}
        <div className={`absolute inset-0 bg-black/20 flex items-center justify-center transition-opacity duration-200 ${isHovered || isCurrentlyPlaying ? 'opacity-100' : 'opacity-0'
          }`}>
          <button
            onClick={handlePlayClick}
            className="w-12 h-12 bg-emerald-600 hover:bg-emerald-700 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform"
          >
            {isCurrentlyPlaying ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-0.5" />
            )}
          </button>
        </div>

        {/* Currently Playing Indicator */}
        {isCurrentlyPlaying && (
          <div className="absolute top-2 right-2 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        )}
      </div>

      {/* Track Info */}
      <div className="space-y-1">
        <h3 className="font-semibold text-white truncate text-sm group-hover:text-emerald-400 transition-colors">
          {track.title}
        </h3>

        <Link
          to={`/artist/${track.artist?.id}`}
          onClick={(e) => e.stopPropagation()}
          className="block text-xs text-gray-400 hover:text-white truncate transition-colors"
        >
          {track.artist?.stageName || 'Unknown Artist'}
        </Link>

        {/* Track Stats */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{formatTime(track.duration)}</span>
          {track.playsCount && (
            <span>{formatPlayCount(track.playsCount)} plays</span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className={`absolute top-2 right-2 flex items-center gap-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
        {/* Like Button */}
        <button
          onClick={handleLikeClick}
          disabled={likeMutation.isPending}
          className={`p-2 rounded-full transition-all ${track.isLiked
              ? 'text-red-500 hover:text-red-400'
              : 'text-gray-400 hover:text-white'
            } ${likeMutation.isPending ? 'opacity-50' : 'hover:bg-gray-700'}`}
        >
          <Heart className={`w-4 h-4 ${track.isLiked ? 'fill-current' : ''}`} />
        </button>

        {/* More Menu */}
        <div className="relative">
          <button
            onClick={handleMenuClick}
            className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {/* Menu Dropdown */}
          {showMenu && (
            <div className="absolute top-full right-0 mt-1 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-50 overflow-hidden">
              <Link
                to={`/track/${track.id}`}
                className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Go to track
              </Link>
              <Link
                to={`/artist/${track.artist?.id}`}
                className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Go to artist
              </Link>
              <button
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  // TODO: Add to playlist functionality
                }}
              >
                Add to playlist
              </button>
              <button
                className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  navigator.clipboard?.writeText(window.location.origin + `/track/${track.id}`);
                  setShowMenu(false);
                }}
              >
                Copy link
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};



export default TrackCard;