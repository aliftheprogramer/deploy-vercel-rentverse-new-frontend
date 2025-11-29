import { RegisterForm } from '../components/RegisterForm';

export const RegisterPage = () => {
  return (
    <div className="flex min-h-screen w-full">
      <div className="hidden md:flex w-1/2 relative bg-gray-100 items-center justify-center overflow-hidden">
        <img src="/auth_background.png" alt="Rentverse Home" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-white/60" />
        <div className="relative z-10 text-center px-10 max-w-2xl flex flex-col items-center justify-center h-full">
          <h1 className="text-6xl font-bold text-gray-900 mb-4 whitespace-nowrap">Welcome to Rentverse</h1>
          <p className="text-gray-900 text-lg font-medium">Realize your dream home. We craft spaces that are functional, inspiring joy, tranquility, and connection.</p>
        </div>
      </div>
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white overflow-y-auto">
        <RegisterForm onSwitchMode={() => { window.location.href = '/login'; }} />
      </div>
    </div>
  );
};

export default RegisterPage;