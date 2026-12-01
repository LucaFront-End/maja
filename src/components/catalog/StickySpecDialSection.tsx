import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileDown } from 'lucide-react';
import {
  openPrintableDatasheet,
  type CatalogPolymerItem,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

interface StickySpecDialSectionProps {
  item: CatalogPolymerItem;
  accentHex: string;
}

/**
 * SECTION 2 OF /polymers/:slug ([STICKY SCROLL #1] · 360vh on Studio Alabaster #F7F8FA):
 * Replaces boring HTML spec tables with a Monumental Horological ASTM Precision Instrument Dial.
 * As the user scrolls, a Vernier needle & luminous arc sweep 360° across all 6 ASTM properties,
 * morphing the giant center laboratory readout in real time.
 */
export const StickySpecDialSection: React.FC<StickySpecDialSectionProps> = ({
  item,
  accentHex,
}) => {
  const { lang } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const specs = item.technicalSheet;
  const count = specs.length;
  const { progress, activeStep } = useScrollProgress(containerRef, count);

  const currentSpec = specs[activeStep] ?? specs[0];
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const sync = () => setIsMobile(window.innerWidth < 640);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  // Dial geometry
  const R = 172;
  const circumference = 2 * Math.PI * R;
  const dashOffset = circumference * (1 - Math.max(0.06, progress));
  const needleAngleDeg = progress * 300; // 0° .. 300° across the 6 stations (60° apart)

  return (
    <section ref={containerRef} className="relative h-[360vh] bg-[#F7F8FA] text-[#0D0F12]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[100px] pt-28 max-sm:pb-[68px] pb-9 px-4 sm:px-8">
        {/* Subtle radial studio glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 52%, ${accentHex}16 0%, rgba(247,248,250,0) 60%)`,
          }}
        />

        {/* TOP MINIMALIST HEADER + PDF TRIGGER */}
        <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <div className="font-mono-tech max-sm:text-[9.5px] text-[10.5px] uppercase tracking-[0.22em] text-[#4C990E]">
              {lang === 'en'
                ? '01 · ASTM LABORATORY TELEMETRY'
                : '01 · TELEMETRÍA DE LABORATORIO ASTM'}
            </div>
            <h2 className="font-display max-sm:text-lg text-xl sm:text-3xl font-semibold tracking-[-0.03em] mt-0.5 leading-snug">
              {lang === 'en' ? 'Scrub certified properties.' : 'Explora sus propiedades certificadas.'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => openPrintableDatasheet(item, lang)}
            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 max-sm:px-3.5 px-4 py-2 rounded-full bg-white hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white border border-black/[0.08] max-sm:text-[11px] text-xs font-semibold transition-colors shadow-xs cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5 shrink-0 text-[#4C990E]" />
            <span>{lang === 'en' ? 'Full PDF Sheet' : 'Ficha PDF'}</span>
          </button>
        </div>

        {/* CENTER PROTAGONIST: MONUMENTAL HOROLOGICAL ASTM VERNIER DIAL */}
        <div className="relative z-10 flex-1 flex items-center justify-center my-1 min-h-0">
          <div className="relative max-sm:w-[292px] max-sm:h-[292px] w-[330px] h-[330px] sm:w-[440px] sm:h-[440px] flex items-center justify-center">
            <svg viewBox="0 0 440 440" className="w-full h-full overflow-visible">
              {/* 72 Precision Laser-Etched Vernier Degree Ticks */}
              {Array.from({ length: 72 }).map((_, i) => {
                const a = (i * 5 * Math.PI) / 180;
                const isMajor = i % 12 === 0;
                const r1 = isMajor ? 186 : 191;
                const r2 = 198;
                return (
                  <line
                    key={i}
                    x1={220 + Math.cos(a) * r1}
                    y1={220 + Math.sin(a) * r1}
                    x2={220 + Math.cos(a) * r2}
                    y2={220 + Math.sin(a) * r2}
                    stroke={isMajor ? 'rgba(13,15,18,0.35)' : 'rgba(13,15,18,0.12)'}
                    strokeWidth={isMajor ? 1.6 : 1}
                  />
                );
              })}

              {/* Base Track Circle */}
              <circle
                cx="220"
                cy="220"
                r={R}
                fill="white"
                fillOpacity="0.82"
                stroke="rgba(13,15,18,0.08)"
                strokeWidth="2"
              />

              {/* Active Sweeping Luminous Arc */}
              <circle
                cx="220"
                cy="220"
                r={R}
                fill="none"
                stroke={accentHex}
                strokeWidth="4"
                strokeLinecap="round"
                transform="rotate(-90 220 220)"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />

              {/* Rotating Precision Indicator Needle Tip */}
              <g transform={`rotate(${needleAngleDeg - 90} 220 220)`}>
                <line
                  x1="220"
                  y1="220"
                  x2={220 + R}
                  y2="220"
                  stroke="rgba(13,15,18,0.08)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle
                  cx={220 + R}
                  cy="220"
                  r="7"
                  fill={accentHex}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              </g>

              {/* 6 Interactive Perimeter Station Nodes */}
              {specs.map((_sp, idx) => {
                const deg = -90 + idx * (360 / count);
                const rad = (deg * Math.PI) / 180;
                const nx = 220 + Math.cos(rad) * R;
                const ny = 220 + Math.sin(rad) * R;
                const active = idx === activeStep;

                return (
                  <g
                    key={idx}
                    onClick={() => scrollToStickyStep(containerRef, idx, count)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={nx}
                      cy={ny}
                      r={active ? 14 : 9}
                      fill={active ? '#0D0F12' : '#FFFFFF'}
                      stroke={active ? accentHex : 'rgba(13,15,18,0.22)'}
                      strokeWidth="2"
                    />
                    <text
                      x={nx}
                      y={ny + 3.5}
                      textAnchor="middle"
                      fill={active ? '#FFFFFF' : '#0D0F12'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      0{idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* CENTER DIGITAL READOUT INSIDE DIAL */}
            <div className="absolute max-sm:inset-11 inset-16 flex flex-col items-center justify-center text-center pointer-events-none px-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${item.id}-spec-${activeStep}`}
                  initial={
                    isMobile
                      ? { opacity: 0, y: 6 }
                      : { opacity: 0, y: 10, filter: 'blur(6px)' }
                  }
                  animate={
                    isMobile
                      ? { opacity: 1, y: 0 }
                      : { opacity: 1, y: 0, filter: 'blur(0px)' }
                  }
                  exit={
                    isMobile
                      ? { opacity: 0, y: -5 }
                      : { opacity: 0, y: -8, filter: 'blur(6px)' }
                  }
                  transition={{ duration: isMobile ? 0.16 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="max-sm:space-y-1.5 space-y-2"
                >
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech max-sm:text-[9.5px] text-[10.5px] font-bold">
                    {currentSpec.method}
                  </span>

                  <div className="font-mono-tech max-sm:text-3xl text-4xl sm:text-5xl font-semibold tracking-tight text-[#0D0F12]">
                    {currentSpec.value}
                  </div>

                  {currentSpec.unit !== '—' && (
                    <div className="font-mono-tech max-sm:text-[10.5px] text-xs uppercase tracking-widest text-[#4C990E] font-semibold">
                      {currentSpec.unit}
                    </div>
                  )}

                  <div className="font-display max-sm:text-xs text-sm sm:text-base font-medium text-[#4D4D4D] max-w-[200px] sm:max-w-[220px] mx-auto pt-0.5">
                    {currentSpec.property[lang]}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* BOTTOM CLICKABLE PILL STRIP */}
        <div className="relative z-10 max-w-5xl w-full mx-auto flex flex-wrap items-center justify-center max-sm:gap-1 gap-1.5">
          {specs.map((sp, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToStickyStep(containerRef, idx, count)}
                className={`max-sm:px-3 px-3.5 max-sm:py-1 py-1.5 rounded-full font-mono-tech max-sm:text-[10px] text-[11px] transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#0D0F12] text-white font-semibold shadow-sm'
                    : 'bg-white text-[#4D4D4D] hover:text-[#0D0F12] border border-black/[0.06]'
                }`}
              >
                0{idx + 1} · {sp.property[lang].split('(')[0].trim()}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
