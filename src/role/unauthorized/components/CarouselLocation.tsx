//src/role/unauthorized/components/HeroSection.tsx
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Data
import cityData from '../../../data/City.json';

// --- TYPES ---
interface City {
  id: number;
  name: string;
  propertuCOunt: number; // Sesuai JSON kamu
  image: string;
}

// ==========================================
// 1. SUB-COMPONENT: CITY CARD
// ==========================================
const CityCard = ({ city }: { city: City }) => {
  return (
    <div className="min-w-[280px] md:min-w-[320px] snap-center group cursor-pointer">
      {/* Wrapper Image dengan Overflow Hidden untuk efek zoom */}
      <div className="h-[300px] w-full rounded-3xl overflow-hidden relative shadow-sm">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay gradient halus di bawah supaya teks lebih terbaca jika mau ditaruh di dalam gambar, 
            tapi sesuai request teks ditaruh di luar. */}
      </div>

      {/* Text Section */}
      <div className="mt-4 text-center">
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">
          {city.name}
        </h3>
        <p className="text-gray-500 text-sm mt-1">
          {city.propertuCOunt} Property
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 2. SUB-COMPONENT: HEADER & CONTROLS
// ==========================================
interface HeaderProps {
  onScroll: (direction: 'left' | 'right') => void;
}

const SectionHeader = ({ onScroll }: HeaderProps) => {
  return (
    <div className="flex justify-between items-end mb-8 px-2">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Explore Cities</h2>
        <p className="text-gray-500 mt-2">Find your perfect home in your favorite city</p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-2">
        <button 
          onClick={() => onScroll('left')}
          className="p-3 rounded-full border border-gray-200 hover:bg-teal-50 hover:border-teal-400 hover:text-teal-600 transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={() => onScroll('right')}
          className="p-3 rounded-full bg-teal-500 text-white shadow-lg hover:bg-teal-600 transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 3. MAIN COMPONENT: CITY SECTION
// ==========================================
export const CitySection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Logic untuk handle scroll via tombol
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 340; // Kira-kira lebar satu kartu + gap

      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-16 max-w-7xl mx-auto px-6 md:px-12">
      
      {/* Panggil Header dengan fungsi scroll */}
      <SectionHeader onScroll={scroll} />

      {/* --- CAROUSEL CONTAINER --- */}
      {/* overflow-x-auto: Agar bisa discroll horizontal
          scrollbar-hide: (Perlu plugin atau custom CSS) Untuk menyembunyikan scrollbar bawaan
          snap-x: Agar saat stop scroll, dia berhenti pas di tengah kartu (snapping)
      */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 snap-x scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} // Hide scrollbar native
      >
        {cityData.citys.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>

    </section>
  );
};