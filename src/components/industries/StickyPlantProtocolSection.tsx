import React, { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PLANT_PROTOCOL_STEPS } from '../../data/industriesPageData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * INDUSTRIES SECTION 4 ([STICKY SCROLL #2] · 350vh on Pure Swiss Gallery White #FFFFFF):
 * "The Zero-Downtime Plant Protocol" — Minimalist Horizontal Laser-Rail Timeline.
 * Never used anywhere else on the website: pure architectural white space, monumental
 * tabular numerals, and a precision Vernier integration rail drawing T+00H -> T+48H.
 */
export const StickyPlantProtocolSection: React.FC = () => {
  const { lang } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const total = PLANT_PROTOCOL_STEPS.length;
  const { progress, activeStep } = useScrollProgress(containerRef, total);

  const current = PLANT_PROTOCOL_STEPS[activeStep] ?? PLANT_PROTOCOL_STEPS[0];

  return (
    <section
      ref={containerRef}
      className="relative h-[350vh] bg-white text-[#0D0F12] border-t border-black/[0.06]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[100px] pt-28 max-sm:pb-[68px] pb-12 px-4 sm:px-6 lg:px-8">
        {/* Subtle studio radial wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 48%, rgba(122,214,38,0.08) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        {/* TOP HEADER */}
        <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between gap-4">
          <div>
            <div className="font-mono-tech max-sm:text-[9.5px] text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
              {lang === 'en'
                ? '03 · ZERO-DOWNTIME PLANT PROTOCOL'
                : '03 · PROTOCOLO CERO PAROS DE PLANTA'}
            </div>
            <h2 className="font-display max-sm:text-lg text-xl sm:text-3xl font-semibold tracking-[-0.03em] mt-0.5">
              {lang === 'en'
                ? 'From mold qualification to silo replenishment.'
                : 'De la prueba en molde al abasto continuo a silo.'}
            </h2>
          </div>

          <div className="shrink-0 px-3.5 py-1.5 rounded-full bg-[#F4F5F7] font-mono-tech text-xs font-semibold text-[#0D0F12]">
            {current.windowLabel}
          </div>
        </div>

        {/* CENTER SWISS ARCHITECTURAL READOUT */}
        <div className="relative z-10 max-w-6xl w-full mx-auto flex-1 flex items-center min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.code}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 max-sm:gap-4 gap-10 items-center"
            >
              {/* Left Monumental Metric */}
              <div className="lg:col-span-5 max-sm:space-y-1 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[10.5px] font-bold">
                  <span>STEP {current.code}</span>
                  <span>·</span>
                  <span>{current.windowLabel}</span>
                </div>
                <div className="font-display max-sm:text-5xl text-7xl sm:text-[92px] font-semibold tracking-[-0.05em] leading-[0.95] text-[#0D0F12]">
                  {current.metric}
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#4C990E] font-semibold">
                  {current.metricSub[lang]}
                </div>
              </div>

              {/* Right Crisp Editorial Specification Card */}
              <div className="lg:col-span-7 max-sm:p-5 p-8 sm:p-10 rounded-[32px] bg-[#F6F7F9] border border-black/[0.06] max-sm:space-y-3 space-y-4">
                <h3 className="font-display max-sm:text-xl text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-snug text-[#0D0F12]">
                  {current.title[lang]}
                </h3>
                <p className="text-xs sm:text-base text-[#686E77] leading-relaxed max-sm:line-clamp-3">
                  {current.description[lang]}
                </p>
                <div className="pt-2 flex items-center gap-2 font-mono-tech text-xs font-semibold text-[#0D0F12]">
                  <span className="w-5 h-5 rounded-full bg-[#7AD626] text-[#0D0F12] inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{current.deliverable[lang]}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM PRECISION HORIZONTAL LASER RAIL (4 Clickable Stations) */}
        <div className="relative z-10 max-w-6xl w-full mx-auto space-y-3">
          {/* Continuous Laser Progress Track */}
          <div className="relative h-[3px] w-full rounded-full bg-black/[0.08] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#7AD626] transition-[width] duration-75"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {PLANT_PROTOCOL_STEPS.map((st, idx) => {
              const active = idx === activeStep;
              const passed = idx < activeStep;
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => scrollToStickyStep(containerRef, idx, total)}
                  className={`text-left max-sm:p-2 p-3 rounded-2xl transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D0F12] text-white'
                      : passed
                      ? 'bg-[#F4F5F7] text-[#0D0F12]'
                      : 'bg-transparent text-[#686E77] hover:bg-[#F4F5F7]'
                  }`}
                >
                  <div className="font-mono-tech max-sm:text-[9.5px] text-[10.5px] font-semibold flex items-center justify-between">
                    <span className={active ? 'text-[#7AD626]' : ''}>{st.windowLabel}</span>
                    <span className="max-sm:hidden opacity-60">{st.code}</span>
                  </div>
                  <div className="max-sm:hidden font-display text-xs font-medium mt-1 truncate">
                    {st.metricSub[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
