// src/features/auth/pages/AuthPage.tsx
import { useState } from 'react';
import { RegisterForm } from '../components/RegisterForm';
import { LoginForm } from '../components/LoginForm';

export const AuthPage = () => {
  const [view, setView] = useState<'login' | 'register'>('register');

  return (
    <div className="flex min-h-screen w-full">
      {/* --- SISI KIRI (GAMBAR) --- */}
      {/* Hidden di mobile, muncul di layar md ke atas */}
      <div className="hidden md:flex w-1/2 relative bg-gray-100 items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img 
          src="/auth_background.png" // Mengambil dari folder public
          alt="Rentverse Home" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* OveNowrlay Text */}
        <div className="absolute inset-0 bg-white/60" /> {/* Sedikit putih supaya teks hitam terbaca */}
        <div className="relative z-10 text-center px-10 max-w-2xl flex flex-col items-center justify-center h-full">
          <h1 className="text-6xl font-bold text-gray-900 mb-4 whitespace-nowrap">
            Welcome to Rentverse
          </h1>
          <p className="text-gray-900 text-lg font-medium">
            Realize your dream home. We craft spaces that are functional, 
            inspiring joy, tranquility, and connection.
          </p>
        </div>
      </div>

      {/* --- SISI KANAN (FORM) --- */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto">
        {/* Logic pindah form */}
        {view === 'login' ? (
          <LoginForm onSwitchMode={() => setView('register')} />
        ) : (
          <RegisterForm onSwitchMode={() => setView('login')} />
        )}
      </div>
    </div>
  );
};