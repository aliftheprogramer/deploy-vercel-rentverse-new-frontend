// src/role/unauthorized/components/HeroSection.tsx
import { Building2, MapPin, Search } from 'lucide-react';

import propertyData from '../../../../data/PropertyType.json'; 


const PropertyTypeSelector = () => {
  const types = propertyData.propertyTypes;

  return (
    <div className="flex flex-col items-center gap-4 mb-8">
      <span className="text-gray-500 text-sm font-medium">Property Type</span>
      
      <div className="flex flex-wrap justify-center gap-4">
        {/* Mapping data dari JSON */}
        {types.map((type, index) => (
          <button
            key={index}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full shadow-sm text-gray-600 hover:border-teal-400 hover:text-teal-600 transition-all text-sm font-medium"
          >
            <Building2 className="w-4 h-4" />
            {type}
          </button>
        ))}
      </div>
    </div>
  );
};


const SearchWidget = () => {
  return (
    <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-4">
      {/* Input Address */}
      <div className="relative flex-1 w-full">
        <input
          type="text"
          placeholder="Address"
          // PERUBAHAN DI SINI:
          // 1. bg-[#F0F2F5]/90 -> Membuat background sedikit transparan
          // 2. backdrop-blur-sm -> Efek blur di belakangnya (opsional, biar cantik)
          // 3. border border-gray-300 -> Memberikan garis tepi abu-abu
          className="w-full bg-[#F0F2F5]/90 backdrop-blur-sm text-gray-700 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400 placeholder-gray-400 transition-all"
        />
        <MapPin className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
      </div>

      {/* Button Search */}
      <button className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-teal-400 to-cyan-500 text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl hover:brightness-105 transition-all">
        <Search className="w-5 h-5" />
        Search
      </button>
    </div>
  );
};
export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[600px] flex items-center justify-center pt-20 pb-20 px-6 overflow-hidden mt-12">
      
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/headerhome.png"
          alt="Modern Kitchen"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/85 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-5xl text-gray-900 mb-6 font-normal tracking-tight">
          Easy Rentals, Peaceful Living
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-3xl mb-10 leading-relaxed">
          Finding the right place to live shouldn’t be stressful. With our platform, you can explore a wide range of properties — from modern apartments to spacious family homes — all designed to fit your lifestyle and budget.
        </p>

        {/* Components */}
        <PropertyTypeSelector />
        <SearchWidget />

      </div>
    </section>
  );
};