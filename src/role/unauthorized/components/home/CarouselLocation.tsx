import cityData from '../../../../data/City.json'; // Pastikan path ini sesuai

interface City {
  id: number;
  name: string;
  propertuCOunt: number;
  image: string;
}

// --- SUB-COMPONENT: CITY CARD ---
const CityCard = ({ city }: { city: City }) => {
  return (
    <div className="min-w-[280px] md:min-w-[320px] snap-center group cursor-pointer">
      {/* Wrapper Image */}
      <div className="h-[300px] w-full rounded-3xl overflow-hidden relative shadow-sm">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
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

// --- MAIN COMPONENT: CITY SECTION ---
export const CitySection = () => {
  return (
    // 1. Container utama dibuat 'w-full' tanpa padding x (horizontal) agar mepet ujung
    <section className="py-12 w-full bg-transparent">
      
      {/* 2. Container Scroll */}
      <div 
        className="flex gap-6 overflow-x-auto pb-8 snap-x scroll-smooth no-scrollbar px-6 md:px-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
      >
        {cityData.citys.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
        
        {/* Spacer di ujung kanan agar kartu terakhir tidak kepotong saat discroll mentok */}
        <div className="w-6 shrink-0" />
      </div>

    </section>
  );
};