import React, { useEffect, useRef, useState } from 'react';
import { useMotionValue, useMotionValueEvent, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CIRCULAR_STAGES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

/**
 * STICKY SECTION #3 (440vh track):
 * "The Maja Standard — From Pellet to Your Plant"
 * Apple-Keynote Stacked Depth-Card Scrollytelling:
 * As the user scrolls, 4 crystal-clear photorealistic chapters glide upward in physical
 * Z-depth with smooth spring inertia, inner image parallax, and a 4-segment story progress bar.
 */
export const StickyCircularProcess: React.FC = () => {
  const { lang, triggerQuoteWithPrefill } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const total = CIRCULAR_STAGES.length;
  const { progress } = useScrollProgress(containerRef, total);

  // Spring-smoothed progress eliminates discrete mouse-wheel stepping
  const rawMv = useMotionValue(progress);
  const smoothSpring = useSpring(rawMv, { stiffness: 180, damping: 28, mass: 0.5 });
  const [smoothP, setSmoothP] = useState(progress);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const sync = () => setIsMobile(window.innerWidth < 640);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    rawMv.set(progress);
  }, [progress, rawMv]);

  useMotionValueEvent(smoothSpring, 'change', (v) => {
    setSmoothP(v);
  });

  // Continuous stage float in [0, total - 1] (0.0 -> 3.0)
  const stageFloat = Math.min(total - 1, Math.max(0, smoothP * (total - 1)));
  const activeIdx = Math.min(total - 1, Math.max(0, Math.round(stageFloat)));

  return (
    <section
      id="circular-process"
      ref={containerRef}
      className="relative h-[440vh] bg-[#060709] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[96px] pt-24 max-sm:pb-[66px] pb-7">
        {/* TOP: Minimalist Section Header + 4-Segment Apple Story Progress Bars */}
        <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 max-sm:space-y-2.5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between max-sm:gap-1 gap-3">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#7AD626]">
                  {lang === 'en' ? 'WHY MAJA WORLD WIDE' : 'POR QUÉ ELEGIR MAJA'}
                </div>
                <div className="sm:hidden font-mono-tech text-[11px] text-white/50">
                  <span className="text-[#7AD626] font-semibold">0{activeIdx + 1}</span> / 0{total}
                </div>
              </div>
              <h2 className="font-display max-sm:text-[21px] text-2xl sm:text-4xl font-semibold tracking-[-0.035em] text-white mt-0.5 leading-tight">
                {lang === 'en'
                  ? 'From Pellet to Your Plant. Four Promises.'
                  : 'De la Resina a tu Planta. Cuatro Garantías.'}
              </h2>
            </div>

            <div className="max-sm:hidden font-mono-tech text-xs text-white/50">
              <span className="text-[#7AD626] font-semibold">0{activeIdx + 1}</span> / 0{total}
            </div>
          </div>

          {/* 4 Clickable Segmented Story Progress Bars */}
          <div className="grid grid-cols-4 gap-2.5">
            {CIRCULAR_STAGES.map((st, idx) => {
              // Segment fill calculation: 0 before segment, 0..1 during segment, 1 after
              const segFill =
                idx === 0
                  ? Math.min(1, Math.max(0.15, stageFloat + 0.15))
                  : Math.min(1, Math.max(0, stageFloat - (idx - 1)));

              const isCurrent = idx === activeIdx;

              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => scrollToStickyStep(containerRef, idx, total)}
                  className="group text-left space-y-1.5 cursor-pointer"
                >
                  <div className="h-[3px] w-full rounded-full bg-white/12 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#7AD626]"
                      style={{ width: `${segFill * 100}%` }}
                    />
                  </div>
                  <div
                    className={`hidden sm:flex items-center gap-1.5 font-mono-tech text-[10px] tracking-wider uppercase transition-colors ${
                      isCurrent ? 'text-white' : 'text-white/40 group-hover:text-white/70'
                    }`}
                  >
                    <span className={isCurrent ? 'text-[#7AD626]' : ''}>{st.step}</span>
                    <span className="truncate">{st.eyebrow[lang]}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER PROTAGONIST: Scroll-Driven 3D Stacked Cinema Deck */}
        <div className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-4 min-h-0">
          <div className="relative w-full h-full rounded-[32px]">
            {CIRCULAR_STAGES.map((st, idx) => {
              // How far incoming card `idx` has risen: 0 = waiting below, 1 = fully arrived
              const rawIncoming = idx === 0 ? 1 : Math.min(1, Math.max(0, stageFloat - (idx - 1)));
              const incoming =
                isMobile && idx > 0
                  ? rawIncoming <= 0.32
                    ? 0
                    : (rawIncoming - 0.32) / 0.68
                  : rawIncoming;
              // How far next card `idx + 1` has covered this card: 0 = on top, 1 = buried by next
              const rawCovered = Math.min(1, Math.max(0, stageFloat - idx));
              const covered = isMobile
                ? rawCovered <= 0.32
                  ? 0
                  : (rawCovered - 0.32) / 0.68
                : rawCovered;

              const translateYPercent = (1 - incoming) * (isMobile ? 112 : 106);
              const depthOffsetPx = -covered * 24;
              const scale = 1 - covered * 0.055;
              const dimOpacity = 1 - covered * 0.58;
              const innerImgScale = 1.1 - incoming * 0.1 + covered * 0.03;

              return (
                <div
                  key={st.step}
                  style={{
                    zIndex: idx + 1,
                    transform: `translate3d(0, calc(${translateYPercent.toFixed(
                      2
                    )}% + ${depthOffsetPx.toFixed(1)}px), 0) scale(${scale.toFixed(4)})`,
                    opacity: incoming <= 0.001 ? 0 : 1,
                    willChange: 'transform',
                  }}
                  className="absolute inset-0 rounded-[32px] overflow-hidden bg-[#0E1116] ring-1 ring-inset ring-white/15 shadow-[0_-24px_70px_rgba(0,0,0,0.65)]"
                >
                  {/* Full-Bleed 8K Commercial Photograph with Parallax Counter-Scale */}
                  <img
                    src={st.image}
                    alt={st.title[lang]}
                    style={{
                      transform: `scale(${innerImgScale.toFixed(4)})`,
                      opacity: dimOpacity,
                      willChange: 'transform, opacity',
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Clean Editorial Vignette for Instant Readability */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(6,7,9,0.32) 0%, rgba(6,7,9,0.12) 42%, rgba(6,7,9,0.90) 100%)',
                    }}
                  />

                  {/* Card Content */}
                  <div
                    style={{ opacity: dimOpacity }}
                    className="relative z-10 h-full max-sm:p-5 p-6 sm:p-10 lg:p-12 flex flex-col justify-between"
                  >
                    {/* Top Row: Pill + Giant Metric */}
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <span className="inline-flex items-center gap-2 max-sm:px-2.5 max-sm:py-1 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-xl border border-white/15 font-mono-tech max-sm:text-[9.5px] text-[10.5px] uppercase tracking-widest text-white/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                        {st.step} · {st.eyebrow[lang]}
                      </span>

                      <div className="text-right max-sm:px-3 max-sm:py-1.5 px-4 py-2 rounded-2xl bg-black/45 backdrop-blur-xl border border-white/12 shrink-0">
                        <div className="font-display max-sm:text-xl text-2xl sm:text-4xl font-semibold tracking-tight text-[#7AD626]">
                          {st.metric}
                        </div>
                        <div className="font-mono-tech max-sm:text-[9px] text-[10px] uppercase tracking-wider text-white/70">
                          {st.metricLabel[lang]}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Crystal-Clear Headline, Plain-Human Description & CTA */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between max-sm:gap-4 gap-6">
                      <div className="max-w-2xl max-sm:space-y-1.5 space-y-2.5">
                        <h3 className="font-display max-sm:text-[22px] text-2xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-white">
                          {st.title[lang]}
                        </h3>
                        <p className="text-xs sm:text-base text-white/80 leading-relaxed font-normal max-sm:line-clamp-3">
                          {st.description[lang]}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          triggerQuoteWithPrefill({
                            polymerCategory:
                              idx === 0 ? 'Recycled Polymers' : 'Polyethylene (PE)',
                            grade: idx === 0 ? 'Recycled' : 'Virgin',
                            notes: `Maja Supply Inquiry — ${st.title[lang]}`,
                            sourceLabel: st.eyebrow[lang],
                          })
                        }
                        className="inline-flex items-center gap-2 max-sm:px-4.5 max-sm:py-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#7AD626] text-[#060709] text-xs sm:text-sm font-semibold transition-colors duration-300 shrink-0 self-start md:self-auto cursor-pointer"
                      >
                        <span>
                          {lang === 'en' ? 'Request Supply' : 'Solicitar Suministro'}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Subtle Scroll Hint Footer */}
        <div className="max-sm:hidden relative z-20 text-center font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/35">
          {lang === 'en' ? 'SCROLL TO ADVANCE CHAPTERS' : 'DESLIZA PARA AVANZAR CAPÍTULOS'}
        </div>
      </div>
    </section>
  );
};
