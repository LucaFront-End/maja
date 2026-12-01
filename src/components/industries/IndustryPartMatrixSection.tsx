import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FileDown, ShieldCheck } from 'lucide-react';
import {
  INDUSTRY_VERTICALS,
  type IndustryId,
} from '../../data/industriesPageData';
import {
  buildWhatsAppQuoteUrl,
  getCatalogProductBySlug,
  openPrintableDatasheet,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { WhatsAppIcon } from '../catalog/WhatsAppIcon';

interface IndustryPartMatrixSectionProps {
  activeSectorId: IndustryId;
  onChangeSector: (id: IndustryId) => void;
}

/**
 * INDUSTRIES SECTION 3 (Non-Sticky · Studio Alabaster #F6F7F9):
 * Interactive Component-to-Polymer Engineering Blueprint Matrix.
 * Lets plant engineers pick an exact manufactured end-part (20 parts across 5 verticals)
 * to inspect the recommended Virgin Resin, Circular PCR Alternative, Melt Window, and
 * critical production failure mode eliminated by Maja.
 */
export const IndustryPartMatrixSection: React.FC<IndustryPartMatrixSectionProps> = ({
  activeSectorId,
  onChangeSector,
}) => {
  const { lang, navigateToCatalogItem } = useSite();
  const sector =
    INDUSTRY_VERTICALS.find((v) => v.id === activeSectorId) ?? INDUSTRY_VERTICALS[0];

  const [selectedPartIdx, setSelectedPartIdx] = useState(0);

  useEffect(() => {
    setSelectedPartIdx(0);
  }, [activeSectorId]);

  const activePart = sector.parts[selectedPartIdx] ?? sector.parts[0];
  const virginItem = getCatalogProductBySlug(activePart.virginPolymerSlug);
  const circularItem = getCatalogProductBySlug(activePart.circularPolymerSlug);

  return (
    <section
      id="industry-part-matrix"
      className="max-sm:py-20 py-28 sm:py-36 bg-[#F6F7F9] text-[#0D0F12] border-t border-black/[0.05] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Minimalist Header + 5-Vertical Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
              {lang === 'en'
                ? '02 · COMPONENT-TO-RESIN SPECIFICATION MATRIX'
                : '02 · MATRIZ DE ESPECIFICACIÓN PIEZA A POLÍMERO'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-tight">
              {lang === 'en'
                ? 'Select your part. Lock the exact resin.'
                : 'Elige tu pieza. Asegura la resina exacta.'}
            </h2>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap shrink-0 gap-1.5 p-1.5 max-sm:rounded-2xl rounded-full bg-white border border-black/[0.06] self-start lg:self-auto">
            {INDUSTRY_VERTICALS.map((v) => {
              const active = v.id === sector.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onChangeSector(v.id)}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono-tech text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-white font-semibold' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="partMatrixSectorTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0D0F12]"
                    />
                  )}
                  <span className="relative z-10">{v.shortLabel[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Matrix: Left 5 Cols (4 Manufactured Parts) | Right 7 Cols (Engineering Dossier) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT: 4 Tactile Component Selector Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {sector.parts.map((part, idx) => {
              const selected = idx === selectedPartIdx;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedPartIdx(idx)}
                  className={`text-left p-5 rounded-[24px] border transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-[#0D0F12] text-white border-[#0D0F12] shadow-[0_22px_50px_-16px_rgba(13,15,18,0.28)]'
                      : 'bg-white text-[#0D0F12] border-black/[0.06] hover:border-black/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[10.5px]">
                    <span
                      style={{ color: selected ? sector.accentHex : '#4C990E' }}
                      className="font-semibold uppercase"
                    >
                      0{idx + 1} · {part.process[lang]}
                    </span>
                    <span className={selected ? 'text-white/50' : 'text-[#686E77]'}>
                      {part.standard}
                    </span>
                  </div>
                  <div className="font-display text-base sm:text-lg font-semibold mt-1.5 leading-snug">
                    {part.partName[lang]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: Clean Apple Bento Engineering Blueprint Dossier */}
          <div className="lg:col-span-7 rounded-[32px] bg-white border border-black/[0.07] max-sm:p-6 p-8 sm:p-10 shadow-[0_28px_70px_-24px_rgba(13,15,18,0.09)] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePart.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-black/[0.06]">
                  <div>
                    <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#4C990E]">
                      {sector.name[lang]} · {activePart.standard}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1 leading-tight">
                      {activePart.partName[lang]}
                    </h3>
                  </div>

                  {virginItem && (
                    <button
                      type="button"
                      onClick={() => openPrintableDatasheet(virginItem, lang)}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-xs font-semibold text-[#0D0F12] transition-colors cursor-pointer"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#4C990E]" />
                      <span>{lang === 'en' ? 'TDS PDF' : 'Ficha PDF'}</span>
                    </button>
                  )}
                </div>

                {/* Dual Resin Architecture: Virgin Primary vs. Circular PCR Option */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Virgin Recommendation */}
                  <div className="p-5 rounded-2xl bg-[#F6F7F9] border border-black/[0.05] flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#0D0F12]/60">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4C990E]" />
                        {lang === 'en' ? 'PRIMARY VIRGIN RESIN' : 'RESINA VIRGEN PRIMARIA'}
                      </div>
                      <div className="font-display text-base font-semibold text-[#0D0F12]">
                        {activePart.virginLabel}
                      </div>
                    </div>
                    {virginItem && (
                      <button
                        type="button"
                        onClick={() => navigateToCatalogItem(virginItem.slug)}
                        className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-[#4C990E] hover:underline cursor-pointer self-start"
                      >
                        <span>
                          {lang === 'en' ? 'Inspect Polymer Sheet' : 'Ver Ficha del Polímero'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Circular / Secondary Recommendation */}
                  <div className="p-5 rounded-2xl bg-[#F2F9EA] border border-[#7AD626]/25 flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#2E5D08]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#4C990E]" />
                        {lang === 'en' ? 'CIRCULAR / ESG OPTION' : 'ALTERNATIVA CIRCULAR / ESG'}
                      </div>
                      <div className="font-display text-base font-semibold text-[#0D0F12]">
                        {activePart.circularLabel}
                      </div>
                    </div>
                    {circularItem && (
                      <button
                        type="button"
                        onClick={() => navigateToCatalogItem(circularItem.slug)}
                        className="inline-flex items-center gap-1 font-mono-tech text-xs font-semibold text-[#2E5D08] hover:underline cursor-pointer self-start"
                      >
                        <span>
                          {lang === 'en' ? 'Inspect Circular Option' : 'Ver Opción Circular'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Processing Telemetry Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 px-5 rounded-2xl bg-[#07090E] text-white font-mono-tech">
                  <div>
                    <div className="text-[9.5px] uppercase tracking-wider text-white/45">
                      {lang === 'en' ? 'BARREL MELT' : 'TEMPERATURA'}
                    </div>
                    <div className="text-sm font-semibold text-[#7AD626] mt-0.5">
                      {activePart.meltWindow}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9.5px] uppercase tracking-wider text-white/45">
                      {lang === 'en' ? 'BENCHMARK' : 'DESEMPEÑO'}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">
                      {activePart.cycleOrSpeed}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-[9.5px] uppercase tracking-wider text-white/45">
                      {lang === 'en' ? 'CONVERSION' : 'PROCESO'}
                    </div>
                    <div className="text-xs font-medium text-white/85 mt-0.5 truncate">
                      {activePart.process[lang]}
                    </div>
                  </div>
                </div>

                {/* Production Failure Eliminated */}
                <div className="space-y-1">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                    {lang === 'en'
                      ? 'PRODUCTION FAILURE MODE SOLVED'
                      : 'FALLA DE PRODUCCIÓN RESUELTA'}
                  </div>
                  <p className="text-sm text-[#0D0F12]/85 leading-relaxed">
                    {activePart.failureSolved[lang]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Conversion Row */}
            <div className="pt-6 mt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <a
                href={buildWhatsAppQuoteUrl({
                  lang,
                  productName: `${activePart.virginLabel} — ${activePart.partName[lang]}`,
                  acronym: sector.name[lang],
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_12px_28px_-8px_rgba(29,185,84,0.42)]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Quote This Application on WhatsApp'
                    : 'Cotizar Esta Aplicación por WhatsApp'}
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('industry-allocation-desk');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'Request 25 kg Trial' : 'Pedir Muestra 25 kg'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
