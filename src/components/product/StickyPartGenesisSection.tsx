import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PolymerProductDetail } from '../../data/productPagesData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

interface StickyPartGenesisSectionProps {
  detail: PolymerProductDetail;
}

/**
 * PRODUCT SECTION 4 ([STICKY SCROLL #2] · 5 DISTINCT SCROLL CHOREOGRAPHIES):
 *  - PE ('pe'): Horizontal Panoramic Split-Aperture Curtain Reveal
 *  - PP ('pp'): 3-Column Differential Vertical Parallax Triptych
 *  - PS ('ps'): Circular Leica Camera-Iris Optical Diaphragm + Rotating Degree Ring
 *  - TPEE ('tpee'): Horizontal CNC Linear-Rail Dolly Track (3 Sliding Stations)
 *  - Recycled ('recycled'): Hyperspectral NIR Laser Scanline Before-to-After Wipe
 */
export const StickyPartGenesisSection: React.FC<StickyPartGenesisSectionProps> = ({ detail }) => {
  const { lang } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const acts = detail.genesisActs;
  const { progress, activeStep } = useScrollProgress(containerRef, acts.length);

  const currentAct = acts[activeStep] ?? acts[0];

  // PE Split Curtain inset (starts narrow vertical slit, opens wide)
  const peInsetX = Math.max(0, (1 - Math.min(1, progress * 1.45)) * 26);

  // PS Circular Camera Iris radius (24% -> 78%)
  const psCircleRadius = 24 + progress * 54;

  // Recycled Laser Scanline X position (8% -> 94%)
  const recLaserPct = 8 + progress * 86;

  return (
    <section ref={containerRef} className="relative h-[360vh] bg-[#05070B] text-white">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[100px] pt-28 max-sm:pb-[68px] pb-9 px-4 sm:px-8">
        <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-between max-sm:gap-3.5 gap-5 min-h-0">
          {/* TOP BAR */}
          <div className="flex items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-0.5 min-w-0">
              <div
                className="font-mono-tech max-sm:text-[9.5px] text-[10.5px] uppercase tracking-[0.22em]"
                style={{ color: detail.accentHex }}
              >
                {lang === 'en'
                  ? 'FROM GRANULE TO FINISHED PART'
                  : 'DEL GRÁNULO A LA PIEZA TERMINADA'}
              </div>
              <div className="font-display max-sm:text-base text-lg sm:text-2xl font-semibold text-white/90 max-sm:truncate">
                {detail.polymerFamilyTitle[lang]}
              </div>
            </div>

            {/* Act Stepper Pills */}
            <div className="inline-flex shrink-0 items-center max-sm:gap-1 gap-1.5 max-sm:p-1 p-1.5 rounded-full maja-glass-dark">
              {acts.map((a, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={a.act}
                    type="button"
                    onClick={() => scrollToStickyStep(containerRef, idx, acts.length)}
                    className={`relative max-sm:px-2.5 px-3.5 py-1 rounded-full font-mono-tech max-sm:text-[11px] text-xs font-semibold transition-colors cursor-pointer ${
                      active ? 'text-[#05070B]' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`genesisActPill-${detail.id}`}
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: detail.accentHex }}
                      />
                    )}
                    <span className="relative z-10">{a.act}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =====================================================================
              CHOREOGRAPHY 1 (PE): HORIZONTAL PANORAMIC SPLIT-CURTAIN APERTURE
             ===================================================================== */}
          {detail.id === 'pe' && (
            <div className="relative flex-1 min-h-[340px] max-h-[560px] flex items-center justify-center">
              <div
                className="relative w-full h-full rounded-[32px] overflow-hidden border border-white/15"
                style={{
                  clipPath: `inset(0% ${peInsetX.toFixed(2)}% 0% ${peInsetX.toFixed(2)}% round 32px)`,
                }}
              >
                {acts.map((act, idx) => (
                  <motion.img
                    key={act.act}
                    src={act.image}
                    alt={act.title[lang]}
                    initial={false}
                    animate={{ opacity: idx === activeStep ? 1 : 0, scale: idx === activeStep ? 1 : 1.07 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/35 to-transparent" />
              </div>
            </div>
          )}

          {/* =====================================================================
              CHOREOGRAPHY 2 (PP): 3-COLUMN DIFFERENTIAL VERTICAL PARALLAX TRIPTYCH
             ===================================================================== */}
          {detail.id === 'pp' && (
            <div className="relative flex-1 max-sm:min-h-[260px] min-h-[340px] max-h-[560px] grid grid-cols-1 md:grid-cols-3 max-sm:gap-2.5 gap-4 items-stretch">
              {acts.map((act, idx) => {
                const active = idx === activeStep;
                const yShift = (idx - 1) * (0.5 - progress) * 56;
                return (
                  <button
                    key={act.act}
                    type="button"
                    onClick={() => scrollToStickyStep(containerRef, idx, acts.length)}
                    style={{ transform: `translateY(${yShift.toFixed(1)}px)` }}
                    className={`max-md:!transform-none relative max-sm:rounded-[22px] rounded-[28px] overflow-hidden border text-left transition-all duration-300 cursor-pointer ${
                      active
                        ? 'border-[#8ED242]/70 opacity-100 shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
                        : 'border-white/10 opacity-40 hover:opacity-70'
                    }`}
                  >
                    <img
                      src={act.image}
                      alt={act.title[lang]}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/40 to-transparent" />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full maja-glass-dark font-mono-tech text-xs text-[#8ED242]">
                      {act.act} · {act.blueprintMetric}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* =====================================================================
              CHOREOGRAPHY 3 (PS): CIRCULAR LEICA CAMERA-IRIS OPTICAL DIAPHRAGM
             ===================================================================== */}
          {detail.id === 'ps' && (
            <div className="relative flex-1 min-h-[340px] max-h-[560px] flex items-center justify-center">
              {/* Rotating Optical F-Stop Degree Calibration Ring */}
              <svg
                viewBox="0 0 320 320"
                className="pointer-events-none absolute w-[320px] sm:w-[440px] h-auto opacity-35"
                style={{ transform: `rotate(${(progress * 120).toFixed(1)}deg)` }}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="152"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="1"
                  strokeDasharray="2 8"
                />
              </svg>

              <div
                className="relative w-full h-full rounded-[32px] overflow-hidden"
                style={{
                  clipPath: `circle(${psCircleRadius.toFixed(1)}% at 50% 50%)`,
                }}
              >
                {acts.map((act, idx) => (
                  <motion.img
                    key={act.act}
                    src={act.image}
                    alt={act.title[lang]}
                    initial={false}
                    animate={{ opacity: idx === activeStep ? 1 : 0 }}
                    transition={{ duration: 0.55 }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/90 via-transparent to-transparent" />
              </div>
            </div>
          )}

          {/* =====================================================================
              CHOREOGRAPHY 4 (TPEE): HORIZONTAL CNC LINEAR-RAIL SLIDING TRACK
             ===================================================================== */}
          {detail.id === 'tpee' && (
            <div className="relative flex-1 max-sm:min-h-[260px] min-h-[340px] max-h-[560px] overflow-hidden flex items-center">
              <div
                className="flex max-sm:shrink-0 max-sm:gap-0 gap-6 w-[300%] h-full transition-transform duration-150 ease-out"
                style={{
                  transform: `translate3d(-${(progress * 66.666).toFixed(3)}%, 0, 0)`,
                }}
              >
                {acts.map((act) => (
                  <div
                    key={act.act}
                    className="relative w-1/3 max-sm:px-1 h-full shrink-0"
                  >
                    <div className="relative w-full h-full rounded-[32px] overflow-hidden border border-white/15">
                      <img
                        src={act.image}
                        alt={act.title[lang]}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent" />
                      <div className="absolute top-5 right-5 px-4 py-1.5 rounded-full maja-glass-dark font-mono-tech text-sm font-semibold text-[#A3E635]">
                        {act.blueprintMetric}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* =====================================================================
              CHOREOGRAPHY 5 (RECYCLED): HYPERSPECTRAL NIR LASER SCANLINE WIPE
             ===================================================================== */}
          {detail.id === 'recycled' && (
            <div className="relative flex-1 min-h-[340px] max-h-[560px] rounded-[32px] overflow-hidden border border-white/15">
              {/* Base Layer: Raw Feedstock (Act 01) */}
              <img
                src={acts[0].image}
                alt={acts[0].title[lang]}
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-110"
              />
              {/* Purified Finished Circular Output Revealed Left-of-Laser (Act 03) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0% ${(100 - recLaserPct).toFixed(2)}% 0% 0%)` }}
              >
                <img
                  src={acts[2].image}
                  alt={acts[2].title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Glowing Vertical NIR Laser Scan Beam */}
              <div
                className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#7AD626] shadow-[0_0_24px_6px_rgba(122,214,38,0.85)]"
                style={{ left: `${recLaserPct.toFixed(2)}%` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent" />
            </div>
          )}

          {/* UNIFIED MINIMALIST BOTTOM TELEMETRY CAPTION */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between max-sm:gap-2.5 gap-4 pt-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${detail.id}-bottom-${currentAct.act}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="max-w-2xl space-y-1"
              >
                <div
                  className="font-mono-tech text-[10px] uppercase tracking-[0.2em]"
                  style={{ color: detail.accentHex }}
                >
                  {currentAct.act} · {currentAct.eyebrow[lang]}
                </div>
                <h3 className="font-display max-sm:text-lg text-xl sm:text-3xl font-semibold text-white leading-snug">
                  {currentAct.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-white/60 max-sm:line-clamp-2">{currentAct.summary[lang]}</p>
              </motion.div>
            </AnimatePresence>

            <div className="sm:text-right shrink-0 font-mono-tech">
              <div className="max-sm:text-xl text-2xl sm:text-3xl font-semibold" style={{ color: detail.accentHex }}>
                {currentAct.blueprintMetric}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-white/50">
                {currentAct.blueprintLabel[lang]}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
