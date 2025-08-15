// src/store/playlistStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

const initialState = {
  currentPlaylist: null,
  playlistTracks: [],
  userPlaylists: [],
  collaborativePlaylists: [],
  isLoading: false
};

export const usePlaylistStore = create()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        
        // Playlist management
        createPlaylist: async (playlistData) => {
          set({ isLoading: true });
          try {
            // TODO: Implement API call
            set((state) => ({
              userPlaylists: [...state.userPlaylists, newPlaylist],
              isLoading: false
            }));
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },
        
        // Track management
        addTrackToPlaylist: (playlistId, track) => set((state) => ({
          playlistTracks: playlistId === state.currentPlaylist?.id
            ? [...state.playlistTracks, track]
            : state.playlistTracks,
          userPlaylists: state.userPlaylists.map(playlist => 
            playlist.id === playlistId
              ? { ...playlist, trackCount: playlist.trackCount + 1 }
              : playlist
          )
        })),
        
        // Loading playlist data
        loadPlaylist: async (playlistId) => {
          set({ isLoading: true });
          try {
            // TODO: Implement API calls
            set({
              currentPlaylist: playlistData,
              playlistTracks: tracksData,
              isLoading: false
            });
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        }
      }),
      {
        name: 'playlist-storage',
        partialize: (state) => ({
          userPlaylists: state.userPlaylists,
          collaborativePlaylists: state.collaborativePlaylists
        })
      }
    ),
    { name: 'playlist-store' }
  )
);