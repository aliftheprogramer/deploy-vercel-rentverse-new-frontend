// src/role/unauthorized/components/AskSection.tsx
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import faqData from '../../../../data/Faq.json';

// --- SUB-COMPONENT: ACCORDION ITEM ---
interface AccordionItemProps {
  item: {
    id: number;
    question: string;
    answer: string;
  };
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem = ({ item, isOpen, onClick }: AccordionItemProps) => {
  return (
    <div 
      className={`border transition-all duration-300 rounded-[32px] overflow-hidden ${
        isOpen 
          ? 'bg-[#EAEAEA] border-transparent' // Warna saat terbuka (abu-abu agak gelap dikit)
          : 'bg-[#F9F9F9] border-gray-200'    // Warna saat tertutup (putih/abu sangat terang)
      }`}
    >
      {/* Header (Question & Icon) */}
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none"
      >
        <h3 className="text-lg md:text-xl font-medium text-gray-900">
          {item.question}
        </h3>
        
        {/* Circle Icon */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
          isOpen ? 'bg-teal-400 text-white' : 'bg-teal-100 text-teal-600'
        }`}>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {/* Content (Answer) */}
      {/* Menggunakan logic CSS transition untuk height */}
      <div 
        className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100 pb-8' : 'max-h-0 opacity-0'
        }`}
      >
        {/* Divider Line */}
        <div className="h-[1px] w-full bg-gray-300 mb-4" />
        
        <p className="text-gray-500 leading-relaxed text-sm md:text-base">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

// --- MAIN COMPONENT: ASK SECTION ---
export const AskSection = () => {
  // State untuk melacak ID mana yang sedang terbuka
  // Default null jika ingin tertutup semua, atau angka ID jika ingin ada yang terbuka default
  const [openId, setOpenId] = useState<number | null>(2); 

  const handleToggle = (id: number) => {
    // Jika diklik ID yang sama -> tutup (set null), jika beda -> buka ID itu
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 bg-[#F8F9FA]"> {/* Background abu-abu muda keseluruhan */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <div className="space-y-6 sticky top-24">
            {/* Pill Label */}
            <div className="inline-block border border-gray-300 rounded-full px-4 py-2 text-xs text-gray-500 font-medium">
              Have questions? We have answers.
            </div>

            {/* Heading Besar */}
            <h2 className="text-4xl md:text-6xl font-normal text-gray-900 leading-tight">
              Frequently Asked <br />
              <span className="text-teal-400 font-medium">Questions</span>
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-lg leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet consectetur. Sit dolor dui ultricies nunc mattis. 
              Mollis eleifend nisl adipiscing velit et eget. Morbi dictumst bibendum ac pharetra.
            </p>
          </div>

          {/* --- RIGHT COLUMN: ACCORDION LIST --- */}
          <div className="flex flex-col gap-4">
            {faqData.faqs.map((faq) => (
              <AccordionItem 
                key={faq.id}
                item={faq}
                isOpen={openId === faq.id}
                onClick={() => handleToggle(faq.id)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};