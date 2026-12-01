import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Factory,
} from 'lucide-react';
import { MAJA_COMPANY } from '../../data/majaData';
import {
  CONVERSION_PROCESS_OPTIONS,
  getIndustryBySlugOrId,
  INDUSTRY_VERTICALS,
  type IndustryId,
} from '../../data/industriesPageData';
import { buildWhatsAppQuoteUrl } from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { IndustryPrecisionScene } from '../three/IndustryPrecisionScene';
import { WhatsAppIcon } from '../catalog/WhatsAppIcon';
import { StickyIndustryMonographSection } from './StickyIndustryMonographSection';
import { IndustryPartMatrixSection } from './IndustryPartMatrixSection';
import { StickyPlantProtocolSection } from './StickyPlantProtocolSection';

interface IndustriesPageProps {
  initialIndustrySlug?: string | null;
}

const US_PLANT_STATES = [
  'Texas (TX)',
  'California (CA)',
  'Michigan (MI)',
  'Illinois (IL)',
  'Georgia (GA)',
  'Ohio (OH)',
  'Pennsylvania (PA)',
  'North Carolina (NC)',
  'South Carolina (SC)',
  'Tennessee (TN)',
  'Indiana (IN)',
  'Florida (FL)',
  'Arizona (AZ)',
  'New Jersey (NJ)',
];

/**
 * DEDICATED 5-SECTION APPLE-MINIMALIST INDUSTRIES EXPERIENCE (/industries & /industries/:slug)
 * Zero section repetition from Home, Catalog, Category, or Polymer pages:
 *  1. [Non-Sticky · Gallery White] Split Hero + Interactive 3D CAD Industrial Part Studio
 *  2. [Sticky Scroll #1 · Obsidian] Counter-Scroll Split Monograph + Bespoke SVG CAD Blueprints
 *  3. [Non-Sticky · Alabaster] Interactive 20-Part Component-to-Polymer Engineering Matrix
 *  4. [Sticky Scroll #2 · Swiss White] Horizontal Laser-Rail Zero-Downtime Plant Protocol
 *  5. [Non-Sticky · Obsidian & White] OEM & Plant Conversion Line Allocation Studio
 */
