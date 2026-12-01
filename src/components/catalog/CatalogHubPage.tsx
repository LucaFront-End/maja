import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileDown,
  Search,
  Sparkles,
} from 'lucide-react';
import { MAJA_COMPANY, POLYMER_CATEGORIES } from '../../data/majaData';
import { PRODUCT_DETAILS_BY_ID, type PolymerProductDetail } from '../../data/productPagesData';
import {
  buildWhatsAppQuoteUrl,
  CATALOG_PRODUCTS,
  getCatalogProductsByCategory,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { WhatsAppIcon } from './WhatsAppIcon';

const US_INDUSTRIAL_STATES = [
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
  'Other Contiguous U.S. State',
];

type GroupFilter = 'all' | 'virgin' | 'engineering' | 'recycled';

/**
 * TIER 1 — MASTER POLYMER CATEGORIES & CATALOG PAGE (/catalog)
 * Modeled after Maja's official B2B Catalog structure (Categories -> Category Page -> Product Sheet)
 * with Apple-minimalist design, instant search, and direct Form + WhatsApp conversion.
 */
export const CatalogHubPage: React.FC = () => {
  const { lang, navigateHome, navigateToProduct, navigateToCatalogItem, requestDatasheet } =
    useSite();

  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [categoryChip, setCategoryChip] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Inline Catalog Conversion Form State
  const [selectedPolymer, setSelectedPolymer] = useState(CATALOG_PRODUCTS[0].name.en);
  const [usState, setUsState] = useState(US_INDUSTRIAL_STATES[0]);
  const [volume, setVolume] = useState('FTL (20 MT)');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const visibleCategories = useMemo(() => {
    return POLYMER_CATEGORIES.filter((cat) => {
      if (groupFilter === 'all') return true;
      if (groupFilter === 'virgin') return ['pe', 'pp', 'ps'].includes(cat.id);
      if (groupFilter === 'engineering') return cat.id === 'tpee';
      return cat.id === 'recycled';
    });
  }, [groupFilter]);

  const filteredSubProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((item) => {
      if (categoryChip !== 'all' && item.categoryId !== categoryChip) return false;
      if (!q) return true;
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.es.toLowerCase().includes(q) ||
        item.acronym.toLowerCase().includes(q) ||
        item.shortSummary.en.toLowerCase().includes(q) ||
        item.shortSummary.es.toLowerCase().includes(q)
      );
    });
  }, [categoryChip, searchQuery]);

  const scrollToForm = (prefillName?: string) => {
    if (prefillName) setSelectedPolymer(prefillName);
    const el = document.getElementById('catalog-quote-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim()) return;
    setSubmittedRef(`CAT-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <div className="bg-white text-[#0D0F12]">
      {/* =====================================================================
          SECTION 1: MINIMALIST CATALOG HERO + WHATSAPP & QUOTE ACTIONS
         ===================================================================== */}
      <section className="relative max-sm:pt-[108px] pt-32 sm:pt-36 max-sm:pb-12 pb-18 border-b border-black/[0.06] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 35%, rgba(122,214,38,0.09) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono-tech text-[#686E77]">
            <button
              type="button"
              onClick={() => navigateHome()}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Home' : 'Inicio'}</span>
            </button>
            <span>/</span>
            <span className="text-[#4C990E] font-semibold">
              {lang === 'en' ? 'Polymer Catalog' : 'Catálogo de Polímeros'}
            </span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-tech max-sm:text-[9.5px] text-[11px] uppercase max-sm:tracking-[0.15em] tracking-[0.22em] text-[#4C990E]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>
                {lang === 'en'
                  ? 'WHOLESALE U.S. POLYMER DISTRIBUTOR · IMMEDIATE AVAILABILITY'
                  : 'DISTRIBUIDOR MAYORISTA EN EE. UU. · DISPONIBILIDAD INMEDIATA'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-[-0.045em] leading-[1.03] text-[#0D0F12]">
              {lang === 'en'
                ? 'Polymer solutions with reliable, on-time delivery.'
                : 'Soluciones en polímeros con entrega puntual y confiable.'}
            </h1>

            <p className="text-sm sm:text-lg text-[#686E77] max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'High-performance Virgin Polyethylene, Polypropylene, Polystyrene, Specialty TPEE/ABS/PET, and Certified Recycled Resins — stocked across 15+ U.S. state hubs.'
                : 'Ofrecemos Polietileno, Polipropileno y Poliestireno Virgen, polímeros de ingeniería TPEE/ABS/PET y resinas recicladas certificadas con cobertura en los 48 estados de EE. UU.'}
            </p>
          </div>

          {/* Primary Catalog Action Pills */}
          <div className="flex flex-wrap items-center max-sm:gap-2.5 gap-3 pt-1">
            <a
              href={buildWhatsAppQuoteUrl({ lang })}
              target="_blank"
              rel="noopener noreferrer"
              className="max-sm:w-full max-sm:justify-center inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold shadow-[0_14px_32px_-8px_rgba(29,185,84,0.45)] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToForm()}
              className="max-sm:w-full max-sm:justify-center inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>{lang === 'en' ? 'Request Catalog Quote' : 'Cotizar en Formulario'}</span>
              <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
            </button>

            <button
              type="button"
              onClick={() => requestDatasheet(CATALOG_PRODUCTS[0])}
              className="max-sm:w-full max-sm:justify-center inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4 text-[#4C990E]" />
              <span>{lang === 'en' ? 'Sample Technical Sheet' : 'Descargar Ficha Muestra'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: POLYMER CATEGORIES SHOWCASE (Links to 5-Section Category Pages)
         ===================================================================== */}
      <section className="py-22 sm:py-28 bg-[#F6F7F9] border-b border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en' ? '01 · POLYMER CATEGORIES' : '01 · CATEGORÍAS DE POLÍMEROS'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em]">
                {lang === 'en' ? 'Browse by polymer family.' : 'Explora por familia de polímero.'}
              </h2>
            </div>

            {/* Portfolio Group Filter */}
            <div className="max-sm:grid max-sm:grid-cols-2 max-sm:w-full max-sm:gap-1 max-sm:rounded-2xl max-sm:p-1.5 inline-flex flex-wrap p-1 rounded-full bg-white border border-black/[0.06] self-start">
              {(
                [
                  { id: 'all', en: 'All Families (5)', es: 'Todas (5)' },
                  { id: 'virgin', en: 'Virgin Resins', es: 'Polímeros Vírgenes' },
                  { id: 'engineering', en: 'Engineering & Specialty', es: 'Ingeniería y Especiales' },
                  { id: 'recycled', en: 'Certified Recycled', es: 'Reciclados PCR' },
                ] as const
              ).map((tab) => {
                const active = groupFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setGroupFilter(tab.id)}
                    className={`relative max-sm:px-2.5 px-4 py-1.5 max-sm:rounded-xl rounded-full max-sm:text-[11px] text-xs font-medium text-center transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#686E77] hover:text-[#0D0F12]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalogGroupFilterPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 max-sm:rounded-xl rounded-full bg-[#0D0F12]"
                      />
                    )}
                    <span className="relative z-10">{lang === 'en' ? tab.en : tab.es}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Architectural Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCategories.map((cat) => {
              const detail = PRODUCT_DETAILS_BY_ID[cat.id as PolymerProductDetail['id']];
              const subItems = getCatalogProductsByCategory(cat.id as PolymerProductDetail['id']);

              return (
                <div
                  key={cat.id}
                  className="group rounded-[30px] bg-white border border-black/[0.07] overflow-hidden flex flex-col justify-between shadow-[0_18px_45px_-18px_rgba(13,15,18,0.08)] hover:shadow-[0_26px_65px_-16px_rgba(13,15,18,0.14)] transition-all duration-300"
                >
                  <div>
                    {/* Studio Image Header */}
                    <div
                      onClick={() => navigateToProduct(cat.slug)}
                      className="relative h-52 bg-[#07090E] overflow-hidden cursor-pointer"
                    >
                      <img
                        src={detail.heroImage}
                        alt={cat.name[lang]}
                        className="w-full h-full object-cover opacity-88 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full maja-glass-dark font-mono-tech text-[10.5px] text-[#7AD626]">
                        {cat.code} · {cat.formula}
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                        <h3 className="font-display text-xl font-semibold leading-snug">
                          {cat.shortName}
                        </h3>
                        <span className="font-mono-tech text-[10.5px] text-white/75 shrink-0">
                          {subItems.length} {lang === 'en' ? 'products' : 'productos'}
                        </span>
                      </div>
                    </div>

                    {/* Category Summary + Quick Sub-Product Links */}
                    <div className="p-6 space-y-4">
                      <p className="text-xs sm:text-sm text-[#686E77] leading-relaxed">
                        {cat.description[lang]}
                      </p>

                      {/* Direct Pills to Tier 3 Sub-Products */}
                      <div className="space-y-1.5">
                        <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#686E77]">
                          {lang === 'en' ? 'AVAILABLE SUB-PRODUCTS:' : 'PRODUCTOS EN CATÁLOGO:'}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {subItems.map((sub) => (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => navigateToCatalogItem(sub.slug)}
                              className="px-2.5 py-1 rounded-full bg-[#F4F5F7] hover:bg-[#E3F4D0] hover:text-[#254D06] font-mono-tech text-[10.5px] font-medium text-[#0D0F12] transition-colors cursor-pointer"
                            >
                              {sub.acronym}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Category Card Footer: Explore 3D Category Page + WhatsApp */}
                  <div className="px-6 pb-6 pt-3 border-t border-black/[0.05] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigateToProduct(cat.slug)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <span>{lang === 'en' ? 'Category Details' : 'Ver Categoría'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#7AD626]" />
                    </button>

                    <a
                      href={buildWhatsAppQuoteUrl({
                        lang,
                        productName: cat.name[lang],
                        acronym: cat.code,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="w-10 h-10 rounded-full bg-[#1DB954]/12 hover:bg-[#1DB954] text-[#15803d] hover:text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: COMPLETE SUB-PRODUCTS DIRECTORY (Opens Individual Product Pages)
         ===================================================================== */}
      <section className="py-24 sm:py-30 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en'
                  ? '02 · SPECIFIC RESIN & PROCESS INDEX'
                  : '02 · ÍNDICE DE PRODUCTOS Y PROCESOS'}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em]">
                {lang === 'en'
                  ? 'Select a specific polymer to inspect & quote.'
                  : 'Selecciona un producto específico para ver ficha y cotizar.'}
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-84">
              <Search className="w-4 h-4 text-[#686E77] absolute left-4 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search HDPE, Blow Molding, PPHO, GPPS...'
                    : 'Buscar HDPE, Soplado, PPHO, LLDPE...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F4F5F7] border border-black/[0.05] text-xs sm:text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
              />
            </div>
          </div>

          {/* Category Quick Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: lang === 'en' ? 'All Products (16)' : 'Todos (16)' },
              { id: 'pe', label: 'Polyethylene (PE)' },
              { id: 'pp', label: 'Polypropylene (PP)' },
              { id: 'ps', label: 'Polystyrene (PS)' },
              { id: 'tpee', label: 'TPEE / ABS / PET' },
              { id: 'recycled', label: lang === 'en' ? 'Recycled (PCR)' : 'Reciclados (PCR)' },
            ].map((chip) => {
              const active = categoryChip === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setCategoryChip(chip.id)}
                  className={`px-4 py-1.5 rounded-full font-mono-tech text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D0F12] text-white font-semibold'
                      : 'bg-[#F4F5F7] text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* 16 Catalog Product Cards with Bespoke Studio Photography */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredSubProducts.map((item) => (
              <div
                key={item.id}
                className="group rounded-[26px] bg-white border border-black/[0.07] hover:border-[#7AD626]/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(13,15,18,0.12)]"
              >
                <div>
                  <div
                    onClick={() => navigateToCatalogItem(item.slug)}
                    className="relative h-42 bg-[#07090E] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/75 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full maja-glass-dark text-[#7AD626] font-mono-tech text-[10px] font-bold">
                      {item.acronym}
                    </span>
                    <span className="absolute bottom-3 right-3.5 font-mono-tech text-[10px] text-white/80">
                      {item.mfi}
                    </span>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3
                      onClick={() => navigateToCatalogItem(item.slug)}
                      className="font-display text-base font-semibold text-[#0D0F12] group-hover:text-[#4C990E] transition-colors cursor-pointer leading-snug"
                    >
                      {item.name[lang]}
                    </h3>

                    <p className="text-xs text-[#686E77] leading-relaxed line-clamp-2">
                      {item.shortSummary[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-black/[0.05] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigateToCatalogItem(item.slug)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Details' : 'Detalles'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => requestDatasheet(item)}
                    title={lang === 'en' ? 'Technical Data Sheet PDF' : 'Ficha Técnica PDF'}
                    className="inline-flex items-center justify-center w-8.5 h-8.5 rounded-full bg-[#F4F5F7] hover:bg-[#E3F4D0] text-[#0D0F12] hover:text-[#254D06] transition-colors shrink-0 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={buildWhatsAppQuoteUrl({
                      lang,
                      productName: item.name[lang],
                      acronym: item.acronym,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: DIRECT CATALOG CONVERSION (Form + WhatsApp)
         ===================================================================== */}
      <section
        id="catalog-quote-form"
        className="max-sm:py-20 py-24 sm:py-30 bg-[#07090E] text-white border-t border-white/10 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#7AD626]">
              {lang === 'en' ? 'QUOTE NOW · NATIONWIDE USA' : 'COTIZA AHORA · ENVÍOS A TODO EE. UU.'}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight">
              {lang === 'en'
                ? 'Contact us and lock competitive pricing on certified polymers.'
                : 'Contáctanos y asegura el mejor precio en polímeros de calidad.'}
            </h2>
            <p className="text-sm text-white/65 leading-relaxed">
              {lang === 'en'
                ? 'Our team in The Woodlands, TX is ready to supply tailored virgin, engineering, and recycled polymer solutions for your plant.'
                : 'Nuestro equipo en The Woodlands, TX está listo para ofrecerte soluciones de suministro confiable a la medida de tu industria.'}
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={buildWhatsAppQuoteUrl({
                  lang,
                  productName: selectedPolymer,
                  stateOrCity: usState,
                  volume,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>
                  {lang === 'en' ? 'Instant Quote via WhatsApp' : 'Cotizar Directo por WhatsApp'}
                </span>
              </a>

              <div className="font-mono-tech text-xs text-white/55 space-y-1 pt-2">
                <div>{MAJA_COMPANY.phonePrimary}</div>
                <div>{MAJA_COMPANY.emailPrimary}</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[32px] bg-white text-[#0D0F12] p-6 sm:p-10 shadow-2xl">
            {submittedRef ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#E3F4D0] text-[#4C990E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#4C990E]">
                  {lang === 'en' ? 'QUOTE REQUEST RECEIVED' : '¡SOLICITUD REGISTRADA CON ÉXITO!'}
                </div>
                <h3 className="font-display text-2xl font-semibold">#{submittedRef}</h3>
                <p className="text-sm text-[#686E77] max-w-md mx-auto">
                  {lang === 'en'
                    ? `We received your request for ${selectedPolymer} (${usState}). A Maja advisor will contact ${email} shortly.`
                    : `Recibimos tu solicitud para ${selectedPolymer} (${usState}). Un asesor te contactará en breve a ${email}.`}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppQuoteUrl({
                      lang,
                      productName: selectedPolymer,
                      stateOrCity: usState,
                      volume,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Speed up via WhatsApp' : 'Agilizar por WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-5 py-2.5 rounded-full bg-[#F4F5F7] text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'en' ? 'New Quote' : 'Nueva Cotización'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="font-display text-xl font-semibold mb-2">
                  {lang === 'en' ? 'Request Official Polymer Quote' : 'Obtener Cotización'}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'POLYMER / GRADE' : 'POLÍMERO / SUBPRODUCTO'}
                    </label>
                    <select
                      value={selectedPolymer}
                      onChange={(e) => setSelectedPolymer(e.target.value)}
                      className="w-full px-4 max-sm:pr-8 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium truncate focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      {CATALOG_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name[lang]}>
                          {p.acronym} — {p.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'U.S. DELIVERY STATE' : 'ESTADO DE ENTREGA (EE. UU.)'}
                    </label>
                    <select
                      value={usState}
                      onChange={(e) => setUsState(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      {US_INDUSTRIAL_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={lang === 'en' ? 'Corporate Email *' : 'Correo Electrónico *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />

                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={lang === 'en' ? 'Phone / WhatsApp *' : 'Teléfono / WhatsApp *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />

                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  >
                    <option value="25 kg Trial Bag">
                      {lang === 'en' ? '25 kg Trial Sample' : 'Saco Muestra 25 kg'}
                    </option>
                    <option value="LTL (1–5 MT)">
                      {lang === 'en' ? '1 – 5 MT (Gaylords / Bags)' : '1 – 5 TM (Gaylord / Sacos)'}
                    </option>
                    <option value="FTL (20 MT)">
                      {lang === 'en' ? '20 MT Full Truckload' : '20 TM Tráiler Completo'}
                    </option>
                    <option value="Railcar (90+ MT)">
                      {lang === 'en' ? '90+ MT Hopper Railcar' : '90+ TM Ferrotolva'}
                    </option>
                  </select>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Get Official Quote' : 'Obtener Cotización'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                  </button>

                  <a
                    href={buildWhatsAppQuoteUrl({
                      lang,
                      productName: selectedPolymer,
                      stateOrCity: usState,
                      volume,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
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
