import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Phone, ArrowLeft } from 'lucide-react';
import Modal from '../../../../../../components/Modal';

const VerificationPhoneNumberPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [countryCode, setCountryCode] = useState('+62');
  const [phone, setPhone] = useState('');

  const handleSend = () => {
    const raw = phone.replace(/[^0-9]/g, '');
    if (!raw) {
      // show modal instead of alert
      setModalMessage('Phone number wajib diisi');
      setShowModal(true);
      return;
    }
    // placeholder: create dummy token and navigate to otp page
    const dummyToken = '123456';
    // for testing show alert then navigate
    // navigate relatively to 'otp' and pass state: phone + token
    const incoming = (location.state as { userId?: string } | null) || null;
    navigate('otp', { state: { phone: `${countryCode} ${phone}`, token: dummyToken, userId: incoming?.userId } });
  };

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  return (
    <div className="w-full max-w-4xl mx-auto">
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
          <Phone className="text-gray-400" size={36} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Enter Your Phone Number</h2>
        <p className="text-sm text-gray-600 mb-6">
          Use an active number so we can verify your identity and help you recover your account if needed.
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <input
            type="text"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className="px-4 py-2 border rounded-md w-24 text-gray-700 text-center"
            aria-label="Country code"
          />

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="844-2455-1421"
            className="px-4 py-2 border rounded-md w-72 text-gray-700"
            aria-label="Phone number"
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleSend}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md"
          >
            Send
          </button>
        </div>
      </div>
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <div className="bg-white rounded-lg p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">Perhatian</h3>
            <p className="mb-4">{modalMessage}</p>
            <div className="flex justify-center">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded bg-teal-500 text-white"
              >
                Tutup
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default VerificationPhoneNumberPage;
//src/role/all/VerificationPhoneNumberPage.tsx