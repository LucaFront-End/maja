import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { MAJA_COMPANY } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';
import { HeroPolymerScene, type HeroPolymerMode } from '../three/HeroPolymerScene';

const HERO_MODES: Record<
  HeroPolymerMode,
  {
    labelEn: string;
    labelEs: string;
    spec: string;
  }
> = {
  virgin: {
    labelEn: 'Virgin',
    labelEs: 'Virgen',
    spec: '99.98% Purity · 0.25–55 MFI',
  },
  recycled: {
    labelEn: 'Circular PCR',
    labelEs: 'Circular PCR',
    spec: '99.4% Purity · -68% CO₂e',
  },
  tpee: {
    labelEn: 'Specialty TPEE',
    labelEs: 'TPEE Especial',
    spec: '-40° to +148°C · Shore 55D',
  },
};

export const HeroSection: React.FC = () => {
  const { lang, navigateToCatalog } = useSite();
  const [mode, setMode] = useState<HeroPolymerMode>('virgin');

  const active = HERO_MODES[mode];

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-white flex flex-col justify-between max-sm:pt-[104px] sm:pt-28 max-sm:pb-[68px] pb-7 select-none"
    >
      {/* Subtle overhead Apple studio lighting wash — zero grid lines */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 52%, rgba(122,214,38,0.07) 0%, rgba(255,255,255,0) 72%)',
        }}
      />

      {/* TOP: Minimalist Centered Apple Keynote Typography */}
      <motion.div
        initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-3"
      >
        <div className="inline-flex items-center justify-center gap-2 max-sm:gap-1.5 max-sm:text-[9px] text-[10px] font-mono-tech uppercase max-sm:tracking-[0.12em] tracking-[0.22em] text-[#686E77]">
          <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#7AD626]" />
          <span>
            {lang === 'en'
              ? 'U.S. NATIONWIDE POLYMER SUPPLY · THE WOODLANDS, TX'
              : 'SUMINISTRO NACIONAL EN EE. UU. · THE WOODLANDS, TX'}
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-semibold tracking-[-0.045em] leading-[1.02] text-[#0D0F12]">
          {lang === 'en' ? 'Precision, polymerized.' : 'Polímeros en estado puro.'}
        </h1>

        <p className="text-sm sm:text-[17px] text-[#686E77] max-w-xl mx-auto font-normal">
          {lang === 'en'
            ? 'Virgin, specialty, and circular resins delivered across all 48 contiguous U.S. states.'
            : 'Resinas vírgenes, de ingeniería y circulares en los 48 estados contiguos de EE. UU.'}
        </p>
      </motion.div>

      {/* CENTER PROTAGONIST: Unboxed Full-Bleed 60fps Three.js PBR Sculpture */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-sm:h-[31vh] h-[46vh] sm:h-[52vh] max-sm:min-h-[235px] min-h-[340px] max-h-[540px] my-1"
      >
        <HeroPolymerScene mode={mode} />
      </motion.div>

      {/* BOTTOM: Single Floating Apple Glass Control Dock + Whisper Telemetry */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {/* Mode Switcher Dock */}
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full maja-glass-light">
            {(['virgin', 'recycled', 'tpee'] as HeroPolymerMode[]).map((key) => {
              const item = HERO_MODES[key];
              const selected = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="heroCleanModePill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0D0F12]"
                    />
                  )}
                  <span className="relative z-10">
                    {lang === 'en' ? item.labelEn : item.labelEs}
                  </span>
                </button>
              );
            })}

            <span className="hidden md:inline-block h-4 w-px bg-black/10 mx-2" />

            <AnimatePresence mode="wait">
              <motion.span
                key={active.spec}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="hidden md:inline-block font-mono-tech text-[11px] text-[#0D0F12]/75 pr-3"
              >
                {active.spec}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Primary CTA Pill */}
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-medium transition-all shadow-[0_12px_30px_rgba(13,15,18,0.18)]"
          >
            <span>{lang === 'en' ? 'Request Allocation' : 'Cotizar Suministro'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
          </a>

          <button
            type="button"
            onClick={navigateToCatalog}
            className="px-4 py-3 rounded-full text-xs font-semibold text-[#0D0F12] bg-[#F4F5F7] hover:bg-[#EAECEF] transition-colors cursor-pointer"
          >
            {lang === 'en' ? 'Polymer Catalog →' : 'Ver Catálogo →'}
          </button>
        </div>

        {/* Minimalist Hairline Telemetry Strip */}
        <div className="pt-4 border-t border-black/[0.06] max-sm:grid max-sm:grid-cols-2 max-sm:text-center sm:flex sm:flex-wrap items-center justify-center gap-x-10 gap-y-2 text-[11px] font-mono-tech text-[#686E77]">
          <span>
            <strong className="text-[#0D0F12] font-semibold">{MAJA_COMPANY.stats.years}</strong>{' '}
            {lang === 'en' ? 'YEARS' : 'AÑOS'}
          </span>
          <span>
            <strong className="text-[#0D0F12] font-semibold">{MAJA_COMPANY.stats.monthlyTons}</strong>{' '}
            MT / MO
          </span>
          <span>
            <strong className="text-[#0D0F12] font-semibold">{MAJA_COMPANY.stats.branches}</strong>{' '}
            {lang === 'en' ? 'U.S. HUBS' : 'HUBS EE. UU.'}
          </span>
          <span>
            <strong className="text-[#0D0F12] font-semibold">48</strong>{' '}
            {lang === 'en' ? 'STATES COVERED' : 'ESTADOS'}
          </span>
        </div>
      </div>
    </section>
  );
};
