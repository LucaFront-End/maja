import React, { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { geoAlbersUsa, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import usStatesTopo from 'us-atlas/states-10m.json';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { US_SUPPLY_ZONES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';
import { scrollToStickyStep, useScrollProgress } from '../../hooks/useScrollProgress';

const EXCLUDED_FIPS = new Set(['02', '15', '60', '66', '69', '72', '78']);

/**
 * STICKY SECTION #2 (380vh track):
 * Full-Stage U.S. 48-State Cartography Protagonist on Pure Obsidian (#030508).
 * Zero side-column cramping — the animated USGS map occupies the entire stage.
 */
export const StickyUSMapSection: React.FC = () => {
  const { lang, selectedCityId, setSelectedCityId, triggerQuoteWithPrefill } = useSite();
  const containerRef = useRef<HTMLDivElement>(null);
  const { progress, activeStep } = useScrollProgress(containerRef, US_SUPPLY_ZONES.length);

  const activeZone = US_SUPPLY_ZONES[activeStep] ?? US_SUPPLY_ZONES[0];
  const activeFipsSet = useMemo(() => new Set(activeZone.stateFips), [activeZone]);

  const allCities = useMemo(() => US_SUPPLY_ZONES.flatMap((z) => z.cities), []);
  const activeCity =
    activeZone.cities.find((c) => c.id === selectedCityId) ??
    allCities.find((c) => c.id === selectedCityId && c.zoneId === activeZone.id) ??
    activeZone.cities[0];

  const cartography = useMemo(() => {
    const topo = usStatesTopo as unknown as Topology<{
      states: GeometryCollection;
      nation: GeometryCollection;
    }>;

    const projection = geoAlbersUsa().scale(1220).translate([480, 295]);
    const pathGen = geoPath(projection);

    const statesGeo = feature(topo, topo.objects.states);
    const contiguousStates = statesGeo.features
      .filter((f) => !EXCLUDED_FIPS.has(String(f.id).padStart(2, '0')))
      .map((f) => ({
        fips: String(f.id).padStart(2, '0'),
        d: pathGen(f) ?? '',
      }))
      .filter((s) => s.d.length > 0);

    const interiorBorders = pathGen(
      mesh(
        topo,
        topo.objects.states,
        (a, b) =>
          a !== b &&
          !EXCLUDED_FIPS.has(String(a.id).padStart(2, '0')) &&
          !EXCLUDED_FIPS.has(String(b.id).padStart(2, '0'))
      )
    );

    const projectedCities = allCities
      .map((city) => {
        const pt = projection([city.lon, city.lat]);
        if (!pt) return null;
        return { ...city, px: pt[0], py: pt[1] };
      })
      .filter((c): c is NonNullable<typeof c> => c !== null);

    return { contiguousStates, interiorBorders: interiorBorders ?? '', projectedCities };
  }, [allCities]);

  const projectedHQ =
    cartography.projectedCities.find((c) => c.isHQ) ?? cartography.projectedCities[0];

  return (
    <section
      id="us-coverage"
      ref={containerRef}
      className="relative h-[380vh] bg-[#030508] text-white"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between max-sm:pt-[100px] pt-24 max-sm:pb-[68px] pb-7">
        {/* Top subtle scroll progress line */}
        <div className="absolute top-[84px] inset-x-0 h-[1px] bg-white/[0.08] z-20">
          <div
            className="h-full bg-[#7AD626] transition-[width] duration-75"
            style={{ width: `${Math.max(3, progress * 100)}%` }}
          />
        </div>

        {/* TOP: Minimalist Centered Header + 5-Zone Pill Switcher */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center max-sm:space-y-3 space-y-4">
          <div className="space-y-1">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#7AD626]">
              {lang === 'en'
                ? 'EXCLUSIVE UNITED STATES COVERAGE'
                : 'COBERTURA EXCLUSIVA EN ESTADOS UNIDOS'}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.035em] text-white">
              {lang === 'en'
                ? '48 States. Five Supply Zones.'
                : '48 Estados. Cinco Zonas de Suministro.'}
            </h2>
          </div>

          {/* Sleek 5-Zone Pill Bar */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1 max-sm:p-1.5 p-1 max-sm:rounded-[22px] rounded-full maja-glass-dark">
            {US_SUPPLY_ZONES.map((zone, idx) => {
              const selected = idx === activeStep;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => {
                    setSelectedCityId(zone.cities[0].id);
                    scrollToStickyStep(containerRef, idx, US_SUPPLY_ZONES.length);
                  }}
                  className={`relative max-sm:px-2.5 px-3.5 max-sm:py-1 py-1.5 rounded-full max-sm:text-[11px] text-xs font-medium transition-colors cursor-pointer ${
                    selected ? 'text-[#030508]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="mapZoneCleanPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#7AD626]"
                    />
                  )}
                  <span className="relative z-10">{zone.name[lang].split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER PROTAGONIST: Giant Unboxed USGS 48-State Map + Optical Freight Arcs */}
        <div className="relative flex-1 flex items-center justify-center px-4 min-h-0">
          <svg
            viewBox="0 0 960 590"
            className="w-full max-w-5xl max-h-[54vh] h-auto overflow-visible"
          >
            <defs>
              <linearGradient id="cleanZoneFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2A5210" />
                <stop offset="100%" stopColor="#142808" />
              </linearGradient>
              <filter id="pulseGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 48 Contiguous U.S. States */}
            <g>
              {cartography.contiguousStates.map((st) => {
                const inActive = activeFipsSet.has(st.fips);
                return (
                  <path
                    key={st.fips}
                    d={st.d}
                    fill={inActive ? 'url(#cleanZoneFill)' : '#0E1219'}
                    stroke={inActive ? 'rgba(122,214,38,0.5)' : 'rgba(255,255,255,0.07)'}
                    strokeWidth={inActive ? 1.15 : 0.6}
                    className="transition-colors duration-500"
                  />
                );
              })}
              <path
                d={cartography.interiorBorders}
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth="0.6"
                pointerEvents="none"
              />
            </g>

            {/* Geodesic Supply Corridors + Glowing Optical Cargo Comets */}
            {projectedHQ &&
              cartography.projectedCities
                .filter((c) => !c.isHQ)
                .map((city) => {
                  const inZone = city.zoneId === activeZone.id;
                  const isTarget = city.id === activeCity.id;
                  const dist = Math.hypot(city.px - projectedHQ.px, city.py - projectedHQ.py);
                  const midX = (projectedHQ.px + city.px) / 2;
                  const midY = (projectedHQ.py + city.py) / 2 - dist * 0.22;
                  const arcPath = `M ${projectedHQ.px.toFixed(1)} ${projectedHQ.py.toFixed(
                    1
                  )} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${city.px.toFixed(
                    1
                  )} ${city.py.toFixed(1)}`;

                  return (
                    <g key={`arc-${city.id}`}>
                      <path
                        d={arcPath}
                        fill="none"
                        stroke={
                          isTarget
                            ? '#7AD626'
                            : inZone
                            ? 'rgba(122,214,38,0.45)'
                            : 'rgba(255,255,255,0.07)'
                        }
                        strokeWidth={isTarget ? 2.4 : inZone ? 1.4 : 0.8}
                        strokeDasharray={isTarget ? 'none' : '4 6'}
                      />
                      {(inZone || isTarget) && (
                        <circle r={isTarget ? 4.5 : 3} fill="#FFFFFF" filter="url(#pulseGlow)">
                          <animateMotion
                            dur={isTarget ? '2.0s' : '3.1s'}
                            repeatCount="indefinite"
                            path={arcPath}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}

            {/* City Hub Radar Pins */}
            {cartography.projectedCities.map((city) => {
              const isTarget = city.id === activeCity.id;
              const inZone = city.zoneId === activeZone.id;
              return (
                <g
                  key={city.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedCityId(city.id)}
                >
                  {(isTarget || city.isHQ) && (
                    <circle
                      cx={city.px}
                      cy={city.py}
                      r={isTarget ? 20 : 12}
                      fill="rgba(122,214,38,0.2)"
                    />
                  )}
                  <circle
                    cx={city.px}
                    cy={city.py}
                    r={city.isHQ || isTarget ? 6.5 : inZone ? 4.5 : 3}
                    fill={
                      city.isHQ || isTarget
                        ? '#7AD626'
                        : inZone
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.3)'
                    }
                    stroke="#030508"
                    strokeWidth="2"
                  />
                  {(isTarget || city.isHQ) && (
                    <text
                      x={city.px}
                      y={city.py - 14}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono"
                      fill={isTarget ? '#7AD626' : 'rgba(255,255,255,0.75)'}
                    >
                      {city.city}, {city.state}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* BOTTOM: Single Compact Floating City Dock */}
        <div className="relative z-10 max-w-4xl w-full mx-auto px-4 flex flex-col items-center gap-2.5">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 max-sm:rounded-[22px] rounded-full maja-glass-dark">
            {activeZone.cities.map((c) => {
              const selected = c.id === activeCity.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCityId(c.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white text-[#030508] font-semibold'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  <MapPin className="w-3 h-3 text-[#7AD626]" />
                  <span>
                    {c.city}, {c.state}
                  </span>
                </button>
              );
            })}

            <span className="hidden sm:inline-block h-4 w-px bg-white/15 mx-1.5" />

            <span className="hidden sm:inline-block font-mono-tech text-[11px] text-white/75 px-2">
              {activeCity.transitHours} · {activeCity.monthlyAllocationMT}
            </span>

            <button
              type="button"
              onClick={() =>
                triggerQuoteWithPrefill({
                  city: `${activeCity.city}, ${activeCity.state}`,
                  notes: `U.S. Zone Allocation — ${activeCity.nearestHub}`,
                  sourceLabel: `${activeCity.city}, ${activeCity.state}`,
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#030508] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>{lang === 'en' ? 'Quote Hub' : 'Cotizar'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
