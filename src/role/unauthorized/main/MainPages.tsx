import { useState } from 'react';
import { TopBar } from '../components/TopBar';
import { FooterCustom } from '../components/FooterCustom';

import { WelcomePages } from '../screen/WelcomePages';
import { RentPages } from '../screen/RentPages';
import { BuyPages } from '../screen/BuyPages';
import { SellPages } from '../screen/SellPages';

export const MainPages = () => {
  const [active, setActive] = useState<'welcome' | 'rent' | 'buy' | 'sell'>('welcome');

  const renderScreen = () => {
    switch (active) {
      case 'rent':
        return <RentPages />;
      case 'buy':
        return <BuyPages />;
      case 'sell':
        return <SellPages />;
      default:
        return <WelcomePages />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans text-gray-900 selection:bg-teal-100 selection:text-teal-900">
      <TopBar onChangeScreen={(s) => setActive(s)} activeScreen={active} />

      <div className="pt-28">
        {renderScreen()}
      </div>

      <FooterCustom />
    </div>
  );
};

export default MainPages;
