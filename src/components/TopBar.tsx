// src/components/TopBar.tsx
import { useNavigate, Link } from 'react-router-dom';

export const TopBar = () => {
  const navigate = useNavigate();

  return (
    <nav className="w-full h-[80px] flex items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-md border-b border-gray-100 fixed top-0 left-0 z-50">
      
      {/* --- LOGO SECTION --- */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        {/* Icon Logo Sederhana (Mirip Geometris di gambar) */}
        <div className="w-8 h-8 bg-gradient-to-tr from-teal-500 to-cyan-400 rounded-lg transform rotate-45 flex items-center justify-center shadow-lg">
          <div className="w-3 h-3 bg-white rounded-full" />
        </div>
        <span className="text-xl font-extrabold tracking-wider text-slate-800">
          RENTVERSE
        </span>
      </div>

      {/* --- CENTER NAVIGATION (Desktop Only) --- */}
      <div className="hidden md:flex items-center gap-8">
        <Link 
          to="/" 
          className="text-teal-500 font-bold text-sm hover:text-teal-600 transition-colors"
        >
          Home
        </Link>
        <Link 
          to="/property" 
          className="text-gray-500 font-medium text-sm hover:text-teal-500 transition-colors"
        >
          Property
        </Link>
        <Link 
          to="/contact" 
          className="text-gray-500 font-medium text-sm hover:text-teal-500 transition-colors"
        >
          Contact
        </Link>
      </div>

      {/* --- RIGHT ACTION BUTTONS (Desktop Only) --- */}
      <div className="hidden md:flex items-center gap-4">
        {/* Tombol Login (Gradient Cyan) */}
        <button 
          onClick={() => navigate('/login')}
          className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-teal-400 to-cyan-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:brightness-105 transition-all duration-300"
        >
          <ArrowUpRightIcon className="text-white" />
          Login
        </button>

        {/* Tombol Register (Gray/Transparent) */}
        <button 
          onClick={() => navigate('/login')} // Di AuthPage nanti bisa toggle ke Register
          className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-200 hover:border-gray-300 transition-all duration-300"
        >
          <ArrowUpRightIcon className="text-gray-500 group-hover:text-gray-700" />
          Register
        </button>
      </div>

      {/* --- MOBILE MENU BUTTON (Mobile Only) --- */}
      <div className="md:hidden">
        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

// --- ICON HELPER (Arrow Serong Kanan Atas) ---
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