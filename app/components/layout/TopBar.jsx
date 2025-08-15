// src/components/layout/TopBar.jsx
import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  User,
  Settings,
  LogOut,
  Bell
} from 'lucide-react';
import { useAuthStore, selectUser } from '../../store/authStore.js';
import { useSearch } from '../../hooks/api/useSearch.js';

const TopBar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const user = useAuthStore(selectUser);
  const logout = useAuthStore((state) => state.logout);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);
  
  const { query, setQuery, results, isLoading, isSearching } = useSearch();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search result click
  const handleSearchResultClick = (type, item) => {
    setQuery('');
    setShowSearchResults(false);
    
    switch (type) {
      case 'track':
        navigate(`/track/${item.id}`);
        break;
      case 'artist':
        navigate(`/artist/${item.id}`);
        break;
      case 'album':
        navigate(`/album/${item.id}`);
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-gray-900/50 backdrop-blur-md border-b border-gray-800 sticky top-0 z-20">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left section - Mobile menu & Navigation */}
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Navigation arrows (desktop) */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate(1)}
              className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center - Search Bar */}
        <div className="flex-1 max-w-lg mx-4 relative" ref={searchRef}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => query && setShowSearchResults(true)}
              placeholder="Search for songs, artists, albums..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>

          {/* Search Results Dropdown */}
          {showSearchResults && query && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl max-h-96 overflow-y-auto z-50">
              {isLoading ? (
                <div className="p-4 text-center text-gray-400">
                  <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="mt-2">Searching...</p>
                </div>
              ) : results ? (
                <div className="py-2">
                  {/* Tracks */}
                  {results.tracks?.length > 0 && (
                    <div className="mb-4">
                      <h3 className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Tracks</h3>
                      {results.tracks.slice(0, 3).map((track) => (
                        <button
                          key={track.id}
                          onClick={() => handleSearchResultClick('track', track)}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 text-left transition-colors"
                        >
                          <div className="w-10 h-10 bg-gray-700 rounded flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{track.title}</p>
                            <p className="text-xs text-gray-400 truncate">{track.artist?.stageName}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Artists */}
                  {results.artists?.length > 0 && (
                    <div className="mb-4">
                      <h3 className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Artists</h3>
                      {results.artists.slice(0, 3).map((artist) => (
                        <button
                          key={artist.id}
                          onClick={() => handleSearchResultClick('artist', artist)}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 text-left transition-colors"
                        >
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-bold text-white">
                              {artist.stageName?.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{artist.stageName}</p>
                            <p className="text-xs text-gray-400">Artist</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Albums */}
                  {results.albums?.length > 0 && (
                    <div>
                      <h3 className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Albums</h3>
                      {results.albums.slice(0, 3).map((album) => (
                        <button
                          key={album.id}
                          onClick={() => handleSearchResultClick('album', album)}
                          className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 text-left transition-colors"
                        >
                          <div className="w-10 h-10 bg-gray-700 rounded flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{album.title}</p>
                            <p className="text-xs text-gray-400 truncate">{album.artist?.stageName}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* No results */}
                  {(!results.tracks?.length && !results.artists?.length && !results.albums?.length) && (
                    <div className="p-4 text-center text-gray-400">
                      <p>No results found for "{query}"</p>
                    </div>
                  )}

                  {/* View all results link */}
                  {(results.tracks?.length > 0 || results.artists?.length > 0 || results.albums?.length > 0) && (
                    <div className="border-t border-gray-700 mt-2 pt-2">
                      <Link
                        to={`/search?q=${encodeURIComponent(query)}`}
                        onClick={() => {
                          setShowSearchResults(false);
                          setQuery('');
                        }}
                        className="block px-4 py-2 text-sm text-emerald-500 hover:text-emerald-400 hover:bg-gray-700 transition-colors"
                      >
                        View all results for "{query}"
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-400">
                  <p>Start typing to search...</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right section - User menu */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            {/* Notification badge */}
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">
                  {user?.displayName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                </span>
              </div>
              <span className="hidden sm:block text-sm font-medium text-white">
                {user?.displayName || 'User'}
              </span>
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <div className="absolute top-full right-0 mt-2 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl overflow-hidden z-50">
                <div className="p-4 border-b border-gray-700">
                  <p className="text-sm font-medium text-white truncate">
                    {user?.displayName || 'User'}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {user?.email}
                  </p>
                  {user?.role && (
                    <span className="inline-block mt-1 px-2 py-1 bg-emerald-600 text-xs font-medium text-white rounded">
                      {user.role}
                    </span>
                  )}
                </div>

                <div className="py-2">
                  <Link
                    to="/profile"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                </div>

                <div className="border-t border-gray-700 py-2">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-700 transition-colors w-full text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;