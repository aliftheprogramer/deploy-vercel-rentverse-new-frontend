// src/components/TopBar.tsx
import { useNavigate } from 'react-router-dom';
// Hapus semua impor yang tidak diperlukan
// import { useEffect, useState } from 'react'; 
// import UserSidebar from './UserSidebar'; // Hapus impor sidebar

interface TopBarProps {
  onChangeScreen?: (screen: 'welcome' | 'rent' | 'buy' | 'sell') => void;
  activeScreen?: 'welcome' | 'rent' | 'buy' | 'sell';
}

export const TopBar = ({ onChangeScreen, activeScreen }: TopBarProps) => {
  const navigate = useNavigate();
  // isAuth, sidebarOpen, dan useEffect terkait di HAPUS dari sini

  return (
    <nav className="w-full h-[80px] flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-md border-b border-gray-100 fixed top-0 left-0 z-50">
      
      {/* --- LEFT SIDE: LOGO + NAVIGATION --- */}
      <div className="flex items-center gap-16"> 
        
        {/* 1. LOGO SECTION */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <img src="/metairflow-logo.png" alt="Metairflow" className="h-10 w-auto object-contain" /> 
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


      {/* --- RIGHT SIDE: Placeholder agar TopBar tetap memiliki layout justify-between --- */}
      {/* Ini penting agar logo dan navigasi tidak melebar penuh */}
      <div className="hidden md:flex items-center gap-4">
        {/* Tambahkan div kosong sebagai placeholder di sini */}
        <div className="w-[100px] h-1" /> 
      </div>

      {/* --- MOBILE MENU BUTTON (Mobile Only) --- */}
      {/* Hapus semua logika otentikasi/menu mobile dari sini. */}
      <div className="md:hidden">
        {/* Hapus tombol menu/login mobile dari TopBar, akan dipindahkan ke MainPages */}
      </div>

      {/* Hapus instance Sidebar */}
    </nav>
  );
};
