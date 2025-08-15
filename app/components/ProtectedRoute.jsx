// src/components/ProtectedRoute.jsx
import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore, selectIsAuthenticated, selectIsLoading, selectUserRole } from '../store/authStore.js';

const ProtectedRoute = ({ 
  children, 
  requiredRole = null, 
  fallback = null 
}) => {
  const location = useLocation();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const isLoading = useAuthStore(selectIsLoading);
  const userRole = useAuthStore(selectUserRole);
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);

  // Fetch user data on mount if we have a token but no user data
  useEffect(() => {
    
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;
    if (token && !isAuthenticated && !isLoading) {
      fetchCurrentUser();
    }
  }, [fetchCurrentUser, isAuthenticated, isLoading]);

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/login" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Check role requirements
  if (requiredRole && userRole !== requiredRole) {
    // If fallback component provided, render it
    if (fallback) {
      return fallback;
    }
    
    // Default fallback: redirect or show unauthorized message
    if (requiredRole === 'ARTIST' && userRole === 'LISTENER') {
      return (
        <Navigate 
          to="/become-artist" 
          state={{ from: location }} 
          replace 
        />
      );
    }
    
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-400 mb-6">
            You don't have permission to access this page.
          </p>
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;