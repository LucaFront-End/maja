import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  INDUSTRY_VERTICALS,
  type IndustryId,
} from '../../data/industriesPageData';
import { getCatalogProductBySlug } from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

interface StickyIndustryMonographSectionProps {
  onSelectSectorForMatrix: (id: IndustryId) => void;
}

/**
 * BESPOKE SVG CAD BLUEPRINT OVERLAY PER INDUSTRY
 * Renders a razor-thin architectural vector HUD over the studio macro photograph.
 */
const IndustryCadHud: React.FC<{ id: IndustryId; accentHex: string }> = ({ id, accentHex }) => {
  return (
    <svg
      viewBox="0 0 420 260"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    >
      {/* Corner Calibration Marks */}
      <path
        d="M 22 36 L 22 22 L 36 22 M 384 22 L 398 22 L 398 36 M 22 224 L 22 238 L 36 238 M 384 238 L 398 238 L 398 224"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
      />

      {id === 'packaging' && (
        <g>
          {/* 5-Layer Co-Extrusion Micron Stack Schematic */}
          {[76, 98, 120, 142, 164].map((y, idx) => (
            <line
              key={y}
              x1="78"
              y1={y}
              x2="342"
              y2={y}
              stroke={idx === 2 ? accentHex : 'rgba(255,255,255,0.38)'}
              strokeWidth={idx === 2 ? 2.2 : 1}
              strokeDasharray={idx === 2 ? 'none' : '5 5'}
            />
          ))}
          <circle cx="210" cy="120" r="5" fill={accentHex} />
        </g>
      )}

      {id === 'automotive' && (
        <g>
          {/* Aerodynamic Deflection & Multi-Axial Impact Curve */}
          <path
            d="M 65 168 Q 165 72 355 112"
            fill="none"
            stroke={accentHex}
            strokeWidth="2.2"
          />
          <path
            d="M 65 186 Q 175 104 355 138"
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.1"
            strokeDasharray="4 6"
          />
          <circle cx="195" cy="112" r="5" fill={accentHex} />
        </g>
      )}

      {id === 'construction' && (
        <g>
          {/* SDR-11 Concentric Hydrostatic Pipe Crosshair */}
          <circle
            cx="210"
            cy="130"
            r="68"
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.2"
          />
          <circle
            cx="210"
            cy="130"
            r="52"
            fill="none"
            stroke={accentHex}
            strokeWidth="2.2"
          />
          <line
            x1="126"
            y1="130"
            x2="294"
            y2="130"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        </g>
      )}

      {id === 'electronics' && (
        <g>
          {/* ±0.04% Micrometer Tolerance Frame */}
          <rect
            x="105"
            y="66"
            width="210"
            height="128"
            rx="18"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.8"
          />
          <rect
            x="122"
            y="82"
            width="176"
            height="96"
            rx="10"
            fill="none"
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </g>
      )}

      {id === 'textiles' && (
        <g>
          {/* High-Velocity Parallel Spinneret Filament Array */}
          {Array.from({ length: 9 }).map((_, idx) => {
            const x = 114 + idx * 24;
            return (
              <line
                key={idx}
                x1={x}
                y1="56"
                x2={x}
                y2="204"
                stroke={idx === 4 ? accentHex : 'rgba(255,255,255,0.32)'}
                strokeWidth={idx === 4 ? 2.2 : 1}
              />
            );
          })}
        </g>
      )}
    </svg>
  );
};

/**
 * INDUSTRIES SECTION 2 ([STICKY SCROLL #1] · 440vh on Architectural Obsidian #05070B):
 * Counter-Scroll Split Monograph — Pinned Swiss Typographic Sector Index on the left,
 * paired with a live CAD-calibrated Studio Aperture & direct clickable Polymer Stack on the right.
 */
