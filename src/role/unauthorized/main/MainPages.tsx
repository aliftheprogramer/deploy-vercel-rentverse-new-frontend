// src/role/unauthorized/main/MainPages.tsx

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../../../features/auth/components/TopBar';
import { FooterCustom } from '../../../features/auth/components/FooterCustom';
import { UserSidebar } from '../../../features/auth/components/UserSidebar'; 

import { WelcomePages } from '../screen/WelcomePages';
import { RentPages } from '../screen/RentPages';
import { BuyPages } from '../screen/BuyPages';
import { SellPages } from '../screen/SellPages';

// --- ICON HELPER ---
const ArrowUpRightIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={`w-4 h-4 ${className}`}
  >
    <path fillRule="evenodd" d="M8.25 3.75H19.5a.75.75 0 01.75.75v11.25a.75.75 0 01-1.5 0V6.31L5.03 20.03a.75.75 0 01-1.06-1.06L17.69 5.25H8.25a.75.75 0 010-1.5z" clipRule="evenodd" />
  </svg>
);


export const MainPages = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState<'welcome' | 'rent' | 'buy' | 'sell'>('welcome');
  const [isAuth, setIsAuth] = useState<boolean>(() => Boolean(localStorage.getItem('token')));
  const [sidebarOpen, setSidebarOpen] = useState(false); // State yang menentukan apakah sidebar terbuka

  // Handler untuk membuka/menutup sidebar
  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev); // Mengganti nilai boolean saat ini (true menjadi false, false menjadi true)
  };

  useEffect(() => {
    const update = () => setIsAuth(Boolean(localStorage.getItem('token')));
    window.addEventListener('storage', update);
    window.addEventListener('authChanged', update as EventListener);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('authChanged', update as EventListener);
    };
  }, []);


  const renderScreen = () => {
    switch (active) {
      case 'rent':
        return <RentPages />;
      case 'buy':
        return <BuyPages />;
      case 'sell':
        return <SellPages />;
      default:
        return <WelcomePages />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans text-gray-900 selection:bg-teal-100 selection:text-teal-900">
      
      {/* Komponen TopBar */}
      <TopBar onChangeScreen={(s) => setActive(s)} activeScreen={active} />
      
      {/* Tombol Menu/Otentikasi yang FIXED di KANAN ATAS */}
      <div className="fixed top-0 right-0 z-[60] h-[80px] flex items-center px-6 md:px-12">
        {isAuth ? (
          // Jika Terotentikasi: Tampilkan Tombol Menu
          <button
            // --- PERUBAHAN UTAMA DI SINI ---
            onClick={toggleSidebar} 
            // --- PERUBAHAN UTAMA DI SINI ---
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
            className="p-3 rounded-full hover:bg-gray-100 text-gray-700 hover:text-teal-500 transition-colors"
          >
            {/* Mengubah ikon menjadi X ketika sidebar terbuka */}
            {sidebarOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            ) : (
                // Ikon Hamburger saat sidebar tertutup
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            )}
          </button>
        ) : (
          // Jika Belum Terotentikasi: Tampilkan Tombol Login/Register
          <div className="flex items-center gap-4">
            {/* Tombol Login */}
            <button 
              onClick={() => navigate('/login')}
              className="group hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:brightness-105 transition-all duration-300"
            >
              <ArrowUpRightIcon className="text-white" />
              Login
            </button>

            {/* Tombol Register (opsional - hanya muncul di desktop) */}
            <button 
              onClick={() => navigate('/login')} 
              className="group hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-200 hover:border-gray-300 transition-all duration-300"
            >
              <ArrowUpRightIcon className="text-gray-500 group-hover:text-gray-700" />
              Register
            </button>
            
            {/* Tombol menu/login mobile (hanya 1 tombol) */}
             <button
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              onClick={() => navigate('/login')} // Arahkan ke Login
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9l-3 3m0 0l-3-3m3 3V2.25" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="pt-8">
        {renderScreen()}
      </div>

      <FooterCustom />
      
      {/* Sidebar instance */}
      {/* Pastikan onClose memanggil setSidebarOpen(false) agar sidebar tertutup */}
      <UserSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
};

export default MainPages;