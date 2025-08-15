// src/store/uiStore.js
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const initialState = {
  theme: 'dark', // 'dark' | 'light'
  toast: null,
  modal: null,
  globalLoading: false,
  searchOpen: false
};

export const useUIStore = create()(
  devtools(
    (set) => ({
      ...initialState,
      
      // Theme management
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'dark' ? 'light' : 'dark'
      })),
      
      // Toast notifications
      showToast: (message, type = 'info') => set({
        toast: { message, type, visible: true }
      }),
      hideToast: () => set({
        toast: null
      }),
      
      // Modal management
      openModal: (component, props) => set({
        modal: { component, props, visible: true }
      }),
      closeModal: () => set({
        modal: null
      }),
      
      // Loading states
      setGlobalLoading: (isLoading) => set({
        globalLoading: isLoading
      }),
      
      // Search control
      toggleSearch: (open) => set({
        searchOpen: open !== undefined ? open : !state.searchOpen
      })
    }),
    { name: 'ui-store' }
  )
);

// Selectors
export const selectTheme = (state) => state.theme;
export const selectToast = (state) => state.toast;
export const selectModal = (state) => state.modal;