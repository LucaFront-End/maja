import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, MapPin, ShieldCheck } from 'lucide-react';
import { PARTNER_REVIEWS } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';

const AUTO_ROTATE_MS = 7000;

const TRUST_TELEMETRY = [
  '4.97 / 5.0 U.S. INDUSTRIAL RATING',
  '99.8% ON-TIME SILO & FTL DISPATCH',
  '500+ ACTIVE AMERICAN CONVERTERS',
  '100% ASTM CERTIFICATE OF ANALYSIS',
  'ZERO COMPROMISED LOTS',
  'THE WOODLANDS, TX HEADQUARTERS',
];

/**
 * Signed shortest circular offset in [-floor(N/2), +floor(N/2)]
 */
function getCircularOffset(idx: number, active: number, total: number): number {
  let diff = idx - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

/**
 * Editorial 3D Coverflow / Perspective Stack Reviews Carousel ("Verified U.S. Production Logbook").
 * Combines flanking 3D depth cards, drag/swipe inertia, optical blur-reveal quotes,
 * and a dark-obsidian verified production telemetry pillar inside each review card.
 */
export const ReviewsCarouselSection: React.FC = () => {
  const { lang, triggerQuoteWithPrefill } = useSite();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  const total = PARTNER_REVIEWS.length;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, activeIndex, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="reviews"
      className="relative bg-white max-sm:py-20 py-28 sm:py-36 overflow-hidden border-t border-black/[0.05]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle overhead ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 42%, rgba(122,214,38,0.06) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Minimalist Header + Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 max-w-5xl mx-auto">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
              <span>
                {lang === 'en' ? 'VERIFIED U.S. PARTNER LOGBOOK' : 'RESEÑAS VERIFICADAS EN EE. UU.'}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#0D0F12]">
              {lang === 'en'
                ? 'Trusted on the factory floor.'
                : 'Probado en líneas reales de producción.'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="w-10 h-10 rounded-full bg-[#F4F5F7] hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D PERSPECTIVE STACK / COVERFLOW STAGE */}
        <div
          className="relative max-sm:h-[530px] h-[520px] sm:h-[430px] lg:h-[395px] flex items-center justify-center select-none"
          style={{ perspective: '1600px' }}
        >
          {PARTNER_REVIEWS.map((rev, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 1;

            return (
              <motion.div
                key={rev.id}
                animate={{
                  x: `${offset * 58}%`,
                  scale: isCenter ? 1 : 0.86,
                  rotateY: offset * -12,
                  opacity: isCenter ? 1 : isVisible ? 0.36 : 0,
                  zIndex: isCenter ? 30 : isVisible ? 15 : 0,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 29,
                  mass: 0.85,
                }}
                drag={isCenter ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60 || info.velocity.x < -350) {
                    goNext();
                  } else if (info.offset.x > 60 || info.velocity.x > 350) {
                    goPrev();
                  }
                }}
                onClick={() => {
                  if (!isCenter && isVisible) setActiveIndex(idx);
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  pointerEvents: isVisible ? 'auto' : 'none',
                  filter: isCenter ? 'blur(0px)' : 'blur(1.5px)',
                }}
                className={`absolute w-full max-w-4xl max-sm:rounded-[26px] rounded-[34px] maja-studio-card max-sm:p-2.5 p-3 sm:p-3.5 ${
                  isCenter
                    ? 'cursor-grab active:cursor-grabbing'
                    : 'cursor-pointer max-sm:!opacity-0 max-sm:!pointer-events-none'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 max-sm:gap-2.5 gap-3.5 items-stretch h-full">
                  {/* LEFT 8 COLS: Editorial Quote & Verified Attribution */}
                  <div className="lg:col-span-8 max-sm:p-4 p-5 sm:p-8 flex flex-col justify-between max-sm:gap-3.5 gap-6">
                    {/* Top Precision Stars & Verified Lot Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1" aria-label="5 out of 5 rating">
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg
                            key={star}
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="#7AD626"
                          >
                            <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
                          </svg>
                        ))}
                        <span className="font-mono-tech text-[10.5px] text-[#686E77] ml-2">
                          5.0 · {rev.yearsPartner}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F4F5F7] font-mono-tech text-[10px] text-[#0D0F12]/75">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#4C990E]" />
                        {lang === 'en' ? 'VERIFIED LOT PARTNER' : 'CLIENTE LOTE VERIFICADO'}
                      </span>
                    </div>

                    {/* Optical Blur-Reveal Executive Quote */}
                    <AnimatePresence mode="wait">
                      <motion.blockquote
                        key={`${rev.id}-${lang}`}
                        initial={{ opacity: 0.65, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        transition={{ duration: 0.35 }}
                        className="font-display max-sm:text-[15px] text-lg sm:text-[22px] font-normal tracking-[-0.02em] leading-[1.45] text-[#0D0F12]"
                      >
                        “{rev.quote[lang]}”
                      </motion.blockquote>
                    </AnimatePresence>

                    {/* Executive Identity & U.S. Plant Hub */}
                    <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-full bg-[#0D0F12] text-white font-display text-xs font-semibold flex items-center justify-center tracking-wider shrink-0">
                          {rev.initials}
                        </div>
                        <div>
                          <div className="font-display text-sm font-semibold text-[#0D0F12]">
                            {rev.author}
                          </div>
                          <div className="text-xs text-[#686E77]">
                            {rev.role[lang]} · {rev.companyType[lang]}
                          </div>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F5F7] font-mono-tech text-[11px] text-[#0D0F12]">
                        <MapPin className="w-3 h-3 text-[#4C990E]" />
                        {rev.city}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT 4 COLS: Dark Obsidian Verified Production Telemetry Pillar */}
                  <div className="lg:col-span-4 max-sm:rounded-[20px] rounded-[26px] bg-[#080A0E] text-white max-sm:p-4 p-6 sm:p-7 flex flex-col justify-between max-sm:gap-3 gap-5">
                    <div className="max-sm:flex max-sm:items-baseline max-sm:justify-between max-sm:gap-3">
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/45">
                          {lang === 'en' ? 'MEASURED OUTCOME' : 'IMPACTO EN PLANTA'}
                        </div>
                        <div className="font-display max-sm:text-3xl text-4xl sm:text-5xl font-semibold tracking-tight text-[#7AD626] max-sm:mt-0.5 mt-2">
                          {rev.impactValue}
                        </div>
                      </div>
                      <div className="text-xs text-white/75 sm:mt-1.5 leading-snug max-sm:text-right">
                        {rev.impactLabel[lang]}
                      </div>
                    </div>

                    <div className="max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-3 sm:space-y-3 max-sm:pt-3 pt-4 border-t border-white/10">
                      <div className="max-sm:shrink-0">
                        <div className="font-mono-tech text-[9.5px] uppercase tracking-widest text-white/40">
                          {lang === 'en' ? 'SUPPLIED GRADE' : 'GRADO SUMINISTRADO'}
                        </div>
                        <div className="font-mono-tech text-xs text-white font-medium mt-0.5">
                          {rev.suppliedSku}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          triggerQuoteWithPrefill({
                            polymerCategory: rev.polymerCategory,
                            grade: rev.grade,
                            city: rev.city,
                            notes: `Reference Spec: ${rev.suppliedSku} (${rev.companyType[lang]})`,
                            sourceLabel: rev.suppliedSku,
                          });
                        }}
                        className="sm:w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#7AD626] text-white hover:text-[#080A0E] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>
                          {lang === 'en' ? 'Configure This Grade' : 'Cotizar Este Grado'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Expanding Apple Pill Controller */}
        <div className="flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F4F5F7]">
            {PARTNER_REVIEWS.map((rev, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={rev.author}
                  className={`relative h-2 rounded-full overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
                    active ? 'w-10 bg-black/15' : 'w-2 bg-black/20 hover:bg-black/40'
                  }`}
                >
                  {active && (
                    <motion.span
                      key={`rev-prog-${rev.id}-${paused ? 'p' : 'r'}`}
                      initial={{ width: paused ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: paused ? 0.2 : AUTO_ROTATE_MS / 1000,
                        ease: 'linear',
                      }}
                      className="absolute inset-y-0 left-0 bg-[#0D0F12] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Whisper-Minimalist Edge-Masked Proof Stream */}
          <div className="w-full max-w-4xl overflow-hidden maja-ticker-mask pt-2">
            <div className="maja-ticker-track items-center gap-10 font-mono-tech text-[10.5px] tracking-widest text-[#686E77]">
              {[...TRUST_TELEMETRY, ...TRUST_TELEMETRY].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span className="w-1 h-1 rounded-full bg-[#7AD626]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
