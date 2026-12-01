import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft } from 'lucide-react';
import { POLYMER_CATEGORIES, type PolymerCategory } from '../../data/majaData';
import {
  ORDERED_PRODUCT_IDS,
  PRODUCT_DETAILS_BY_ID,
  type PolymerProductDetail,
} from '../../data/productPagesData';
import { buildWhatsAppQuoteUrl } from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { WhatsAppIcon } from '../catalog/WhatsAppIcon';
import {
  ProductPelletStudioScene,
  type OpticInspectionMode,
} from '../three/ProductPelletStudioScene';

interface ProductHeroSectionProps {
  category: PolymerCategory;
  detail: PolymerProductDetail;
  onSelectProduct: (slug: string) => void;
  onBackHome: () => void;
}

const SHORT_LABELS: Record<PolymerProductDetail['id'], string> = {
  pe: 'PE',
  pp: 'PP',
  ps: 'PS',
  tpee: 'TPEE',
  recycled: 'rPCR',
};

const OPTIC_MODES: Array<{
  id: OpticInspectionMode;
  en: string;
  es: string;
}> = [
  { id: 'natural', en: 'Natural Optic', es: 'Óptica Natural' },
  { id: 'polarized', en: 'Polarized Stress', es: 'Luz Polarizada' },
  { id: 'wireframe', en: 'CAD Lattice', es: 'Malla CAD' },
];

/**
 * PRODUCT SECTION 1 (Non-Sticky · Full-Viewport Studio Hero):
 * 100mm Macro Single-Pellet Optical Studio with live Optical Mode switcher
 * and effortless 1-click switching across all 5 polymer architectures.
 */
export const ProductHeroSection: React.FC<ProductHeroSectionProps> = ({
  category,
  detail,
  onSelectProduct,
  onBackHome,
}) => {
  const { lang, navigateToCatalog } = useSite();
  const [opticMode, setOpticMode] = useState<OpticInspectionMode>('natural');

  const scrollToDispatch = () => {
    const el = document.getElementById('product-dispatch');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-screen bg-white flex flex-col justify-between max-sm:pt-[104px] pt-28 sm:pt-30 max-sm:pb-[68px] pb-7 select-none">
      {/* Subtle polymer-tinted overhead studio lighting wash */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 58% 48% at 50% 54%, ${detail.accentHex}14 0%, rgba(255,255,255,0) 72%)`,
        }}
      />

      {/* TOP BAR: Back to Home + CAS Whisper + 5-Polymer Architecture Switcher */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-xs font-medium text-[#0D0F12] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{lang === 'en' ? 'Home' : 'Inicio'}</span>
          </button>

          <button
            type="button"
            onClick={navigateToCatalog}
            className="px-3 py-1.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-xs font-medium text-[#4C990E] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Catalog' : 'Catálogo'}
          </button>

          <span className="hidden md:inline font-mono-tech text-[11px] tracking-wider text-[#686E77] ml-1">
            {category.code} · {category.formula}
          </span>
        </div>

        {/* Instant 5-Product Pill Switcher */}
        <div className="inline-flex items-center gap-0.5 p-1 rounded-full bg-[#F4F5F7] border border-black/[0.05]">
          {ORDERED_PRODUCT_IDS.map((pid) => {
            const p = PRODUCT_DETAILS_BY_ID[pid];
            const isCurrent = pid === detail.id;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSelectProduct(p.slug)}
                className={`relative px-3 py-1 rounded-full font-mono-tech text-[11px] font-medium transition-colors cursor-pointer ${
                  isCurrent ? 'text-white' : 'text-[#686E77] hover:text-[#0D0F12]'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="productTopFamilySwitch"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0D0F12]"
                  />
                )}
                <span className="relative z-10">{SHORT_LABELS[pid]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CENTER-TOP: Monumental Minimalist Apple-Keynote Title */}
      <AnimatePresence mode="wait">
        <motion.div
          key={detail.id}
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-4xl mx-auto px-4 text-center max-sm:space-y-2 space-y-2.5 max-sm:mt-2 mt-4"
        >
          <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#4C990E]">
            {detail.molecularStructureLabel[lang]}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.045em] leading-[1.01] text-[#0D0F12]">
            {detail.heroMonumentTitle[lang]}
          </h1>

          <p className="text-sm sm:text-[16.5px] text-[#686E77] max-w-2xl mx-auto font-normal">
            {detail.heroWhisper[lang]}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* PROTAGONIST 3D MACRO SPECIMEN STAGE (Unboxed, Drag-to-Orbit, Zero Clipping) */}
      <div className="relative w-full max-sm:h-[27vh] h-[43vh] sm:h-[48vh] max-sm:min-h-[205px] min-h-[310px] max-h-[500px] my-1">
        <ProductPelletStudioScene productId={detail.id} opticMode={opticMode} />
      </div>

      {/* BOTTOM: Optical Inspection Mode Dock + Hairline Spec Telemetry */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 max-sm:space-y-3 space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {/* 3-Mode Optical Shader Switcher */}
          <div className="inline-flex max-sm:w-full items-center gap-1 p-1.5 rounded-full maja-glass-light">
            {OPTIC_MODES.map((m) => {
              const active = opticMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setOpticMode(m.id)}
                  className={`relative max-sm:flex-1 max-sm:px-2 px-3.5 py-1.5 rounded-full max-sm:text-[11px] text-xs font-medium text-center transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pelletOpticModePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0D0F12]"
                    />
                  )}
                  <span className="relative z-10">{lang === 'en' ? m.en : m.es}</span>
                </button>
              );
            })}

            <span className="hidden md:inline-block h-4 w-px bg-black/10 mx-2" />
            <span className="hidden md:inline-block font-mono-tech text-[11px] text-[#686E77] pr-3">
              IOR {detail.ior} · {lang === 'en' ? 'Drag 360°' : 'Arrastra 360°'}
            </span>
          </div>

          <a
            href={buildWhatsAppQuoteUrl({
              lang,
              productName: category.name[lang],
              acronym: category.code,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="max-sm:flex-1 max-sm:justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs font-semibold transition-all shadow-[0_12px_28px_rgba(29,185,84,0.3)]"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={scrollToDispatch}
            className="max-sm:flex-1 max-sm:justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-medium transition-all shadow-[0_12px_30px_rgba(13,15,18,0.16)] cursor-pointer"
          >
            <span>{lang === 'en' ? 'Quote Category' : 'Cotizar'}</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#7AD626]" />
          </button>
        </div>

        {/* Hairline 4-Point Physical Benchmark Bar */}
        <div className="pt-4 border-t border-black/[0.06] grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {detail.heroSpecs.map((s, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#686E77]">
                {s.label[lang]}
              </div>
              <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[#0D0F12]">
                {s.value}
              </div>
            </div>
          ))}
          <div className="space-y-0.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#686E77]">
              {lang === 'en' ? 'Certifications' : 'Certificaciones'}
            </div>
            <div className="font-mono-tech text-xs sm:text-sm font-semibold text-[#4C990E] truncate">
              {POLYMER_CATEGORIES.find((c) => c.id === detail.id)?.certifications[0] ?? 'ASTM CoA'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
