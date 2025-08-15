// src/store/searchStore.js
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const initialState = {
  recentSearches: [],
  searchResults: {
    tracks: [],
    artists: [],
    albums: [],
    playlists: []
  },
  activeCategory: 'all', // 'all' | 'tracks' | 'artists' | etc.
  isLoading: false,
  query: ''
};

export const useSearchStore = create()(
  devtools(
    (set) => ({
      ...initialState,
      
      // Search execution
      performSearch: async (query) => {
        set({ isLoading: true, query });
        try {
          // TODO: Implement API call
          // const results = await searchAPI(query);
          set({
            searchResults: results,
            recentSearches: [
              query,
              ...state.recentSearches.filter(q => q !== query).slice(0, 4)
            ],
            isLoading: false
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      // Clear search
      clearSearch: () => set({
        searchResults: initialState.searchResults,
        query: ''
      }),
      
      // Set active category
      setActiveCategory: (category) => set({
        activeCategory: category
      }),
      
      // Add to recent searches
      addRecentSearch: (query) => set((state) => ({
        recentSearches: [
          query,
          ...state.recentSearches.filter(q => q !== query).slice(0, 4)
        ]
      }))
    }),
    { name: 'search-store' }
  )
);