import { TopBar } from '../components/TopBar';
import { FooterCustom } from '../components/FooterCustom';

export const BuyPages = () => {
	return (
		<div className="min-h-screen bg-gray-50 font-sans text-gray-900">
			<TopBar />
			<main className="pt-28 px-6 max-w-6xl mx-auto">
				<h1 className="text-3xl font-bold mb-4">Buy Properties</h1>
				<p className="text-gray-600">Listing of properties available to buy will appear here.</p>
			</main>
			<FooterCustom />
		</div>
	);
};

export default BuyPages;

