import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Halaman Auth yang baru (sesuaikan path foldermu)
import { AuthPage } from './features/auth/pages/AuthPage';

// Import Pages lainnya
import { DashboardAdmin } from './pages/admin/pages/DashboardAdmin'; // Sesuaikan path jika sudah dipindah
import { DashboardOwner } from './pages/owner/pages/DashboardOwner';
import { DashboardTenant } from './pages/tenant/pages/DashboardTenant';

// Import Guards
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicRoute } from './components/PublicRoute'; // <--- Import baru

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* --- PUBLIC ROUTE (Hanya untuk yang BELUM Login) --- */}
        <Route element={<PublicRoute />}>
          {/* Kalau buka /login, akan muncul AuthPage (Login/Register gabung) */}
          <Route path="/login" element={<AuthPage />} />
        </Route>
        {/* ZONE ADMIN */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<DashboardAdmin />} />
        </Route>

        {/* ZONE OWNER */}
        <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
          <Route path="/owner" element={<DashboardOwner />} />
        </Route>

        {/* ZONE TENANT */}
        <Route element={<ProtectedRoute allowedRoles={['tenant']} />}>
          <Route path="/tenant" element={<DashboardTenant />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Tangkap URL ngawur (404) -> lempar ke login */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;