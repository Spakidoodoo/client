// src/components/player/VolumeControl.jsx
import { useState, useRef } from 'react';
import { Volume2, VolumeX, Volume1 } from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore.js';

const VolumeControl = () => {
  const { volume, isMuted, setVolume, toggleMute } = usePlayerStore();
  const [isDragging, setIsDragging] = useState(false);
  const volumeRef = useRef(null);

  const displayVolume = isMuted ? 0 : volume;

  const VolumeIcon = () => {
    if (isMuted || volume === 0) {
      return <VolumeX className="w-5 h-5" />;
    } else if (volume < 0.5) {
      return <Volume1 className="w-5 h-5" />;
    } else {
      return <Volume2 className="w-5 h-5" />;
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    updateVolumePosition(e);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    updateVolumePosition(e);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const updateVolumePosition = (e) => {
    if (!volumeRef.current) return;
    
    const rect = volumeRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setVolume(percent);
  };

  const handleVolumeClick = (e) => {
    if (isDragging) return;
    updateVolumePosition(e);
  };

  // Global mouse event handlers for dragging
  useState(() => {
    const handleGlobalMouseMove = (e) => handleMouseMove(e);
    const handleGlobalMouseUp = () => handleMouseUp();

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex items-center gap-2">
      {/* Mute button */}
      <button
        onClick={toggleMute}
        className="p-2 rounded-full text-gray-400 hover:text-white transition-colors"
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        <VolumeIcon />
      </button>

      {/* Volume slider */}
      <div
        ref={volumeRef}
        className="w-20 h-1 bg-gray-600 rounded-full cursor-pointer relative group"
        onClick={handleVolumeClick}
        onMouseDown={handleMouseDown}
      >
        {/* Volume fill */}
        <div
          className="h-full bg-emerald-500 rounded-full relative transition-colors group-hover:bg-emerald-400"
          style={{ width: `${displayVolume * 100}%` }}
        >
          {/* Drag handle */}
          <div
            className={`absolute -right-1.5 -top-1.5 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform ${
              isDragging ? 'scale-110' : ''
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default VolumeControl;