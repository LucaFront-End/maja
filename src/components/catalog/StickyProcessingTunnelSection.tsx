import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import type { CatalogPolymerItem } from '../../data/catalogProductsData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

interface StickyProcessingTunnelSectionProps {
  item: CatalogPolymerItem;
  accentHex: string;
}

/**
 * SECTION 4 OF /polymers/:slug ([STICKY SCROLL #2] · 340vh on Infinite Obsidian #04060A):
 * Z-Axis Camera Fly-Through Tunnel — never used anywhere else on the website!
 * As the user scrolls, 3 concentric engineering portals zoom forward along the Z-axis
 * (scale 0.55 -> 1.0 -> 1.85 with optical depth fade):
 *   Gate 01 · Melt & Conversion Window
 *   Gate 02 · Certified Compliance & Batch CoA
 *   Gate 03 · U.S. Silo, Gaylord & 24–72h Dispatch
 */
export const StickyProcessingTunnelSection: React.FC<StickyProcessingTunnelSectionProps> = ({
  item,
  accentHex,
}) => {
  const { lang } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress, activeStep } = useScrollProgress(containerRef, 3);

  const gates = [
    {
      code: 'GATE 01',
      eyebrow: lang === 'en' ? 'CONVERSION & RHEOLOGY' : 'TRANSFORMACIÓN Y FLUJO',
      metric: item.mfi,
      title: item.processTitle[lang],
      pills: item.processes.map((p) => p[lang]),
    },
    {
      code: 'GATE 02',
      eyebrow: lang === 'en' ? 'QUALITY & REGULATORY LOCK' : 'CERTIFICACIÓN POR LOTE',
      metric: '100% CoA',
      title:
        lang === 'en'
          ? 'Verified ASTM Certificate of Analysis on every shipment.'
          : 'Certificado de Análisis ASTM firmado en cada embarque.',
      pills: item.certifications,
    },
    {
      code: 'GATE 03',
      eyebrow: lang === 'en' ? '48-STATE U.S. FULFILLMENT' : 'LOGÍSTICA EN LOS 48 ESTADOS',
      metric: '24–72h',
      title: item.packaging[lang],
      pills:
        lang === 'en'
          ? ['The Woodlands, TX HQ', '15+ Regional State Hubs', 'Spot & Contract']
          : ['Sede The Woodlands, TX', '15+ Hubs Estatales EE. UU.', 'Spot y Contrato'],
    },
  ];

  return (
    <section ref={containerRef} className="relative h-[340vh] bg-[#04060A] text-white">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-sm:pt-[102px] pt-28 max-sm:pb-[68px] pb-10 px-4 sm:px-8">
        {/* Perspective Concentric Depth Rings zooming continuously with scroll */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          {[0, 1, 2, 3].map((ringIdx) => {
            const loop = ((progress * 2.2 + ringIdx * 0.25) % 1);
            const scale = 0.25 + loop * 2.4;
            const opacity = Math.sin(loop * Math.PI) * 0.22;
            return (
              <div
                key={ringIdx}
                className="absolute w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full border"
                style={{
                  borderColor: ringIdx % 2 === 0 ? accentHex : 'rgba(255,255,255,0.45)',
                  transform: `scale(${scale.toFixed(3)})`,
                  opacity: opacity.toFixed(3),
                }}
              />
            );
          })}
        </div>

        {/* Top Whisper */}
        <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
          <span
            className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em]"
            style={{ color: accentHex }}
          >
            {lang === 'en' ? '03 · INDUSTRIAL EXECUTION TUNNEL' : '03 · TÚNEL DE EJECUCIÓN INDUSTRIAL'}
          </span>
          <span className="font-mono-tech text-xs text-white/45">
            0{activeStep + 1} / 03
          </span>
        </div>

        {/* CENTER Z-AXIS FLY-THROUGH GATES */}
        <div className="relative z-10 flex-1 flex items-center justify-center">
          <div className="relative w-full max-w-3xl h-[340px] flex items-center justify-center">
            {gates.map((gate, idx) => {
              // Continuous Z-distance relative to current scroll position
              const centerPos = idx / 2; // 0, 0.5, 1.0
              const delta = progress - centerPos; // negative = ahead in tunnel, positive = flying past camera
              const scale = 1 + delta * 1.15;
              const dist = Math.abs(delta);
              const opacity = Math.max(0, 1 - dist * 2.5);
              const blurPx = Math.max(0, (dist - 0.12) * 18);

              return (
                <div
                  key={gate.code}
                  style={{
                    transform: `scale(${Math.max(0.45, scale).toFixed(3)})`,
                    opacity: opacity.toFixed(3),
                    filter: `blur(${blurPx.toFixed(1)}px)`,
                    pointerEvents: idx === activeStep ? 'auto' : 'none',
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 space-y-5 transition-none"
                >
                  <div
                    className="font-mono-tech text-[11px] uppercase tracking-[0.24em]"
                    style={{ color: accentHex }}
                  >
                    {gate.code} · {gate.eyebrow}
                  </div>

                  <div className="font-mono-tech text-5xl sm:text-7xl font-semibold tracking-tight text-white">
                    {gate.metric}
                  </div>

                  <h3 className="font-display text-xl sm:text-3xl font-medium text-white/90 max-w-xl leading-snug">
                    {gate.title}
                  </h3>

                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    {gate.pills.map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/12 font-mono-tech text-xs text-white/85"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM 3-GATE PILL NAV */}
        <div className="relative z-10 flex justify-center">
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full maja-glass-dark">
            {gates.map((g, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={g.code}
                  type="button"
                  onClick={() => scrollToStickyStep(containerRef, idx, 3)}
                  className={`relative px-4 py-1.5 rounded-full font-mono-tech text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#04060A]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`tunnelGatePill-${item.id}`}
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: accentHex }}
                    />
                  )}
                  <span className="relative z-10">{g.code}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
