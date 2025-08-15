// src/components/player/Player.jsx
import { useEffect, useRef } from 'react';
import { usePlayerStore } from '../../store/playerStore.js';
import PlayerControls from './PlayerControls.jsx';
import SeekBar from './SeekBar.jsx';
import VolumeControl from './VolumeControl.jsx';
import NowPlaying from './NowPlaying.jsx';

const Player = () => {
  const audioRef = useRef(null);
  const {
    currentTrack,
    isPlaying,
    volume,
    repeat,
    setAudioRef,
    updateTime,
    updateDuration,
    setLoading,
    setError,
    next,
    play,
    pause,
  } = usePlayerStore();

  // Set audio ref on mount
  useEffect(() => {
    if (audioRef.current) {
      setAudioRef(audioRef.current);
    }
  }, [setAudioRef]);

  // Handle track changes
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    const audio = audioRef.current;
    audio.src = currentTrack.audioUrl;
    
    setLoading(true);
    setError(null);

    // Auto-play when track loads
    const handleCanPlayThrough = () => {
      setLoading(false);
      if (isPlaying) {
        play();
      }
    };

    audio.addEventListener('canplaythrough', handleCanPlayThrough);
    return () => audio.removeEventListener('canplaythrough', handleCanPlayThrough);
  }, [currentTrack, play, isPlaying, setLoading, setError]);

  // Set up audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => updateTime(audio.currentTime);
    const handleDurationChange = () => updateDuration(audio.duration);
    const handleEnded = () => {
      if (repeat === 'one') {
        audio.currentTime = 0;
        play();
      } else {
        next();
      }
    };
    const handleError = () => {
      setError('Failed to load audio');
      setLoading(false);
      pause();
    };
    const handleLoadStart = () => setLoading(true);
    const handleLoadedData = () => setLoading(false);

    // Add event listeners
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('durationchange', handleDurationChange);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('loadeddata', handleLoadedData);

    // Set initial volume
    audio.volume = volume;

    return () => {
      // Remove event listeners
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('durationchange', handleDurationChange);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('loadeddata', handleLoadedData);
    };
  }, [updateTime, updateDuration, next, repeat, play, pause, setError, setLoading, volume]);

  // Don't render if no current track
  if (!currentTrack) return null;

  return (
    <div className="bg-gray-950 border-t border-gray-800 px-4 py-3">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        preload="metadata"
        crossOrigin="anonymous"
      />

      {/* Player UI */}
      <div className="flex items-center gap-4 max-w-7xl mx-auto">
        {/* Now Playing Info - Left */}
        <div className="flex-shrink-0 w-64 lg:w-80">
          <NowPlaying />
        </div>

        {/* Player Controls - Center */}
        <div className="flex-1 max-w-2xl mx-4">
          <PlayerControls />
          <SeekBar />
        </div>

        {/* Volume Control - Right */}
        <div className="flex-shrink-0 w-32 hidden md:block">
          <VolumeControl />
        </div>
      </div>
    </div>
  );
};

export default Player;