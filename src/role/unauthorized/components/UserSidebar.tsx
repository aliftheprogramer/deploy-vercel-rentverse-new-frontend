import React from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface UserSidebarProps {
  open: boolean;
  onClose: () => void;
  role?: string | null;
}

export const UserSidebar = ({ open, onClose, role }: UserSidebarProps) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = role === 'tenant' ? [
    { label: 'Home', to: '/' },
    { label: 'Profile', to: '/profile' },
    { label: 'Dashboard', to: '/tenant' },
    { label: 'My Listing', to: '/my-listing' },
    { label: 'My Favorite', to: '/favorites' },
    { label: 'My Review', to: '/reviews' },
  ] : [
    { label: 'Home', to: '/' },
    { label: 'Profile', to: '/profile' },
    { label: 'Dashboard', to: role === 'owner' ? '/owner' : '/admin' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Sidebar panel (from LEFT) */}
      <aside className="relative mr-auto w-80 max-w-full bg-white h-full shadow-2xl p-6">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-gray-900">
          <X />
        </button>

        <div className="mt-2">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Menu</h3>
          <nav className="flex flex-col gap-2">
            {items.map((it) => (
              <button
                key={it.to}
                onClick={() => { navigate(it.to); onClose(); }}
                className={`text-left w-full px-3 py-2 rounded-md hover:bg-gray-100 transition-colors text-gray-700 font-medium`}
              >
                {it.label}
              </button>
            ))}
          </nav>

          {/* Logout */}
          <div className="mt-6 border-t border-gray-100 pt-4">
            <button
              onClick={() => {
                localStorage.removeItem('token');
                localStorage.removeItem('role');
                window.dispatchEvent(new Event('authChanged'));
                onClose();
                navigate('/');
              }}
              className="w-full text-left px-3 py-2 rounded-md bg-red-50 text-red-600 font-semibold hover:bg-red-100"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default UserSidebar;
