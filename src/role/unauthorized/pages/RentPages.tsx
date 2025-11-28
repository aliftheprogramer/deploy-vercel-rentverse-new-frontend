// src/role/unauthorized/pages/RentPages.tsx
import { TopBar } from '../components/TopBar';
import { FooterCustom } from '../components/FooterCustom';
import { HeroSectionListProperty } from '../components/property/HeroSectionListProperty';
import { ItemProperty } from '../components/property/ItemProperty'; // <--- Import Component Baru

export const RentPages = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
            <TopBar />
            
            {/* Hero Section */}
            <HeroSectionListProperty listingType="RENT" />

            {/* List Property */}
            <main className="px-6 max-w-[1600px] mx-auto mt-16">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-bold text-gray-800">Latest Listings</h2>
                    <p className="text-gray-500">Showing all available properties</p>
                </div>
                
                {/* Panggil Component List Disini (hanya RENT) */}
                <ItemProperty listingType="RENT" /> 
            </main>

            <FooterCustom />
        </div>
    );
};

export default RentPages;