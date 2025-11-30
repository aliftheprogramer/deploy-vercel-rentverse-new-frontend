import React, { useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Modal from '../../../../../components/Modal';
import mockUsers from '../../../data/api/mockUsers';

// Simple OTP input component for 6 digits
const OtpFromPhone: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // Try to get phone from location.state or query param
  const phoneFromState = (location.state as { phone?: string } | null)?.phone;
  const tokenFromState = (location.state as { token?: string } | null)?.token ?? '123456';
  const params = new URLSearchParams(location.search);
  const phoneFromQuery = params.get('phone') || undefined;
  const phone = phoneFromState ?? phoneFromQuery ?? '+620994722294829';

  const length = 6;
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [modalSuccess, setModalSuccess] = useState(false);

  const focusInput = (index: number) => {
    const el = inputsRef.current[index];
    el?.focus();
    el?.select();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const v = e.target.value.replace(/[^0-9]/g, '');
    if (!v) {
      // clear
      const next = [...values];
      next[idx] = '';
      setValues(next);
      return;
    }

    // If user pastes full code or types multiple digits, distribute
    if (v.length > 1) {
      const chars = v.split('').slice(0, length - idx);
      const next = [...values];
      for (let i = 0; i < chars.length; i++) {
        next[idx + i] = chars[i];
      }
      setValues(next);
      const newIndex = Math.min(length - 1, idx + v.length - 1);
      focusInput(newIndex + 1 <= length - 1 ? newIndex + 1 : newIndex);
      return;
    }

    const next = [...values];
    next[idx] = v;
    setValues(next);
    if (v && idx < length - 1) focusInput(idx + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
    if (e.key === 'Backspace') {
      if (values[idx]) {
        const next = [...values];
        next[idx] = '';
        setValues(next);
      } else if (idx > 0) {
        focusInput(idx - 1);
        const next = [...values];
        next[idx - 1] = '';
        setValues(next);
      }
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      focusInput(idx - 1);
    } else if (e.key === 'ArrowRight' && idx < length - 1) {
      focusInput(idx + 1);
    }
  };

  const code = values.join('');

  const handleSend = () => {
    if (code.length !== length) {
      setModalMessage('Kode OTP salah');
      setShowModal(true);
      return;
    }

    if (code !== tokenFromState) {
      setModalMessage('Kode OTP salah');
      setShowModal(true);
      return;
    }

    setIsSending(true);
    // Placeholder: verified
    setTimeout(() => {
      setIsSending(false);
      const state = location.state as { userId?: string } | null;
      const userId = state?.userId;
      if (userId) mockUsers.setVerified(userId, 'isPhoneVerified', true);
      setModalMessage('Verifikasi berhasil. Nomor telepon telah terverifikasi.');
      setModalSuccess(true);
      setShowModal(true);
    }, 800);
  };

  const handleResend = () => {
    // Placeholder resend
    alert(`Resent code to ${phone}`);
  };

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

      <div className="bg-white rounded-lg shadow p-6 text-center border-2 border-blue-200">
        <h2 className="text-2xl font-bold mb-2">Check Your SMS</h2>
        <p className="text-sm text-gray-600 mb-6">
          We've sent an activation code to {phone}. Please enter the code to verify your Rentverse account.
        </p>

          <div className="mb-4 text-sm font-mono text-gray-500">Dummy token: {tokenFromState}</div>

        <div className="flex items-center justify-center gap-3 mb-6">
          {Array.from({ length }).map((_, idx) => (
            <input
              key={idx}
              ref={(el) => { inputsRef.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={values[idx]}
              onChange={(e) => handleChange(e, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="w-12 h-12 md:w-14 md:h-14 text-center border-2 border-dotted border-gray-300 rounded-lg text-xl focus:outline-none"
            />
          ))}
        </div>

        <div className="flex justify-center mb-4">
          <button
            onClick={handleSend}
            disabled={isSending}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold shadow-md w-60"
          >
            {isSending ? 'Sending...' : 'Send'}
          </button>
        </div>

        <div className="text-sm text-gray-600">
          Didn't get the sms? Check your sms or{' '}
          <button onClick={handleResend} className="text-teal-600 underline">
            resend the code
          </button>
          .
        </div>
      {showModal && (
        <Modal
          onClose={() => {
            setShowModal(false);
            if (modalSuccess) navigate(-1);
          }}
        >
          <div className="bg-white rounded-lg p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">{modalSuccess ? 'Sukses' : 'Error'}</h3>
            <p className="mb-4">{modalMessage}</p>
            <div className="flex justify-center">
              <button
                onClick={() => {
                  setShowModal(false);
                  if (modalSuccess) navigate(-1);
                }}
                className="px-6 py-2 rounded bg-teal-500 text-white"
              >
                Tutup
              </button>
            </div>
          </div>
        </Modal>
      )}
      </div>
    </div>
  );
};

export default OtpFromPhone;
