// src/store/authStore.js
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import axiosInstance from '../api/axiosInstance.js';
import { ENDPOINTS } from '../config/api.js';

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const useAuthStore = create()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // Actions
        login: async (credentials) => {
          set({ isLoading: true, error: null });
          try {
            const response = await axiosInstance.post(ENDPOINTS.AUTH.LOGIN, credentials);
            const { user, tokens: {accessToken, refreshToken} } = response.data;

            console.log("tokens", accessToken, refreshToken);

            // Store tokens
            if (typeof window !== 'undefined') {
              localStorage.setItem('accessToken', accessToken);
              localStorage.setItem('refreshToken', refreshToken);

            }

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            return { success: true, user };
          } catch (error) {
            const errorMessage = error.response?.data?.message || 'Login failed';
            set({
              isLoading: false,
              error: errorMessage,
            });
            return { success: false, error: errorMessage };
          }
        },

        register: async (userData) => {
          set({ isLoading: true, error: null });
          try {
            const response = await axiosInstance.post(ENDPOINTS.AUTH.REGISTER, userData);
            const { user, accessToken, refreshToken } = response.data;

            if (typeof window !== 'undefined') {
              localStorage.setItem('accessToken', accessToken);
              localStorage.setItem('refreshToken', refreshToken);

            }

            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });

            return { success: true, user };
          } catch (error) {
            const errorMessage = error.response?.data?.message || 'Registration failed';
            set({
              isLoading: false,
              error: errorMessage,
            });
            return { success: false, error: errorMessage };
          }
        },

        logout: () => {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');

          }

          set(initialState);
        },

        fetchCurrentUser: async () => {

          const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

          if (!token) return;

          set({ isLoading: true });
          try {
            const response = await axiosInstance.get(ENDPOINTS.AUTH.ME);
            set({
              user: response.data,
              isAuthenticated: true,
              isLoading: false,
            });
          } catch (error) {
            // Token is invalid, logout
            get().logout();
          }
        },

        updateProfile: async (profileData) => {
          set({ isLoading: true, error: null });
          try {
            const response = await axiosInstance.patch(ENDPOINTS.AUTH.ME, profileData);
            set((state) => ({
              user: { ...state.user, ...response.data },
              isLoading: false,
            }));
            return { success: true };
          } catch (error) {
            const errorMessage = error.response?.data?.message || 'Profile update failed';
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }
        },

        requestPasswordReset: async (email) => {
          set({ isLoading: true, error: null });
          try {
            await axiosInstance.post(ENDPOINTS.AUTH.PASSWORD_RESET, { email });
            set({ isLoading: false });
            return { success: true };
          } catch (error) {
            const errorMessage = error.response?.data?.message || 'Password reset request failed';
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }
        },

        resetPassword: async (token, newPassword) => {
          set({ isLoading: true, error: null });
          try {
            await axiosInstance.patch(ENDPOINTS.AUTH.PASSWORD_RESET, {
              token,
              newPassword,
            });
            set({ isLoading: false });
            return { success: true };
          } catch (error) {
            const errorMessage = error.response?.data?.message || 'Password reset failed';
            set({ isLoading: false, error: errorMessage });
            return { success: false, error: errorMessage };
          }
        },

        clearError: () => set({ error: null }),

        // Getters
        getUser: () => get().user,
        isUserAuthenticated: () => get().isAuthenticated,
        getUserRole: () => get().user?.role || 'LISTENER',
        isArtist: () => get().user?.role === 'ARTIST',
        isAdmin: () => get().user?.role === 'ADMIN',
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
      }
    ),
    {
      name: 'auth-store',
    }
  )
);

// Selectors for optimized re-renders
export const selectUser = (state) => state.user;
export const selectIsAuthenticated = (state) => state.isAuthenticated;
export const selectIsLoading = (state) => state.isLoading;
export const selectError = (state) => state.error;
export const selectUserRole = (state) => state.user?.role;
export const selectIsArtist = (state) => state.user?.role === 'ARTIST';
export const selectIsAdmin = (state) => state.user?.role === 'ADMIN';