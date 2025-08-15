import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  
  // Discovery
  route("discover", "routes/discover.jsx"),
  // route("discover/trending", "routes/discover.jsx?tab=trending"),
  // route("discover/new-releases", "routes/discover.jsx?tab=new-releases"),
  // route("discover/recommended", "routes/discover.jsx?tab=recommended"),

  // // Content routes
  route("artist/:id", "routes/artist.jsx"),
  // route("artist/:id/tracks", "routes/artist.jsx?tab=tracks"),
  // route("artist/:id/albums", "routes/artist.jsx?tab=albums"),
  // route("album/:id", "routes/album.jsx"),
  // route("track/:id", "routes/track.jsx"),
  // route("search", "routes/search.jsx"),

  // // Auth routes
  route("auth/login", "routes/_auth/login.jsx"),
  route("auth/register", "routes/_auth/register.jsx"),
  // route("auth/forgot-password", "routes/_auth/forgot-password.jsx"),
  // route("auth/reset-password", "routes/_auth/reset-password.jsx"),

  // // Protected user routes
  // route("library", "routes/_protected/library.jsx"),
  // route("library/tracks", "routes/_protected/library.jsx?tab=tracks"),
  // route("library/playlists", "routes/_protected/library.jsx?tab=playlists"),
  // route("library/albums", "routes/_protected/library.jsx?tab=albums"),
  // route("library/artists", "routes/_protected/library.jsx?tab=artists"),
  // route("profile", "routes/_protected/profile.jsx"),
  // route("settings", "routes/_protected/settings.jsx"),
  // route("playlist/:id", "routes/_protected/playlist.jsx"),

  // // Artist-specific routes
  route("upload", "routes/_artist/upload.jsx"),
  // route("upload/track", "routes/_artist/upload.jsx?type=track"),
  // route("upload/album", "routes/_artist/upload.jsx?type=album"),
  route("analytics", "routes/_artist/analytics.jsx"),
  // route("analytics/tracks", "routes/_artist/analytics.jsx?tab=tracks"),
  // route("analytics/listeners", "routes/_artist/analytics.jsx?tab=listeners"),

  // // System routes
  // route("health", "routes/health.jsx"),

  // // Catch-all 404
  // route("*", "routes/not-found.jsx"),
] satisfies RouteConfig;