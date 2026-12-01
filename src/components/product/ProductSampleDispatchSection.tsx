import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  Package,
  TrainFront,
} from 'lucide-react';
import { POLYMER_CATEGORIES } from '../../data/majaData';
import {
  ORDERED_PRODUCT_IDS,
  PRODUCT_DETAILS_BY_ID,
  type PolymerProductDetail,
} from '../../data/productPagesData';
import { useSite } from '../../context/SiteContext';

interface ProductSampleDispatchSectionProps {
  detail: PolymerProductDetail;
  selectedSku: string;
  onSelectSku: (sku: string) => void;
  onNavigateProduct: (slug: string) => void;
}

const DISPATCH_FORMATS = [
  {
    id: '25kg Trial Kit',
    badgeEn: '48h FedEx Lab Express',
    badgeEs: '48h Envío Express Lab',
    titleEn: '25 kg Trial Sample Bag',
    titleEs: 'Saco Muestra 25 kg',
    subEn: 'Tooling validation + signed ASTM CoA',
    subEs: 'Prueba en molde + CoA ASTM firmado',
    icon: FlaskConical,
  },
  {
    id: 'Gaylord / FTL (20 MT)',
    badgeEn: '24–72h U.S. Hub',
    badgeEs: '24–72h Hub EE. UU.',
    titleEn: 'Gaylord / SuperSack FTL',
    titleEs: 'Gaylord / Súper Saco FTL',
    subEn: '20 MT palletized from nearest state hub',
    subEs: '20 TM entarimado desde hub regional',
    icon: Package,
  },
  {
    id: 'Hopper Railcar (90+ MT)',
    badgeEn: 'Quarterly Price Lock',
    badgeEs: 'Contrato Trimestral',
    titleEn: '90 MT Bulk Hopper Railcar',
    titleEs: 'Ferrotolva Granel 90 TM',
    subEn: 'Direct pneumatic silo replenishment',
    subEs: 'Abasto neumático directo a tu silo',
    icon: TrainFront,
  },
];

/**
 * PRODUCT SECTION 5 (Non-Sticky · Bespoke Sample & Lot Dispatch Bar + Next-Polymer Portal):
 * Completely distinct from Home's 4-step wizard: lets engineers reserve a 25kg mold-trial bag,
 * Gaylord FTL, or 90 MT Railcar for the exact selected SKU in a single tactile surface,
 * followed by a seamless portal to the next Polymer Architecture.
 */
