import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User } from 'lucide-react';

const VerificationIdentityPage: React.FC = () => {
  const navigate = useNavigate();

  const handleTakePicture = () => {
    // placeholder: here you'd open camera or filepicker
    alert('Simulasi: ambil foto KTP');
    // After successful capture, navigate back to profile or show success
    navigate(-1);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Capture ID Card</h2>
        <p className="text-sm text-gray-600 mb-6">Please place your ID card in the capture area. Ensure there is no glare or reflection.</p>

        <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 h-56 flex flex-col items-center justify-center mb-6">
          <Camera className="text-gray-400" size={48} />
          <div className="mt-2 text-center text-gray-400">
            <div className="mb-1">[ID Card Preview]</div>
            <div className="text-xs">Position your ID card inside the designated frame.</div>
          </div>
        </div>

        <div className="flex justify-center">
          <button aria-label="Capture ID Card" onClick={handleTakePicture} className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md">Capture ID Card</button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6 text-center">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Capture Face</h2>
        <p className="text-sm text-gray-600 mb-6">Take a clear selfie to match with your ID. Ensure good lighting and a neutral background.</p>

        <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 h-56 flex flex-col items-center justify-center mb-6">
          <User className="text-gray-400" size={48} />
          <div className="mt-2 text-center text-gray-400">
            <div className="mb-1">[Face Preview]</div>
            <div className="text-xs">Center your face inside the frame and remove glasses if possible.</div>
          </div>
        </div>

        <div className="flex justify-center">
          <button aria-label="Capture Face" onClick={handleTakePicture} className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md">Capture Face</button>
        </div>
      </div>
    </div>
  );
};

export default VerificationIdentityPage;
