import React from 'react';
import { useNavigate } from 'react-router-dom';

const VerificationIdentityPage: React.FC = () => {
  const navigate = useNavigate();

  const handleTakePicture = () => {
    // placeholder: here you'd open camera or filepicker
    alert('Simulasi: ambil foto KTP');
    // After successful capture, navigate back to profile or show success
    navigate(-1);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Verify Your Identity</h2>
        <p className="text-sm text-gray-600 mb-6">Please place your ID card in the capture area. Ensure there is no glare or reflection.</p>

        <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 h-56 flex items-center justify-center mb-6">
          <div className="text-center text-gray-400">
            <div className="mb-2">[Preview area]</div>
            <div className="text-xs">Position your ID card inside the designated frame.</div>
          </div>
        </div>

        <div className="flex justify-center">
          <button onClick={handleTakePicture} className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md">Take Picture</button>
        </div>
      </div>
    </div>
  );
};

export default VerificationIdentityPage;
//src/role/all/VerificationIdentityPage.tsx