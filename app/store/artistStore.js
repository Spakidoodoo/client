// src/store/artistStore.js
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const initialState = {
  currentArtist: null,
  artistTracks: [],
  artistAlbums: [],
  similarArtists: [],
  isLoading: false,
  error: null
};

export const useArtistStore = create()(
  devtools(
    (set, get) => ({
      ...initialState,
      
      // Artist data loading
      loadArtistData: async (artistId) => {
        set({ isLoading: true, error: null });
        try {
          // TODO: Implement API calls
          // const artistData = await fetchArtist(artistId);
          // const tracksData = await fetchArtistTracks(artistId);
          set({
            currentArtist: artistData,
            artistTracks: tracksData,
            isLoading: false
          });
        } catch (error) {
          set({
            error: error.message,
            isLoading: false
          });
        }
      },
      
      // Clear artist data
      clearArtistData: () => set({
        currentArtist: null,
        artistTracks: [],
        artistAlbums: [],
        similarArtists: []
      }),
      
      // Follow/unfollow
      toggleFollow: async (artistId) => {
        const { currentArtist } = get();
        if (!currentArtist) return;
        
        set({ isLoading: true });
        try {
          // TODO: Implement API call
          set({
            currentArtist: {
              ...currentArtist,
              isFollowed: !currentArtist.isFollowed
            }
          });
        } catch (error) {
          set({ error: error.message });
        } finally {
          set({ isLoading: false });
        }
      }
    }),
    { name: 'artist-store' }
  )
);