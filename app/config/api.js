// src/config/api.js
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

export const ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    PASSWORD_RESET: '/auth/password-reset',
  },
  
  // Artists endpoints
  ARTISTS: {
    BASE: '/artists',
    TRACKS: (id) => `/artists/${id}/tracks`,
    ALBUMS: (id) => `/artists/${id}/albums`,
    FOLLOW: (id) => `/artists/${id}/follow`,
  },
  
  // Tracks endpoints
  TRACKS: {
    BASE: '/tracks',
    LIKE: (id) => `/tracks/${id}/like`,
    PLAY: (id) => `/tracks/${id}/play`,
    LYRICS: (id) => `/tracks/${id}/lyrics`,
  },
  
  // Playlists endpoints
  PLAYLISTS: {
    BASE: '/playlists',
    ITEMS: (id) => `/playlists/${id}/items`,
    USER: (userId) => `/playlists/user/${userId}`,
  },
  
  // Albums endpoints
  ALBUMS: {
    BASE: '/albums',
    TRACKS: (id) => `/albums/${id}/tracks`,
  },
  
  // Discovery endpoints
  DISCOVER: {
    EDITOR_PICKS: '/discover/editor-picks',
    TRENDING: '/discover/trending',
    NEW_RELEASES: '/discover/new-releases',
    RECOMMENDED: '/discover/recommended',
  },
  
  // Analytics endpoints
  ANALYTICS: {
    ARTIST: (id) => `/analytics/artist/${id}`,
    ME: '/analytics/me',
    TRACK: (id) => `/analytics/tracks/${id}`,
  },
  
  // Other endpoints
  SEARCH: '/search',
  HEALTH: '/health',
};

