export const queryKeys = {
  // Discovery
  discovery: {
    all: ['discovery'],
    trending: () => [...queryKeys.discovery.all, 'trending'],
    editorPicks: () => [...queryKeys.discovery.all, 'editor-picks'],
    newReleases: () => [...queryKeys.discovery.all, 'new-releases'],
    recommended: () => [...queryKeys.discovery.all, 'recommended'],
  },
  
  // Tracks
  tracks: {
    all: ['tracks'],
    list: (filters) => [...queryKeys.tracks.all, 'list', filters],
    detail: (id) => [...queryKeys.tracks.all, 'detail', id],
    lyrics: (id) => [...queryKeys.tracks.all, 'lyrics', id],
    search: (query) => [...queryKeys.tracks.all, 'search', query],
  },
  
  // Artists
  artists: {
    all: ['artists'],
    detail: (id) => [...queryKeys.artists.all, 'detail', id],
    tracks: (id) => [...queryKeys.artists.all, id, 'tracks'],
    albums: (id) => [...queryKeys.artists.all, id, 'albums'],
    following: () => [...queryKeys.artists.all, 'following'],
  },
  
  // Playlists
  playlists: {
    all: ['playlists'],
    detail: (id) => [...queryKeys.playlists.all, 'detail', id],
    user: (userId) => [...queryKeys.playlists.all, 'user', userId],
    my: () => [...queryKeys.playlists.all, 'my'],
  },
  
  // Albums
  albums: {
    all: ['albums'],
    detail: (id) => [...queryKeys.albums.all, 'detail', id],
    tracks: (id) => [...queryKeys.albums.all, id, 'tracks'],
  },
  
  // Analytics
  analytics: {
    all: ['analytics'],
    artist: (id) => [...queryKeys.analytics.all, 'artist', id],
    my: () => [...queryKeys.analytics.all, 'my'],
    track: (id) => [...queryKeys.analytics.all, 'track', id],
  },
  
  // Search
  search: {
    all: ['search'],
    global: (query, filters) => [...queryKeys.search.all, 'global', query, filters],
  },
};