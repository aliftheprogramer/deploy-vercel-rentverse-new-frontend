// src/features/auth/components/UserSidebar.tsx

import React from 'react';
import dummy from '../../data/DummyAuthToken.json';
import { LayoutDashboard, Home, List, Heart, Star, LogOut, Clock, Bell, PlusSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserSidebarProps {
  open: boolean;
  onClose: () => void;
  role?: string | null; 
  userProfile?: { name: string; avatarUrl: string } | null;
  position?: 'left' | 'right';
  persistent?: boolean; // when true, render as a persistent left column (no overlay)
}

export const UserSidebar = ({ open, onClose, role, userProfile, position = 'right', persistent = false }: UserSidebarProps) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Only attach escape listener for non-persistent (overlay) mode when open
    if (persistent) return;
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, persistent]);

  if (!open) return null;

  // Nama pengguna diambil dari props, atau dari localStorage jika tersedia
  const userName = userProfile?.name || localStorage.getItem('userName') || "Budi Singer";
  // Pastikan role digunakan dari prop jika tersedia, jika tidak coba dari localStorage
  // Jika masih kosong, coba cari role di seed `DummyAuthToken.json` berdasarkan fullname atau email
  const seedUsers = (dummy as { users?: { email?: string; fullname?: string; role?: string }[] }).users || [];
  const deriveRoleFromSeed = (nameOrEmail?: string) => {
    if (!nameOrEmail) return undefined;
    const needle = nameOrEmail.toLowerCase();
    const found = seedUsers.find(u => (u.fullname || '').toLowerCase() === needle || (u.email || '').toLowerCase() === needle);
    return found?.role;
  };

  const currentRole = role || localStorage.getItem('role') || deriveRoleFromSeed(userProfile?.name || localStorage.getItem('userName') || undefined) || '';
  // Avatar hardcoded - ganti dengan gambar avatar yang sesuai
  const avatarUrl = userProfile?.avatarUrl || "https://randomuser.me/api/portraits/men/1.jpg"; 

  // Build role-specific menu items
  let sidebarItems: { label: string; to: string; Icon: React.ElementType }[] = [];

  // prefix non-main routes with role (e.g. /tenant/my-listing)
  const rolePrefix = currentRole ? `/${currentRole}` : '';

  if (currentRole === 'tenant') {
    sidebarItems = [
      { label: 'Home', to: '/', Icon: Home },
      { label: 'My Listings', to: `${rolePrefix}/my-listing`, Icon: List },
      { label: 'My Favorite', to: `${rolePrefix}/favorites`, Icon: Heart },
      { label: 'My Reviews', to: `${rolePrefix}/reviews`, Icon: Star },
      { label: 'History', to: `${rolePrefix}/history`, Icon: Clock },
      { label: 'Notification', to: `${rolePrefix}/notifications`, Icon: Bell },
    ];
  } else if (currentRole === 'owner') {
    sidebarItems = [
      { label: 'Main', to: '/', Icon: Home },
      { label: 'Dashboard', to: `${rolePrefix}/dashboard`, Icon: LayoutDashboard },
      { label: 'Add Property', to: `${rolePrefix}/add-property`, Icon: PlusSquare },
      { label: 'History', to: `${rolePrefix}/history`, Icon: Clock },
      { label: 'Notification', to: `${rolePrefix}/notifications`, Icon: Bell },
    ];
  } else {
    // admin or fallback
    sidebarItems = [
      { label: 'Main', to: '/', Icon: Home },
      { label: 'Dashboard', to: `${rolePrefix}/dashboard`, Icon: LayoutDashboard },
      { label: 'History', to: `${rolePrefix}/history`, Icon: Clock },
      { label: 'Notification', to: `${rolePrefix}/notifications`, Icon: Bell },
    ];
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.dispatchEvent(new Event('authChanged'));
    onClose();
    navigate('/');
  };

  const MenuItem = ({ label, to, Icon }: { label: string; to: string; Icon: React.ElementType }) => (
    <button 
      style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px' }} 
      onClick={() => { navigate(to); onClose(); }}
    >
      <Icon size={20} style={{ color: '#4a4a4a' }} />
      {label}
    </button>
  );

  return (
    <>
      {/* Overlay - only for non-persistent (overlay) mode */}
      {!persistent && (
        <div 
          onClick={onClose} 
          style={{ 
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40 
          }} 
        />
      )}

      {/* Sidebar panel (dari KANAN) */}
      <aside 
        style={{ 
          position: persistent ? 'relative' : 'fixed',
          top: 0,
          bottom: 0,
          width: '300px', 
          /* when persistent, match parent's height instead of forcing viewport height */
          height: persistent ? '100%' : undefined,
          backgroundColor: 'white', zIndex: 50, 
          boxShadow: position === 'left' ? '2px 0 5px rgba(0,0,0,0.1)' : '-2px 0 5px rgba(0,0,0,0.1)',
          left: position === 'left' ? 0 : undefined,
          right: position === 'right' ? 0 : undefined,
          overflow: 'hidden' /* keep logout visible; make inner nav scroll */
        }}
      >
        <div style={{ padding: '20px', height: '100%', display: 'flex', flexDirection: 'column' }}>
          
          {/* Header dengan Logo - Tombol Tutup (X) DIHAPUS */}
          <div style={{ display: 'flex', justifyContent: 'flex-start', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ width: '150px' }}>
              <img src="/metairflow-logo.png" alt="Metairflow" style={{ maxWidth: '100%' }} />
            </div>
            {/* Tombol X (Tutup) telah Dihapus dari sini */}
          </div>

          {/* Bagian Profil Pengguna (nama diambil dari user yang login) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '10px 0', borderBottom: '1px solid #eee', marginBottom: '15px' }}>
            <button
              onClick={() => {
                const prefix = currentRole ? `/${currentRole}` : '';
                const encoded = encodeURIComponent(userName || '');
                navigate(`${prefix}/${encoded}`);
                onClose();
              }}
              style={{ border: 'none', background: 'transparent', padding: 0, display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            >
              <img 
                src={avatarUrl} 
                alt={userName} 
                style={{ width: '32px', height: '32px', borderRadius: '50%' }}
              />
              <span style={{ fontWeight: '600', fontSize: '16px', color: '#111' }}>{userName}</span>
            </button>
          </div>

          {/* Menu Items */}
          <nav style={{ flexGrow: 1, overflow: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              {sidebarItems.map((it) => (
                <MenuItem key={it.to} {...it} />
              ))}
            </div>
          </nav>

          {/* Logout Button fixed at bottom of panel container */}
          <div style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid #f0f0f0' }}>
            <div style={{ padding: '10px' }}>
              <button
                onClick={handleLogout}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '10px', width: '100%', 
                  padding: '12px 14px', color: 'red', fontWeight: '700', 
                  backgroundColor: 'transparent', borderRadius: 8, border: '1px solid rgba(255,0,0,0.06)', cursor: 'pointer' 
                }}
              >
                <LogOut size={18} style={{ color: 'red' }} />
                <span style={{ marginLeft: 4 }}>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default UserSidebar;