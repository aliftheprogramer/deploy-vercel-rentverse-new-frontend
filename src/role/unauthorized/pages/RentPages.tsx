// src/role/unauthorized/pages/RentPages.tsx
import { useState } from 'react';
import { TopBar } from '../../../features/auth/components/TopBar';
import { FooterCustom } from '../../../features/auth/components/FooterCustom';
import { HeroSectionListProperty } from '../components/property/HeroSectionListProperty';
import { ItemProperty, type Property } from '../components/property/ItemProperty'; 
import { DetailProperty } from '../components/property/DetailProperty';

export const RentPages = () => {
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

    const handlePropertySelect = (property: Property) => {
        setSelectedProperty(property);
        window.scrollTo(0, 0); 
    };

    const handleBackToList = () => {
        setSelectedProperty(null);
        window.scrollTo(0, 0);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
            <TopBar />
            
            {/* HERO SECTION: Muncul hanya jika TIDAK ada property yang dipilih */}
            {!selectedProperty && (
                <HeroSectionListProperty />
            )}

            {/* --- BAGIAN 1: DETAIL PROPERTY (FULL WIDTH) --- */}
            {/* Kita taruh di LUAR main container list agar bisa full width */}
            {selectedProperty && (
                <div className="w-full bg-white pt-28 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Container dalam agar konten tetap rapi di tengah meski background full */}
                    <div className="w-full px-6 md:px-12">
                        <DetailProperty 
                            property={selectedProperty} 
                            onBack={handleBackToList} 
                        />
                    </div>
                </div>
            )}

            {/* --- BAGIAN 2: LIST PROPERTY (CONTAINED) --- */}
            <main className={`px-6 max-w-[1600px] mx-auto ${selectedProperty ? 'mt-12' : 'mt-16'}`}>
                
                {/* Divider jika Detail sedang aktif */}
                {selectedProperty && (
                    <div className="border-t border-gray-200 mb-12"></div>
                )}

                <div id="listing-section">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">
                            {selectedProperty ? "Other Properties You Might Like" : "Latest Rental Listings"}
                        </h2>
                        <p className="text-gray-500">
                            Showing all available properties for rent
                        </p>
                    </div>
                    
                    <ItemProperty 
                        listingType="RENT" 
                        onPropertySelect={handlePropertySelect} 
                    /> 
                </div>

            </main>

            <FooterCustom />
        </div>
    );
};

export default RentPages;