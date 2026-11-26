import React, { useEffect, useState } from 'react';
import { POLYMER_CATEGORIES } from '../../data/majaData';
import type { PolymerProductDetail } from '../../data/productPagesData';
import { ProductHeroSection } from './ProductHeroSection';
import { StickyPhysicsBenchSection } from './StickyPhysicsBenchSection';
import { ProductGradeExplorerSection } from './ProductGradeExplorerSection';
import { StickyPartGenesisSection } from './StickyPartGenesisSection';
import { ProductSampleDispatchSection } from './ProductSampleDispatchSection';

interface ProductPageViewProps {
  detail: PolymerProductDetail;
  onSelectProduct: (slug: string) => void;
  onBackHome: () => void;
}

/**
 * Dedicated 5-Section Apple-Minimalist Individual Product Experience.
 * Zero Home section repetition; combines 2 full-viewport Sticky Scroll masterworks
 * with 3 interactive studio & engineering sections.
 */
export const ProductPageView: React.FC<ProductPageViewProps> = ({
  detail,
  onSelectProduct,
  onBackHome,
}) => {
  const category =
    POLYMER_CATEGORIES.find((c) => c.id === detail.id) ?? POLYMER_CATEGORIES[0];

  const [selectedSku, setSelectedSku] = useState<string>(detail.grades[0].sku);

  useEffect(() => {
    setSelectedSku(detail.grades[0].sku);
  }, [detail]);

  return (
    <>
      {/* 1. [Non-Sticky] 100mm Macro Single-Pellet 3D Optical Studio */}
      <ProductHeroSection
        category={category}
        detail={detail}
        onSelectProduct={onSelectProduct}
        onBackHome={onBackHome}
      />

      {/* 2. [Sticky Scroll #1] 3D Continuum Rheology, Impact & Crystallinity Bench */}
      <StickyPhysicsBenchSection detail={detail} />

      {/* 3. [Non-Sticky] Interactive SKU Grade & Shear-Viscosity / Radar Lab */}
      <ProductGradeExplorerSection
        detail={detail}
        selectedSku={selectedSku}
        onSelectSku={setSelectedSku}
      />

      {/* 4. [Sticky Scroll #2] Full-Viewport Optical Aperture Part Genesis Cinema */}
      <StickyPartGenesisSection detail={detail} />

      {/* 5. [Non-Sticky] Direct 25kg Sample & Railcar Dispatch Bar + Next Polymer Portal */}
      <ProductSampleDispatchSection
        detail={detail}
        selectedSku={selectedSku}
        onSelectSku={setSelectedSku}
        onNavigateProduct={onSelectProduct}
      />
    </>
  );
};
