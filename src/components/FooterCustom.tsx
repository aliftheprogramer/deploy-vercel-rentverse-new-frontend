// src/components/FooterCustom.tsx
import { ArrowRight } from 'lucide-react';

// --- DATA FOOTER ---
// Kita simpan datanya di sini agar mudah diedit tanpa mengacak-acak HTML
const footerSections = [
  {
    title: "Rentverse",
    links: ["Tentang Kami", "Visi & Misi", "Karir", "Kontak"]
  },
  {
    title: "Properti",
    links: ["Listing Terbaru", "Rumah", "Apartemen", "Ruko & Komersial", "Tanah & Lahan"]
  },
  {
    title: "Layanan",
    links: ["Jual Properti", "Beli Properti", "Sewa Properti", "Konsultasi Investasi", "Panduan & FAQ"]
  },
  {
    title: "Informasi",
    links: ["Artikel Properti", "Tips & Inspirasi", "Berita & Event", "Testimoni"]
  },
  {
    title: "Tautan Cepat",
    links: ["Cari Properti", "Daftarkan Properti", "Promo & Penawaran", "Hubungi Agen"]
  },
  {
    title: "Media Sosial",
    links: ["Instagram", "Facebook", "Twitter", "YouTube"]
  }
];

export const FooterCustom = () => {
  return (
    <footer className="bg-[#F5F5F5] pt-16 pb-12 text-sm font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* Grid Layout: 
            - Mobile: 2 Kolom
            - Tablet: 3 Kolom
            - Desktop: 6 Kolom (sesuai gambar) 
        */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12">
          
          {/* Looping Data Section */}
          {footerSections.map((section, index) => (
            <div key={index} className="flex flex-col">
              {/* Judul Kolom */}
              <h3 className="font-bold text-gray-900 mb-6 text-base">
                {section.title}
              </h3>

              {/* List Menu */}
              <ul className="space-y-0">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#" 
                      className="group flex items-center justify-between py-3 border-b border-gray-200 text-gray-500 hover:text-teal-600 transition-colors"
                    >
                      <span>{link}</span>
                      {/* Icon Panah Kecil (muncul/bergeser saat hover - optional effect) */}
                      <ArrowRight className="w-3 h-3 text-gray-300 group-hover:text-teal-500 transition-transform group-hover:-translate-x-1" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Copyright Section (Optional but standard) */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs">
          <p>&copy; {new Date().getFullYear()} Rentverse. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-teal-500">Privacy Policy</a>
            <a href="#" className="hover:text-teal-500">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};