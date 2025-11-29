import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Import Halaman Auth yang baru (sesuaikan path foldermu)
import { WelcomePages } from './role/unauthorized/pages/WelcomePages';
import { RentPages } from './role/unauthorized/pages/RentPages';
import { BuyPages } from './role/unauthorized/pages/BuyPages';
import { SellPages } from './role/unauthorized/pages/SellPages';

// Import Pages lainnya

// Import Guards

import { PublicRoute } from './components/PublicRoute'; // <--- Import baru
import LoginPage from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          {/* Halaman welcome di root untuk tampilan awal publik */}
          <Route path="/" element={<WelcomePages />} />
          <Route path="/rent" element={<RentPages />} />
          <Route path="/buy" element={<BuyPages />} />
          <Route path="/sell" element={<SellPages />} />
          {/* Kalau buka /login, akan muncul AuthPage (Login/Register gabung) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Tangkap URL ngawur (404) -> lempar ke root welcome */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;