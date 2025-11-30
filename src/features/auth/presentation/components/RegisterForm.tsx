// src/features/auth/components/RegisterForm.tsx
import { useState } from 'react';
import { TextField } from './TextField';
import { mockAuth } from '../../data/api/mockAuth';
import { useNavigate } from 'react-router-dom';

interface RegisterFormProps {
  onSwitchMode: () => void; // Fungsi untuk pindah ke Login
}

export const RegisterForm = ({ onSwitchMode }: RegisterFormProps) => {
  const [role, setRole] = useState<'tenant' | 'owner'>('tenant');
  const [agreed, setAgreed] = useState(false); // State untuk checkbox custom
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const fullname = String(fd.get('fullname') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    try {
      const res = await mockAuth.register({ email, password, role, fullname });
      localStorage.setItem('token', res.token);
      localStorage.setItem('role', String(res.role));
      // persist fullname for sidebar display
      const returnedFullname = (res as { fullname?: string }).fullname;
      if (returnedFullname) {
        localStorage.setItem('userName', String(returnedFullname));
      }
      // notify other components in this tab about auth change
      window.dispatchEvent(new Event('authChanged'));
      navigate('/');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      alert(message || 'Register failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">Register Now</h2>

      {/* Input Nama & Email */}
      <TextField name="fullname" label="Fullname" placeholder="Budi Siregar" type="text" />
      <TextField name="email" label="Email" placeholder="budi.siregar@gmail.com" type="email" />

      {/* --- Role Selection (Bullet Full Fill) --- */}
{/* --- Role Selection (Solid Full Color Bullet) --- */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">Role</label>
        <div className="flex gap-4">
          
          {/* Opsi Tenant */}
          <div 
            onClick={() => setRole('tenant')}
            className={`flex-1 flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
              role === 'tenant' ? 'border-[#0DA3F3] bg-[#EAF9FB]' : 'border-[#E5E5E5] bg-white'
            }`}
          >
            <span className="text-sm font-medium text-gray-700">Tenant</span>
            
            {/* Custom Bullet: Lingkaran Solid */}
              <div
                className={`w-5 h-5 rounded-full border transition-all duration-200 ${
                  role === 'tenant' ? 'border-transparent' : 'bg-white border-[#E5E5E5]'
                }`}
                style={role === 'tenant' ? { background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' } : undefined}
              >
               {/* SAYA KOSONGKAN BAGIAN INI (Dulu ada div titik putih) */}
            </div>
          </div>

          {/* Opsi Property Owner */}
          <div 
            onClick={() => setRole('owner')}
            className={`flex-1 flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
              role === 'owner' ? 'border-[#0DA3F3] bg-[#EAF9FB]' : 'border-[#E5E5E5] bg-white'
            }`}
          >
            <span className="text-sm font-medium text-gray-700">Property Owner</span>
            
            {/* Custom Bullet: Lingkaran Solid */}
              <div
                className={`w-5 h-5 rounded-full border transition-all duration-200 ${
                  role === 'owner' ? 'border-transparent' : 'bg-white border-[#E5E5E5]'
                }`}
                style={role === 'owner' ? { background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' } : undefined}
              >
               {/* SAYA KOSONGKAN BAGIAN INI JUGA */}
            </div>
          </div>

        </div>
        <p className="text-xs text-gray-400 mt-1">
          *Choose this if you are looking to search for and book an apartment
        </p>
      </div>
      {/* Input Password */}
      <TextField name="password" label="Password" placeholder="*****************" isPassword />
      <TextField name="confirmPassword" label="Confirm Password" placeholder="*****************" isPassword />

      {/* --- Checkbox Terms (Custom Full Fill) --- */}
      <div className="flex items-start gap-3 mt-2">
        <div className="relative flex items-center mt-0.5">
          <input
            id="terms"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="peer sr-only" // Sembunyikan checkbox asli
          />
          
          {/* Kotak Custom */}
          <label
            htmlFor="terms"
            className={`w-5 h-5 border rounded cursor-pointer flex items-center justify-center transition-all duration-200 ${agreed ? 'border-transparent' : 'bg-white border-[#E5E5E5]'}`}
            style={agreed ? { background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' } : undefined}
          >
            {/* Icon Centang Putih */}
            <svg 
              className={`w-3.5 h-3.5 text-white transition-transform duration-200 ${agreed ? 'scale-100' : 'scale-0'}`} 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth="3"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </label>
        </div>

        <label htmlFor="terms" className="text-xs text-gray-500 cursor-pointer select-none">
          By registering, I agree to <span className="text-[#0DA3F3] font-bold hover:underline">Rentverse Terms & Conditions and Privacy Policy</span>
        </label>
      </div>

      {/* Tombol Next */}
      <button
        type="submit"
        className="w-full hover:opacity-90 text-white font-bold py-3 rounded-full transition-colors mt-2"
        style={{ background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' }}
      >
        Next
      </button>

      {/* Footer Link ke Login */}
      <p className="text-center text-sm text-gray-400 mt-4">
        Already have a Rentverse account?{' '}
        <span 
          onClick={onSwitchMode}
          className="text-[#0DA3F3] font-bold cursor-pointer hover:underline"
        >
          Sign in
        </span>
      </p>
    </form>
  );
};