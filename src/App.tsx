import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Halaman Auth yang baru (sesuaikan path foldermu)
import { AuthPage } from './features/auth/pages/AuthPage';
import { WelcomePages } from './role/unauthorized/pages/WelcomePages';

// Import Pages lainnya
import { DashboardAdmin } from './role/admin/pages/DashboardAdmin'; // Sesuaikan path jika sudah dipindah
import { DashboardOwner } from './role/owner/pages/DashboardOwner';
import { DashboardTenant } from './role/tenant/pages/DashboardTenant';

// Import Guards
import { ProtectedRoute } from './components/ProtectedRoute';
import { PublicRoute } from './components/PublicRoute'; // <--- Import baru

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* --- PUBLIC ROUTE (Hanya untuk yang BELUM Login) --- */}
        <Route element={<PublicRoute />}>
          {/* Halaman welcome di root untuk tampilan awal publik */}
          <Route path="/" element={<WelcomePages />} />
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

        {/* Tangkap URL ngawur (404) -> lempar ke root welcome */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;