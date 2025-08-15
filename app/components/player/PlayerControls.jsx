// src/components/player/PlayerControls.jsx
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Shuffle,
  Repeat,
  Repeat1
} from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';

const PlayerControls = () => {
  const {
    isPlaying,
    isLoading,
    shuffle,
    repeat,
    queue,
    currentIndex,
    togglePlay,
    previous,
    next,
    toggleShuffle,
    setRepeat,
  } = usePlayerStore();

  const handleRepeatClick = () => {
    const modes = ['none', 'all', 'one'];
    const currentModeIndex = modes.indexOf(repeat);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setRepeat(nextMode);
  };

  const RepeatIcon = () => {
    switch (repeat) {
      case 'one':
        return <Repeat1 className="w-5 h-5" />;
      case 'all':
        return <Repeat className="w-5 h-5" />;
      default:
        return <Repeat className="w-5 h-5" />;
    }
  };

  const canGoPrevious = queue.length > 0 && currentIndex >= 0;
  const canGoNext = queue.length > 0 && currentIndex < queue.length - 1;

  return (
    <div className="flex items-center justify-center gap-2">
      {/* Shuffle */}
      <button
        onClick={toggleShuffle}
        className={`p-2 rounded-full transition-colors ${
          shuffle 
            ? 'text-emerald-500 bg-emerald-500/10' 
            : 'text-gray-400 hover:text-white'
        }`}
        title={shuffle ? 'Disable shuffle' : 'Enable shuffle'}
      >
        <Shuffle className="w-5 h-5" />
      </button>

      {/* Previous */}
      <button
        onClick={previous}
        disabled={!canGoPrevious}
        className="p-2 rounded-full text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        title="Previous track"
      >
        <SkipBack className="w-5 h-5" />
      </button>

      {/* Play/Pause */}
      <button
        onClick={togglePlay}
        disabled={isLoading}
        className="flex items-center justify-center w-12 h-12 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-600 rounded-full transition-colors group"
        title={isPlaying ? 'Pause' : 'Play'}
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-6 h-6 text-white ml-0.5" />
        ) : (
          <Play className="w-6 h-6 text-white ml-0.5" />
        )}
      </button>

      {/* Next */}
      <button
        onClick={next}
        disabled={!canGoNext && repeat !== 'all'}
        className="p-2 rounded-full text-gray-400 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        title="Next track"
      >
        <SkipForward className="w-5 h-5" />
      </button>

      {/* Repeat */}
      <button
        onClick={handleRepeatClick}
        className={`p-2 rounded-full transition-colors relative ${
          repeat !== 'none' 
            ? 'text-emerald-500 bg-emerald-500/10' 
            : 'text-gray-400 hover:text-white'
        }`}
        title={
          repeat === 'none' ? 'Enable repeat' :
          repeat === 'all' ? 'Repeat all' :
          'Repeat one'
        }
      >
        <RepeatIcon />
        {repeat === 'all' && (
          <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full" />
        )}
      </button>
    </div>
  );
};

export default PlayerControls;