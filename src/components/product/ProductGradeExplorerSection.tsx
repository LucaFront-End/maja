import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, CheckCircle2, FileCheck2 } from 'lucide-react';
import type { PolymerProductDetail, ProductGradeSKU } from '../../data/productPagesData';
import {
  buildWhatsAppQuoteUrl,
  getCatalogProductsByCategory,
} from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { WhatsAppIcon } from '../catalog/WhatsAppIcon';

interface ProductGradeExplorerSectionProps {
  detail: PolymerProductDetail;
  selectedSku: string;
  onSelectSku: (sku: string) => void;
}

/**
 * PRODUCT SECTION 3 (Non-Sticky · 5 BESPOKE Interactive Engineering Simulators):
 * Every single polymer page renders its OWN unique interactive physics visual instrument:
 *   - PE: Concentric Pipe / Film Gauge & Hydrostatic Burst Cross-Section Simulator
 *   - PP: Articulated Living-Hinge Flex & Multi-Cavity Cycle-Time Runner
 *   - PS: Snell's Law (1.59 nD) Optical Prism & Light-Guide Ray-Tracer
 *   - TPEE: Cryo-to-Thermal (-40°C..+148°C) Dynamic Elastomer Compression Bench
 *   - Recycled PCR: Circular Blend % & Scope-3 Carbon Mandate Calculator
 */
