// src/features/auth/components/LoginForm.tsx
import { TextField } from './TextField';

interface LoginFormProps {
  onSwitchMode: () => void;
}

export const LoginForm = ({ onSwitchMode }: LoginFormProps) => {
  return (
    <form className="flex flex-col gap-5 w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Welcome Back</h2>

      <TextField label="Email" placeholder="budi.siregar@gmail.com" type="email" />
      <TextField label="Password" placeholder="*****************" isPassword />

      <button
        className="w-full hover:opacity-90 text-white font-bold py-3 rounded-full transition-colors mt-4"
        style={{ background: 'linear-gradient(90deg, #03E7AF 0%, #0DA3F3 100%)' }}
      >
        Sign In
      </button>

      <p className="text-center text-sm text-gray-400 mt-4">
        Don't have an account?{' '}
        <span 
          onClick={onSwitchMode}
          className="text-[#0DA3F3] font-bold cursor-pointer hover:underline"
        >
          Register Now
        </span>
      </p>
    </form>
  );
};