import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileDown,
} from 'lucide-react';
import { POLYMER_CATEGORIES } from '../../data/majaData';
import { PRODUCT_DETAILS_BY_ID } from '../../data/productPagesData';
import {
  buildWhatsAppQuoteUrl,
  CATALOG_PRODUCTS,
  getCatalogProductBySlug,
  getCatalogProductsByCategory,
  type CatalogPolymerItem,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { PolymerGradeHeroScene } from '../three/PolymerGradeHeroScene';
import { StickySpecDialSection } from './StickySpecDialSection';
import { StickyProcessingTunnelSection } from './StickyProcessingTunnelSection';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CatalogProductDetailPageProps {
  item: CatalogPolymerItem;
}

const US_STATES = [
  'Texas (TX)',
  'California (CA)',
  'Illinois (IL)',
  'Georgia (GA)',
  'Pennsylvania (PA)',
  'Florida (FL)',
  'Michigan (MI)',
  'Ohio (OH)',
  'North Carolina (NC)',
  'New Jersey (NJ)',
  'New York (NY)',
  'Indiana (IN)',
  'Tennessee (TN)',
  'Arizona (AZ)',
];

const VOLUME_PILLS = [
  { id: '25 kg Trial Sample', en: '25 kg Sample', es: 'Muestra 25 kg' },
  { id: '1–5 MT Gaylords', en: '1–5 MT Gaylord', es: '1–5 TM Gaylord' },
  { id: '20 MT Full Truckload', en: '20 MT FTL', es: '20 TM Tráiler' },
  { id: '90+ MT Hopper Railcar', en: '90+ MT Railcar', es: '90+ TM Ferrotolva' },
];

/**
 * COMPLETELY REDESIGNED 5-SECTION MINIMALIST WOW PAGE FOR /polymers/:slug
 * (e.g. /polymers/high-impact-polystyrene-hips, /polymers/high-density-polyethylene-blow-molding)
 *
 *  1. [Non-Sticky · Dark Obsidian] Full-Viewport 3D Molten-Resin & Magnetic Granules Hero
 *  2. [Sticky Scroll #1 · Studio Light] Horological 360° ASTM Vernier Instrument Dial
 *  3. [Non-Sticky · Pure White] Minimalist Editorial Applications Spotlight Stage
 *  4. [Sticky Scroll #2 · Deep Obsidian] Z-Axis Camera Fly-Through Processing & Logistics Tunnel
 *  5. [Non-Sticky · Soft Mist] Apple-Concierge Dual Conversion Studio (WhatsApp + Form) & Sibling Bar
 */
export const CatalogProductDetailPage: React.FC<CatalogProductDetailPageProps> = ({ item }) => {
  const {
    lang,
    navigateHome,
    navigateToCatalog,
    navigateToProduct,
    navigateToCatalogItem,
    requestDatasheet,
  } = useSite();

  const [activeAppIdx, setActiveAppIdx] = useState(0);
  const [volume, setVolume] = useState(VOLUME_PILLS[2].id);
  const [usState, setUsState] = useState(US_STATES[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setActiveAppIdx(0);
    setSubmittedRef(null);
  }, [item.id]);

  const parentCategory =
    POLYMER_CATEGORIES.find((c) => c.id === item.categoryId) ?? POLYMER_CATEGORIES[0];
  const categoryDetail = PRODUCT_DETAILS_BY_ID[item.categoryId];
  const accentHex = categoryDetail?.accentHex ?? '#7AD626';

  const siblingGrades = getCatalogProductsByCategory(item.categoryId);

  const similarProducts = item.similarSlugs
    .map((s) => getCatalogProductBySlug(s))
    .filter((x): x is CatalogPolymerItem => Boolean(x));

  const finalSimilars =
    similarProducts.length >= 4
      ? similarProducts.slice(0, 4)
      : [
          ...similarProducts,
          ...CATALOG_PRODUCTS.filter((p) => p.id !== item.id && !similarProducts.includes(p)),
        ].slice(0, 4);

  const whatsappHref = buildWhatsAppQuoteUrl({
    lang,
    productName: item.name[lang],
    acronym: item.acronym,
    stateOrCity: usState,
    volume,
  });

  const scrollToConversion = () => {
    const el = document.getElementById('polymer-concierge');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim()) return;
    setSubmittedRef(`LOT-${item.categoryId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="bg-white text-[#0D0F12]">
      {/* =====================================================================
          SECTION 1 (Non-Sticky · Clean Apple Gallery Split Hero):
          Left Editorial Typography & CTAs  |  Right Minimalist 3D Specimen Sculpture
         ===================================================================== */}
      <section className="relative min-h-[92vh] bg-white text-[#0D0F12] flex flex-col justify-between max-sm:pt-[104px] pt-28 sm:pt-32 max-sm:pb-8 pb-12 border-b border-black/[0.06] overflow-hidden">
        {/* Whisper-soft radial studio wash on the right */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 74% 52%, ${accentHex}14 0%, rgba(255,255,255,0) 56%)`,
          }}
        />

        {/* TOP BAR: Breadcrumb + Sibling Grade Switcher Pills */}
        <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#686E77]">
            <button
              type="button"
              onClick={() => navigateHome()}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Home' : 'Inicio'}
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
            <button
              type="button"
              onClick={() => navigateToProduct(parentCategory.slug)}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {parentCategory.shortName}
            </button>
          </div>

          {/* Instant Sibling Grades Switcher within same Polymer Family */}
          <div className="inline-flex flex-wrap items-center gap-0.5 p-1 rounded-full bg-[#F4F5F7] border border-black/[0.05]">
            {siblingGrades.map((sib) => {
              const current = sib.id === item.id;
              return (
                <button
                  key={sib.id}
                  type="button"
                  onClick={() => navigateToCatalogItem(sib.slug)}
                  className={`relative px-3 py-1 rounded-full font-mono-tech text-[10.5px] transition-colors cursor-pointer ${
                    current ? 'text-white font-semibold' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {current && (
                    <motion.span
                      layoutId="polymerSiblingPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0D0F12]"
                    />
                  )}
                  <span className="relative z-10">{sib.acronym.split('·')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN SPLIT: LEFT TEXT & CTAS  |  RIGHT ULTRA-MINIMALIST 3D SCULPTURE */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT 6 COLS: Pure Minimalist Editorial Copy & Conversion */}
          <AnimatePresence mode="wait">
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 max-sm:rounded-2xl rounded-full bg-[#F4F5F7] font-mono-tech max-sm:text-[9.5px] text-[10.5px] uppercase max-sm:tracking-[0.13em] tracking-[0.18em] text-[#4C990E] font-semibold">
                <span className="w-1.5 h-1.5 shrink-0 rounded-full" style={{ backgroundColor: accentHex }} />
                <span>
                  {item.acronym} · {item.highlightBadge[lang]}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.045em] leading-[1.04] text-[#0D0F12]">
                {item.name[lang]}
              </h1>

              <p className="text-sm sm:text-[16.5px] text-[#686E77] max-w-xl leading-relaxed">
                {item.shortSummary[lang]}
              </p>

              {/* 3 Clean Primary Action Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5.5 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold shadow-[0_12px_28px_-6px_rgba(29,185,84,0.42)] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToConversion}
                  className="inline-flex items-center gap-2 px-5.5 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Configure Quote' : 'Cotizar'}</span>
                  <ArrowDownRight className="w-4 h-4 text-[#7AD626]" />
                </button>

                <button
                  type="button"
                  onClick={() => requestDatasheet(item)}
                  className="inline-flex items-center gap-1.5 px-4.5 py-3.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-[#4C990E]" />
                  <span>{lang === 'en' ? 'Datasheet PDF' : 'Ficha PDF'}</span>
                </button>
              </div>

              {/* Clean Hairline Spec Strip */}
              <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center gap-x-7 gap-y-2 font-mono-tech text-xs text-[#686E77]">
                <span>
                  MFI <strong className="text-[#0D0F12]">{item.mfi}</strong>
                </span>
                <span>
                  {lang === 'en' ? 'Density' : 'Densidad'}{' '}
                  <strong className="text-[#0D0F12]">{item.density}</strong>
                </span>
                <span className="text-[#4C990E] font-medium">24–72h U.S. Dispatch</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT 6 COLS: Unboxed Minimalist 3D Specimen Sculpture */}
          <div className="lg:col-span-6 relative max-sm:h-[275px] h-[340px] sm:h-[430px] lg:h-[470px] flex items-center justify-center">
            <PolymerGradeHeroScene item={item} />
            <span className="pointer-events-none absolute bottom-2 right-4 font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]/70">
              {lang === 'en' ? 'Drag 360°' : 'Arrastra 360°'}
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 ([STICKY SCROLL #1] · 360vh on Studio Alabaster):
          Monumental Horological 360° ASTM Vernier Instrument Dial
         ===================================================================== */}
      <StickySpecDialSection item={item} accentHex={accentHex} />

      {/* =====================================================================
          SECTION 3 (Non-Sticky · Minimalist Editorial Applications Spotlight):
          Interactive Oversized Typographic Selector + Optical Studio Frame
         ===================================================================== */}
      <section className="py-28 sm:py-36 bg-white border-t border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Editorial Essence Narrative (Ultra-clean, breathable) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en' ? '02 · INDUSTRIAL APPLICATIONS' : '02 · APLICACIONES INDUSTRIALES'}
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-tight">
                {lang === 'en' ? 'Built for real production.' : 'Hecho para líneas reales.'}
              </h2>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#686E77] leading-relaxed">
              {item.overviewParagraphs[0][lang]}
            </p>
          </div>

          {/* Interactive Split Spotlight: Left Oversized Minimalist List / Right Cinema Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {item.applications.map((app, idx) => {
                const active = idx === activeAppIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onMouseEnter={() => setActiveAppIdx(idx)}
                    onClick={() => setActiveAppIdx(idx)}
                    className="w-full py-6 text-left flex items-center justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`font-mono-tech text-xs transition-colors ${
                          active ? 'text-[#4C990E] font-bold' : 'text-[#686E77]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display text-lg sm:text-2xl transition-all duration-300 ${
                          active
                            ? 'font-semibold text-[#0D0F12] translate-x-1'
                            : 'font-medium text-[#686E77] group-hover:text-[#0D0F12]'
                        }`}
                      >
                        {app[lang]}
                      </span>
                    </div>

                    <span
                      className={`w-2.5 h-2.5 rounded-full transition-transform duration-300 shrink-0 ${
                        active ? 'scale-100 bg-[#7AD626]' : 'scale-0 bg-black/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Sculptural Cinema Aperture */}
            <div className="lg:col-span-6">
              <div className="relative h-[380px] sm:h-[440px] rounded-[36px] overflow-hidden bg-[#07090E] shadow-[0_32px_80px_-20px_rgba(7,9,14,0.25)]">
                <motion.img
                  key={`${item.id}-${activeAppIdx}`}
                  src={item.image}
                  alt={item.name[lang]}
                  initial={{ scale: 1.08, opacity: 0.7 }}
                  animate={{ scale: 1 + activeAppIdx * 0.02, opacity: 0.9 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/25 to-transparent" />

                <div className="absolute top-6 left-6 px-3.5 py-1.5 rounded-full maja-glass-dark font-mono-tech text-[11px] text-white">
                  0{activeAppIdx + 1} / 0{item.applications.length} · {item.acronym}
                </div>

                <div className="absolute bottom-7 left-7 right-7 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.processes.map((proc, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-3 py-1 rounded-full maja-glass-dark font-mono-tech text-[10.5px] text-[#7AD626]"
                      >
                        {proc[lang]}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {item.overviewParagraphs[1]?.[lang] ?? item.shortSummary[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 ([STICKY SCROLL #2] · 340vh on Infinite Obsidian):
          Z-Axis Camera Fly-Through Processing, CoA & Logistics Tunnel
         ===================================================================== */}
      <StickyProcessingTunnelSection item={item} accentHex={accentHex} />

      {/* =====================================================================
          SECTION 5 (Non-Sticky · Minimalist Apple-Concierge Conversion Studio):
          10-Second Form + Pre-Loaded WhatsApp Dispatch & Sibling Glide Strip
         ===================================================================== */}
      <section
        id="polymer-concierge"
        className="max-sm:py-20 py-28 sm:py-36 bg-[#F6F7F9] text-[#0D0F12] border-t border-black/[0.05] scroll-mt-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Minimalist Concierge Surface */}
          <div className="space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en'
                  ? '04 · DIRECT ALLOCATION & WHATSAPP DESK'
                  : '04 · COTIZACIÓN DIRECTA Y WHATSAPP'}
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em]">
                {lang === 'en' ? 'Lock your lot today.' : 'Asegura tu lote hoy.'}
              </h2>
              <p className="text-xs sm:text-sm text-[#686E77]">
                {item.name[lang]} · {lang === 'en' ? '48 U.S. States Delivery' : 'Envíos en todo EE. UU.'}
              </p>
            </div>

            <div className="rounded-[36px] bg-white border border-black/[0.07] p-6 sm:p-10 lg:p-12 shadow-[0_30px_80px_-24px_rgba(13,15,18,0.10)] space-y-8">
              {/* Step A: Tactile Volume Pills + U.S. State Pill */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {VOLUME_PILLS.map((v) => {
                    const active = volume === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVolume(v.id)}
                        className={`px-4 py-2 rounded-full font-mono-tech text-xs transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0D0F12] text-white font-semibold'
                            : 'bg-[#F4F5F7] text-[#686E77] hover:text-[#0D0F12]'
                        }`}
                      >
                        {lang === 'en' ? v.en : v.es}
                      </button>
                    );
                  })}
                </div>

                <select
                  value={usState}
                  onChange={(e) => setUsState(e.target.value)}
                  className="px-4 py-2 rounded-full bg-[#F4F5F7] font-mono-tech text-xs font-medium text-[#0D0F12] focus:outline-none focus:ring-2 focus:ring-[#7AD626] cursor-pointer"
                >
                  {US_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-[#E3F4D0] text-[#4C990E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="font-mono-tech text-xs uppercase tracking-widest text-[#4C990E]">
                    {lang === 'en' ? 'QUOTE DOSSIER REGISTERED' : 'COTIZACIÓN REGISTRADA'}
                  </div>
                  <div className="font-display text-3xl font-semibold">#{submittedRef}</div>
                  <p className="text-sm text-[#686E77] max-w-md mx-auto">
                    {lang === 'en'
                      ? `${item.name.en} (${volume} · ${usState}) assigned to our U.S. desk. Confirmation sent to ${email}.`
                      : `${item.name.es} (${volume} · ${usState}) asignado. Enviamos confirmación y ficha a ${email}.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1DB954] text-white text-xs font-semibold"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>
                        {lang === 'en' ? 'Open Live WhatsApp Chat' : 'Continuar en WhatsApp'}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="px-5 py-3 rounded-full bg-[#F4F5F7] text-xs font-semibold cursor-pointer"
                    >
                      {lang === 'en' ? 'Edit' : 'Editar'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                      className="w-full px-5 py-3.5 rounded-full bg-[#F6F7F9] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={lang === 'en' ? 'Corporate Email *' : 'Correo Corporativo *'}
                      className="w-full px-5 py-3.5 rounded-full bg-[#F6F7F9] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={lang === 'en' ? 'Phone / WhatsApp *' : 'Teléfono / WhatsApp *'}
                      className="w-full px-5 py-3.5 rounded-full bg-[#F6F7F9] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    />
                  </div>

                  {/* Dual Primary Conversion Buttons: Form Submit + Direct WhatsApp */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold shadow-[0_14px_32px_-8px_rgba(29,185,84,0.42)] transition-all"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>
                        {lang === 'en'
                          ? `Instant Quote on WhatsApp (${VOLUME_PILLS.find((v) => v.id === volume)?.en ?? volume})`
                          : `Cotizar Directo por WhatsApp (${VOLUME_PILLS.find((v) => v.id === volume)?.es ?? volume})`}
                      </span>
                    </a>

                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>
                        {lang === 'en'
                          ? 'Submit Formal Quote Request'
                          : 'Enviar Solicitud por Formulario'}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Minimalist Horizontal Related Resins Bar */}
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#686E77]">
                {lang === 'en' ? 'SIMILAR ARCHITECTURES' : 'PRODUCTOS SIMILARES'}
              </span>
              <button
                type="button"
                onClick={navigateToCatalog}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D0F12] hover:text-[#4C990E] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Full Catalog' : 'Catálogo Completo'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {finalSimilars.map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => navigateToCatalogItem(sim.slug)}
                  className="group text-left rounded-[24px] bg-white hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white border border-black/[0.06] overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="relative h-36 w-full bg-[#07090E] overflow-hidden">
                    <img
                      src={sim.image}
                      alt={sim.name[lang]}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full maja-glass-dark font-mono-tech text-[10px] font-bold text-[#7AD626]">
                      {sim.acronym}
                    </span>
                  </div>
                  <div className="p-4 flex items-end justify-between gap-2 w-full">
                    <div>
                      <div className="font-display text-sm font-semibold leading-snug">
                        {sim.name[lang]}
                      </div>
                      <div className="font-mono-tech text-[10.5px] text-[#686E77] group-hover:text-white/55 mt-1">
                        MFI {sim.mfi}
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#686E77] group-hover:text-[#7AD626] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
