import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { INDUSTRIES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';

const AUTO_ADVANCE_MS = 6500;

/**
 * SECTION 5: Pure Apple-Fluid Cinema Gallery.
 * Uses Apple's signature cubic-bezier(0.32, 0.72, 0, 1) easing, stable non-reflowing
 * typography layers (zero text squishing during expansion), natural optical depth,
 * and an Apple-style expanding pill carousel controller below.
 */
export const IndustriesShowcase: React.FC = () => {
  const { lang, triggerQuoteWithPrefill } = useSite();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDUSTRIES.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + INDUSTRIES.length) % INDUSTRIES.length);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % INDUSTRIES.length);

  return (
    <section
      id="industries"
      className="bg-white max-sm:py-20 py-28 sm:py-36 scroll-mt-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Clean Minimalist Header + Subtle Prev/Next Apple Circle Buttons */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#4C990E]">
              {lang === 'en' ? 'INDUSTRIAL SECTORS' : 'SECTORES INDUSTRIALES'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#0D0F12] mt-1">
              {lang === 'en' ? 'Five sectors. Zero compromise.' : 'Cinco sectores. Cero concesiones.'}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous industry"
              className="w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#E7E9EE] text-[#0D0F12] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next industry"
              className="w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#E7E9EE] text-[#0D0F12] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Ultra-Smooth Apple Cubic-Bezier Expanding Gallery (Zero layout jitter) */}
        <div className="flex flex-col lg:flex-row gap-3.5 lg:h-[560px]">
          {INDUSTRIES.map((ind, idx) => {
            const isOpen = idx === activeIndex;
            const indexCode = `0${idx + 1}`;

            return (
              <div
                key={ind.id}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIndex(idx);
                }}
                style={{
                  transitionProperty: 'flex-grow, flex-basis, height, min-height, box-shadow',
                  transitionDuration: '760ms',
                  transitionTimingFunction: 'cubic-bezier(0.32, 0.72, 0, 1)',
                }}
                className={`group relative max-sm:rounded-[26px] rounded-[32px] overflow-hidden cursor-pointer bg-[#080A0D] ring-1 ring-inset ring-white/10 ${
                  isOpen
                    ? 'lg:flex-[4.6] max-lg:h-[400px] max-lg:min-h-[400px] min-h-[430px] shadow-[0_32px_72px_-20px_rgba(13,15,18,0.34)]'
                    : 'lg:flex-[0.55] max-lg:h-[62px] max-lg:min-h-[62px] min-h-[68px] shadow-none'
                }`}
              >
                {/* Studio Macro Photograph with Silky Scale & Brightness Settle */}
                <img
                  src={ind.image}
                  alt={ind.name[lang]}
                  loading="lazy"
                  style={{
                    transitionProperty: 'transform, opacity, filter',
                    transitionDuration: '1100ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`absolute inset-0 w-full h-full object-cover ${
                    isOpen
                      ? 'scale-100 opacity-95'
                      : 'scale-[1.09] opacity-45 group-hover:opacity-70 group-hover:scale-[1.04]'
                  }`}
                />

                {/* Smooth Natural Vignette */}
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                  style={{
                    background: isOpen
                      ? 'linear-gradient(180deg, rgba(6,8,11,0.04) 0%, rgba(6,8,11,0.08) 54%, rgba(6,8,11,0.88) 100%)'
                      : 'linear-gradient(180deg, rgba(6,8,11,0.40) 0%, rgba(6,8,11,0.84) 100%)',
                  }}
                />

                {/* Collapsed Vertical Label (Fades out cleanly when opening) */}
                <div
                  style={{
                    transitionProperty: 'opacity',
                    transitionDuration: isOpen ? '160ms' : '450ms',
                    transitionDelay: isOpen ? '0ms' : '180ms',
                  }}
                  className={`absolute inset-0 p-5 flex lg:flex-col items-center justify-between ${
                    isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <span className="font-mono-tech text-[11px] text-white/55 group-hover:text-white transition-colors">
                    {indexCode}
                  </span>
                  <span className="font-display text-sm font-medium text-white/90 lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
                    {ind.name[lang]}
                  </span>
                  <span className="hidden lg:block w-1.5 h-1.5 rounded-full bg-white/25 group-hover:bg-[#7AD626] transition-colors" />
                </div>

                {/* Expanded Content Layer (Stable width -> NEVER squishes or wraps mid-transition!) */}
                <div
                  style={{
                    transitionProperty: 'opacity, transform',
                    transitionDuration: isOpen ? '520ms' : '160ms',
                    transitionDelay: isOpen ? '200ms' : '0ms',
                    transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className={`relative z-10 h-full max-sm:p-6 p-7 sm:p-10 flex flex-col justify-between lg:min-w-[520px] ${
                    isOpen
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-3 pointer-events-none max-lg:hidden'
                  }`}
                >
                  {/* Top Spec Pill */}
                  <div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-xl border border-white/12 font-mono-tech text-[10.5px] text-white/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                      {indexCode} · {ind.metricValue}
                    </span>
                  </div>

                  {/* Bottom Title, Resin Pills & Supply CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-2.5 max-w-lg">
                      <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
                        {ind.name[lang]}
                      </h3>
                      <p className="text-xs sm:text-[15px] text-white/75 leading-relaxed">
                        {ind.headline[lang]}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {ind.resins.map((r) => (
                          <span
                            key={r}
                            className="px-2.5 py-1 rounded-full bg-white/[0.1] backdrop-blur-md border border-white/10 font-mono-tech text-[10.5px] text-white/90"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerQuoteWithPrefill({
                          industry: ind.name[lang],
                          notes: `Sector Inquiry: ${ind.name[lang]}`,
                          sourceLabel: ind.name[lang],
                        });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#7AD626] text-[#080A0D] text-xs font-semibold transition-colors duration-300 shrink-0 self-start sm:self-auto cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'Supply Line' : 'Cotizar Sector'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimalist Apple Carousel Progress Pill Controller */}
        <div className="flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F5F7]">
            {INDUSTRIES.map((ind, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={ind.name[lang]}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                    active ? 'w-10 bg-black/15' : 'w-2 bg-black/20 hover:bg-black/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      key={`dot-prog-${ind.id}-${paused ? 'p' : 'r'}`}
                      initial={{ width: paused ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: paused ? 0.2 : AUTO_ADVANCE_MS / 1000,
                        ease: 'linear',
                      }}
                      className="absolute inset-y-0 left-0 bg-[#0D0F12] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
