import React from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { getProductBySlugOrId } from './data/productPagesData';
import { getCatalogProductBySlug } from './data/catalogProductsData';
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
import { CatalogHubPage } from './components/catalog/CatalogHubPage';
import { CatalogProductDetailPage } from './components/catalog/CatalogProductDetailPage';
import { IndustriesPage } from './components/industries/IndustriesPage';
import { ChatWidget } from './components/ChatWidget';
import { DatasheetGateModal } from './components/DatasheetGateModal';
import { DatasheetViewerModal } from './components/DatasheetViewerModal';
import { Overlays } from './components/Overlays';
import { Footer } from './components/Footer';
import { SeoManager } from './components/SeoManager';

const AppShell: React.FC = () => {
  const {
    isCatalogOpen,
    isIndustriesOpen,
    activeIndustrySlug,
    activeProductSlug,
    activeCatalogItemSlug,
    navigateToProduct,
    navigateHome,
  } = useSite();

  const activeCatalogItem = activeCatalogItemSlug
    ? getCatalogProductBySlug(activeCatalogItemSlug)
    : null;
  const activeCategory = activeProductSlug ? getProductBySlugOrId(activeProductSlug) : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111315]">
      <SeoManager />
      <Header />
      <main className="flex-1">
        {activeCatalogItem ? (
          /* TIER 3: Informative Individual Product Sheet + Form & WhatsApp (/polymers/:slug) */
          <CatalogProductDetailPage item={activeCatalogItem} />
        ) : activeCategory ? (
          /* TIER 2: 5-Section Interactive 3D Polymer Category Page (/products/:slug) */
          <ProductPageView
            detail={activeCategory}
            onSelectProduct={navigateToProduct}
            onBackHome={() => navigateHome()}
          />
        ) : isIndustriesOpen ? (
          /* DEDICATED 5-SECTION MINIMALIST INDUSTRIES EXPERIENCE (/industries & /industries/:slug) */
          <IndustriesPage initialIndustrySlug={activeIndustrySlug} />
        ) : isCatalogOpen ? (
          /* TIER 1: Master Polymer Categories & Sub-Products Catalog (/catalog) */
          <CatalogHubPage />
        ) : (
          /* HOME */
          <>
            <HeroSection />
            <StickyPolymerAnatomy />
            <PolymerMarketDesk />
            <StickyUSMapSection />
            <IndustriesShowcase />
            <StickyCircularProcess />
            <ReviewsCarouselSection />
            <ContactAllocationSection />
          </>
        )}
      </main>
      <Footer />
      <ChatWidget />
      <DatasheetGateModal />
      <DatasheetViewerModal />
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
