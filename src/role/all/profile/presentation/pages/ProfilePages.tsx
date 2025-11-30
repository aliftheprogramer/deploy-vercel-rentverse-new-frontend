//src/role/all/ProfilePages.tsx

// src/role/all/ProfilePages.tsx

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import dummy from '../../../../../data/DummyAuthToken.json';
import Modal from '../../../../../components/Modal';
import mockUsers from '../../data/api/mockUsers';
import { CheckCircle } from 'lucide-react';

// Presentational components using Tailwind classes
const CardSection: React.FC<{ title: string; description: string; buttonText: string; onClick?: () => void }> = ({
  title,
  description,
  buttonText,
  onClick,
}) => (
  <div className="bg-white rounded-lg shadow p-6 mt-5 text-center">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-sm text-gray-600 mb-4 px-4">{description}</p>
    <button
      onClick={onClick}
      className="mt-2 inline-block bg-gradient-to-r from-teal-400 to-cyan-400 text-white font-semibold py-2 px-6 rounded-full shadow-md"
    >
      {buttonText}
    </button>
  </div>
);

const InputField: React.FC<{ label: string; value: string; editable?: boolean }> = ({ label, value, editable = false }) => (
  <div className="flex-1 min-w-[45%]">
    <label className="text-xs text-gray-500 block mb-1">{label}</label>
    <div className="bg-gray-100 p-3 rounded-md flex justify-between items-center">
      <span className="text-gray-800 font-medium">{value}</span>
      {editable && (
        <button className="text-teal-400 font-semibold ml-3">Edit</button>
      )}
    </div>
  </div>
);

