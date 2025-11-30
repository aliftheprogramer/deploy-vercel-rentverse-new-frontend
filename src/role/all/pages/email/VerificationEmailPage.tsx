import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';

const VerificationEmailPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSend = () => {
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }
    // placeholder: request to send verification email
    alert(`Verification email sent to ${email}`);
    navigate(-1);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-teal-400 flex items-center justify-center shadow-sm"
        >
          <ArrowLeft className="text-white" size={18} />
        </button>
        <h1 className="text-lg font-semibold">My Profile</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <Mail className="text-gray-400" size={36} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Enter Your Email</h2>
        <p className="text-sm text-gray-600 mb-6">
          Use an active email so we can verify your identity and help you recover your account if needed.
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="px-4 py-2 border rounded-md w-72 text-gray-700"
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSend}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md"
          >
            Send Verification Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerificationEmailPage;
//src/role/all/VerificationEmailPage.tsx