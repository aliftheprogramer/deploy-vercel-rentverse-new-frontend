import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import testimonialData from '../../../../data/Testimoni.json';

interface Testimoni {
  id: number;
  nama: string;
  imageUrl: string;
  logoCompany: string;
  deskripsi: string;
  namaCompany: string;
}

const TestimonialCard = ({ item }: { item: Testimoni }) => {
  return (
    <div className="min-w-[350px] md:min-w-[400px] bg-[#F2F4F7] p-8 rounded-[32px] snap-center hover:bg-white hover:shadow-lg transition-all duration-300 border border-gray-300 hover:border-gray-400">
      
      <div className="flex justify-between items-center mb-6">
        <div className="w-16 h-16 rounded-full p-1 bg-white shadow-sm">
           <img 
             src={item.imageUrl} 
             alt={item.nama} 
             className="w-full h-full rounded-full object-cover"
           />
        </div>
        <div className="h-10 px-4 flex items-center justify-center bg-white border border-gray-200 rounded-xl">
           <img 
             src={item.logoCompany} 
             alt="Company" 
             className="h-5 w-auto object-contain"
           />
        </div>
      </div>

      <div className="mb-8">
        <Quote className="w-8 h-8 text-gray-800 mb-3 fill-gray-800" />
        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
          {item.deskripsi}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-1 h-12 bg-teal-400 rounded-full"></div>
        <div>
          <h4 className="text-lg font-bold text-gray-900">{item.nama}</h4>
          <p className="text-sm text-gray-400 font-medium">{item.namaCompany}</p>
        </div>
      </div>

    </div>
  );
};

interface HeaderProps {
  onScroll: (direction: 'left' | 'right') => void;
}

const SectionHeader = ({ onScroll }: HeaderProps) => {
  return (
    // justify-between: Membuat Teks mentok Kiri, Tombol mentok Kanan
    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 w-full">
      <div className="max-w-xl">
        <h2 className="text-3xl md:text-5xl font-normal text-gray-900">
          What Our <span className="text-teal-400 font-medium">Clients</span> Say
        </h2>
        <p className="text-gray-400 mt-4 text-lg leading-relaxed">
          Lihat apa kata mereka yang telah menemukan hunian impian mereka melalui Rentverse.
        </p>
      </div>

<div className="flex gap-4">
        {/* TOMBOL KIRI */}
        <button 
          onClick={() => onScroll('left')}
          // PERUBAHAN: w-12 h-12 -> w-16 h-16 (Lebih Besar)
          className="w-16 h-16 rounded-full bg-teal-400 flex items-center justify-center text-white hover:bg-teal-500 transition-colors shadow-md hover:shadow-lg"
        >
          {/* PERUBAHAN ICON: w-6 h-6 -> w-8 h-8 */}
          <ChevronLeft className="w-8 h-8" />
        </button>

        {/* TOMBOL KANAN */}
        <button 
          onClick={() => onScroll('right')}
          // PERUBAHAN: w-12 h-12 -> w-16 h-16 (Lebih Besar)
          className="w-16 h-16 rounded-full bg-teal-400 flex items-center justify-center text-white hover:bg-teal-500 transition-colors shadow-md hover:shadow-lg"
        >
          {/* PERUBAHAN ICON: w-6 h-6 -> w-8 h-8 */}
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export const TestimonialSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 420;

      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-20 bg-[#F9F9F9]">
      
      {/* 1. HEADER (Full Width dengan Padding sama dengan Carousel) */}
      <div className="w-full px-6 md:px-12">
        <SectionHeader onScroll={scroll} />
      </div>

      {/* 2. CAROUSEL (Full Width dengan Padding sama dengan Header) */}
      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-8 snap-x scroll-smooth no-scrollbar px-6 md:px-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {testimonialData.testimonis.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
        
        {/* Spacer di ujung kanan */}
        <div className="w-6 shrink-0" />
      </div>

    </section>
  );
};