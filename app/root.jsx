import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './config/queryClient.js';
import { useAuthStore } from './store/authStore.js';
import ErrorBoundary from './components/common/ErrorBoundary.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Player from './components/player/Player.jsx';
import "./app.css"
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

  // Initialize auth state on app start
  useEffect(() => {
    // Move token declaration outside the if block
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null;

    if (token && !isAuthenticated) {
      fetchCurrentUser();
    }
  }, [fetchCurrentUser, isAuthenticated]);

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
            {/* <Navbar /> */}
            <AppLayout>
              <Outlet />
            </AppLayout>
            <Player />
            {/* <Footer /> */}
          </ErrorBoundary>
          <ScrollRestoration />
          <Scripts />
          {/* {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />} */}
        </body>
      </html>
    </QueryClientProvider>
  );
}