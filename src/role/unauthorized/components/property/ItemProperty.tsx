import { BedDouble, Bath, SquareDashed } from 'lucide-react';
import propertyData from '../../.../../../../data/Property.json';

// --- TYPES ---
// Kita export Types agar bisa dipakai di Page parent juga
export interface Price {
  amount: number;
  currency: string;
  period?: string;
}

export interface Specs {
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
}

export interface Property {
  id: string;
  title: string;
  listingType?: string;
  address: string;
  price: Price;
  specs: Specs;
  description: string; // Tambahkan ini
  features: string[]; // Tambahkan ini
  images: string[];
}

// Tambahkan prop onSelect ke PropertyCard
const PropertyCard = ({ property, onClick }: { property: Property; onClick: (prop: Property) => void }) => {
  
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('id-ID').format(amount);
  };

  const isRent = property.listingType === 'RENT';
  const badgeColor = isRent ? 'bg-teal-400' : 'bg-blue-500'; 
  const badgeText = isRent ? 'For Rent' : 'For Sale';

  const priceDisplay = `${property.price.currency}${formatPrice(property.price.amount)}${property.price.period ? `/${property.price.period}` : ''}`;

  return (
    <div 
      // Tambahkan onClick di sini
      onClick={() => onClick(property)}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 group cursor-pointer"
    >
      <div className="relative h-64 w-full overflow-hidden">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className={`absolute top-4 left-4 ${badgeColor} text-white text-sm font-bold px-4 py-2 rounded-lg shadow-md`}>
          {badgeText}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 truncate">{property.title}</h3>
        <p className="text-gray-500 text-sm mt-1 truncate">{property.address}</p>
        <div className="mt-3 text-rose-500 font-bold text-lg">{priceDisplay}</div>
        <div className="border-t border-gray-100 my-4" />
        <div className="flex justify-between items-center text-gray-600">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-5 h-5 text-gray-800" />
              <span className="font-bold text-sm text-gray-900">{property.specs.bedrooms}</span>
            </div>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Bedrooms</span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5">
              <Bath className="w-5 h-5 text-gray-800" />
              <span className="font-bold text-sm text-gray-900">{property.specs.bathrooms}</span>
            </div>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Bathrooms</span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5">
              <SquareDashed className="w-5 h-5 text-gray-800" />
              <span className="font-bold text-sm text-gray-900">{property.specs.area} {property.specs.areaUnit}</span>
            </div>
            <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Total Area</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Tambahkan prop onPropertySelect ke Main Component
interface ItemPropertyProps {
  listingType?: string;
  onPropertySelect?: (property: Property) => void; // Callback function
}

export const ItemProperty = ({ listingType, onPropertySelect }: ItemPropertyProps) => {
  // Filter Data berdasarkan Listing Type (RENT / SALE)
  const properties = listingType 
    ? propertyData.properties.filter(p => p.listingType === listingType)
    : propertyData.properties;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((item) => (
          <PropertyCard 
            key={item.id} 
            property={item as Property} 
            // Panggil callback saat diklik
            onClick={(p) => onPropertySelect && onPropertySelect(p)} 
          />
        ))}
      </div>

      {properties.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No properties found.
        </div>
      )}
    </div>
  );
};