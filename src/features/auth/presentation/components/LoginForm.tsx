// src/features/auth/components/LoginForm.tsx
import { TextField } from './TextField';
import { useNavigate } from 'react-router-dom';
import { mockAuth } from '../../data/api/mockAuth';
import dummy from '../../../../data/DummyAuthToken.json';

interface LoginFormProps {
  onSwitchMode: () => void;
}

export const LoginForm = ({ onSwitchMode }: LoginFormProps) => {
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get('email') || '').trim();
    const password = String(fd.get('password') || '');
    try {
      const res = await mockAuth.login(email, password);
      // save token to localStorage for routing guards
      localStorage.setItem('token', res.token);

      // Ensure role is persisted. Prefer server response, fallback to seed lookup by email.
      const returnedRole = (res as { role?: string }).role ||
        ((dummy as { users?: { email: string; role?: string; fullname?: string }[] }).users?.find((u) => u.email.toLowerCase() === email.toLowerCase())?.role) || '';
      if (returnedRole) {
        localStorage.setItem('role', String(returnedRole));
      } else {
        localStorage.removeItem('role');
      }

      // persist fullname for sidebar display if available (from response or seed)
      const returnedFullname = (res as { fullname?: string }).fullname ||
        ((dummy as { users?: { email: string; role?: string; fullname?: string }[] }).users?.find((u) => u.email.toLowerCase() === email.toLowerCase())?.fullname) || '';
      if (returnedFullname) {
        localStorage.setItem('userName', String(returnedFullname));
      } else {
        localStorage.removeItem('userName');
      }
      // notify other components in this tab about auth change
      window.dispatchEvent(new Event('authChanged'));
      // redirect to homepage for now
      navigate('/');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      alert(message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Welcome Back</h2>

      <TextField name="email" label="Email" placeholder="tenant@example.com" type="email" />
      <TextField name="password" label="Password" placeholder="*****************" isPassword />

      <button
        type="submit"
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