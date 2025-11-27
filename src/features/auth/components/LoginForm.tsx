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

      <button className="w-full bg-teal-400 hover:bg-teal-500 text-white font-bold py-3 rounded-full transition-colors mt-4">
        Sign In
      </button>

      <p className="text-center text-sm text-gray-400 mt-4">
        Don't have an account?{' '}
        <span 
          onClick={onSwitchMode}
          className="text-teal-500 font-bold cursor-pointer hover:underline"
        >
          Register Now
        </span>
      </p>
    </form>
  );
};