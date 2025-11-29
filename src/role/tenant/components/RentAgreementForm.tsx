// src/role/tenant/components/RentAgreementForm.tsx

import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import propertyData from '../../../data/Property.json';
import dummy from '../../../data/DummyAuthToken.json';

type PropType = {
  id: string;
  title?: string;
  address?: string;
  listingType?: string;
  price?: { amount?: number; currency?: string; period?: string };
  specs?: { bedrooms?: number; bathrooms?: number; area?: number; areaUnit?: string; propertyType?: string };
  description?: string;
  features?: string[];
  images?: string[];
  owner?: { fullname?: string; email?: string };
};

// --- Komponen Pembantu untuk Input Field ---
// Menggunakan gaya input berbentuk pil (rounded corners)
const InputField: React.FC<{
  label: string;
  value: string;
  placeholder?: string;
  autoFilled?: boolean;
  type?: string;
  icon?: React.ReactElement;
  style?: React.CSSProperties;
}> = ({ label, value, placeholder, autoFilled = false, type = 'text', icon, style }) => (
  <div style={{ flex: 1, minWidth: '48%', marginBottom: '20px', ...(style || {}) }}>
    <label style={{ fontSize: '14px', fontWeight: 500, color: '#333', display: 'block', marginBottom: '8px' }}>
      {label}
    </label>
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: autoFilled ? '#F3F4F6' : 'white',
        border: autoFilled ? '1px solid #E5E7EB' : '1px solid #D1D5DB',
        borderRadius: '25px', // Bentuk Pil
        padding: '10px 15px',
        overflow: 'hidden',
      }}
    >
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        readOnly={autoFilled && type !== 'date'} // Hanya readOnly jika autoFilled DAN bukan type="date"
        style={{
          flexGrow: 1,
          border: 'none',
          outline: 'none',
          backgroundColor: 'transparent',
          fontSize: '16px',
          color: autoFilled ? '#6B7280' : '#333',
          cursor: autoFilled ? 'default' : 'text',
          // Gaya khusus untuk input date agar terlihat konsisten (terutama untuk menghilangkan ikon bawaan di beberapa browser)
          ...(type === 'date' ? { WebkitAppearance: 'none', appearance: 'none' } : {}),
        }}
      />
      {icon && <div style={{ marginLeft: '10px', color: '#6B7280' }}>{icon}</div>}
    </div>
  </div>
);
// ------------------------------------------


