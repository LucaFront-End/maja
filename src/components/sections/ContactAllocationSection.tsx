import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  MapPin,
  Package,
  Sparkles,
  TrainFront,
  Truck,
} from 'lucide-react';
import { INDUSTRIES, MAJA_COMPANY, POLYMER_CATEGORIES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';

const VOLUME_TIERS = [
  {
    id: 'LTL (1–5 MT)',
    titleEn: 'Pallet / LTL',
    titleEs: 'Tarima / LTL',
    tonnage: '1 – 5 MT',
    packEn: '25kg Bags or Gaylord Boxes',
    packEs: 'Sacos de 25kg o Cajas Gaylord',
    icon: Package,
  },
  {
    id: 'FTL (20 MT)',
    titleEn: 'Full Truckload',
    titleEs: 'Tráiler Completo (FTL)',
    tonnage: '20 MT',
    packEn: 'Supersacks, Gaylords, or Pneumatic',
    packEs: 'Súper Sacos, Gaylord o Pipa',
    popular: true,
    icon: Truck,
  },
  {
    id: 'Railcar (90+ MT)',
    titleEn: 'Bulk Hopper Railcar',
    titleEs: 'Ferrotolva a Granel',
    tonnage: '90+ MT',
    packEn: 'Direct Silo Replenishment',
    packEs: 'Abasto Directo a Silo',
    icon: TrainFront,
  },
];

const CADENCE_OPTIONS = [
  { id: 'Spot Immediate', en: 'Spot Immediate', es: 'Spot Inmediato' },
  { id: 'Monthly Contract', en: 'Monthly Supply', es: 'Contrato Mensual' },
  { id: 'Quarterly Lock', en: 'Quarterly Lock', es: 'Contrato Trimestral' },
];

const QUICK_US_HUBS = [
  'Houston, TX',
  'Los Angeles, CA',
  'Chicago, IL',
  'Atlanta, GA',
  'Philadelphia, PA',
  'Miami, FL',
  'Dallas, TX',
  'Detroit, MI',
];

const GRADE_OPTIONS: Array<'Virgin' | 'Recycled' | 'Hybrid'> = ['Virgin', 'Recycled', 'Hybrid'];

/**
 * SECTION 7: Guided 4-Step Apple-Configurator Allocation Studio.
 * Transforms the final CTA into an interactive step-by-step configurator with
 * live configuration bar, clickable step breadcrumbs, and boarding-pass confirmation dossier.
 */
export const ContactAllocationSection: React.FC = () => {
  const { lang, quotePrefill, prefillVersion, clearQuoteSource, setIsSalesModalOpen } = useSite();

  const [step, setStep] = useState<number>(1); // 1..4
  const [polymer, setPolymer] = useState(
    quotePrefill.polymerCategory ?? POLYMER_CATEGORIES[0].shortName
  );
  const [grade, setGrade] = useState<'Virgin' | 'Recycled' | 'Hybrid'>(
    quotePrefill.grade ?? 'Virgin'
  );
  const [volume, setVolume] = useState(quotePrefill.volume ?? 'FTL (20 MT)');
  const [cadence, setCadence] = useState('Monthly Contract');
  const [industry, setIndustry] = useState(quotePrefill.industry ?? INDUSTRIES[0].name[lang]);
  const [city, setCity] = useState(quotePrefill.city ?? 'Houston, TX');
  const [notes, setNotes] = useState(quotePrefill.notes ?? '');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (quotePrefill.polymerCategory) setPolymer(quotePrefill.polymerCategory);
    if (quotePrefill.grade) setGrade(quotePrefill.grade);
    if (quotePrefill.volume) setVolume(quotePrefill.volume);
    if (quotePrefill.industry) setIndustry(quotePrefill.industry);
    if (quotePrefill.city) setCity(quotePrefill.city);
    if (quotePrefill.notes) setNotes(quotePrefill.notes);
    if (prefillVersion > 0) {
      setSubmittedRef(null);
      // If city was specifically prefilled from Map/Chat, advance to Step 2; otherwise Step 1
      setStep(quotePrefill.city ? 2 : 1);
    }
  }, [prefillVersion, quotePrefill]);

  const stepsMeta = [
    { num: 1, en: 'Material', es: 'Polímero' },
    { num: 2, en: 'Volume', es: 'Volumen' },
    { num: 3, en: 'U.S. Plant', es: 'Destino EE. UU.' },
    { num: 4, en: 'Confirm', es: 'Confirmar' },
  ];

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.includes('@') || !phone.trim() || !city.trim()) {
      setErrorMsg(
        lang === 'en'
          ? 'Please complete Name, Corporate Email, and Direct Phone.'
          : 'Por favor completa Nombre, Correo Corporativo y Teléfono Directo.'
      );
      return;
    }
    setErrorMsg(null);
    setSubmittedRef(`MWW-${Math.floor(100000 + Math.random() * 899999)}`);
  };

  return (
    <section
      id="contact-form"
      className="bg-[#F6F7F9] text-[#0D0F12] max-sm:py-20 py-28 sm:py-36 border-t border-black/[0.06] scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Centered Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
            {lang === 'en' ? 'U.S. POLYMER ALLOCATION STUDIO' : 'CONFIGURADOR DE SUMINISTRO EE. UU.'}
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#0D0F12]">
            {lang === 'en'
              ? 'Configure your U.S. supply in 4 steps.'
              : 'Configura tu suministro en 4 pasos.'}
          </h2>
          <p className="text-sm text-[#686E77]">
            {lang === 'en'
              ? 'Direct dispatch from The Woodlands, TX & 15+ regional U.S. state hubs.'
              : 'Despacho directo desde The Woodlands, TX y más de 15 hubs estatales en EE. UU.'}
          </p>
        </div>

        {/* Main Interactive Multi-Step Studio Card */}
        <div className="rounded-[36px] bg-white border border-black/[0.07] shadow-[0_32px_80px_-20px_rgba(13,15,18,0.10)] overflow-hidden">
          {submittedRef ? (
            /* COMPLETED ALLOCATION DOSSIER */
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-8 sm:p-14 text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-[#E3F4D0] text-[#4C990E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#4C990E]">
                  {lang === 'en' ? 'ALLOCATION DOSSIER CREATED' : 'ORDEN DE COTIZACIÓN GENERADA'}
                </div>
                <h3 className="font-display text-3xl font-semibold">#{submittedRef}</h3>
              </div>

              {/* Boarding-Pass Spec Summary */}
              <div className="max-w-xl mx-auto rounded-2xl bg-[#F6F7F9] p-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left font-mono-tech text-xs">
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">POLYMER</div>
                  <div className="font-semibold text-[#0D0F12] mt-0.5">{polymer}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">GRADE</div>
                  <div className="font-semibold text-[#4C990E] mt-0.5">{grade}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">VOLUME</div>
                  <div className="font-semibold text-[#0D0F12] mt-0.5">{volume}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#686E77] uppercase">DESTINATION</div>
                  <div className="font-semibold text-[#0D0F12] mt-0.5">{city}</div>
                </div>
              </div>

              <p className="text-sm text-[#686E77] max-w-md mx-auto">
                {lang === 'en'
                  ? `Thank you, ${fullName}. A senior Maja engineer in The Woodlands, TX will send delivered pricing & ASTM CoA sheets to ${email}.`
                  : `Gracias, ${fullName}. Un ingeniero de Maja en The Woodlands, TX enviará la cotización puesta en planta y fichas ASTM a ${email}.`}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setStep(1);
                }}
                className="px-6 py-3 rounded-full bg-[#0D0F12] text-white text-xs font-semibold hover:bg-[#1E2229] cursor-pointer"
              >
                {lang === 'en' ? 'Configure Another Lot' : 'Configurar Nuevo Lote'}
              </button>
            </motion.div>
          ) : (
            <>
              {/* TOP STEPPER BAR + LIVE BUILD SUMMARY */}
              <div className="bg-[#090B0E] text-white max-sm:px-5 px-6 sm:px-10 max-sm:py-5 py-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* 4 Step Pills */}
                  <div className="flex items-center gap-2 sm:gap-4">
                    {stepsMeta.map((s, idx) => {
                      const isDone = step > s.num;
                      const isCurrent = step === s.num;
                      return (
                        <React.Fragment key={s.num}>
                          <button
                            type="button"
                            onClick={() => setStep(s.num)}
                            className="inline-flex items-center gap-2 group cursor-pointer"
                          >
                            <span
                              className={`w-6 h-6 rounded-full font-mono-tech text-[11px] font-semibold flex items-center justify-center transition-all ${
                                isCurrent
                                  ? 'bg-[#7AD626] text-[#090B0E]'
                                  : isDone
                                  ? 'bg-white/20 text-[#7AD626]'
                                  : 'bg-white/[0.07] text-white/45 group-hover:text-white'
                              }`}
                            >
                              {isDone ? <Check className="w-3.5 h-3.5" /> : `0${s.num}`}
                            </span>
                            <span
                              className={`text-xs font-medium hidden sm:inline transition-colors ${
                                isCurrent
                                  ? 'text-white'
                                  : isDone
                                  ? 'text-white/75'
                                  : 'text-white/40 group-hover:text-white/70'
                              }`}
                            >
                              {lang === 'en' ? s.en : s.es}
                            </span>
                          </button>
                          {idx < stepsMeta.length - 1 && (
                            <span className="w-4 sm:w-8 h-px bg-white/15" />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Live Spec Pill */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] font-mono-tech text-[10.5px] text-white/80 max-w-full">
                    <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#7AD626]" />
                    <span className="truncate max-sm:max-w-[230px] max-w-[260px]">
                      {polymer} · {grade} · {volume.split(' ')[0]} · {city}
                    </span>
                  </div>
                </div>

                {/* Continuous Progress Hairline */}
                <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${(step / 4) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                    className="h-full bg-[#7AD626]"
                  />
                </div>
              </div>

              {/* STEP BODY */}
              <div className="p-6 sm:p-10 lg:p-12">
                {quotePrefill.sourceLabel && (
                  <div className="mb-6 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[11px]">
                    <Sparkles className="w-3 h-3" />
                    <span>
                      {lang === 'en' ? 'Pre-loaded:' : 'Pre-cargado:'} {quotePrefill.sourceLabel}
                    </span>
                    <button
                      type="button"
                      onClick={clearQuoteSource}
                      className="ml-1 font-bold cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {/* STEP 1: POLYMER FAMILY & GRADE */}
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          STEP 01 / 04
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                          {lang === 'en'
                            ? 'Which polymer family do you need?'
                            : '¿Qué familia de polímero necesitas?'}
                        </h3>
                      </div>

                      {/* 5 Visual Interactive Polymer Tiles */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                        {POLYMER_CATEGORIES.map((cat) => {
                          const selected = polymer === cat.shortName;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                setPolymer(cat.shortName);
                                if (cat.id === 'recycled') setGrade('Recycled');
                              }}
                              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#0D0F12] text-white border-[#0D0F12] shadow-lg'
                                  : 'bg-[#F6F7F9] text-[#0D0F12] border-transparent hover:border-black/15'
                              }`}
                            >
                              <div className="flex items-center justify-between font-mono-tech text-[10.5px]">
                                <span className={selected ? 'text-[#7AD626]' : 'text-[#4C990E]'}>
                                  {cat.code}
                                </span>
                                <span className={selected ? 'text-white/55' : 'text-[#686E77]'}>
                                  {cat.purity}
                                </span>
                              </div>
                              <div className="font-display text-base font-semibold mt-2">
                                {cat.shortName}
                              </div>
                              <div
                                className={`text-xs mt-1 ${
                                  selected ? 'text-white/65' : 'text-[#686E77]'
                                }`}
                              >
                                MFI {cat.mfi}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Material Grade Switcher */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-black/[0.06]">
                        <div className="space-y-1.5">
                          <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                            {lang === 'en' ? 'MATERIAL GRADE' : 'GRADO DE MATERIAL'}
                          </div>
                          <div className="inline-flex p-1 rounded-full bg-[#F4F5F7]">
                            {GRADE_OPTIONS.map((g) => {
                              const active = grade === g;
                              return (
                                <button
                                  key={g}
                                  type="button"
                                  onClick={() => setGrade(g)}
                                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                                    active ? 'text-[#090B0E] font-semibold' : 'text-[#686E77]'
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="wizGradePill"
                                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                      className="absolute inset-0 rounded-full bg-[#7AD626]"
                                    />
                                  )}
                                  <span className="relative z-10">{g}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>{lang === 'en' ? 'Next: Volume' : 'Siguiente: Volumen'}</span>
                          <ArrowRight className="w-4 h-4 text-[#7AD626]" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: VOLUME, PACKAGING & CADENCE */}
                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          STEP 02 / 04
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                          {lang === 'en'
                            ? 'Select shipment volume & cadence.'
                            : 'Selecciona volumen y frecuencia.'}
                        </h3>
                      </div>

                      {/* 3 Tactile Volume Cards */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {VOLUME_TIERS.map((tier) => {
                          const Icon = tier.icon;
                          const selected = volume === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setVolume(tier.id)}
                              className={`relative text-left p-6 rounded-2xl border transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#0D0F12] text-white border-[#0D0F12] shadow-lg'
                                  : 'bg-[#F6F7F9] text-[#0D0F12] border-transparent hover:border-black/15'
                              }`}
                            >
                              {tier.popular && (
                                <span className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-[#7AD626] text-[#090B0E] font-mono-tech text-[9px] font-bold uppercase">
                                  {lang === 'en' ? 'Most Common' : 'Más Solicitado'}
                                </span>
                              )}
                              <Icon
                                className={`w-6 h-6 ${
                                  selected ? 'text-[#7AD626]' : 'text-[#0D0F12]'
                                }`}
                              />
                              <div className="font-mono-tech text-xl font-semibold mt-4">
                                {tier.tonnage}
                              </div>
                              <div className="font-display text-sm font-medium mt-0.5">
                                {lang === 'en' ? tier.titleEn : tier.titleEs}
                              </div>
                              <div
                                className={`text-xs mt-1.5 ${
                                  selected ? 'text-white/65' : 'text-[#686E77]'
                                }`}
                              >
                                {lang === 'en' ? tier.packEn : tier.packEs}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Cadence + Optional MFI Note */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77] mb-2">
                            {lang === 'en' ? 'SUPPLY CADENCE' : 'MODALIDAD DE ENTREGA'}
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {CADENCE_OPTIONS.map((c) => {
                              const active = cadence === c.id;
                              return (
                                <button
                                  key={c.id}
                                  type="button"
                                  onClick={() => setCadence(c.id)}
                                  className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#0D0F12] text-white'
                                      : 'bg-[#F4F5F7] text-[#686E77] hover:text-[#0D0F12]'
                                  }`}
                                >
                                  {lang === 'en' ? c.en : c.es}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77] mb-2">
                            {lang === 'en'
                              ? 'TARGET MFI / SPEC (OPTIONAL)'
                              : 'MFI OBJETIVO / NOTAS (OPCIONAL)'}
                          </label>
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={
                              lang === 'en'
                                ? 'e.g. MFI 20, FDA Natural, Blow Molding...'
                                : 'ej. MFI 20, Grado FDA, Soplado...'
                            }
                            className="w-full px-4 py-2.5 rounded-xl bg-[#F6F7F9] text-xs sm:text-sm text-[#0D0F12] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-[#686E77] hover:text-[#0D0F12] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Back' : 'Atrás'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>
                            {lang === 'en' ? 'Next: U.S. Destination' : 'Siguiente: Destino EE. UU.'}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#7AD626]" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: INDUSTRY & U.S. PLANT LOCATION */}
                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          STEP 03 / 04
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                          {lang === 'en'
                            ? 'Where in the United States is your plant?'
                            : '¿En qué ciudad de EE. UU. está tu planta?'}
                        </h3>
                      </div>

                      {/* Industry Selector */}
                      <div className="space-y-2.5">
                        <label className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          {lang === 'en' ? 'INDUSTRIAL SECTOR' : 'SECTOR INDUSTRIAL'}
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {INDUSTRIES.map((ind) => {
                            const selected = industry === ind.name[lang];
                            return (
                              <button
                                key={ind.id}
                                type="button"
                                onClick={() => setIndustry(ind.name[lang])}
                                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                  selected
                                    ? 'bg-[#0D0F12] text-white'
                                    : 'bg-[#F6F7F9] text-[#0D0F12] hover:bg-[#EAECEF]'
                                }`}
                              >
                                {ind.name[lang]}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* U.S. City Input + 1-Click Hub Chips */}
                      <div className="space-y-3">
                        <label className="block font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          {lang === 'en'
                            ? 'U.S. DELIVERY CITY & STATE *'
                            : 'CIUDAD Y ESTADO DE ENTREGA EN EE. UU. *'}
                        </label>
                        <div className="relative max-w-lg">
                          <MapPin className="w-4 h-4 text-[#4C990E] absolute left-4 top-3.5" />
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. Houston, TX"
                            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F6F7F9] text-sm font-medium text-[#0D0F12] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                          />
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {QUICK_US_HUBS.map((hub) => (
                            <button
                              key={hub}
                              type="button"
                              onClick={() => setCity(hub)}
                              className={`px-3 py-1 rounded-full font-mono-tech text-[11px] transition-colors cursor-pointer ${
                                city === hub
                                  ? 'bg-[#E3F4D0] text-[#254D06] font-semibold'
                                  : 'bg-[#F6F7F9] text-[#686E77] hover:text-[#0D0F12]'
                              }`}
                            >
                              {hub}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-[#686E77] hover:text-[#0D0F12] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Back' : 'Atrás'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (city.trim()) setStep(4);
                          }}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>
                            {lang === 'en' ? 'Final Step: Contact' : 'Último Paso: Contacto'}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#7AD626]" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: FINALIZE & DIRECT ENGINEER HANDOFF */}
                  {step === 4 && (
                    <motion.form
                      key="step-4"
                      onSubmit={handleFinalSubmit}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-8"
                    >
                      <div>
                        <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77]">
                          STEP 04 / 04
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                          {lang === 'en'
                            ? 'Where should we send your quote & CoA?'
                            : '¿A quién enviamos tu cotización y CoA?'}
                        </h3>
                      </div>

                      {/* Review Strip */}
                      <div className="p-4 rounded-2xl bg-[#F6F7F9] flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[#0D0F12]">
                          <span className="font-semibold">{polymer}</span>
                          <span className="text-black/25">·</span>
                          <span className="text-[#4C990E] font-semibold">{grade}</span>
                          <span className="text-black/25">·</span>
                          <span>{volume}</span>
                          <span className="text-black/25">·</span>
                          <span>{cadence}</span>
                          <span className="text-black/25">·</span>
                          <span>{city}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="font-mono-tech text-[11px] text-[#4C990E] hover:underline cursor-pointer"
                        >
                          {lang === 'en' ? 'Edit Spec' : 'Editar'}
                        </button>
                      </div>

                      {/* 4 Clean Contact Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={lang === 'en' ? 'Full Name *' : 'Nombre Completo *'}
                          className="w-full px-4 py-3.5 rounded-2xl bg-[#F6F7F9] text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                        />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={
                            lang === 'en' ? 'Corporate Email *' : 'Correo Corporativo *'
                          }
                          className="w-full px-4 py-3.5 rounded-2xl bg-[#F6F7F9] text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                        />
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={lang === 'en' ? 'Direct Phone *' : 'Teléfono Directo *'}
                          className="w-full px-4 py-3.5 rounded-2xl bg-[#F6F7F9] text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                        />
                        <input
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder={
                            lang === 'en' ? 'Company Name (Optional)' : 'Empresa (Opcional)'
                          }
                          className="w-full px-4 py-3.5 rounded-2xl bg-[#F6F7F9] text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                        />
                      </div>

                      {errorMsg && <p className="text-xs font-medium text-red-600">{errorMsg}</p>}

                      <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-[#686E77] hover:text-[#0D0F12] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Back' : 'Atrás'}</span>
                        </button>

                        <button
                          type="submit"
                          className="max-sm:w-full inline-flex items-center justify-center gap-2.5 max-sm:px-6 px-8 py-4 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#090B0E] text-sm font-semibold transition-all shadow-[0_14px_34px_rgba(122,214,38,0.28)] cursor-pointer"
                        >
                          <span>
                            {lang === 'en'
                              ? 'Confirm U.S. Allocation Request'
                              : 'Confirmar Solicitud de Suministro'}
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>

        {/* Minimalist Bottom HQ Bar + Express Store Link */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2 text-xs text-[#686E77]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 font-mono-tech">
            <span>HQ: {MAJA_COMPANY.address}</span>
            <span>·</span>
            <span>{MAJA_COMPANY.phonePrimary}</span>
            <span>·</span>
            <span>{MAJA_COMPANY.emailPrimary}</span>
          </div>

          <button
            type="button"
            onClick={() => setIsSalesModalOpen(true)}
            className="font-semibold text-[#4C990E] hover:underline cursor-pointer"
          >
            {lang === 'en' ? 'Browse In-Stock Express Lots →' : 'Ver Lotes con Stock Inmediato →'}
          </button>
        </div>
      </div>
    </section>
  );
};
