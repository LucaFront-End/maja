import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PolymerProductDetail } from '../../data/productPagesData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';
import { PolymerPhysicsScene } from '../three/PolymerPhysicsScene';

interface StickyPhysicsBenchSectionProps {
  detail: PolymerProductDetail;
}

/**
 * PRODUCT SECTION 2 ([STICKY SCROLL #1] · 370vh on Infinite OLED Black #030407):
 * Full-viewport 3D Polymer Continuum Physics Bench scrubbing through:
 *   01 · Melt Rheology & Shear Flow
 *   02 · Multi-Axial Tensile & Impact Load
 *   03 · Crystalline / Thermal Lock
 */
export const StickyPhysicsBenchSection: React.FC<StickyPhysicsBenchSectionProps> = ({ detail }) => {
  const { lang } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const stages = detail.physicsProfile.stages;
  const { progress, activeStep } = useScrollProgress(containerRef, stages.length);

  const activeStage = stages[activeStep] ?? stages[0];

  return (
    <section
      ref={containerRef}
      className="relative h-[370vh] bg-[#030407] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[98px] pt-28 max-sm:pb-[68px] pb-9">
        {/* Subtle radial optical aura */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 56%, ${detail.accentHex}1c 0%, rgba(3,4,7,0) 62%)`,
          }}
        />

        {/* FULL-BLEED 60FPS THREE.JS BESPOKE POLYMER PHYSICS SCENE */}
        <div className="absolute inset-0 w-full h-full">
          <PolymerPhysicsScene
            productId={detail.id}
            progress={progress}
            accentHex={detail.accentHex}
          />
        </div>

        {/* Hairline Scroll Progress Bar */}
        <div className="absolute max-sm:top-[86px] top-[98px] inset-x-0 h-[1px] bg-white/[0.08] z-20">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${Math.max(3, progress * 100)}%`,
              backgroundColor: detail.accentHex,
            }}
          />
        </div>

        {/* TOP HUD: Minimalist Left Stage Whisper + Right Monumental Telemetry Readout */}
        <div className="relative z-10 max-w-7xl w-full mx-auto max-sm:px-4 px-6 sm:px-10 flex flex-col sm:flex-row sm:items-start justify-between max-sm:gap-2.5 gap-6 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${detail.id}-${activeStage.step}-left`}
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-lg max-sm:space-y-1 space-y-2"
            >
              <div
                className="font-mono-tech max-sm:text-[10px] text-[11px] uppercase tracking-[0.22em]"
                style={{ color: detail.accentHex }}
              >
                {activeStage.step} / 03 · {activeStage.label[lang]}
              </div>
              <h2 className="font-display max-sm:text-[21px] text-2xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight text-white">
                {activeStage.headline[lang]}
              </h2>
              <p className="text-xs sm:text-sm text-white/55 leading-relaxed max-w-md max-sm:line-clamp-2">
                {activeStage.caption[lang]}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${detail.id}-${activeStage.step}-right`}
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.96, filter: 'blur(6px)' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="max-sm:flex max-sm:items-baseline max-sm:gap-2 sm:text-right shrink-0"
            >
              <div
                className="font-mono-tech max-sm:text-2xl text-4xl sm:text-6xl font-semibold tracking-tight"
                style={{ color: detail.accentHex }}
              >
                {activeStage.primaryMetric}
              </div>
              <div className="font-mono-tech max-sm:text-[11px] text-xs text-white/80 mt-0.5">
                {activeStage.primaryUnit}
              </div>
              <div className="max-sm:hidden font-mono-tech text-[10.5px] text-white/45 mt-1">
                {activeStage.secondaryReadout[lang]}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM FLOATING GLASS REGIME DIAL */}
        <div className="relative z-10 max-w-2xl w-full mx-auto px-4 flex flex-col items-center gap-2.5">
          <div className="inline-flex items-center max-sm:gap-0.5 gap-1 p-1.5 rounded-full maja-glass-dark">
            {stages.map((st, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => scrollToStickyStep(containerRef, idx, stages.length)}
                  className={`relative max-sm:px-2.5 px-4 py-1.5 rounded-full font-mono-tech max-sm:text-[9.5px] text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-[#030407]' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="physicsBenchPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: detail.accentHex }}
                    />
                  )}
                  <span className="relative z-10">
                    {st.step} · {st.label[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
