// src/store/libraryStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

const initialState = {
  likedTracks: [],
  playlists: [],
  followedArtists: [],
  recentlyPlayed: [],
  isLoading: false
};

export const useLibraryStore = create()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        
        // Track actions
        likeTrack: (trackId) => set((state) => ({
          likedTracks: [...state.likedTracks, trackId]
        })),
        unlikeTrack: (trackId) => set((state) => ({
          likedTracks: state.likedTracks.filter(id => id !== trackId)
        })),
        
        // Playlist actions
        addPlaylist: (playlist) => set((state) => ({
          playlists: [...state.playlists, playlist]
        })),
        removePlaylist: (playlistId) => set((state) => ({
          playlists: state.playlists.filter(p => p.id !== playlistId)
        })),
        
        // Artist actions
        followArtist: (artistId) => set((state) => ({
          followedArtists: [...state.followedArtists, artistId]
        })),
        unfollowArtist: (artistId) => set((state) => ({
          followedArtists: state.followedArtists.filter(id => id !== artistId)
        })),
        
        // History actions
        addRecentlyPlayed: (track) => set((state) => ({
          recentlyPlayed: [
            track,
            ...state.recentlyPlayed.filter(t => t.id !== track.id).slice(0, 49)
          ]
        })),
        
        // Sync actions
        syncLibrary: async () => {
          set({ isLoading: true });
          // TODO: API sync implementation
          set({ isLoading: false });
        }
      }),
      {
        name: 'library-storage',
        partialize: (state) => ({
          likedTracks: state.likedTracks,
          playlists: state.playlists,
          followedArtists: state.followedArtists
        })
      }
    ),
    { name: 'library-store' }
  )
);