// src/components/TopBar.tsx
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import UserSidebar from './UserSidebar';

interface TopBarProps {
  onChangeScreen?: (screen: 'welcome' | 'rent' | 'buy' | 'sell') => void;
  activeScreen?: 'welcome' | 'rent' | 'buy' | 'sell';
}

export const TopBar = ({ onChangeScreen, activeScreen }: TopBarProps) => {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState<boolean>(() => Boolean(localStorage.getItem('token')));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const update = () => setIsAuth(Boolean(localStorage.getItem('token')));
    window.addEventListener('storage', update);
    window.addEventListener('authChanged', update as EventListener);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('authChanged', update as EventListener);
    };
  }, []);
  return (
    <nav className="w-full h-[80px] flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-md border-b border-gray-100 fixed top-0 left-0 z-50">
      
      {/* --- LEFT SIDE: LOGO + NAVIGATION --- */}
      {/* Saya buat div pembungkus (Wrapper) di sini agar mereka menyatu di kiri */}
      <div className="flex items-center gap-16"> 
        
        {/* 1. LOGO SECTION */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <img src="/metairflow-logo.png" alt="Metairflow" className="h-10 w-auto object-contain" /> 
          {/* Note: Saya ubah h-18 jadi h-10 agar proporsional dengan navbar 80px */}
        </div>

        {/* 2. CENTER NAVIGATION (Desktop Only) */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onChangeScreen ? onChangeScreen('welcome') : navigate('/')}
            className={`${activeScreen === 'welcome' ? 'text-[#03E7AF] font-bold' : 'text-gray-500 font-medium'} text-base hover:text-teal-500 transition-colors`}
          >
            Home
          </button>
          <button
            onClick={() => onChangeScreen ? onChangeScreen('rent') : navigate('/rent')}
            className={`${activeScreen === 'rent' ? 'text-[#03E7AF] font-bold' : 'text-gray-500 font-medium'} text-base hover:text-teal-500 transition-colors`}
          >
            Rent
          </button>
          <button
            onClick={() => onChangeScreen ? onChangeScreen('buy') : navigate('/buy')}
            className={`${activeScreen === 'buy' ? 'text-[#03E7AF] font-bold' : 'text-gray-500 font-medium'} text-base hover:text-teal-500 transition-colors`}
          >
            Buy
          </button>
          <button
            onClick={() => onChangeScreen ? onChangeScreen('sell') : navigate('/sell')}
            className={`${activeScreen === 'sell' ? 'text-[#03E7AF] font-bold' : 'text-gray-500 font-medium'} text-base hover:text-teal-500 transition-colors`}
          >
            Sell
          </button>
        </div>

      </div> 
      {/* --- END LEFT SIDE WRAPPER --- */}


      {/* --- RIGHT SIDE: ACTION BUTTONS (Desktop Only) --- */}
      <div className="hidden md:flex items-center gap-4">
        {isAuth ? (
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="p-3 rounded-full hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        ) : (
          <>
            {/* Tombol Login */}
            <button 
              onClick={() => navigate('/login')}
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:brightness-105 transition-all duration-300"
            >
              <ArrowUpRightIcon className="text-white" />
              Login
            </button>

            {/* Tombol Register */}
            <button 
              onClick={() => navigate('/login')} 
              className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-200 hover:border-gray-300 transition-all duration-300"
            >
              <ArrowUpRightIcon className="text-gray-500 group-hover:text-gray-700" />
              Register
            </button>
          </>
        )}
      </div>

      {/* --- MOBILE MENU BUTTON (Mobile Only) --- */}
      <div className="md:hidden">
        <button
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          onClick={() => {
            if (isAuth) setSidebarOpen(true);
            else navigate('/login');
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      {/* Sidebar instance */}
      <UserSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </nav>
  );
};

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