import React from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { getProductBySlugOrId } from './data/productPagesData';
import { Header } from './components/Header';
import { HeroSection } from './components/sections/HeroSection';
import { StickyPolymerAnatomy } from './components/sections/StickyPolymerAnatomy';
import { PolymerMarketDesk } from './components/sections/PolymerMarketDesk';
import { StickyUSMapSection } from './components/sections/StickyUSMapSection';
import { IndustriesShowcase } from './components/sections/IndustriesShowcase';
import { StickyCircularProcess } from './components/sections/StickyCircularProcess';
import { ReviewsCarouselSection } from './components/sections/ReviewsCarouselSection';
import { ContactAllocationSection } from './components/sections/ContactAllocationSection';
import { ProductPageView } from './components/product/ProductPageView';
import { ChatWidget } from './components/ChatWidget';
import { Overlays } from './components/Overlays';
import { Footer } from './components/Footer';

const AppShell: React.FC = () => {
  const { activeProductSlug, navigateToProduct, navigateHome } = useSite();
  const activeProduct = activeProductSlug ? getProductBySlugOrId(activeProductSlug) : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111315]">
      <Header />
      <main className="flex-1">
        {activeProduct ? (
          <ProductPageView
            detail={activeProduct}
            onSelectProduct={navigateToProduct}
            onBackHome={() => navigateHome()}
          />
        ) : (
          <>
            {/* 1. Hero: Minimalist Isometric Polymer Architecture */}
            <HeroSection />
            {/* 2. [Sticky Scroll #1] Molecular Polymer Anatomy */}
            <StickyPolymerAnatomy />
            {/* 3. Real-Time Polymer TradingView & Procurement Terminal */}
            <PolymerMarketDesk />
            {/* 4. [Sticky Scroll #2] U.S. Nationwide Map, Zones & Dynamic Cities */}
            <StickyUSMapSection />
            {/* 5. Industrial Applications Architectural Shutter Stage */}
            <IndustriesShowcase />
            {/* 6. [Sticky Scroll #3] Circular Polymer Purification & Maja Heritage */}
            <StickyCircularProcess />
            {/* 7. Verified U.S. Partner Reviews 3D Coverflow Carousel */}
            <ReviewsCarouselSection />
            {/* 8. Direct U.S. Polymer Allocation Console & Quote Form */}
            <ContactAllocationSection />
          </>
        )}
      </main>
      <Footer />
      <ChatWidget />
      <Overlays />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <SiteProvider>
      <AppShell />
    </SiteProvider>
  );
};

export default App;