export const StickyIndustryMonographSection: React.FC<StickyIndustryMonographSectionProps> = ({
  onSelectSectorForMatrix,
}) => {
  const { lang, navigateToCatalogItem } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const count = INDUSTRY_VERTICALS.length;
  const { progress, activeStep } = useScrollProgress(containerRef, count);

  const current = INDUSTRY_VERTICALS[activeStep] ?? INDUSTRY_VERTICALS[0];

  const jumpToMatrix = (id: IndustryId) => {
    onSelectSectorForMatrix(id);
    const el = document.getElementById('industry-part-matrix');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={containerRef}
      className="relative h-[440vh] bg-[#05070B] text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[98px] pt-28 max-sm:pb-[68px] pb-10 px-4 sm:px-6 lg:px-8">
        {/* Top ultra-thin progress beam */}
        <div className="absolute max-sm:top-[86px] top-[98px] inset-x-0 h-[1px] bg-white/[0.08] z-20">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${Math.max(4, progress * 100)}%`,
              backgroundColor: current.accentHex,
            }}
          />
        </div>

        {/* Subtle ambient radial glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 72% 52%, ${current.accentHex}16 0%, rgba(5,7,11,0) 60%)`,
          }}
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto flex-1 flex flex-col justify-between min-h-0 max-sm:gap-3 gap-6">
          {/* TOP HEADER + COMPACT SECTOR SWITCHER */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span
                className="font-mono-tech max-sm:text-[9.5px] text-[11px] uppercase tracking-[0.22em]"
                style={{ color: current.accentHex }}
              >
                {lang === 'en'
                  ? '01 · VERTICAL MONOGRAPH'
                  : '01 · MONOGRAFÍA INDUSTRIAL'}
              </span>
              <span className="text-white/20">·</span>
              <span className="font-mono-tech text-xs text-white/50">
                {current.code} / 0{count}
              </span>
            </div>

            {/* 5-Sector Pill Bar */}
            <div className="inline-flex flex-wrap items-center justify-center max-sm:gap-1 gap-1 p-1 max-sm:rounded-2xl rounded-full maja-glass-dark">
              {INDUSTRY_VERTICALS.map((v, idx) => {
                const active = idx === activeStep;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => scrollToStickyStep(containerRef, idx, count)}
                    style={{
                      backgroundColor: active ? current.accentHex : 'transparent',
                      color: active ? '#05070B' : '#A6AEB9',
                    }}
                    className={`relative max-sm:px-2.5 px-3.5 py-1 rounded-full font-mono-tech max-sm:text-[10.5px] text-xs whitespace-nowrap cursor-pointer ${
                      active ? 'font-semibold' : 'font-medium hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">
                      <span className="max-sm:hidden">{v.code} · </span>
                      {v.shortLabel[lang]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* MAIN SPLIT COUNTER-SCROLL ARCHITECTURE */}
          <div className="flex-1 min-h-0 flex flex-col justify-center lg:grid lg:grid-cols-12 max-sm:gap-4 gap-8 lg:items-center">
            {/* LEFT 5 COLS: Swiss Monumental Index + Approved Resin Stack */}
            <div className="lg:col-span-5 flex flex-col justify-center max-sm:space-y-2 space-y-5">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.25, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="max-sm:space-y-2 space-y-4"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-mono-tech max-sm:text-3xl text-5xl sm:text-6xl font-semibold tracking-tighter leading-none"
                    style={{ color: current.accentHex }}
                  >
                    {current.code}
                  </span>
                  <span className="font-display max-sm:text-xl text-2xl sm:text-3xl font-semibold text-white">
                    {current.name[lang]}
                  </span>
                </div>

                <h2 className="font-display max-sm:text-base text-xl sm:text-3xl font-medium tracking-[-0.03em] text-white/95 leading-snug">
                  {current.monographHeadline[lang]}
                </h2>

                <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-sm:line-clamp-2">
                  {current.monographChallenge[lang]}
                </p>

                {/* Approved Maja Polymer Grade Pills -> Direct Tier 3 Links */}
                <div className="space-y-1.5 pt-0.5">
                  <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-white/40">
                    {lang === 'en'
                      ? 'APPROVED MAJA RESINS (CLICK TO INSPECT):'
                      : 'RESINAS APROBADAS MAJA (CLIC PARA VER FICHA):'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {current.approvedPolymerSlugs.map((slug) => {
                      const poly = getCatalogProductBySlug(slug);
                      if (!poly) return null;
                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => navigateToCatalogItem(poly.slug)}
                          className="inline-flex items-center gap-1 max-sm:px-2.5 px-3 py-1 rounded-full bg-white/[0.07] hover:bg-white hover:text-[#05070B] border border-white/12 font-mono-tech max-sm:text-[10px] text-[11px] text-white/90 transition-colors cursor-pointer"
                        >
                          <span>{poly.acronym}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-70" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT 7 COLS: CAD-Calibrated Studio Macro Viewport */}
            <div className="lg:col-span-7 w-full max-sm:h-[215px] h-[340px] lg:h-[430px] flex items-center">
              <div className="relative w-full h-full max-sm:rounded-[26px] rounded-[34px] overflow-hidden border border-white/15 bg-[#090C12] shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                {INDUSTRY_VERTICALS.map((v, idx) => {
                  const isCurrent = idx === activeStep;
                  return (
                    <motion.img
                      key={v.id}
                      src={v.image}
                      alt={v.name[lang]}
                      initial={false}
                      animate={{
                        opacity: isCurrent ? 0.82 : 0,
                        scale: isCurrent ? 1.02 : 1.09,
                      }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  );
                })}

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5,7,11,0.42) 0%, rgba(5,7,11,0.18) 45%, rgba(5,7,11,0.88) 100%)',
                  }}
                />

                {/* Bespoke Vector CAD Blueprint Overlay */}
                <IndustryCadHud id={current.id} accentHex={current.accentHex} />

                {/* Top CAD Telemetry Caption */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full maja-glass-dark font-mono-tech max-sm:text-[9px] text-[10px] tracking-wider text-white/90 truncate">
                    {current.cadCaption[lang]}
                  </span>
                </div>

                {/* Bottom CAD Metric Chips + Inspect Parts Button */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {current.cadMetrics.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/12 font-mono-tech max-sm:text-[9.5px] text-[10.5px]"
                        style={{ color: current.accentHex }}
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpToMatrix(current.id)}
                    className="max-sm:hidden inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#05070B] hover:bg-[#7AD626] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>
                      {lang === 'en' ? 'Component Specs' : 'Ver Piezas'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM U.S. CORRIDOR & COMPLIANCE WHISPER */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 sm:pr-44 border-t border-white/[0.08] font-mono-tech text-[10.5px] text-white/50">
            <span className="truncate">
              {lang === 'en' ? 'PRIMARY U.S. CORRIDORS:' : 'CORREDORES EE. UU.:'}{' '}
              <strong className="text-white/85 font-normal">{current.usCorridor[lang]}</strong>
            </span>
            <span className="max-sm:hidden">
              {current.certifications.join(' · ')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
