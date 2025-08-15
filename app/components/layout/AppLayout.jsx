// src/components/layout/AppLayout.jsx
import { useState, useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import Player from '../player/Player.jsx';
import { usePlayerStore, selectCurrentTrack } from '../../store/playerStore.js';
import { useAuthStore } from '../../store/authStore.js';

const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const currentTrack = usePlayerStore(selectCurrentTrack);

  // const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  
  // if (!isAuthenticated) {
  //   return <Navigate to="/auth/login" replace />;
  // }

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
    <div className="h-screen bg-gray-900 flex flex-col overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          isOpen={sidebarOpen}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main content area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          <TopBar onMenuClick={() => setSidebarOpen(true)} />

          {/* Page content */}
          <main className={`flex-1 overflow-auto ${
            currentTrack ? 'pb-24' : 'pb-4'
          } transition-all duration-300`}>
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
    </div>
  );
};

export default AppLayout;