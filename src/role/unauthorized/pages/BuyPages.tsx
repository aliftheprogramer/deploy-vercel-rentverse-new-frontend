import { TopBar } from '../components/TopBar';
import { FooterCustom } from '../components/FooterCustom';
import { HeroSectionListProperty } from '../components/property/HeroSectionListProperty';
import { ItemProperty } from '../components/property/ItemProperty';

export const BuyPages = () => {
	return (
		<div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
			<TopBar />

			{/* Hero Section */}
			<HeroSectionListProperty listingType="SALE" />

			{/* List Property */}
			<main className="px-6 max-w-[1600px] mx-auto mt-16">
				<div className="flex items-center justify-between mb-8">
					<h2 className="text-3xl font-bold text-gray-800">Properties For Sale</h2>
					<p className="text-gray-500">Showing all available properties for sale</p>
				</div>

				{/* Render only SALE listings */}
				<ItemProperty listingType="SALE" />
			</main>

			<FooterCustom />
		</div>
	);
};

export default BuyPages;

