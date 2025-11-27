// src/role/unauthorized/pages/WelcomePages.tsx

// --- 1. Import Komponen Global (Navigasi & Footer) ---
// Mundur 3 folder: pages -> unauthorized -> role -> src -> components
import { TopBar } from "../../../components/TopBar";
import { FooterCustom } from "../../../components/FooterCustom";

// --- 2. Import Komponen Lokal (Bagian-bagian Halaman) ---
// Mundur 1 folder: pages -> components
import { HeroSection } from "../components/HeroSection";
import { CitySection } from "../components/CarouselLocation";
import { TestimonialSection } from "../components/Testimonial";
import { AskSection } from "../components/AskSection";

export const WelcomePages = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-teal-100 selection:text-teal-900">
      
      {/* --- TOP NAVIGATION (Fixed) --- */}
      <TopBar />

      {/* --- MAIN CONTENT --- */}
      <main>
        
        {/* 1. Hero Section */}
        {/* Berisi Background Image, Judul Besar, Property Type, & Search Widget */}
        <HeroSection />

        {/* 2. City Section */}
        {/* Carousel Kota-kota populer */}
        <div className="bg-white border-b border-gray-100">
          <CitySection />
        </div>

        {/* 3. Testimonial Section */}
        {/* Carousel Apa kata klien */}
        <TestimonialSection />

        {/* 4. FAQ / Ask Section */}
        {/* Accordion Pertanyaan yang sering diajukan */}
        <AskSection />

      </main>

      {/* --- FOOTER --- */}
      <FooterCustom />
      
    </div>
  );
};