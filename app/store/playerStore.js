// src/store/playerStore.js
import { create } from 'zustand';
import { devtools, subscribeWithSelector } from 'zustand/middleware';
import axiosInstance from '../api/axiosInstance.js';
import { ENDPOINTS } from '../config/api.js';

const initialState = {
  currentTrack: null,
  queue: [],
  currentIndex: 0,
  isPlaying: false,
  volume: 0.8,
  isMuted: false,
  previousVolume: 0.8,
  duration: 0,
  currentTime: 0,
  isLoading: false,
  repeat: 'none', // 'none', 'one', 'all'
  shuffle: false,
  originalQueue: [], // Store original order for shuffle
  error: null,
};

export const usePlayerStore = create()(
  devtools(
    subscribeWithSelector((set, get) => ({
      ...initialState,

      // Audio element reference (will be set by Player component)
      audioRef: null,
      setAudioRef: (ref) => set({ audioRef: ref }),

      // Basic playback controls
      play: async () => {
        const { audioRef, currentTrack } = get();
        if (!audioRef || !currentTrack) return;

        try {
          set({ isLoading: true, error: null });
          await audioRef.play();
          set({ isPlaying: true, isLoading: false });
          
          // Log play event
          get().logPlay(currentTrack.id);
        } catch (error) {
          set({ 
            isPlaying: false, 
            isLoading: false, 
            error: 'Failed to play track' 
          });
        }
      },

      pause: () => {
        const { audioRef } = get();
        if (!audioRef) return;
        
        audioRef.pause();
        set({ isPlaying: false });
      },

      togglePlay: () => {
        const { isPlaying } = get();
        if (isPlaying) {
          get().pause();
        } else {
          get().play();
        }
      },

      // Track navigation
      playTrack: (track, queue = [], index = 0) => {
        const { shuffle } = get();
        let processedQueue = [...queue];
        
        if (shuffle && queue.length > 1) {
          processedQueue = get().shuffleArray([...queue]);
          // Ensure the selected track is first
          const trackIndex = processedQueue.findIndex(t => t.id === track.id);
          if (trackIndex > 0) {
            [processedQueue[0], processedQueue[trackIndex]] = 
            [processedQueue[trackIndex], processedQueue[0]];
          }
          index = 0;
        }

        set({
          currentTrack: track,
          queue: processedQueue,
          currentIndex: index,
          originalQueue: shuffle ? queue : processedQueue,
          isLoading: true,
          error: null,
        });

        // Auto-play will be handled by audio element onLoadedData
      },

      next: () => {
        const { queue, currentIndex, repeat } = get();
        if (queue.length === 0) return;

        let nextIndex;
        if (repeat === 'all' && currentIndex === queue.length - 1) {
          nextIndex = 0;
        } else if (currentIndex < queue.length - 1) {
          nextIndex = currentIndex + 1;
        } else {
          // End of queue, stop playing
          return get().pause();
        }

        const nextTrack = queue[nextIndex];
        set({
          currentTrack: nextTrack,
          currentIndex: nextIndex,
          isLoading: true,
        });
      },

      previous: () => {
        const { queue, currentIndex, currentTime } = get();
        if (queue.length === 0) return;

        // If more than 3 seconds have passed, restart current track
        if (currentTime > 3) {
          get().seek(0);
          return;
        }

        let prevIndex;
        if (currentIndex > 0) {
          prevIndex = currentIndex - 1;
        } else {
          prevIndex = queue.length - 1;
        }

        const prevTrack = queue[prevIndex];
        set({
          currentTrack: prevTrack,
          currentIndex: prevIndex,
          isLoading: true,
        });
      },

      // Queue management
      addToQueue: (tracks) => {
        const tracksArray = Array.isArray(tracks) ? tracks : [tracks];
        set((state) => ({
          queue: [...state.queue, ...tracksArray],
          originalQueue: state.shuffle 
            ? [...state.originalQueue, ...tracksArray]
            : [...state.queue, ...tracksArray],
        }));
      },

      removeFromQueue: (index) => {
        set((state) => {
          const newQueue = state.queue.filter((_, i) => i !== index);
          const newIndex = index < state.currentIndex 
            ? state.currentIndex - 1 
            : state.currentIndex;
          
          return {
            queue: newQueue,
            currentIndex: Math.max(0, newIndex),
            originalQueue: state.shuffle 
              ? state.originalQueue.filter(track => 
                  newQueue.some(qTrack => qTrack.id === track.id))
              : newQueue,
          };
        });
      },

      clearQueue: () => {
        set({
          queue: [],
          originalQueue: [],
          currentIndex: 0,
        });
      },

      // Shuffle and repeat
      toggleShuffle: () => {
        set((state) => {
          if (state.shuffle) {
            // Turn off shuffle, restore original order
            const currentTrack = state.currentTrack;
            const newIndex = state.originalQueue.findIndex(
              track => track.id === currentTrack?.id
            );
            return {
              shuffle: false,
              queue: state.originalQueue,
              currentIndex: Math.max(0, newIndex),
            };
          } else {
            // Turn on shuffle
            const shuffledQueue = get().shuffleArray([...state.queue]);
            const currentTrack = state.currentTrack;
            
            // Move current track to front if playing
            if (currentTrack) {
              const currentIndex = shuffledQueue.findIndex(
                track => track.id === currentTrack.id
              );
              if (currentIndex > 0) {
                [shuffledQueue[0], shuffledQueue[currentIndex]] = 
                [shuffledQueue[currentIndex], shuffledQueue[0]];
              }
            }
            
            return {
              shuffle: true,
              queue: shuffledQueue,
              currentIndex: 0,
              originalQueue: state.queue,
            };
          }
        });
      },

      setRepeat: (mode) => {
        set({ repeat: mode });
      },

      // Volume controls
      setVolume: (volume) => {
        const { audioRef } = get();
        const clampedVolume = Math.max(0, Math.min(1, volume));
        
        if (audioRef) {
          audioRef.volume = clampedVolume;
        }
        
        set({ 
          volume: clampedVolume,
          isMuted: clampedVolume === 0,
        });
      },

      toggleMute: () => {
        set((state) => {
          const { audioRef } = get();
          
          if (state.isMuted) {
            // Unmute
            const volume = state.previousVolume;
            if (audioRef) audioRef.volume = volume;
            return {
              isMuted: false,
              volume: volume,
            };
          } else {
            // Mute
            if (audioRef) audioRef.volume = 0;
            return {
              isMuted: true,
              previousVolume: state.volume,
              volume: 0,
            };
          }
        });
      },

      // Seek controls
      seek: (time) => {
        const { audioRef, duration } = get();
        if (!audioRef || !duration) return;
        
        const clampedTime = Math.max(0, Math.min(duration, time));
        audioRef.currentTime = clampedTime;
        set({ currentTime: clampedTime });
      },

      // Time and duration updates (called by Player component)
      updateTime: (currentTime) => set({ currentTime }),
      updateDuration: (duration) => set({ duration }),
      
      // Loading states
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),

      // Utility functions
      shuffleArray: (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      },

      // Analytics
      logPlay: async (trackId) => {
        try {
          await axiosInstance.post(ENDPOINTS.TRACKS.PLAY(trackId));
        } catch (error) {
          console.warn('Failed to log play event:', error);
        }
      },

      // Getters
      getCurrentTrack: () => get().currentTrack,
      getQueue: () => get().queue,
      getIsPlaying: () => get().isPlaying,
      getVolume: () => get().volume,
      getCurrentTime: () => get().currentTime,
      getDuration: () => get().duration,
      getProgress: () => {
        const { currentTime, duration } = get();
        return duration > 0 ? (currentTime / duration) * 100 : 0;
      },
    })),
    {
      name: 'player-store',
    }
  )
);

// Selectors for performance optimization
export const selectCurrentTrack = (state) => state.currentTrack;
export const selectIsPlaying = (state) => state.isPlaying;
export const selectVolume = (state) => state.volume;
export const selectQueue = (state) => state.queue;
export const selectCurrentTime = (state) => state.currentTime;
export const selectDuration = (state) => state.duration;
export const selectProgress = (state) => {
  const { currentTime, duration } = state;
  return duration > 0 ? (currentTime / duration) * 100 : 0;
};
export const selectRepeat = (state) => state.repeat;
export const selectShuffle = (state) => state.shuffle;