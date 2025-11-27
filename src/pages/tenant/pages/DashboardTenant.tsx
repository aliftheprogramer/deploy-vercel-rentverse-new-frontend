import { Outlet, useNavigate } from 'react-router-dom';

export const DashboardTenant = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('role') || 'User'; // Ambil role untuk display

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* --- SIDEBAR --- */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-[#0DA3F3]">Rentverse</h1>
          <p className="text-xs text-slate-400 mt-1">Dashboard Area</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {/* Menu Dummy Statis */}
          <div className="p-3 bg-slate-800 rounded-lg cursor-pointer hover:bg-slate-700 transition">
            🏠 Overview
          </div>
          <div className="p-3 cursor-pointer hover:bg-slate-800 rounded-lg transition">
            💬 Messages
          </div>
          <div className="p-3 cursor-pointer hover:bg-slate-800 rounded-lg transition">
            ⚙️ Settings
          </div>
        </nav>

        {/* User Profile Kecil di Bawah */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
              style={{ background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' }}
            >
              {userRole.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-medium">{userRole.toUpperCase()}</p>
              <button 
                onClick={handleLogout}
                className="text-xs text-red-400 hover:text-red-300"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header Sederhana */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-gray-800">
             Welcome back, {userRole} 👋
          </h2>
          <div className="w-8 h-8 bg-gray-200 rounded-full"></div> 
        </header>

        {/* Konten Halaman Berubah di sini */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};