// src/components/layout/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Library, 
  Plus,
  Heart,
  Music,
  Mic,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useAuthStore, selectUser, selectIsArtist } from '../../store/authStore.js';

const Sidebar = ({ isOpen, isCollapsed, onToggleCollapse, onClose }) => {
  const location = useLocation();
  const user = useAuthStore(selectUser);
  const isArtist = useAuthStore(selectIsArtist);

  const navigationItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Your Library', href: '/library', icon: Library },
  ];

  const libraryItems = [
    { name: 'Liked Songs', href: '/liked', icon: Heart },
    { name: 'Recently Played', href: '/recent', icon: Music },
  ];

  const artistItems = isArtist ? [
    { name: 'Upload', href: '/upload', icon: Plus },
    { name: 'Your Music', href: '/artist/tracks', icon: Mic },
    { name: 'Analytics', href: '/artist/analytics', icon: BarChart3 },
  ] : [];

  const isActive = (href) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  const NavItem = ({ item, className = "" }) => (
    <Link
      to={item.href}
      onClick={onClose}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
        isActive(item.href)
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25'
          : 'text-gray-300 hover:text-white hover:bg-gray-800'
      } ${className}`}
    >
      <item.icon className="w-5 h-5 flex-shrink-0" />
      {!isCollapsed && (
        <span className="font-medium truncate">{item.name}</span>
      )}
    </Link>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:flex flex-col bg-gray-950 border-r border-gray-800  transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-72'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          {!isCollapsed && (
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">ÀLÙJÓ</span>
            </Link>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {/* Main Navigation */}
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>

          {/* Artist Tools */}
          {artistItems.length > 0 && (
            <>
              <div className="pt-6 pb-2">
                {!isCollapsed && (
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                    Artist Tools
                  </h3>
                )}
              </div>
              <div className="space-y-1">
                {artistItems.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </div>
            </>
          )}

          {/* Library */}
          <div className="pt-6 pb-2">
            {!isCollapsed && (
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                Your Library
              </h3>
            )}
          </div>
          <div className="space-y-1">
            {libraryItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>

          {/* Become Artist CTA (for listeners) */}
          {!isArtist && !isCollapsed && (
            <div className="pt-6 mb-4">
              <Link
                to="/become-artist"
                onClick={onClose}
                className="block p-4 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg text-white hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 shadow-lg"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Mic className="w-5 h-5" />
                  <span className="font-semibold">Become an Artist</span>
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  Share your music with the world and grow your fanbase.
                </p>
              </Link>
            </div>
          )}
        </nav>

        {/* User Profile (collapsed state) */}
        {isCollapsed && user && (
          <div className="p-4 border-t border-gray-800">
            <Link
              to="/profile"
              className="flex items-center justify-center p-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">
                  {user.displayName?.charAt(0) || user.email?.charAt(0)}
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Mobile Sidebar */}
      <div className={`lg:hidden fixed inset-y-0 left-0 z-50 w-72 bg-gray-950 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-2" onClick={onClose}>
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
              <Music className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ÀLÙJÓ</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {/* Main Navigation */}
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>

          {/* Artist Tools */}
          {artistItems.length > 0 && (
            <>
              <div className="pt-6 pb-2">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                  Artist Tools
                </h3>
              </div>
              <div className="space-y-1">
                {artistItems.map((item) => (
                  <NavItem key={item.name} item={item} />
                ))}
              </div>
            </>
          )}

          {/* Library */}
          <div className="pt-6 pb-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
              Your Library
            </h3>
          </div>
          <div className="space-y-1">
            {libraryItems.map((item) => (
              <NavItem key={item.name} item={item} />
            ))}
          </div>

          {/* Settings */}
          <div className="pt-6">
            <NavItem item={{ name: 'Settings', href: '/settings', icon: Settings }} />
          </div>

          {/* Become Artist CTA (for listeners) */}
          {!isArtist && (
            <div className="pt-6">
              <Link
                to="/become-artist"
                onClick={onClose}
                className="block p-4 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg text-white hover:from-emerald-700 hover:to-emerald-800 transition-all duration-200 shadow-lg"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Mic className="w-5 h-5" />
                  <span className="font-semibold">Become an Artist</span>
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  Share your music with the world and grow your fanbase.
                </p>
              </Link>
            </div>
          )}
        </nav>

        {/* User Profile */}
        {user && (
          <div className="p-4 border-t border-gray-800">
            <Link
              to="/profile"
              onClick={onClose}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">
                  {user.displayName?.charAt(0) || user.email?.charAt(0)}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.displayName || 'User'}
                </p>
                <p className="text-xs text-gray-400 truncate">
                  {user.email}
                </p>
              </div>
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;