export const ProductGradeExplorerSection: React.FC<ProductGradeExplorerSectionProps> = ({
  detail,
  selectedSku,
  onSelectSku,
}) => {
  const { lang, navigateToCatalogItem } = useSite();
  const [coaOpen, setCoaOpen] = useState(false);
  const categorySubProducts = getCatalogProductsByCategory(detail.id);

  // Bespoke interactive controls per polymer
  const [peWallFactor, setPeWallFactor] = useState(55); // 15..100 (Thin Film -> SDR11 Pipe)
  const [ppCavitySpeed, setPpCavitySpeed] = useState(72); // 20..100
  const [psBeamAngle, setPsBeamAngle] = useState(38); // 12..68 deg
  const [tpeeTempC, setTpeeTempC] = useState(25); // -40..148 °C
  const [pcrBlendPct, setPcrBlendPct] = useState(50); // 25..100 %

  const activeGrade: ProductGradeSKU =
    detail.grades.find((g) => g.sku === selectedSku) ?? detail.grades[0];

  const handleLockSku = () => {
    onSelectSku(activeGrade.sku);
    const el = document.getElementById('product-dispatch');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // PS Snell's law calculation (n1 = 1.00 air, n2 = 1.59 GPPS)
  const radIn = (psBeamAngle * Math.PI) / 180;
  const sinRefracted = Math.sin(radIn) / 1.59;
  const refractedDeg = (Math.asin(Math.min(0.99, sinRefracted)) * 180) / Math.PI;
  const isClearPs = activeGrade.sku.includes('GPPS');

  // PP Cycle Time estimate based on MFI / cavity speed
  const ppCycleSec = (6.4 - (ppCavitySpeed / 100) * 3.1).toFixed(1);

  // PE Burst / Dart calculation
  const peBurstBar = Math.round(12 + (peWallFactor / 100) * 26 * (activeGrade.tensileMPa / 30));
  const peOuterR = 96;
  const peInnerR = Math.max(38, 90 - (peWallFactor / 100) * 44);

  // TPEE Modulus retention vs standard rubber across -40..+148°C
  const tpeeNormTemp = (tpeeTempC + 40) / 188; // 0..1
  const tpeeRetention = Math.round(98 - Math.abs(tpeeNormTemp - 0.4) * 12);
  const rubberRetention =
    tpeeTempC < -10
      ? Math.round(35 + (tpeeTempC + 40) * 1.4) // stiffens/embrittles in cold
      : tpeeTempC > 95
      ? Math.round(Math.max(22, 85 - (tpeeTempC - 95) * 1.2)) // softens/degrades in heat
      : 86;

  // Recycled PCR Carbon Savings (1.42 MT CO2e saved at 100% PCR per MT; scaled to 240 MT/yr)
  const annualTons = 240;
  const co2SavedTons = Math.round(annualTons * (pcrBlendPct / 100) * 1.42);
  const mechParityPct = (100 - (pcrBlendPct / 100) * 4.0).toFixed(1);

  return (
    <section className="bg-[#F6F7F9] text-[#0D0F12] py-26 sm:py-34 border-t border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Minimalist Header + 4-SKU Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
              {lang === 'en' ? 'INTERACTIVE ENGINEERING LAB' : 'LABORATORIO INTERACTIVO DE INGENIERÍA'}
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.04em]">
              {lang === 'en' ? 'Four grades. Live physics.' : 'Cuatro grados. Física en vivo.'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {detail.grades.map((g) => {
              const active = g.sku === activeGrade.sku;
              return (
                <button
                  key={g.sku}
                  type="button"
                  onClick={() => onSelectSku(g.sku)}
                  className={`px-4 py-2 rounded-full font-mono-tech text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0D0F12] text-white shadow-md'
                      : 'bg-white text-[#686E77] hover:text-[#0D0F12] border border-black/[0.06]'
                  }`}
                >
                  {g.sku}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT 7 COLS: POLYMER-SPECIFIC INTERACTIVE VISUAL SIMULATOR */}
          <div className="lg:col-span-7 rounded-[32px] bg-[#07090E] text-white p-6 sm:p-8 flex flex-col justify-between shadow-[0_28px_70px_-20px_rgba(7,9,14,0.35)]">
            {/* ==================== 1. PE CONCENTRIC PIPE & FILM GAUGE SIMULATOR ==================== */}
            {detail.id === 'pe' && (
              <>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7AD626]">
                      {lang === 'en'
                        ? 'WALL GAUGE & HYDROSTATIC PRESSURE BENCH'
                        : 'CALIBRE DE PARED Y PRESIÓN HIDROSTÁTICA'}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      {activeGrade.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-tech">
                    <div className="text-2xl font-semibold text-[#7AD626]">{peBurstBar} bar</div>
                    <div className="text-[10px] text-white/50">
                      {lang === 'en' ? 'Rated Hoop Burst' : 'Presión de Ruptura'}
                    </div>
                  </div>
                </div>

                <div className="my-6 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 360 230" className="w-full max-w-[380px] h-auto">
                    {/* Pulsing Internal Hydrostatic Wave */}
                    <motion.circle
                      cx="180"
                      cy="115"
                      animate={{ r: [peInnerR * 0.45, peInnerR * 0.92], opacity: [0.55, 0] }}
                      transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
                      fill="none"
                      stroke="#7AD626"
                      strokeWidth="2"
                    />
                    {/* Outer Anodized HDPE Wall */}
                    <circle
                      cx="180"
                      cy="115"
                      r={peOuterR}
                      fill="#161C26"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1.5"
                    />
                    {/* Dynamic Inner Co-Extrusion Bore */}
                    <motion.circle
                      cx="180"
                      cy="115"
                      animate={{ r: peInnerR }}
                      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                      fill="#07090E"
                      stroke="#7AD626"
                      strokeWidth="3"
                    />
                    <text
                      x="180"
                      y="112"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      SDR {(21 - (peWallFactor / 100) * 12).toFixed(1)}
                    </text>
                    <text
                      x="180"
                      y="129"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.55)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activeGrade.densityValue}
                    </text>
                  </svg>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span className="text-white/70">
                      {lang === 'en'
                        ? 'Extrusion Wall Thickness Profile'
                        : 'Perfil de Espesor de Extrusión'}
                    </span>
                    <span className="text-[#7AD626] font-semibold">
                      {peWallFactor < 40
                        ? lang === 'en'
                          ? 'Thin Barrier Film'
                          : 'Película Delgada'
                        : peWallFactor < 75
                        ? lang === 'en'
                          ? 'Blow-Molded Container'
                          : 'Envase Soplado'
                        : lang === 'en'
                        ? 'Heavy PE4710 Pressure Wall'
                        : 'Tubería Presión PE4710'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={peWallFactor}
                    onChange={(e) => setPeWallFactor(Number(e.target.value))}
                    className="w-full accent-[#7AD626] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                  />
                </div>
              </>
            )}

            {/* ==================== 2. PP LIVING-HINGE & THIN-WALL CYCLE SIMULATOR ==================== */}
            {detail.id === 'pp' && (
              <>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#8ED242]">
                      {lang === 'en'
                        ? 'LIVING-HINGE FATIGUE & CAVITY FILL BENCH'
                        : 'FATIGA DE BISAGRA VIVA Y LLENADO DE MOLDE'}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      {activeGrade.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-tech">
                    <div className="text-2xl font-semibold text-[#8ED242]">{ppCycleSec}s</div>
                    <div className="text-[10px] text-white/50">
                      {lang === 'en' ? 'Est. Molding Cycle' : 'Ciclo Estimado'}
                    </div>
                  </div>
                </div>

                <div className="my-6 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 420 220" className="w-full max-w-[420px] h-auto overflow-visible">
                    {/* Left Stationary Wing */}
                    <line
                      x1="65"
                      y1="145"
                      x2="210"
                      y2="145"
                      stroke="#FFFFFF"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Articulating Living-Hinge Right Wing */}
                    <motion.g
                      style={{ originX: '210px', originY: '145px' }}
                      animate={{ rotate: [-8, -115, -8] }}
                      transition={{
                        duration: Math.max(1.1, 3.4 - (ppCavitySpeed / 100) * 2.0),
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    >
                      <line
                        x1="210"
                        y1="145"
                        x2="355"
                        y2="145"
                        stroke="#8ED242"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                    </motion.g>
                    {/* Living Hinge Pivot Node */}
                    <circle cx="210" cy="145" r="9" fill="#07090E" stroke="#8ED242" strokeWidth="3" />
                    <text
                      x="210"
                      y="185"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.65)"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      0.30 mm Isotactic Hinge Web · &gt;1,000,000 Cycles
                    </text>
                  </svg>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span className="text-white/70">
                      {lang === 'en'
                        ? 'Injection Shear & Cycle Velocity'
                        : 'Velocidad de Inyección y Ciclo'}
                    </span>
                    <span className="text-[#8ED242] font-semibold">
                      MFI {activeGrade.mfiValue} · -22% Mass
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={100}
                    value={ppCavitySpeed}
                    onChange={(e) => setPpCavitySpeed(Number(e.target.value))}
                    className="w-full accent-[#8ED242] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                  />
                </div>
              </>
            )}

            {/* ==================== 3. PS SNELL'S LAW 1.59 nD OPTICAL RAY-TRACER ==================== */}
            {detail.id === 'ps' && (
              <>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#60A5FA]">
                      {lang === 'en'
                        ? 'SNELL REFRACTION & LIGHT-GUIDE BENCH (1.59 nD)'
                        : 'BANCO ÓPTICO DE REFRACCIÓN SNELL (1.59 nD)'}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      {activeGrade.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-tech">
                    <div className="text-2xl font-semibold text-[#60A5FA]">
                      {isClearPs ? '90.2%' : '92 GU'}
                    </div>
                    <div className="text-[10px] text-white/50">
                      {isClearPs
                        ? lang === 'en'
                          ? 'Light Transmittance'
                          : 'Transmitancia'
                        : lang === 'en'
                        ? 'Mirror Surface Gloss'
                        : 'Brillo Espejo'}
                    </div>
                  </div>
                </div>

                <div className="my-6 flex flex-col items-center justify-center">
                  <svg viewBox="0 0 460 225" className="w-full max-w-[450px] h-auto">
                    {/* Optical GPPS / HIPS Block */}
                    <rect
                      x="155"
                      y="35"
                      width="150"
                      height="155"
                      rx="14"
                      fill={isClearPs ? 'rgba(96,165,250,0.12)' : 'rgba(255,255,255,0.08)'}
                      stroke={isClearPs ? '#60A5FA' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.75"
                    />
                    {/* Incident Laser Beam */}
                    <line
                      x1={155 - Math.cos(radIn) * 120}
                      y1={112 - Math.sin(radIn) * 85}
                      x2={155}
                      y2={112}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    {isClearPs ? (
                      <>
                        {/* Refracted Internal Ray (n = 1.59) */}
                        <line
                          x1={155}
                          y1={112}
                          x2={305}
                          y2={112 + Math.tan((refractedDeg * Math.PI) / 180) * 75}
                          stroke="#60A5FA"
                          strokeWidth="3"
                        />
                        {/* Emerging Collimated Ray + Subtle Chromatic Split */}
                        <line
                          x1={305}
                          y1={112 + Math.tan((refractedDeg * Math.PI) / 180) * 75}
                          x2={425}
                          y2={
                            112 +
                            Math.tan((refractedDeg * Math.PI) / 180) * 75 +
                            Math.sin(radIn) * 45
                          }
                          stroke="#7AD626"
                          strokeWidth="2.4"
                        />
                      </>
                    ) : (
                      /* HIPS High-Gloss Specular Reflection */
                      <line
                        x1={155}
                        y1={112}
                        x2={155 - Math.cos(radIn) * 120}
                        y2={112 + Math.sin(radIn) * 85}
                        stroke="#60A5FA"
                        strokeWidth="2.5"
                        strokeDasharray="4 3"
                      />
                    )}
                    <circle cx="155" cy="112" r="4.5" fill="#60A5FA" />
                    <text
                      x="230"
                      y="60"
                      textAnchor="middle"
                      fill="rgba(255,255,255,0.75)"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      θ₁ = {psBeamAngle}° → θ₂ = {refractedDeg.toFixed(1)}°
                    </text>
                  </svg>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span className="text-white/70">
                      {lang === 'en' ? 'Incident Optical Beam Angle' : 'Ángulo de Haz Incidente'}
                    </span>
                    <span className="text-[#60A5FA] font-semibold">
                      {psBeamAngle}° · ±0.04% Zero-Shrink
                    </span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={68}
                    value={psBeamAngle}
                    onChange={(e) => setPsBeamAngle(Number(e.target.value))}
                    className="w-full accent-[#60A5FA] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                  />
                </div>
              </>
            )}

            {/* ==================== 4. TPEE CRYO-TO-THERMAL ELASTOMER DAMPER ==================== */}
            {detail.id === 'tpee' && (
              <>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#A3E635]">
                      {lang === 'en'
                        ? '-40°C TO +148°C DYNAMIC ELASTIC RECOVERY'
                        : 'RECUPERACIÓN ELÁSTICA DE -40°C A +148°C'}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      {activeGrade.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-tech">
                    <div className="text-2xl font-semibold text-[#A3E635]">{tpeeRetention}%</div>
                    <div className="text-[10px] text-white/50">
                      {lang === 'en' ? 'Flex Recovery @ Temp' : 'Memoria Elástica'}
                    </div>
                  </div>
                </div>

                <div className="my-6 space-y-5">
                  {/* Live Animated Spring Plunger */}
                  <svg viewBox="0 0 440 155" className="w-full h-auto">
                    <motion.path
                      d="M 55 78 L 95 45 L 135 110 L 175 45 L 215 110 L 255 45 L 295 110 L 335 78"
                      fill="none"
                      stroke={tpeeTempC < 0 ? '#60A5FA' : '#A3E635'}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      animate={{ scaleX: [1, 0.78, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ originX: '55px', originY: '78px' }}
                    />
                    <rect x="38" y="38" width="16" height="80" rx="6" fill="#FFFFFF" />
                  </svg>

                  {/* Comparison Bars: Maja TPEE vs Conventional Rubber */}
                  <div className="space-y-2.5 font-mono-tech text-xs">
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-white">Maja TPEE ({tpeeTempC}°C)</span>
                        <span className="text-[#A3E635]">{tpeeRetention}% Elastic Integrity</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          animate={{ width: `${tpeeRetention}%` }}
                          className="h-full rounded-full bg-[#A3E635]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-white/50">
                        <span>
                          {lang === 'en'
                            ? `Standard Thermoset Rubber (${tpeeTempC}°C)`
                            : `Caucho Convencional (${tpeeTempC}°C)`}
                        </span>
                        <span>{rubberRetention}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          animate={{ width: `${rubberRetention}%` }}
                          className="h-full rounded-full bg-white/30"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span className="text-white/70">
                      {lang === 'en' ? 'Operating Environment' : 'Temperatura Operativa'}
                    </span>
                    <span className="text-[#A3E635] font-semibold">
                      {tpeeTempC > 0 ? `+${tpeeTempC}°C` : `${tpeeTempC}°C`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={148}
                    value={tpeeTempC}
                    onChange={(e) => setTpeeTempC(Number(e.target.value))}
                    className="w-full accent-[#A3E635] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                  />
                </div>
              </>
            )}

            {/* ==================== 5. RECYCLED PCR CARBON & MANDATE SIMULATOR ==================== */}
            {detail.id === 'recycled' && (
              <>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7AD626]">
                      {lang === 'en'
                        ? 'SCOPE-3 CARBON & PCR BLEND CALCULATOR'
                        : 'CALCULADORA DE MEZCLA PCR Y CARBONO ALCANCE 3'}
                    </div>
                    <div className="font-display text-lg font-semibold mt-0.5">
                      {activeGrade.name}
                    </div>
                  </div>
                  <div className="text-right font-mono-tech">
                    <div className="text-2xl font-semibold text-[#7AD626]">-{co2SavedTons} MT</div>
                    <div className="text-[10px] text-white/50">
                      {lang === 'en' ? 'CO₂e Saved / 240 MT Yr' : 'CO₂e Evitado / Año'}
                    </div>
                  </div>
                </div>

                <div className="my-6 flex flex-col sm:flex-row items-center justify-around gap-6">
                  <svg width="185" height="185" viewBox="0 0 185 185">
                    <circle
                      cx="92.5"
                      cy="92.5"
                      r="72"
                      fill="none"
                      stroke="rgba(255,255,255,0.09)"
                      strokeWidth="12"
                    />
                    <motion.circle
                      cx="92.5"
                      cy="92.5"
                      r="72"
                      fill="none"
                      stroke="#7AD626"
                      strokeWidth="12"
                      strokeLinecap="round"
                      transform="rotate(-90 92.5 92.5)"
                      strokeDasharray={2 * Math.PI * 72}
                      animate={{
                        strokeDashoffset: 2 * Math.PI * 72 * (1 - pcrBlendPct / 100),
                      }}
                      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                    />
                    <text
                      x="92.5"
                      y="89"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="26"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      {pcrBlendPct}%
                    </text>
                    <text
                      x="92.5"
                      y="110"
                      textAnchor="middle"
                      fill="#7AD626"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      CERTIFIED PCR
                    </text>
                  </svg>

                  <div className="space-y-3 font-mono-tech text-xs">
                    <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                      <div className="text-[10px] text-white/45 uppercase">
                        {lang === 'en' ? 'TENSILE RETENTION' : 'RETENCIÓN MECÁNICA'}
                      </div>
                      <div className="text-lg font-semibold text-white mt-0.5">
                        {mechParityPct}% {lang === 'en' ? 'Virgin Parity' : 'Paridad Virgen'}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/[0.07]">
                      <div className="text-[10px] text-white/45 uppercase">
                        {lang === 'en' ? 'U.S. STATE MANDATES' : 'CUMPLIMIENTO ESTATAL'}
                      </div>
                      <div className="text-sm font-semibold text-[#7AD626] mt-0.5">
                        CA SB-54 · WA · NJ Ready
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2">
                  <div className="flex justify-between font-mono-tech text-xs">
                    <span className="text-white/70">
                      {lang === 'en'
                        ? 'PCR Blend Ratio in Virgin Tooling'
                        : 'Porcentaje PCR en Molde Virgen'}
                    </span>
                    <span className="text-[#7AD626] font-semibold">{pcrBlendPct}% PCR</span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={100}
                    step={5}
                    value={pcrBlendPct}
                    onChange={(e) => setPcrBlendPct(Number(e.target.value))}
                    className="w-full accent-[#7AD626] cursor-pointer h-1.5 bg-white/15 rounded-lg"
                  />
                </div>
              </>
            )}
          </div>

          {/* RIGHT 5 COLS: Crisp Studio ASTM Spec Sheet & Sample Lock */}
          <div className="lg:col-span-5 rounded-[32px] bg-white border border-black/[0.07] p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_-20px_rgba(13,15,18,0.07)]">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[11px] font-semibold">
                  {activeGrade.sku}
                </span>
                <span className="font-mono-tech text-[11px] text-[#686E77]">
                  {activeGrade.processBadge[lang]}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0D0F12]">
                  {activeGrade.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#686E77] mt-1.5 leading-relaxed">
                  {activeGrade.targetApplications[lang]}
                </p>
              </div>

              <div className="divide-y divide-black/[0.06] border-y border-black/[0.06] font-mono-tech text-xs">
                {[
                  {
                    k: lang === 'en' ? 'Melt Flow Index (ASTM D1238)' : 'Índice de Fluidez (ASTM D1238)',
                    v: activeGrade.mfiValue,
                  },
                  {
                    k: lang === 'en' ? 'Density (ASTM D792)' : 'Densidad (ASTM D792)',
                    v: activeGrade.densityValue,
                  },
                  {
                    k: lang === 'en' ? 'Tensile Yield (ASTM D638)' : 'Tensión Fluencia (ASTM D638)',
                    v: `${activeGrade.tensileMPa} MPa`,
                  },
                  {
                    k: lang === 'en' ? 'Flexural Modulus (ASTM D790)' : 'Módulo Flexión (ASTM D790)',
                    v: `${activeGrade.flexuralModulusMPa.toLocaleString()} MPa`,
                  },
                  {
                    k: lang === 'en' ? 'Notched Izod Impact' : 'Impacto Izod Ranurado',
                    v: activeGrade.izodImpact,
                  },
                  {
                    k: lang === 'en' ? 'Barrel Processing Window' : 'Ventana de Barril',
                    v: `${activeGrade.barrelTempRangeC[0]}–${activeGrade.barrelTempRangeC[1]}°C`,
                  },
                ].map((row, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-[#686E77] text-[11px]">{row.k}</span>
                    <span className="font-semibold text-[#0D0F12]">{row.v}</span>
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {coaOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl bg-[#F6F7F9] p-3.5 font-mono-tech text-[11px] text-[#0D0F12] space-y-1 border border-black/[0.06]">
                      <div className="flex items-center justify-between text-[#4C990E] font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          ASTM BATCH COA INCLUDED
                        </span>
                        <span>{activeGrade.astmMethodSummary.split('·')[0]}</span>
                      </div>
                      <p className="text-[#686E77] leading-normal">
                        {lang === 'en'
                          ? 'Signed lab verification of MFI, density, ash, moisture & compliance shipped with every 25kg bag, Gaylord & railcar.'
                          : 'Certificado firmado de MFI, densidad, humedad y cumplimiento incluido en cada saco de 25kg, Gaylord o ferrotolva.'}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-6 space-y-2.5">
              <button
                type="button"
                onClick={handleLockSku}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? `Request ${activeGrade.sku} Sample / Lot`
                    : `Solicitar Muestra / Lote ${activeGrade.sku}`}
                </span>
                <ArrowDownRight className="w-4 h-4 text-[#7AD626]" />
              </button>

              <button
                type="button"
                onClick={() => setCoaOpen((v) => !v)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#686E77] hover:text-[#0D0F12] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-[#4C990E]" />
                <span>
                  {coaOpen
                    ? lang === 'en'
                      ? 'Hide Batch CoA Standard'
                      : 'Ocultar Estándar CoA'
                    : lang === 'en'
                    ? 'Inspect Batch CoA Standard'
                    : 'Ver Estándar de Certificado CoA'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* =====================================================================
            CATEGORY SUB-PRODUCTS CATALOG CARDS -> OPEN TIER 3 PRODUCT SHEET PAGES
           ===================================================================== */}
        <div className="pt-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#4C990E]">
                {lang === 'en'
                  ? 'AVAILABLE SUB-PRODUCTS IN THIS CATEGORY'
                  : 'SUBPRODUCTOS DISPONIBLES EN ESTA CATEGORÍA'}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] mt-1">
                {lang === 'en'
                  ? 'Open full product datasheet & quote.'
                  : 'Abre la ficha informativa de cada producto.'}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categorySubProducts.map((sub) => (
              <div
                key={sub.id}
                className="group rounded-[26px] bg-white border border-black/[0.07] hover:border-[#7AD626]/70 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 shadow-[0_14px_35px_-16px_rgba(13,15,18,0.08)]"
              >
                <div>
                  <div
                    onClick={() => navigateToCatalogItem(sub.slug)}
                    className="relative h-38 bg-[#07090E] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={sub.image}
                      alt={sub.name[lang]}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/75 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full maja-glass-dark text-[#7AD626] font-mono-tech text-[10px] font-bold">
                      {sub.acronym}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h4
                      onClick={() => navigateToCatalogItem(sub.slug)}
                      className="font-display text-base font-semibold text-[#0D0F12] group-hover:text-[#4C990E] cursor-pointer leading-snug"
                    >
                      {sub.name[lang]}
                    </h4>
                    <p className="text-xs text-[#686E77] leading-relaxed line-clamp-2">
                      {sub.shortSummary[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-black/[0.06] flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateToCatalogItem(sub.slug)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Details' : 'Detalles'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                  </button>

                  <a
                    href={buildWhatsAppQuoteUrl({
                      lang,
                      productName: sub.name[lang],
                      acronym: sub.acronym,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={lang === 'en' ? 'Quote on WhatsApp' : 'Cotizar por WhatsApp'}
                    className="w-9 h-9 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