export const ProductSampleDispatchSection: React.FC<ProductSampleDispatchSectionProps> = ({
  detail,
  selectedSku,
  onSelectSku,
  onNavigateProduct,
}) => {
  const { lang } = useSite();
  const [formatId, setFormatId] = useState<string>(DISPATCH_FORMATS[0].id);
  const [plantCity, setPlantCity] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [reservationCode, setReservationCode] = useState<string | null>(null);

  const currentIdx = ORDERED_PRODUCT_IDS.indexOf(detail.id);
  const nextId = ORDERED_PRODUCT_IDS[(currentIdx + 1) % ORDERED_PRODUCT_IDS.length];
  const nextDetail = PRODUCT_DETAILS_BY_ID[nextId];
  const nextCategory = POLYMER_CATEGORIES.find((c) => c.id === nextId)!;

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workEmail.includes('@') || !plantCity.trim()) return;
    setReservationCode(`LOT-${detail.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <section
      id="product-dispatch"
      className="bg-white text-[#0D0F12] max-sm:pt-20 pt-26 sm:pt-32 pb-20 border-t border-black/[0.06] scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* PART A: TACTILE SAMPLE & LOT DISPATCH CONSOLE */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
              {lang === 'en'
                ? 'DIRECT TRIAL & SILO DISPATCH'
                : 'DESPACHO DIRECTO DE MUESTRA Y LOTE'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em]">
              {lang === 'en'
                ? 'Validate on your press in 48 hours.'
                : 'Valídalo en tu máquina en 48 horas.'}
            </h2>
            <p className="text-xs sm:text-sm text-[#686E77]">{detail.packagingLeadNote[lang]}</p>
          </div>

          {reservationCode ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[32px] bg-[#07090E] text-white p-8 sm:p-12 text-center space-y-5"
            >
              <div className="w-14 h-14 rounded-full bg-[#7AD626]/20 text-[#7AD626] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#7AD626]">
                {lang === 'en' ? 'TRIAL / ALLOCATION PASS RESERVED' : 'RESERVA DE MUESTRA / LOTE CREADA'}
              </div>
              <div className="font-display text-3xl font-semibold">#{reservationCode}</div>
              <p className="text-sm text-white/70 max-w-lg mx-auto">
                {lang === 'en'
                  ? `Reserved ${selectedSku} (${formatId}) for ${plantCity}. ASTM Certificate of Analysis & dispatch schedule sent to ${workEmail}.`
                  : `Reservado ${selectedSku} (${formatId}) hacia ${plantCity}. Certificado ASTM CoA y confirmación enviados a ${workEmail}.`}
              </p>
              <button
                type="button"
                onClick={() => setReservationCode(null)}
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
              >
                {lang === 'en' ? 'Request Another SKU' : 'Solicitar Otro Grado'}
              </button>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* 1. SKU Quick Confirmation Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {detail.grades.map((g) => {
                  const active = g.sku === selectedSku;
                  return (
                    <button
                      key={g.sku}
                      type="button"
                      onClick={() => onSelectSku(g.sku)}
                      className={`px-4 py-1.5 rounded-full font-mono-tech text-xs transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0D0F12] text-white font-semibold'
                          : 'bg-[#F4F5F7] text-[#686E77] hover:text-[#0D0F12]'
                      }`}
                    >
                      {g.sku}
                    </button>
                  );
                })}
              </div>

              {/* 2. Three Tactile Packaging Format Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DISPATCH_FORMATS.map((fmt) => {
                  const Icon = fmt.icon;
                  const active = formatId === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setFormatId(fmt.id)}
                      className={`text-left p-6 rounded-[26px] border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0D0F12] text-white border-[#0D0F12] shadow-[0_22px_50px_-15px_rgba(13,15,18,0.28)]'
                          : 'bg-[#F6F7F9] text-[#0D0F12] border-transparent hover:border-black/15'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <Icon
                          className="w-5 h-5"
                          style={{ color: active ? detail.accentHex : '#0D0F12' }}
                        />
                        <span
                          className={`font-mono-tech text-[10px] px-2.5 py-0.5 rounded-full ${
                            active
                              ? 'bg-white/12 text-[#7AD626]'
                              : 'bg-black/[0.05] text-[#686E77]'
                          }`}
                        >
                          {lang === 'en' ? fmt.badgeEn : fmt.badgeEs}
                        </span>
                      </div>
                      <div className="font-display text-lg font-semibold mt-4">
                        {lang === 'en' ? fmt.titleEn : fmt.titleEs}
                      </div>
                      <div
                        className={`text-xs mt-1 ${
                          active ? 'text-white/65' : 'text-[#686E77]'
                        }`}
                      >
                        {lang === 'en' ? fmt.subEn : fmt.subEs}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 3. Single-Line Apple Command Capsule Form */}
              <form
                onSubmit={handleDispatch}
                className="p-2.5 rounded-[28px] sm:rounded-full bg-[#F4F5F7] border border-black/[0.06] flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-4xl mx-auto"
              >
                <input
                  type="email"
                  required
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'Corporate email *' : 'Correo corporativo *'}
                  className="flex-1 px-5 py-3.5 rounded-full bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                />
                <input
                  type="text"
                  required
                  value={plantCity}
                  onChange={(e) => setPlantCity(e.target.value)}
                  placeholder={
                    lang === 'en' ? 'U.S. Plant City & State *' : 'Ciudad y Estado EE. UU. *'
                  }
                  className="flex-1 px-5 py-3.5 rounded-full bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'en' ? 'Dispatch Sample / Quote' : 'Solicitar Muestra / Lote'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* PART B: SEAMLESS NEXT POLYMER ARCHITECTURE PORTAL */}
        <div className="rounded-[32px] bg-[#07090E] text-white p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-white/45">
              {lang === 'en' ? 'NEXT POLYMER ARCHITECTURE' : 'SIGUIENTE ARQUITECTURA POLIMÉRICA'}
            </div>
            <div className="font-display text-2xl sm:text-3xl font-semibold">
              {nextCategory.code} · {nextDetail.heroMonumentTitle[lang]}
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-md">
              {nextDetail.heroWhisper[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateProduct(nextDetail.slug)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#07090E] text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer"
          >
            <span>
              {lang === 'en'
                ? `Explore ${nextCategory.shortName}`
                : `Explorar ${nextCategory.shortName}`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