export const IndustriesPage: React.FC<IndustriesPageProps> = ({ initialIndustrySlug }) => {
  const { lang, navigateHome, navigateToCatalog, navigateToProduct, navigateToIndustry } =
    useSite();

  const resolvedInitial = getIndustryBySlugOrId(initialIndustrySlug) ?? INDUSTRY_VERTICALS[0];
  const [heroSectorId, setHeroSectorId] = useState<IndustryId>(resolvedInitial.id);
  const [matrixSectorId, setMatrixSectorId] = useState<IndustryId>(resolvedInitial.id);

  // Section 5 OEM Plant Desk State
  const [deskSectorId, setDeskSectorId] = useState<IndustryId>(resolvedInitial.id);
  const [processId, setProcessId] = useState<string>(CONVERSION_PROCESS_OPTIONS[0].id);
  const [monthlyVolume, setMonthlyVolume] = useState('20 MT Full Truckload');
  const [plantState, setPlantState] = useState(US_PLANT_STATES[0]);
  const [plantContact, setPlantContact] = useState('');
  const [plantEmail, setPlantEmail] = useState('');
  const [plantPhone, setPlantPhone] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    const matched = getIndustryBySlugOrId(initialIndustrySlug);
    if (matched) {
      setHeroSectorId(matched.id);
      setMatrixSectorId(matched.id);
      setDeskSectorId(matched.id);
    }
  }, [initialIndustrySlug]);

  const activeHero =
    INDUSTRY_VERTICALS.find((v) => v.id === heroSectorId) ?? INDUSTRY_VERTICALS[0];
  const activeProcess =
    CONVERSION_PROCESS_OPTIONS.find((p) => p.id === processId) ?? CONVERSION_PROCESS_OPTIONS[0];
  const activeDeskSector =
    INDUSTRY_VERTICALS.find((v) => v.id === deskSectorId) ?? INDUSTRY_VERTICALS[0];

  const handleSelectHeroSector = (id: IndustryId) => {
    setHeroSectorId(id);
    setMatrixSectorId(id);
    setDeskSectorId(id);
    const found = INDUSTRY_VERTICALS.find((v) => v.id === id);
    if (found) navigateToIndustry(found.slug, { preserveScroll: true });
  };

  const handleDeskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plantContact.trim() || !plantEmail.includes('@') || !plantPhone.trim()) return;
    setSubmittedCode(
      `IND-${activeDeskSector.code}-${Math.floor(1000 + Math.random() * 9000)}`
    );
  };

  const deskWhatsAppUrl = buildWhatsAppQuoteUrl({
    lang,
    productName: `${activeDeskSector.name[lang]} · ${activeProcess.label[lang]} (${activeProcess.recommendedCategoryName})`,
    stateOrCity: plantState,
    volume: monthlyVolume,
  });

  return (
    <div className="bg-white text-[#0D0F12]">
      {/* =====================================================================
          SECTION 1 (Non-Sticky · Clean Gallery White Split Hero + 3D CAD Studio)
         ===================================================================== */}
      <section className="relative min-h-[92vh] bg-white flex flex-col justify-between max-sm:pt-[104px] pt-28 sm:pt-32 max-sm:pb-10 pb-12 border-b border-black/[0.06] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 73% 52%, ${activeHero.accentHex}16 0%, rgba(255,255,255,0) 58%)`,
          }}
        />

        {/* Top Bar: Breadcrumb + 5-Sector Pill Switcher */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#686E77]">
            <button
              type="button"
              onClick={() => navigateHome()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Home' : 'Inicio'}</span>
            </button>
            <span className="text-black/20">/</span>
            <button
              type="button"
              onClick={navigateToCatalog}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Catalog' : 'Catálogo'}
            </button>
            <span className="text-black/20">/</span>
            <span className="text-[#4C990E] font-semibold">
              {lang === 'en' ? 'Industries' : 'Industrias'}
            </span>
          </div>

          {/* 5-Sector Segmented Pill Switcher */}
          <div className="inline-flex flex-wrap max-sm:w-full items-center gap-0.5 p-1 max-sm:rounded-2xl rounded-full bg-[#F4F5F7] border border-black/[0.05]">
            {INDUSTRY_VERTICALS.map((v) => {
              const current = v.id === activeHero.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => handleSelectHeroSector(v.id)}
                  className={`relative max-sm:px-2.5 px-3.5 py-1 rounded-full font-mono-tech max-sm:text-[10.5px] text-[11px] transition-colors cursor-pointer ${
                    current ? 'text-white font-semibold' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {current && (
                    <motion.span
                      layoutId="industriesHeroTopPill"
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

        {/* Main Split Stage: Left Editorial Thesis | Right Minimalist 3D CAD Artifact */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto max-sm:py-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeHero.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 max-sm:rounded-2xl rounded-full bg-[#F4F5F7] font-mono-tech max-sm:text-[9.5px] text-[10.5px] uppercase max-sm:tracking-[0.13em] tracking-[0.18em] text-[#4C990E] font-semibold">
                <span
                  className="w-1.5 h-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: activeHero.accentHex }}
                />
                <span>{activeHero.heroEyebrow[lang]}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.03] text-[#0D0F12]">
                {activeHero.heroTitle[lang]}
              </h1>

              <p className="text-sm sm:text-[16.5px] text-[#686E77] max-w-xl leading-relaxed">
                {activeHero.heroThesis[lang]}
              </p>

              {/* Primary Action Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('industry-part-matrix');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="max-sm:w-full max-sm:justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_14px_30px_rgba(13,15,18,0.16)] cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Match Resin to Your Part'
                      : 'Buscar Resina para tu Pieza'}
                  </span>
                  <ArrowDownRight className="w-4 h-4 text-[#7AD626]" />
                </button>

                <a
                  href={buildWhatsAppQuoteUrl({
                    lang,
                    productName: activeHero.name[lang],
                    acronym: `SECTOR ${activeHero.code}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-sm:w-full max-sm:justify-center inline-flex items-center gap-2 px-5.5 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold shadow-[0_12px_28px_-6px_rgba(29,185,84,0.4)] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>
                    {lang === 'en' ? 'Sector Desk on WhatsApp' : 'Ingeniería por WhatsApp'}
                  </span>
                </a>
              </div>

              {/* Clean 3-Column Sector Telemetry Strip */}
              <div className="pt-5 border-t border-black/[0.06] grid grid-cols-3 gap-4 font-mono-tech">
                <div>
                  <div className="text-base sm:text-lg font-semibold text-[#0D0F12]">
                    {activeHero.primaryKpiValue}
                  </div>
                  <div className="text-[10px] text-[#686E77] uppercase tracking-wider mt-0.5">
                    {activeHero.primaryKpiLabel[lang]}
                  </div>
                </div>
                <div>
                  <div className="text-base sm:text-lg font-semibold text-[#4C990E]">
                    {activeHero.secondaryKpiValue}
                  </div>
                  <div className="text-[10px] text-[#686E77] uppercase tracking-wider mt-0.5">
                    {activeHero.secondaryKpiLabel[lang]}
                  </div>
                </div>
                <div>
                  <div className="text-base sm:text-lg font-semibold text-[#0D0F12]">48 States</div>
                  <div className="text-[10px] text-[#686E77] uppercase tracking-wider mt-0.5">
                    {lang === 'en' ? '24–72h Silo / FTL' : 'Despacho 24–72h'}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right 6 Cols: Bespoke 3D CAD Industrial Part Sculpture */}
          <div className="lg:col-span-6 relative max-sm:h-[275px] h-[360px] sm:h-[430px] lg:h-[470px] flex items-center justify-center">
            <IndustryPrecisionScene
              industryId={activeHero.id}
              accentHex={activeHero.accentHex}
            />
            <div className="pointer-events-none absolute bottom-2 inset-x-4 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]/75">
              <span>{activeHero.name[lang]}</span>
              <span>{lang === 'en' ? 'Drag 360° CAD' : 'Arrastra 360°'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 ([STICKY SCROLL #1] · 440vh on Architectural Obsidian)
         ===================================================================== */}
      <StickyIndustryMonographSection onSelectSectorForMatrix={setMatrixSectorId} />

      {/* =====================================================================
          SECTION 3 (Non-Sticky · Component-to-Polymer Engineering Matrix)
         ===================================================================== */}
      <IndustryPartMatrixSection
        activeSectorId={matrixSectorId}
        onChangeSector={setMatrixSectorId}
      />

      {/* =====================================================================
          SECTION 4 ([STICKY SCROLL #2] · 350vh on Pure Gallery White)
         ===================================================================== */}
      <StickyPlantProtocolSection />

      {/* =====================================================================
          SECTION 5 (Non-Sticky · OEM & Plant Conversion Line Allocation Desk)
         ===================================================================== */}
      <section
        id="industry-allocation-desk"
        className="max-sm:py-20 py-28 sm:py-36 bg-[#07090E] text-white border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT 5 COLS: Interactive Conversion Line & Hub Recommender */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7AD626]">
                <Factory className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {lang === 'en'
                    ? '04 · OEM & PLANT CONVERSION DESK'
                    : '04 · MESA DE ABASTO PARA PLANTAS OEM'}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight">
                {lang === 'en'
                  ? 'Configure supply for your conversion line.'
                  : 'Configura el abasto para tu línea de transformación.'}
              </h2>
              <p className="text-sm text-white/60 leading-relaxed">
                {lang === 'en'
                  ? 'Select your machine process below to preview our recommended packaging format, MFI range, and U.S. replenishment corridor.'
                  : 'Selecciona el proceso de tu maquinaria para ver el empaque recomendado, ventana MFI y corredor logístico en EE. UU.'}
              </p>
            </div>

            {/* Process Selector Pills */}
            <div className="space-y-2">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
                {lang === 'en' ? 'PLANT CONVERSION PROCESS' : 'PROCESO DE PLANTA'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CONVERSION_PROCESS_OPTIONS.map((proc) => {
                  const active = proc.id === activeProcess.id;
                  return (
                    <button
                      key={proc.id}
                      type="button"
                      onClick={() => setProcessId(proc.id)}
                      className={`px-3.5 py-2 rounded-full font-mono-tech text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7AD626] text-[#07090E] font-semibold'
                          : 'bg-white/[0.06] text-white/70 hover:text-white border border-white/10'
                      }`}
                    >
                      {proc.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Process Architecture Readout Card */}
            <div className="p-5 rounded-3xl bg-white/[0.04] border border-white/10 space-y-3 font-mono-tech text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-white/45 uppercase text-[10px]">
                  {lang === 'en' ? 'RECOMMENDED RESINS' : 'FAMILIAS RECOMENDADAS'}
                </span>
                <button
                  type="button"
                  onClick={() => navigateToProduct(activeProcess.recommendedCategorySlug)}
                  className="text-[#7AD626] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>{activeProcess.recommendedCategoryName}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
                <span className="text-white/45 uppercase text-[10px]">
                  {lang === 'en' ? 'TYPICAL MFI' : 'MFI TÍPICO'}
                </span>
                <span className="text-white font-semibold">{activeProcess.typicalMfi}</span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
                <span className="text-white/45 uppercase text-[10px]">
                  {lang === 'en' ? 'LOGISTICS FORMAT' : 'FORMATO DE ENTREGA'}
                </span>
                <span className="text-white/90 text-right">
                  {activeProcess.recommendedFormat[lang]}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
                <span className="text-white/45 uppercase text-[10px]">
                  {lang === 'en' ? 'DISPATCH SLA' : 'TIEMPO DE ENTREGA'}
                </span>
                <span className="text-[#7AD626] font-semibold">{activeProcess.leadWindow}</span>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Clean White OEM Allocation & Trial Studio Card */}
          <div className="lg:col-span-7 rounded-[34px] bg-white text-[#0D0F12] max-sm:p-6 p-8 sm:p-10 shadow-2xl">
            {submittedCode ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-5"
              >
                <div className="w-14 h-14 rounded-full bg-[#E3F4D0] text-[#4C990E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#4C990E]">
                  {lang === 'en'
                    ? 'INDUSTRIAL ALLOCATION DOSSIER CREATED'
                    : 'EXPEDIENTE INDUSTRIAL REGISTRADO'}
                </div>
                <div className="font-display text-3xl font-semibold">#{submittedCode}</div>
                <p className="text-sm text-[#686E77] max-w-md mx-auto">
                  {lang === 'en'
                    ? `Assigned ${activeDeskSector.name.en} (${activeProcess.label.en} · ${monthlyVolume}) for ${plantState}. Our Woodlands, TX engineering desk will contact ${plantEmail}.`
                    : `Asignado ${activeDeskSector.name.es} (${activeProcess.label.es} · ${monthlyVolume}) en ${plantState}. Nuestro equipo en Texas contactará a ${plantEmail}.`}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={deskWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1DB954] text-white text-xs font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {lang === 'en' ? 'Connect on WhatsApp Now' : 'Abrir WhatsApp Directo'}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedCode(null)}
                    className="px-5 py-3 rounded-full bg-[#F4F5F7] text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'en' ? 'New Configuration' : 'Nueva Solicitud'}
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleDeskSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
                  <div className="font-display text-xl sm:text-2xl font-semibold">
                    {lang === 'en'
                      ? 'Request Sector Pricing & 25 kg Trial'
                      : 'Solicitar Cotización Industrial y Muestra'}
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#4C990E] font-semibold">
                    {MAJA_COMPANY.phonePrimary}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'INDUSTRIAL SECTOR' : 'SECTOR INDUSTRIAL'}
                    </label>
                    <select
                      value={deskSectorId}
                      onChange={(e) => setDeskSectorId(e.target.value as IndustryId)}
                      className="w-full px-4 max-sm:pr-8 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium truncate focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      {INDUSTRY_VERTICALS.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.code} · {v.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'U.S. PLANT STATE' : 'ESTADO DE PLANTA (EE. UU.)'}
                    </label>
                    <select
                      value={plantState}
                      onChange={(e) => setPlantState(e.target.value)}
                      className="w-full px-4 max-sm:pr-8 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium truncate focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      {US_PLANT_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'ALLOCATION CADENCE' : 'VOLUMEN ESTIMADO'}
                    </label>
                    <select
                      value={monthlyVolume}
                      onChange={(e) => setMonthlyVolume(e.target.value)}
                      className="w-full px-4 max-sm:pr-8 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium truncate focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      <option value="25 kg Press Trial Lot">
                        {lang === 'en' ? '25 kg Press Trial Bag' : 'Saco Prueba en Máquina 25 kg'}
                      </option>
                      <option value="1–5 MT Gaylords">
                        {lang === 'en' ? '1 – 5 MT Gaylord Boxes' : '1 – 5 TM Cajas Gaylord'}
                      </option>
                      <option value="20 MT Full Truckload">
                        {lang === 'en' ? '20 MT Full Truckload (FTL)' : '20 TM Tráiler Completo'}
                      </option>
                      <option value="90+ MT Bulk Railcar / Silo">
                        {lang === 'en'
                          ? '90+ MT Hopper Railcar / Silo'
                          : '90+ TM Ferrotolva / Silo'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'PLANT / PROCUREMENT CONTACT *' : 'NOMBRE Y CARGO *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={plantContact}
                      onChange={(e) => setPlantContact(e.target.value)}
                      placeholder={lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    />
                  </div>

                  <input
                    type="email"
                    required
                    value={plantEmail}
                    onChange={(e) => setPlantEmail(e.target.value)}
                    placeholder={lang === 'en' ? 'Corporate Email *' : 'Correo Corporativo *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />

                  <input
                    type="tel"
                    required
                    value={plantPhone}
                    onChange={(e) => setPlantPhone(e.target.value)}
                    placeholder={lang === 'en' ? 'Direct Phone / WhatsApp *' : 'Teléfono / WhatsApp *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Submit Industrial Allocation'
                        : 'Solicitar Asignación Industrial'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                  </button>

                  <a
                    href={deskWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{lang === 'en' ? 'WhatsApp Desk' : 'WhatsApp'}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
