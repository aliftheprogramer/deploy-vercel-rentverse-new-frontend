import { Navigate, Outlet } from 'react-router-dom';


interface ProtectedRouteProps {
  allowedRoles: string[]; 
}

export const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  // 1. Ambil data dari storage
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};