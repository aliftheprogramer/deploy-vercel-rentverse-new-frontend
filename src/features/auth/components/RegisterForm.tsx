// src/features/auth/components/RegisterForm.tsx
import { useState } from 'react';
import { TextField } from './TextField';

interface RegisterFormProps {
  onSwitchMode: () => void; // Fungsi untuk pindah ke Login
}

export const RegisterForm = ({ onSwitchMode }: RegisterFormProps) => {
  const [role, setRole] = useState<'tenant' | 'owner'>('tenant');

  return (
    <form className="flex flex-col gap-5 w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">Register Now</h2>

      {/* Input Nama & Email */}
      <TextField label="Fullname" placeholder="Budi Siregar" type="text" />
      <TextField label="Email" placeholder="budi.siregar@gmail.com" type="email" />

      {/* Role Selection (Custom UI sesuai gambar) */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">Role</label>
        <div className="flex gap-4">
          
          {/* Opsi Tenant */}
          <div 
            onClick={() => setRole('tenant')}
            className={`flex-1 flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${
              role === 'tenant' ? 'border-teal-400 bg-teal-50' : 'border-gray-200'
            }`}
          >
            <span className="text-sm font-medium text-gray-700">Tenant</span>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              role === 'tenant' ? 'border-teal-500' : 'border-gray-300'
            }`}>
              {role === 'tenant' && <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />}
            </div>
          </div>

          {/* Opsi Property Owner */}
          <div 
            onClick={() => setRole('owner')}
            className={`flex-1 flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all ${
              role === 'owner' ? 'border-teal-400 bg-teal-50' : 'border-gray-200'
            }`}
          >
            <span className="text-sm font-medium text-gray-700">Property Owner</span>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              role === 'owner' ? 'border-teal-500' : 'border-gray-300'
            }`}>
              {role === 'owner' && <div className="w-2.5 h-2.5 rounded-full bg-teal-500" />}
            </div>
          </div>

        </div>
        <p className="text-xs text-gray-400 mt-1">
          *Choose this if you are looking to search for and book an apartment
        </p>
      </div>

      {/* Input Password */}
      <TextField label="Password" placeholder="*****************" isPassword />
      <TextField label="Confirm Password" placeholder="*****************" isPassword />

      {/* Checkbox Terms */}
      <div className="flex items-start gap-2 mt-2">
        <input type="checkbox" className="mt-1 w-4 h-4 text-teal-500 rounded focus:ring-teal-500" />
        <p className="text-xs text-gray-500">
          By registering, I agree to <span className="text-teal-500 font-bold cursor-pointer">Rentverse Terms & Conditions and Privacy Policy</span>
        </p>
      </div>

      {/* Tombol Next */}
      <button className="w-full bg-teal-400 hover:bg-teal-500 text-white font-bold py-3 rounded-full transition-colors mt-2">
        Next
      </button>

      {/* Footer Link ke Login */}
      <p className="text-center text-sm text-gray-400 mt-4">
        Already have a Rentverse account?{' '}
        <span 
          onClick={onSwitchMode}
          className="text-teal-500 font-bold cursor-pointer hover:underline"
        >
          Sign in
        </span>
      </p>
    </form>
  );
};