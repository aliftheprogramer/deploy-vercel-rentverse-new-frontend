import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Halaman Auth yang baru (sesuaikan path foldermu)


// Import Pages lainnya

// Import Guards

import { PublicRoute } from './components/PublicRoute'; // <--- Import baru
import LoginPage from './features/auth/presentation/components/LoginPage';
import { RegisterPage } from './features/auth/presentation/pages/RegisterPage';
import MainPages from './role/unauthorized/main/MainPages';

// Protected / authorized container and guards
import { ProtectedRoute } from './components/ProtectedRoute';
import MainContainerAuthorized from './role/all/MainContainerAuthorized';
import ProfilePages from './role/all/profile/presentation/pages/ProfilePages';
import VerificationIdentityPage from './role/all/profile/presentation/pages/identity/VerificationIdentityPage';
import VerificationPhoneNumberPage from './role/all/profile/presentation/pages/phone/VerificationPhoneNumberPage';
import OtpFromPhone from './role/all/profile/presentation/pages/phone/OtpFromPhone';
import OtpFromEmail from './role/all/profile/presentation/pages/email/OtpFromEmail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          {/* Halaman welcome di root untuk tampilan awal publik */}
          <Route path="/" element={<MainPages />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Routes for authenticated users */}
        <Route element={<ProtectedRoute allowedRoles={["tenant", "owner", "admin"]} />}>
          <Route path=":role/:username/*" element={<MainContainerAuthorized />}>
            <Route index element={<ProfilePages />} />
            <Route path="verify-identity" element={<VerificationIdentityPage />} />
            <Route path="verify-phone" element={<VerificationPhoneNumberPage />} />
            <Route path="verify-phone/otp" element={<OtpFromPhone />} />
            <Route path="verify-email/otp" element={<OtpFromEmail />} />
          </Route>
        </Route>

        {/* Tangkap URL ngawur (404) -> lempar ke root welcome */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;