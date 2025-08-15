// src/root.jsx
import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/queryClient.js';
import { useAuthStore } from './store/authStore.js';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import Sidebar from './components/layout/Sidebar.jsx';
import TopBar from './components/layout/TopBar.jsx';
import Player from './components/player/Player.jsx';
import { usePlayerStore, selectCurrentTrack } from './store/playerStore.js';
import "./app.css";

export const links = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export default function RootLayout() {
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const currentTrack = usePlayerStore(selectCurrentTrack);

  // Uncomment this if you want to redirect unauthenticated users
  // if (!isAuthenticated) {
  //   return <Navigate to="/auth/login" replace />;
  // }

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (token && !isAuthenticated) {
      fetchCurrentUser();
    }
  }, [fetchCurrentUser, isAuthenticated]);

  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false); // Close mobile sidebar on desktop
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <Meta />
          <Links />
        </head>
        <body className="min-h-screen bg-gray-900">
          <ErrorBoundary>
            {/* Mobile overlay */}
            {sidebarOpen && (
              <div 
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                onClick={() => setSidebarOpen(false)}
              />
            )}

            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              {isAuthenticated && (
                <Sidebar 
                  isOpen={sidebarOpen}
                  isCollapsed={sidebarCollapsed}
                  onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
                  onClose={() => setSidebarOpen(false)}
                />
              )}

              {/* Main content area */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top bar */}
                {isAuthenticated && (
                  <TopBar onMenuClick={() => setSidebarOpen(true)} />
                )}

                {/* Page content */}
                <main className={`flex-1 overflow-auto ${currentTrack ? 'pb-24' : 'pb-4'} transition-all duration-300`}>
                  <div className="container mx-auto px-4 py-6 max-w-7xl">
                    <Outlet />
                  </div>
                </main>
              </div>
            </div>

            {/* Bottom player */}
            {currentTrack && (
              <div className="fixed bottom-0 left-0 right-0 z-30">
                <Player />
              </div>
            )}
          </ErrorBoundary>
          <ScrollRestoration />
          <Scripts />
        </body>
      </html>
    </QueryClientProvider>
  );
}