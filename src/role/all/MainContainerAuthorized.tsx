import React from 'react';
import { Outlet, useNavigate, useParams } from 'react-router-dom';
import UserSidebar from '../../features/auth/components/UserSidebar';

const MainContainerAuthorized: React.FC = () => {
  // Sidebar always visible in authorized container
  const sidebarOpen = true;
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'row' }}>
      {/* Left persistent sidebar column */}
      <div style={{ width: 300, flex: '0 0 300px' }}>
        <UserSidebar
          open={sidebarOpen}
          onClose={() => { /* no-op for persistent */ }}
          role={role}
          userProfile={userName ? { name: userName, avatarUrl: '' } : undefined}
          position="left"
          persistent
        />
      </div>

      {/* Right content column */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#EEEEEE' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '12px 18px' }}>
          {/* header intentionally minimal; logo removed as requested. border removed to avoid top line above content */}
        </header>

        <main style={{ flex: 1, padding: 16 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainContainerAuthorized;
// src/role/all/MainContainerAuthorized.tsx