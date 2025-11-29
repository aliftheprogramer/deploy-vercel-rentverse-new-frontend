import { TopBar } from '../../../features/auth/components/TopBar';
import { FooterCustom } from '../../../features/auth/components/FooterCustom';

export const SellPages = () => {
	return (
		<div className="min-h-screen bg-gray-50 font-sans text-gray-900">
			<TopBar />
			<main className="pt-28 px-6 max-w-6xl mx-auto">
				<h1 className="text-3xl font-bold mb-4">Sell Properties</h1>
				<p className="text-gray-600">Information about selling properties and how to list will appear here.</p>
			</main>
			<FooterCustom />
		</div>
	);
};

export default SellPages;

