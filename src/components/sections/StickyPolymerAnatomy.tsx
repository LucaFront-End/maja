import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { POLYMER_CATEGORIES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';
import { MolecularScrollScene } from '../three/MolecularScrollScene';

const SHORT_PILLS: Record<string, string> = {
  pe: 'PE',
  pp: 'PP',
  ps: 'PS',
  tpee: 'TPEE',
  recycled: 'rPCR',
};

/**
 * STICKY SECTION #1 (420vh track):
 * Pure Infinite OLED Black (#020305) Full-Viewport 3D Macromolecular Cinema.
 * Zero overlapping side cards, zero grid clutter, zero clipping.
 */
export const StickyPolymerAnatomy: React.FC = () => {
  const { lang, navigateToProduct, triggerQuoteWithPrefill } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress, activeStep } = useScrollProgress(containerRef, POLYMER_CATEGORIES.length);

  const current = POLYMER_CATEGORIES[activeStep] ?? POLYMER_CATEGORIES[0];

  return (
    <section
      id="polymer-anatomy"
      ref={containerRef}
      className="relative h-[420vh] bg-[#020305] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[104px] pt-28 max-sm:pb-[68px] pb-9">
        {/* Subtle radial optical aura */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(122,214,38,0.11) 0%, rgba(2,3,5,0) 58%)',
          }}
        />

        {/* FULL-BLEED UNCLIPPED 100vw x 100vh 3D WEBGL SCENE */}
        <div className="absolute inset-0 w-full h-full">
          <MolecularScrollScene progress={progress} activeStep={activeStep} />
        </div>

        {/* Ultra-thin top scroll progress line */}
        <div className="absolute top-[84px] inset-x-0 h-[1px] bg-white/[0.08] z-20">
          <div
            className="h-full bg-[#7AD626] transition-[width] duration-75"
            style={{ width: `${Math.max(2, progress * 100)}%` }}
          />
        </div>

        {/* TOP-LEFT MINIMALIST WHISPER (No cards, no boxes, pure negative space) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md space-y-1.5"
            >
              <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#7AD626]">
                {current.code} · {current.formula}
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.035em] text-white">
                {current.shortName}
              </h2>
              <p className="text-xs sm:text-sm text-white/55 font-normal">
                {current.headline[lang]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM-CENTER FLOATING APPLE CAMERA-DIAL PILL BAR */}
        <div className="relative z-10 max-w-4xl w-full mx-auto px-4 flex flex-col items-center gap-3">
          {/* Subtle inline live telemetry whisper */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap items-center justify-center gap-5 font-mono-tech text-[11px] text-white/60"
            >
              <span>
                <strong className="text-white font-medium">{current.tensileMPa} MPa</strong>{' '}
                {lang === 'en' ? 'Tensile' : 'Tensión'}
              </span>
              <span className="text-white/20">·</span>
              <span>
                <strong className="text-[#7AD626] font-medium">{current.thermalC}°C</strong>{' '}
                {lang === 'en' ? 'Thermal' : 'Térmico'}
              </span>
              <span className="text-white/20">·</span>
              <span>
                <strong className="text-white font-medium">{current.purity}</strong>{' '}
                {lang === 'en' ? 'Purity' : 'Pureza'}
              </span>
              <span className="hidden sm:inline text-white/20">·</span>
              <span className="hidden sm:inline">MFI {current.mfi}</span>
            </motion.div>
          </AnimatePresence>

          {/* Compact Glass Switcher Dock */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 max-sm:rounded-[24px] rounded-full maja-glass-dark">
            {POLYMER_CATEGORIES.map((cat, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToStickyStep(containerRef, idx, POLYMER_CATEGORIES.length)}
                  className={`relative max-sm:px-3.5 px-4 py-1.5 rounded-full font-mono-tech text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-[#020305]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stickyMolActivePill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#7AD626]"
                    />
                  )}
                  <span className="relative z-10">{SHORT_PILLS[cat.id] ?? cat.shortName}</span>
                </button>
              );
            })}

            <span className="max-sm:hidden h-4 w-px bg-white/15 mx-1.5" />

            <button
              type="button"
              onClick={() => navigateToProduct(current.slug)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#020305] hover:bg-white/90 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>
                {lang === 'en'
                  ? `Explore ${SHORT_PILLS[current.id] ?? current.shortName}`
                  : `Ver ${SHORT_PILLS[current.id] ?? current.shortName}`}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() =>
                triggerQuoteWithPrefill({
                  polymerCategory: current.shortName,
                  grade: current.id === 'recycled' ? 'Recycled' : 'Virgin',
                  sourceLabel: current.name[lang],
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <span>{lang === 'en' ? 'Quote' : 'Cotizar'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
