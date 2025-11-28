// src/role/unauthorized/pages/WelcomePages.tsx

// --- 1. Import Komponen Global (Navigasi & Footer) ---
import { TopBar } from "../../../components/TopBar";
import { FooterCustom } from "../../../components/FooterCustom";

// --- 2. Import Komponen Lokal (Bagian-bagian Halaman) ---
import { HeroSection } from "../components/HeroSection";
import { CitySection } from "../components/CarouselLocation"; // Pastikan path ini benar sesuai file kamu
import { TestimonialSection } from "../components/Testimonial"; // Pastikan path ini benar sesuai file kamu
import { AskSection } from "../components/AskSection";

export const WelcomePages = () => {
  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans text-gray-900 selection:bg-teal-100 selection:text-teal-900">
      
      <TopBar />

      <main>
        
        <HeroSection />

        <div className=" border-b border-gray-100">
          <CitySection />
        </div>
        <TestimonialSection />
        <AskSection />

      </main>
      <FooterCustom />
      
    </div>
  );
};