const ProfilePages: React.FC = () => {
  const params = useParams();

  // Determine username (from URL param or localStorage)
  const rawUsername = params.username ? decodeURIComponent(params.username) : (localStorage.getItem('userName') || '');

  // Lookup seed users
  const seedUsers = (dummy as { users?: { id?: string; email?: string; fullname?: string; role?: string }[] }).users || [];
  const matched = seedUsers.find(u => {
    if (!u) return false;
    const fullname = (u.fullname || '').toLowerCase();
    const email = (u.email || '').toLowerCase();
    const needle = (rawUsername || '').toLowerCase();
    return fullname === needle || email === needle;
  });

  // derive displayed fields from seed or localStorage as fallback
  const fullname = matched?.fullname || localStorage.getItem('userName') || 'Unknown User';
  const email = matched?.email || localStorage.getItem('email') || '';
  // prefer explicit stored avatar, otherwise try seed avatar path (may not exist)
  const storedAvatar = localStorage.getItem('avatarUrl') || '';
  const citizenship = localStorage.getItem('citizenship') || 'Indonesia';

  // split fullname into first + last (best-effort)
  const nameParts = (fullname || '').split(' ').filter(Boolean);
  let firstName = '';
  let lastName = '';
  if (nameParts.length > 1) {
    firstName = nameParts.slice(0, -1).join(' ');
    lastName = nameParts[nameParts.length - 1];
  } else if (nameParts.length === 1) {
    firstName = nameParts[0];
    lastName = '';
  } else {
    // fallback: derive from username (rawUsername)
    const userForName = rawUsername || '';
    const unameParts = userForName
      .replace(/@.*$/, '') // remove email domain if present
      .split(/[._\-\s]+/)
      .filter(Boolean);
    firstName = unameParts.length ? unameParts[0] : 'Unknown';
    lastName = unameParts.length > 1 ? unameParts.slice(1).join(' ') : '';
  }

  // compute initials for fallback avatar (use fullname first, then username)
  const computeInitials = (name: string) => {
    const parts = (name || '').split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };
  // choose display name for initials: prefer seed fullname, then stored userName, then raw username
  const displayNameForInitials = matched?.fullname || localStorage.getItem('userName') || rawUsername || '';
  const initials = computeInitials(displayNameForInitials);

  // state to detect if the image failed to load -> fall back to initials
  const [imgError, setImgError] = useState(false);
  const avatarSrc = storedAvatar || (matched ? `/avatars/${matched.id}.png` : '');
  const shouldShowImage = !imgError && Boolean(avatarSrc);

  // (CardSection and InputField defined at module scope above)

  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const userId = matched?.id || undefined;

  const handleEmailVerify = () => {
    const emailToUse = email;
    if (!emailToUse || !userId) {
      setModalMessage('Email wajib diisi');
      setShowModal(true);
      return;
    }
    const dummyToken = mockUsers.getDummyTokenForUser(userId);
    navigate('verify-email/otp', { state: { email: emailToUse, token: dummyToken, userId } });
  };

  const handlePhoneVerify = () => {
    if (!userId) {
      setModalMessage('User tidak ditemukan');
      setShowModal(true);
      return;
    }
    navigate('verify-phone', { state: { userId } });
  };

  return (
    <div className="max-w-4xl mx-auto ">

      {/* --- HEADER: My Profile --- */}
      {/* <div className="flex items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
      </div>

      <p className="text-gray-600 mb-6 font-medium">
        Just 3 more steps to complete your profile and start enjoying all our services.
      </p> */}

      {/* --- CARD UTAMA: Profil Pengguna --- */}
      <div className="bg-white rounded-lg shadow p-6 mb-6 border-0">
        {/* Avatar dan Edit Photo */}
        <div className="flex items-center mb-5">
          {shouldShowImage ? (
            <img
              src={avatarSrc}
              alt="Profile Avatar"
              onError={() => setImgError(true)}
              className="w-16 h-16 rounded-full object-cover mr-4"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-teal-400 text-white flex items-center justify-center mr-4 text-lg font-bold">{initials}</div>
          )}
          <div>
            <span className="text-teal-400 text-sm cursor-pointer">Edit profile photo</span>
          </div>
        </div>

        {/* Input Fields */}
        <div className="flex flex-wrap gap-5">
          <InputField label="First & middle name" value={firstName} />
          <InputField label="Last name" value={lastName} />
          <InputField label="Email" value={email} editable={true} />
          <InputField label="Country of citizenship" value={citizenship} />
        </div>
      </div>
      {/* eKYC / identity verification */}
      {!mockUsers.isVerified(userId, 'isEKYCVerified') ? (
        <CardSection
          title="Verify Your Identity"
          description="We need your official identification documents to verify your account and unlock full access."
          buttonText="Start verification"
          onClick={() => navigate('verify-identity')}
        />
      ) : (
        <div className="bg-white rounded-lg shadow p-6 mt-5 text-center">
          <div className="flex items-center justify-center gap-3">
            <CheckCircle className="text-teal-500" />
            <div>
              <h3 className="text-lg font-semibold">Identity verified</h3>
              <p className="text-sm text-gray-600">Your identity (eKYC) has been verified.</p>
            </div>
          </div>
        </div>
      )}

      {/* --- CARD VERIFIKASI NOMOR TELEPON --- */}
      <div className="grid grid-cols-1 gap-4">
        {/* Phone verification section */}
        {!mockUsers.isVerified(userId, 'isPhoneVerified') ? (
          <CardSection
            title="Verify Your Phone number"
            description="We need your phone number to verify your account and enable phone-based recovery."
            buttonText="Start verification"
            onClick={handlePhoneVerify}
          />
        ) : (
          <div className="bg-white rounded-lg shadow p-6 mt-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="text-teal-500" />
              <div>
                <h3 className="text-lg font-semibold">Phone number verified</h3>
                <p className="text-sm text-gray-600">Your phone number has been verified.</p>
              </div>
            </div>
          </div>
        )}

        {/* Email verification section */}
        {!mockUsers.isVerified(userId, 'isEmailVerified') ? (
          <CardSection
            title="Verify Your Email Address"
            description="Verify your email so we can send important account messages and help recover access."
            buttonText="Start verification"
            onClick={handleEmailVerify}
          />
        ) : (
          <div className="bg-white rounded-lg shadow p-6 mt-5 text-center">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="text-teal-500" />
              <div>
                <h3 className="text-lg font-semibold">Email anda sudah terverifikasi</h3>
                <p className="text-sm text-gray-600">Your email has been verified.</p>
              </div>
            </div>
          </div>
        )}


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

export default ProfilePages;