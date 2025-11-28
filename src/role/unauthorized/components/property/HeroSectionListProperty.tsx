//src/role/unauthorized/components/property/HeroSectionListProperty.tsx
import { useState } from 'react';
import { Building2, Search } from 'lucide-react';
import propertyData from '../../../../data/PropertyType.json'; // Sesuaikan path json

// ==========================================
// 1. SUB-COMPONENT: PROPERTY TYPE SELECTOR
// ==========================================
const PropertyTypeSelector = () => {
  const types = propertyData.propertyTypes.slice(0, 5); // Ambil 5 teratas saja biar gak kepanjangan

  return (
    <div className="flex flex-col items-center gap-3 mb-6 w-full">
      <div className="text-white text-sm font-semibold self-start ml-2 md:ml-0">
        Property Type
      </div>
      
      <div className="flex flex-wrap gap-3 w-full">
        {types.map((type, index) => (
          <button
            key={index}
            className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full text-gray-700 hover:bg-teal-50 hover:text-teal-600 transition-all text-sm font-medium shadow-sm"
          >
            <Building2 className="w-4 h-4" />
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 2. SUB-COMPONENT: PRICE RANGE SLIDER
// ==========================================
const PriceRangeFilter = () => {
  const [price, setPrice] = useState(5000000); // Default 5 Juta

  // Format IDR currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 3 }).format(amount);
  };

  return (
    <div className="w-full mt-6 bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30">
      <div className="flex justify-between items-center text-white mb-2">
        <span className="text-sm font-medium">Filter by Price</span>
        <span className="text-sm font-bold bg-teal-500 px-3 py-1 rounded-md">
          Max: {formatCurrency(price)}
        </span>
      </div>
      
      <div className="relative w-full h-6 flex items-center">
        {/* Custom Range Slider */}
        <input 
          type="range" 
          min="1000000" 
          max="50000000" 
          step="500000" 
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-400 hover:accent-teal-300"
        />
      </div>
      <div className="flex justify-between text-xs text-white/80 mt-1">
        <span>Rp 1 Juta</span>
        <span>Rp 50 Juta+</span>
      </div>
    </div>
  );
};

// ==========================================
// 3. MAIN COMPONENT: HERO SECTION LIST PROPERTY
// ==========================================
export const HeroSectionListProperty = ({ listingType }: { listingType?: 'RENT' | 'SALE' }) => {
  const title = listingType === 'SALE' ? 'Looking to Buy a Property?' : 'Want to Rent a Property?';

  return (
    // Container utama dengan padding atas agar tidak tertutup navbar
    <section className="relative w-full h-[500px] md:h-[600px] mt-20 flex items-center justify-center px-4 md:px-8">
      
      {/* --- BACKGROUND IMAGE (Rounded Card Style) --- */}
      {/* Kita buat containernya rounded besar seperti di gambar referensi */}
      <div className="absolute inset-0 w-full h-full p-4 md:p-6">
        <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl">
          <img
            // Ganti dengan gambar interior dapur/living room yang elegan
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop"
            alt="Hero Property"
            className="w-full h-full object-cover"
          />
          {/* Overlay Gelap agar teks terbaca */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      {/* --- CONTENT BOX --- */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Judul Besar */}
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-8 text-center drop-shadow-lg">
          {title}
        </h1>

        {/* Property Type Selector */}
        <div className="w-full px-2">
           <PropertyTypeSelector />
        </div>

        {/* Search Bar Besar */}
        <div className="w-full bg-white rounded-full p-2 flex items-center shadow-lg transform transition-transform hover:scale-[1.01]">
          
          <div className="flex-1 flex items-center px-4 md:px-6 h-12 md:h-14">
            <Search className="text-gray-400 w-6 h-6 mr-3" />
            <input
              type="text"
              placeholder="Search location, property name..."
              className="w-full h-full bg-transparent border-none outline-none text-gray-700 placeholder-gray-400 text-base md:text-lg"
            />
          </div>

          <button className="hidden md:flex bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-full font-semibold transition-colors items-center gap-2">
            <Search className="w-5 h-5" />
            Search
          </button>
          
          {/* Mobile Search Button (Icon Only) */}
          <button className="md:hidden bg-teal-500 p-3 rounded-full text-white">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Slider Harga (Pengganti Dropdown) */}
        <div className="w-full max-w-2xl mt-2">
          <PriceRangeFilter />
        </div>

      </div>
    </section>
  );
};