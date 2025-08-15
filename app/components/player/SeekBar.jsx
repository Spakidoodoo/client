// src/components/player/SeekBar.jsx
import { useState, useRef } from 'react';
import { usePlayerStore } from '../../store/playerStore.js';
import { formatTime } from '../../utils/formatTime.js';

const SeekBar = () => {
  const {
    currentTime,
    duration,
    seek,
  } = usePlayerStore();
  
  const [isDragging, setIsDragging] = useState(false);
  const [dragTime, setDragTime] = useState(0);
  const progressRef = useRef(null);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const displayTime = isDragging ? dragTime : currentTime;
  const displayProgress = isDragging ? (dragTime / duration) * 100 : progress;

  const handleMouseDown = (e) => {
    if (!duration) return;
    setIsDragging(true);
    updateSeekPosition(e);
  };

  const handleMouseMove = (e) => {
    if (!isDragging || !duration) return;
    updateSeekPosition(e);
  };

  const handleMouseUp = () => {
    if (isDragging) {
      seek(dragTime);
      setIsDragging(false);
    }
  };

  const updateSeekPosition = (e) => {
    if (!progressRef.current || !duration) return;
    
    const rect = progressRef.current.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const time = percent * duration;
    setDragTime(time);
  };

  const handleProgressClick = (e) => {
    if (!duration || isDragging) return;
    updateSeekPosition(e);
    seek(dragTime || 0);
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
    <div className="flex items-center gap-3 mt-2">
      {/* Current time */}
      <span className="text-xs text-gray-400 w-10 text-right">
        {formatTime(displayTime)}
      </span>

      {/* Progress bar */}
      <div
        ref={progressRef}
        className="flex-1 h-1 bg-gray-600 rounded-full cursor-pointer relative group"
        onClick={handleProgressClick}
        onMouseDown={handleMouseDown}
      >
        {/* Progress fill */}
        <div
          className="h-full bg-emerald-500 rounded-full relative transition-colors group-hover:bg-emerald-400"
          style={{ width: `${displayProgress}%` }}
        >
          {/* Drag handle */}
          <div
            className={`absolute -right-1.5 -top-1.5 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform ${
              isDragging ? 'scale-110' : ''
            }`}
          />
        </div>

        {/* Buffered progress (placeholder for future implementation) */}
        <div className="absolute inset-0 bg-gray-500 rounded-full opacity-30" style={{ width: '0%' }} />
      </div>

      {/* Duration */}
      <span className="text-xs text-gray-400 w-10">
        {formatTime(duration)}
      </span>
    </div>
  );
};

export default SeekBar;