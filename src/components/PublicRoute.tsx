import { Navigate, Outlet } from 'react-router-dom';

export const PublicRoute = () => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // Jika punya token, kita arahkan langsung ke dashboard yang sesuai
  if (token) {
    if (role === 'admin') return <Navigate to="/admin" replace />;
    if (role === 'owner') return <Navigate to="/owner" replace />;
    if (role === 'tenant') return <Navigate to="/tenant" replace />;
    // Default fallback
    return <Navigate to="/" replace />;
  }

  // Jika TIDAK punya token, silakan akses halaman Login/Register
  return <Outlet />;
};