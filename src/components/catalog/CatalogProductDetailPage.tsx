import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileDown,
  Layers,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { MAJA_COMPANY, POLYMER_CATEGORIES } from '../../data/majaData';
import {
  buildWhatsAppQuoteUrl,
  CATALOG_PRODUCTS,
  getCatalogProductBySlug,
  openPrintableDatasheet,
  type CatalogPolymerItem,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { ProductPelletStudioScene } from '../three/ProductPelletStudioScene';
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
  'Other Contiguous U.S. State',
];

/**
 * TIER 3 — INFORMATIVE INDIVIDUAL PRODUCT PAGE (/polymers/<slug>)
 * Modeled directly after https://www.majapolimeros.com.mx/polimeros/polietileno-de-alta-densidad-(soplado):
 *  - Informative technical overview, Applications, Conversion Processes & ASTM Data Sheet
 *  - Printable / PDF Technical Datasheet ("Descargar Ficha Técnica")
 *  - Direct high-converting Form + WhatsApp ("Cotizar por WhatsApp" & "Enviar Cotización")
 *  - Similar Products ("Productos Similares") linking across the catalog
 */
export const CatalogProductDetailPage: React.FC<CatalogProductDetailPageProps> = ({ item }) => {
  const { lang, navigateHome, navigateToCatalog, navigateToProduct, navigateToCatalogItem } =
    useSite();

  const [visualMode, setVisualMode] = useState<'photo' | '3d'>('photo');
  const [usState, setUsState] = useState(US_STATES[0]);
  const [volume, setVolume] = useState('FTL (20 MT)');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    setSubmittedCode(null);
    setVisualMode('photo');
  }, [item.id]);

  const parentCategory =
    POLYMER_CATEGORIES.find((c) => c.id === item.categoryId) ?? POLYMER_CATEGORIES[0];

  const similarProducts = item.similarSlugs
    .map((s) => getCatalogProductBySlug(s))
    .filter((x): x is CatalogPolymerItem => Boolean(x));

  // Fallback if fewer than 4 similar items resolved
  const finalSimilars =
    similarProducts.length >= 4
      ? similarProducts.slice(0, 4)
      : [
          ...similarProducts,
          ...CATALOG_PRODUCTS.filter((p) => p.id !== item.id && !similarProducts.includes(p)),
        ].slice(0, 4);

  const scrollToQuoteForm = () => {
    const el = document.getElementById('product-quote-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim()) return;
    setSubmittedCode(`MWW-${item.categoryId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappDirectHref = buildWhatsAppQuoteUrl({
    lang,
    productName: item.name[lang],
    acronym: item.acronym,
    stateOrCity: usState,
    volume,
  });

  return (
    <div className="bg-white text-[#0D0F12]">
      {/* =====================================================================
          1. INFORMATIVE PRODUCT HERO + DUAL VISUAL STAGE + WHATSAPP / TDS / QUOTE
         ===================================================================== */}
      <section className="relative pt-30 sm:pt-34 pb-18 border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* 4-Level Catalog Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#686E77]"
          >
            <button
              type="button"
              onClick={() => navigateHome()}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Home' : 'Inicio'}
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigateToCatalog()}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Catalog' : 'Catálogo'}
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => navigateToProduct(parentCategory.slug)}
              className="hover:text-[#0D0F12] transition-colors cursor-pointer"
            >
              {parentCategory.shortName}
            </button>
            <span>/</span>
            <span className="text-[#4C990E] font-semibold">{item.acronym}</span>
          </nav>

          {/* Hero Two-Column Informative Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT 7 COLS: Informative Overview & Primary Conversion Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-xs font-bold">
                  {item.acronym}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F4F5F7] text-[#4D4D4D] font-mono-tech text-xs">
                  {item.highlightBadge[lang]}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.06] text-[#0D0F12]">
                {item.name[lang]}
              </h1>

              <div className="space-y-3.5 text-sm sm:text-[15.5px] text-[#4D4D4D] leading-relaxed">
                {item.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para[lang]}</p>
                ))}
              </div>

              {/* 3 PRIMARY CONVERSION BUTTONS (WhatsApp + Quote Form + Download Datasheet) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold shadow-[0_14px_32px_-8px_rgba(29,185,84,0.45)] transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToQuoteForm}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{lang === 'en' ? 'Quote Now' : 'Cotizar'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                </button>

                <button
                  type="button"
                  onClick={() => openPrintableDatasheet(item, lang)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] text-xs sm:text-sm font-medium border border-black/[0.06] transition-colors cursor-pointer"
                >
                  <FileDown className="w-4 h-4 text-[#4C990E]" />
                  <span>{lang === 'en' ? 'Download Datasheet' : 'Descargar Ficha'}</span>
                </button>
              </div>

              {/* Quick Trust Strip */}
              <div className="pt-4 border-t border-black/[0.06] grid grid-cols-3 gap-4 font-mono-tech text-xs">
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">MFI</div>
                  <div className="font-semibold text-[#0D0F12] mt-0.5">{item.mfi}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">
                    {lang === 'en' ? 'DENSITY' : 'DENSIDAD'}
                  </div>
                  <div className="font-semibold text-[#0D0F12] mt-0.5">{item.density}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">
                    {lang === 'en' ? 'U.S. DISPATCH' : 'ENVÍOS EE. UU.'}
                  </div>
                  <div className="font-semibold text-[#4C990E] mt-0.5">24–72h Nationwide</div>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLS: Studio Visual & 3D Specimen Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] bg-[#07090E] text-white overflow-hidden border border-black/10 shadow-[0_28px_70px_-20px_rgba(7,9,14,0.3)]">
                <div className="relative h-[340px] sm:h-[380px] w-full">
                  {visualMode === 'photo' ? (
                    <>
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-b from-[#F8FAFC] to-[#EEF2F6]">
                      <ProductPelletStudioScene productId={item.categoryId} opticMode="natural" />
                    </div>
                  )}

                  {/* Mode Switcher Pill */}
                  <div className="absolute top-4 right-4 inline-flex p-1 rounded-full maja-glass-dark">
                    <button
                      type="button"
                      onClick={() => setVisualMode('photo')}
                      className={`px-3 py-1 rounded-full font-mono-tech text-[10.5px] cursor-pointer ${
                        visualMode === 'photo'
                          ? 'bg-[#7AD626] text-[#07090E] font-bold'
                          : 'text-white/75'
                      }`}
                    >
                      {lang === 'en' ? 'Studio' : 'Estudio'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisualMode('3d')}
                      className={`px-3 py-1 rounded-full font-mono-tech text-[10.5px] cursor-pointer ${
                        visualMode === '3d'
                          ? 'bg-[#7AD626] text-[#07090E] font-bold'
                          : 'text-white/75'
                      }`}
                    >
                      3D
                    </button>
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7AD626]">
                      {item.processTitle[lang]}
                    </div>
                    <div className="text-xs text-white/70 mt-0.5">{item.packaging[lang]}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateToProduct(parentCategory.slug)}
                    className="shrink-0 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 font-mono-tech text-[10.5px] text-white cursor-pointer"
                  >
                    {lang === 'en' ? '3D Category →' : 'Categoría 3D →'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. APPLICATIONS, PROCESSES & ASTM TECHNICAL DATA SHEET
         ===================================================================== */}
      <section className="py-22 sm:py-28 bg-[#F6F7F9] border-b border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 5 Cols: Applications, Processes & Compliance */}
          <div className="lg:col-span-5 space-y-6">
            {/* Applications Card */}
            <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-7 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#4C990E]">
                <Layers className="w-4 h-4" />
                <span>{lang === 'en' ? 'APPLICATIONS' : 'APLICACIONES'}</span>
              </div>
              <ul className="space-y-3">
                {item.applications.map((app, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#0D0F12]">
                    <span className="w-5 h-5 rounded-full bg-[#E3F4D0] text-[#254D06] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{app[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Processes & Packaging Card */}
            <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-7 space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#4C990E]">
                  <PackageCheck className="w-4 h-4" />
                  <span>{lang === 'en' ? 'CONVERSION PROCESSES' : 'PROCESOS'}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.processes.map((proc, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-full bg-[#F4F5F7] text-xs font-semibold text-[#0D0F12]"
                    >
                      {proc[lang]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.06] space-y-2">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#686E77]">
                  <ShieldCheck className="w-4 h-4 text-[#4C990E]" />
                  <span>{lang === 'en' ? 'COMPLIANCE & STANDARDS' : 'NORMATIVAS Y CALIDAD'}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="px-2.5 py-1 rounded-lg bg-[#E3F4D0]/70 text-[#254D06] font-mono-tech text-[11px] font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Official ASTM Technical Datasheet Table */}
          <div className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#4C990E]">
                    {lang === 'en' ? 'TECHNICAL DATA SHEET (TDS)' : 'FICHA TÉCNICA DE PROPIEDADES'}
                  </div>
                  <h2 className="font-display text-2xl font-semibold mt-1">
                    {lang === 'en'
                      ? 'Typical Physical & Mechanical Values'
                      : 'Valores Típicos de Laboratorio'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => openPrintableDatasheet(item, lang)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5 text-[#7AD626]" />
                  <span>{lang === 'en' ? 'Print / PDF Sheet' : 'Descargar Ficha PDF'}</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-black/[0.08] font-mono-tech text-[10.5px] uppercase text-[#686E77]">
                      <th className="py-3 pr-4">{lang === 'en' ? 'Property' : 'Propiedad'}</th>
                      <th className="py-3 px-3">{lang === 'en' ? 'Method' : 'Norma'}</th>
                      <th className="py-3 px-3">{lang === 'en' ? 'Value' : 'Valor'}</th>
                      <th className="py-3 pl-3 text-right">{lang === 'en' ? 'Unit' : 'Unidad'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.05] text-xs sm:text-sm">
                    {item.technicalSheet.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#F8F9FB]">
                        <td className="py-3.5 pr-4 font-medium text-[#0D0F12]">
                          {row.property[lang]}
                        </td>
                        <td className="py-3.5 px-3 font-mono-tech text-xs text-[#686E77]">
                          {row.method}
                        </td>
                        <td className="py-3.5 px-3 font-mono-tech font-semibold text-[#0D0F12]">
                          {row.value}
                        </td>
                        <td className="py-3.5 pl-3 font-mono-tech text-xs text-[#686E77] text-right">
                          {row.unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3 text-xs text-[#686E77]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#4C990E]" />
                {lang === 'en'
                  ? 'Every lot ships with a signed batch ASTM Certificate of Analysis (CoA).'
                  : 'Cada lote incluye Certificado de Análisis (CoA) ASTM firmado.'}
              </span>
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#15803d] hover:underline inline-flex items-center gap-1"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>
                  {lang === 'en' ? 'Ask an engineer on WhatsApp →' : 'Consultar por WhatsApp →'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. HIGH-CONVERTING INLINE QUOTE FORM + WHATSAPP ("Envíos a todo EE. UU.")
         ===================================================================== */}
      <section
        id="product-quote-section"
        className="py-24 sm:py-30 bg-[#07090E] text-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 5 Cols: Nationwide Shipping + Instant WhatsApp Channel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7AD626]/15 text-[#7AD626] font-mono-tech text-[11px] font-semibold">
              <Truck className="w-3.5 h-3.5" />
              <span>
                {lang === 'en' ? 'SHIPPING ACROSS ALL 48 U.S. STATES' : 'ENVÍOS A TODO EE. UU.'}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight">
              {lang === 'en'
                ? `Quote ${item.name.en} today.`
                : `Cotiza ${item.name.es} hoy mismo.`}
            </h2>

            <p className="text-sm text-white/65 leading-relaxed">
              {lang === 'en'
                ? 'Lock wholesale contract or spot pricing directly from our headquarters in The Woodlands, TX and regional state distribution terminals.'
                : 'Asegura suministro confiable y precio directo de distribuidor mayorista desde nuestra sede en The Woodlands, TX y más de 15 hubs estatales.'}
            </p>

            {/* Instant WhatsApp Advisor Box */}
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-3">
              <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#7AD626]">
                {lang === 'en' ? 'FASTEST RESPONSE · WHATSAPP DESK' : 'ATENCIÓN INMEDIATA POR WHATSAPP'}
              </div>
              <p className="text-xs text-white/75">
                {lang === 'en'
                  ? 'Start a direct WhatsApp chat with this exact resin pre-loaded for immediate stock & freight confirmation.'
                  : 'Inicia chat directo con este polímero pre-cargado para confirmar inventario y flete al instante.'}
              </p>
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{lang === 'en' ? 'Quote via WhatsApp' : 'Cotizar por WhatsApp'}</span>
              </a>
            </div>

            <div className="font-mono-tech text-xs text-white/50 space-y-1">
              <div>
                {MAJA_COMPANY.phonePrimary} · {MAJA_COMPANY.emailPrimary}
              </div>
              <div>{MAJA_COMPANY.address}</div>
            </div>
          </div>

          {/* Right 7 Cols: Conversion Form */}
          <div className="lg:col-span-7 rounded-[32px] bg-white text-[#0D0F12] p-6 sm:p-10 shadow-2xl">
            {submittedCode ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#E3F4D0] text-[#4C990E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#4C990E]">
                  {lang === 'en' ? 'REGISTRATION SUCCESSFUL!' : '¡REGISTRO EXITOSO!'}
                </div>
                <h3 className="font-display text-2xl font-semibold">#{submittedCode}</h3>
                <p className="text-sm text-[#686E77] max-w-md mx-auto">
                  {lang === 'en'
                    ? `Your quote & technical sheet request for ${item.name.en} (${volume} — ${usState}) has been assigned. We will contact ${email} shortly.`
                    : `Recibimos tu solicitud de cotización y ficha técnica para ${item.name.es} (${volume} — ${usState}). Te contactaremos en breve a ${email}.`}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-semibold"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {lang === 'en' ? 'Confirm via WhatsApp' : 'Confirmar por WhatsApp'}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openPrintableDatasheet(item, lang)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0D0F12] text-white text-xs font-semibold cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[#7AD626]" />
                    <span>{lang === 'en' ? 'Open Technical Sheet' : 'Abrir Ficha Técnica'}</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-4">
                <div className="border-b border-black/[0.06] pb-3">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#4C990E]">
                    {lang === 'en' ? 'SELECTED PRODUCT' : 'PRODUCTO SELECCIONADO'}
                  </div>
                  <div className="font-display text-lg sm:text-xl font-semibold text-[#0D0F12] mt-0.5">
                    {item.name[lang]}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-sm focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                  />

                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={lang === 'en' ? 'Company / Plant' : 'Empresa / Planta'}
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

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'U.S. STATE' : 'ESTADO EN EE. UU.'}
                    </label>
                    <select
                      value={usState}
                      onChange={(e) => setUsState(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      {US_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                      {lang === 'en' ? 'ESTIMATED VOLUME' : 'VOLUMEN REQUERIDO'}
                    </label>
                    <select
                      value={volume}
                      onChange={(e) => setVolume(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                    >
                      <option value="25 kg Trial Bag">
                        {lang === 'en' ? '25 kg Trial Sample Bag' : 'Saco Muestra 25 kg'}
                      </option>
                      <option value="LTL (1–5 MT)">
                        {lang === 'en' ? '1 – 5 MT (Gaylords / Bags)' : '1 – 5 TM (Gaylord / Sacos)'}
                      </option>
                      <option value="FTL (20 MT)">
                        {lang === 'en' ? '20 MT Full Truckload' : '20 TM Tráiler Completo'}
                      </option>
                      <option value="Railcar (90+ MT)">
                        {lang === 'en' ? '90+ MT Bulk Hopper Railcar' : '90+ TM Ferrotolva'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>
                      {lang === 'en'
                        ? 'Send Quote & Download Sheet'
                        : 'Enviar Cotización y Recibir Ficha'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                  </button>

                  <a
                    href={whatsappDirectHref}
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

      {/* =====================================================================
          4. SIMILAR PRODUCTS ("Productos Similares")
         ===================================================================== */}
      <section className="py-22 sm:py-28 bg-white border-t border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en' ? 'RELATED CATALOG RESINS' : 'CATÁLOGO RELACIONADO'}
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.035em] mt-1">
                {lang === 'en' ? 'Similar Products' : 'Productos Similares'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigateToCatalog()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4F5F7] hover:bg-[#EAECEF] text-xs font-semibold text-[#0D0F12] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'All Catalog Products' : 'Ver Todo el Catálogo'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {finalSimilars.map((sim) => (
              <div
                key={sim.id}
                className="rounded-[26px] bg-[#F8F9FB] hover:bg-white border border-black/[0.06] hover:border-[#7AD626]/60 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_45px_-15px_rgba(13,15,18,0.09)]"
              >
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[10px] font-bold">
                    {sim.acronym}
                  </span>
                  <h3
                    onClick={() => navigateToCatalogItem(sim.slug)}
                    className="font-display text-base font-semibold text-[#0D0F12] hover:text-[#4C990E] cursor-pointer leading-snug"
                  >
                    {sim.name[lang]}
                  </h3>
                  <p className="text-xs text-[#686E77] leading-relaxed line-clamp-3">
                    {sim.shortSummary[lang]}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => navigateToCatalogItem(sim.slug)}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Details' : 'Detalles'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                  </button>
                  <a
                    href={buildWhatsAppQuoteUrl({
                      lang,
                      productName: sim.name[lang],
                      acronym: sim.acronym,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white flex items-center justify-center shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
