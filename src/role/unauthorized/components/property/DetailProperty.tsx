import { useState } from 'react';
import { ArrowLeft, BedDouble, Bath, SquareDashed, Calendar, MapPin } from 'lucide-react';
import Modal from '../../../../components/Modal';
import RentAgreementForm from '../../../tenant/components/RentAgreementForm';

interface Property {
  id: string;
  title: string;
  address: string;
  price: {
    amount: number;
    currency: string;
    period?: string;
  };
  specs: {
    bedrooms: number;
    bathrooms: number;
    area: number;
    areaUnit: string;
  };
  description: string;
  features: string[];
  images: string[];
}

interface DetailPropertyProps {
  property: Property;
  onBack: () => void;
}

export const DetailProperty = ({ property, onBack }: DetailPropertyProps) => {
  const [showModal, setShowModal] = useState(false);
  
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('id-ID').format(amount);
  };

  const priceDisplay = `${property.price.currency}${formatPrice(property.price.amount)}${property.price.period ? `/${property.price.period}` : ''}`;

  return (
    <>
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-teal-600 mb-6 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Listings
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* --- LEFT COLUMN --- */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 leading-tight">{property.title}</h1>
            <p className="text-gray-500 mt-2 text-lg">{property.address}</p>
            <div className="text-3xl font-bold text-gray-900 mt-4">
              {priceDisplay}
            </div>
          </div>

          {/* CTA */}
          <div>
            <button
              onClick={() => setShowModal(true)}
              className="w-full sm:w-auto flex items-center justify-between gap-6 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold py-3 px-6 rounded-full border border-gray-300 transition-all group shadow-sm"
            >
                <span>Contact for booking</span>
                <div className="bg-teal-400 p-2 rounded-full text-white group-hover:bg-teal-500 transition-colors">
                    <Calendar className="w-5 h-5" />
                </div>
              </button>
          </div>

          {/* Specs */}
          <div className="flex flex-wrap gap-8 border-b border-gray-200 pb-8">
            <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 font-bold text-xl">
                 <BedDouble className="w-6 h-6 text-gray-700" /> {property.specs.bedrooms}
               </div>
               <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Bedrooms</span>
            </div>
            <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 font-bold text-xl">
                 <Bath className="w-6 h-6 text-gray-700" /> {property.specs.bathrooms}
               </div>
               <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Bathrooms</span>
            </div>
            <div className="flex flex-col gap-1">
               <div className="flex items-center gap-2 font-bold text-xl">
                 <SquareDashed className="w-6 h-6 text-gray-700" /> {property.specs.area} {property.specs.areaUnit}
               </div>
               <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Total Area</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-gray-600 leading-relaxed text-lg text-justify">
              {property.description}
            </p>
          </div>

          {/* Features */}
          <div>
            <h3 className="font-bold text-xl mb-4 text-gray-900">Features</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4">
              {property.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-gray-700 font-medium">
                  <span className="text-teal-500">→</span> {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div>
            <h3 className="font-bold text-xl mb-4 text-gray-900">Show Location</h3>
            <div className="w-full h-[240px] bg-gray-100 rounded-3xl border border-gray-200 flex items-center justify-center relative overflow-hidden shadow-inner">
               <div className="absolute inset-0 opacity-40 grayscale" style={{
                   backgroundImage: 'url("https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg")',
                   backgroundSize: 'cover',
                   backgroundPosition: 'center'
               }}></div>
               <div className="z-10 flex flex-col items-center text-teal-600 bg-white/80 p-4 rounded-xl shadow-sm backdrop-blur-sm">
                  <MapPin className="w-8 h-8 mb-2 animate-bounce" />
                  <span className="font-semibold text-sm">Map Visualization</span>
               </div>
            </div>
          </div>

        </div>

        {/* --- RIGHT COLUMN: IMAGES (BALANCED HEIGHT) --- */}
        <div className="lg:col-span-5 h-full">
          <div className="flex flex-col gap-4 h-full">
            {/* Gambar Utama (sedikit lebih tinggi) */}
            <div className="w-full h-[320px] rounded-[32px] overflow-hidden shadow-md">
              <img
                src={property.images[0]}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                alt="Main"
              />
            </div>

            {/* Dua gambar kecil */}
            <div className="grid grid-cols-2 gap-4">
              <div className="h-[200px] rounded-[24px] overflow-hidden shadow-sm">
                <img
                  src={property.images[1] || property.images[0]}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  alt="Detail 1"
                />
              </div>
              <div className="h-[200px] rounded-[24px] overflow-hidden shadow-sm">
                <img
                  src={property.images[2] || property.images[0]}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  alt="Detail 2"
                />
              </div>
            </div>

            {/* Gambar Bawah diperbesar agar sejajar dengan tinggi konten kiri */}
            <div className="w-full h-[340px] rounded-[32px] overflow-hidden shadow-sm">
              <img
                src={property.images[3] || property.images[0]}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
                alt="Detail 3"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
    {showModal && (
      <Modal onClose={() => setShowModal(false)}>
        <RentAgreementForm initialProperty={property} onClose={() => setShowModal(false)} />
      </Modal>
    )}
    </>
  );
};