export const RentAgreementForm: React.FC<{ initialProperty?: PropType; onClose?: () => void }> = ({ initialProperty, onClose }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const propertyId = searchParams.get('propertyId');

  // Load property from data by id
  type PropType = {
    id: string;
    title: string;
    address?: string;
    listingType?: string;
    price?: { amount?: number; currency?: string; period?: string };
    specs?: { bedrooms?: number; bathrooms?: number; area?: number; areaUnit?: string; propertyType?: string };
    description?: string;
    features?: string[];
    images?: string[];
    owner?: { fullname?: string; email?: string };
  };
  const properties = (propertyData as { properties: PropType[] }).properties || [];
  const property = (initialProperty as PropType) || properties.find(p => p.id === propertyId) || properties[0];

  // Get tenant data from localStorage or seed
  const token = localStorage.getItem('token');
  if (!token) {
    // not logged in -> redirect to login
    navigate('/login');
  }

  const storedUserName = localStorage.getItem('userName') || '';
  const seedUsers = (dummy as { users?: { id?: string; email?: string; fullname?: string; role?: string }[] }).users || [];
  const seedMatch = seedUsers.find(u => (u.fullname || '') === storedUserName || (u.email || '') === storedUserName);

  const tenantData = {
    fullname: seedMatch?.fullname || storedUserName || '',
    email: seedMatch?.email || localStorage.getItem('email') || '',
    address: localStorage.getItem('address') || '',
  };

  const ownerData = property?.owner || { fullname: '', email: '' };

  // State untuk form yang bisa diedit (Start Date dan Duration)
  // Ubah format default tanggal ke yyyy-mm-dd untuk kompatibilitas input type="date"
  const [startDate, setStartDate] = React.useState('2025-12-01'); 
  const [duration, setDuration] = React.useState('365'); // Durasi dalam Hari

  // Handler untuk mensimulasikan tombol Rent & Generate Agreement
  const handleGenerateAgreement = () => {
    console.log('Generating agreement with data:', { startDate, duration, tenantData, ownerData, property });
    alert('Rental Agreement Generated! (Simulasi)');
    // Di sini Anda akan menambahkan logika POST request ke API Anda
  };

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto', 
      padding: '24px', 
      backgroundColor: '#F9FAFB', 
      borderRadius: '12px',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    }}>

      {/* --- Header --- */}
      <h2 style={{ fontSize: '24px', fontWeight: 700, color: '#1F2937', marginBottom: '30px' }}>
        Rental Agreement Form
      </h2>
      
      {/* ====================================================================== */}
      {/* --- SECTION 1: Tenant Details (Dapat Diedit/Pre-filled) --- */}
      <div style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937', marginBottom: '15px' }}>
          Tenant Details
        </h3>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <InputField label="Fullname" value={tenantData.fullname} placeholder="Your Full Name" />
          <InputField label="Email" value={tenantData.email} placeholder="Your Email Address" />
          <InputField label="Current Address" value={tenantData.address} placeholder="Your Current Address" style={{ width: '100%' }} />
        </div>
      </div>
      
      {/* ====================================================================== */}
      {/* --- SECTION 2: Owner Details (Auto-filled) --- */}
      <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#E5E7EB', borderRadius: '10px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937', marginBottom: '15px' }}>
          Owner Details <span style={{ fontSize: '14px', color: '#6B7280' }}>(Auto-filled)</span>
        </h3>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <InputField label="Fullname" value={ownerData.fullname || ''} autoFilled />
          <InputField label="Email" value={ownerData.email || ''} autoFilled />
        </div>
      </div>

      {/* ====================================================================== */}
      {/* --- SECTION 3: Property & Rent Details (Auto-filled) --- */}
      <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#E5E7EB', borderRadius: '10px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#1F2937', marginBottom: '15px' }}>
          Property & Rent Details <span style={{ fontSize: '14px', color: '#6B7280' }}>(Auto-filled)</span>
        </h3>
        
        {/* Properti Address */}
        <div style={{ marginBottom: '20px' }}>
          <InputField label="Property Address" value={property?.address || ''} autoFilled style={{ width: '100%' }} />
        </div>
        
        {/* Tanggal Mulai & Durasi */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {/* Start Date - Diubah menjadi type="date" untuk Calendar Picker native */}
          <div style={{ flex: 1, minWidth: '48%', marginBottom: '20px' }}>
             <label style={{ fontSize: '14px', fontWeight: 500, color: '#333', display: 'block', marginBottom: '8px' }}>
                Start Date
            </label>
            <div 
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    border: '1px solid #D1D5DB',
                    borderRadius: '25px', 
                    padding: '10px 15px',
                    // Gunakan padding 10px 20px jika input date terlihat terlalu pendek
                }}
            >
                <input
                    // --- PERUBAHAN DI SINI: type="date" ---
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{
                        flexGrow: 1,
                        border: 'none',
                        outline: 'none',
                        backgroundColor: 'transparent',
                        fontSize: '16px',
                        color: '#333',
                        // Menyesuaikan tampilan agar ikon bawaan browser terlihat, 
                        // tetapi tetap menggunakan gaya pil
                        padding: '0', 
                        // Tambahan CSS untuk mengatasi tampilan native yang berbeda
                        WebkitAppearance: 'none',
                        MozAppearance: 'none',
                        appearance: 'none',
                    }}
                />
                {/* Ikon Calendar dari lucide-react DIHAPUS, karena input type="date" memilikinya */}
            </div>
          </div>
          
          {/* Duration */}
          <div style={{ flex: 1, minWidth: '48%', marginBottom: '20px' }}>
            <label style={{ fontSize: '14px', fontWeight: 500, color: '#333', display: 'block', marginBottom: '8px' }}>
                Duration (Days)
            </label>
            <div 
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    border: '1px solid #D1D5DB',
                    borderRadius: '25px', 
                    padding: '10px 15px',
                }}
            >
                <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    style={{
                        flexGrow: 1,
                        border: 'none',
                        outline: 'none',
                        backgroundColor: 'transparent',
                        fontSize: '16px',
                        color: '#333',
                    }}
                />
            </div>
          </div>
        </div>
        
        {/* Harga Sewa & Tipe Properti */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <InputField
            label="Monthly Rent Price"
            value={property?.price ? `${property.price.currency || ''}${property.price.amount || ''}${property.price.period ? `/${property.price.period}` : ''}` : ''}
            autoFilled
          />
          <InputField label="Property Type" value={property?.listingType || property?.specs?.propertyType || ''} autoFilled />
        </div>
      </div>

      {/* ====================================================================== */}
      {/* --- Tombol Aksi --- */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', padding: '0 20px' }}>
        <button
          style={{
            border: '1px solid #D1D5DB',
            borderRadius: '25px',
            padding: '12px 30px',
            color: '#6B7280',
            backgroundColor: 'white',
            fontWeight: 600,
            cursor: 'pointer',
            minWidth: '150px',
            transition: 'background-color 0.2s',
          }}
          onClick={() => (onClose ? onClose() : navigate(-1))}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#F3F4F6'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
        >
          Cancel
        </button>
        
        <button 
          onClick={handleGenerateAgreement}
          style={{
            border: 'none',
            borderRadius: '25px',
            padding: '12px 30px',
            color: 'white',
            fontWeight: 600,
            cursor: 'pointer',
            minWidth: '250px',
            // Simulasi Gradient (Hijau ke Biru Cyan)
            background: 'linear-gradient(to right, #03E7AF, #00C4FF)', 
            boxShadow: '0 4px 10px rgba(3, 231, 175, 0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 6px 12px rgba(3, 231, 175, 0.6)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 10px rgba(3, 231, 175, 0.4)';
          }}
        >
          Rent & Generate Agreement
        </button>
      </div>

    </div>
  );
};

export default RentAgreementForm;