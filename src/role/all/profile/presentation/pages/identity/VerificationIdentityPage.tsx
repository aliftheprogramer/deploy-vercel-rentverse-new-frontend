import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, ArrowLeft } from 'lucide-react';
import VerificationCard from '../../widget/VerificationCard';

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
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="w-10 h-10 rounded-full bg-teal-400 flex items-center justify-center shadow-sm"
        >
          <ArrowLeft className="text-white" size={18} />
        </button>
        <h1 className="text-lg font-semibold">My Profile</h1>
      </div>

      <VerificationCard
        title="Capture ID Card"
        description="Please place your ID card in the capture area. Ensure there is no glare or reflection."
        Icon={Camera}
        previewLabel="[ID Card Preview]"
        hint="Position your ID card inside the designated frame."
        buttonLabel="Capture ID Card"
        onCapture={handleTakePicture}
      />

      <VerificationCard
        title="Capture Face"
        description="Take a clear selfie to match with your ID. Ensure good lighting and a neutral background."
        Icon={User}
        previewLabel="[Face Preview]"
        hint="Center your face inside the frame and remove glasses if possible."
        buttonLabel="Capture Face"
        onCapture={handleTakePicture}
      />
    </div>
  );
};

export default VerificationIdentityPage;
