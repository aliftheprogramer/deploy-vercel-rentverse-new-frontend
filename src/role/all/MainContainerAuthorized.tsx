import React from 'react';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import { Menu } from 'lucide-react';
import UserSidebar from '../../features/auth/components/UserSidebar';

const MainContainerAuthorized: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const navigate = useNavigate();
  const params = useParams();

  const role = localStorage.getItem('role') || params.role || undefined;
  const userName = localStorage.getItem('userName') || params.username || undefined;

  React.useEffect(() => {
    const onAuth = () => {
      // if token removed, redirect to login
      const token = localStorage.getItem('token');
      if (!token) navigate('/login');
    };
    window.addEventListener('authChanged', onAuth);
    return () => window.removeEventListener('authChanged', onAuth);
  }, [navigate]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', borderBottom: '1px solid #eee' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="/metairflow-logo.png" alt="logo" style={{ height: 32 }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open user menu"
            style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 8 }}
          >
            <Menu />
          </button>
        </div>
      </header>

      <main style={{ flex: 1, padding: 16 }}>
        {/* Render nested route content here (e.g., ProfilePages) */}
        <Outlet />
      </main>

      <UserSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        role={role}
        userProfile={userName ? { name: userName, avatarUrl: '' } : undefined}
      />
    </div>
  );
};

export default MainContainerAuthorized;
// src/role/all/MainContainerAuthorized.tsx