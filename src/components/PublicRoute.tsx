import { Navigate, Outlet, useLocation } from 'react-router-dom';

export const PublicRoute = () => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const location = useLocation();

  // Allow authenticated users to access public pages (like welcome, rent, buy, sell).
  // But if an authenticated user attempts to open auth pages (/login or /register),
  // redirect them to their dashboard instead.
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (token && isAuthPage) {
    if (role === 'admin') return <Navigate to="/" replace />;
    if (role === 'owner') return <Navigate to="/" replace />;
    if (role === 'tenant') return <Navigate to="/" replace />;
    // Default fallback
    return <Navigate to="/" replace />;
  }

  // Otherwise, let the user view public pages regardless of auth state.
  return <Outlet />;
};