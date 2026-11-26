import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, CandlestickChart, LineChart, Sparkles } from 'lucide-react';
import { MARKET_INSTRUMENTS, POLYMER_CATEGORIES } from '../../data/majaData';
import { useSite } from '../../context/SiteContext';
import { TradingViewWidget } from '../TradingViewWidget';

type Timeframe = '1W' | '1M' | '3M' | '1Y';
type ChartMode = 'spline' | 'candles' | 'tv';

const PERIOD_LABELS: Record<Timeframe, string[]> = {
  '1W': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Close'],
  '1M': ['W1', 'D4', 'D8', 'D11', 'D14', 'D17', 'D20', 'D23', 'D25', 'D27', 'D29', 'Close'],
  '3M': ['Sep W1', 'Sep W3', 'Oct W1', 'Oct W2', 'Oct W4', 'Nov W1', 'Nov W2', 'Nov W3', 'Nov W4', 'Dec W1', 'Dec W2', 'Close'],
  '1Y': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Close'],
};

const VERNIER_COUNT = 56;

function evaluateCatmullRom(values: number[], t: number): number {
  if (values.length === 0) return 0;
  if (values.length === 1) return values[0];
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * (values.length - 1);
  const i = Math.min(values.length - 2, Math.floor(scaled));
  const u = scaled - i;

  const p0 = values[Math.max(0, i - 1)];
  const p1 = values[i];
  const p2 = values[i + 1];
  const p3 = values[Math.min(values.length - 1, i + 2)];

  const u2 = u * u;
  const u3 = u2 * u;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * u +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * u3)
  );
}

function buildSmoothSplinePath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

const AnimatedQuote: React.FC<{
  value: number;
  prefix: string;
  decimals: number;
}> = ({ value, prefix, decimals }) => {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 260, damping: 28, mass: 0.6 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    mv.set(value);
  }, [value, mv]);

  useMotionValueEvent(spring, 'change', (latest) => {
    setDisplay(latest);
  });

  return (
    <>
      {prefix}
      {display.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </>
  );
};

export const PolymerMarketDesk: React.FC = () => {
  const { lang, liveFX, selectedMarketId, setSelectedMarketId, triggerQuoteWithPrefill } =
    useSite();
  const [timeframe, setTimeframe] = useState<Timeframe>('1Y');
  const [chartMode, setChartMode] = useState<ChartMode>('spline');
  const [scrubT, setScrubT] = useState<number | null>(null);
  const [showMetricTon, setShowMetricTon] = useState<boolean>(false);
  const [ambientPos, setAmbientPos] = useState({ x: 75, y: 40 });

  const stageRef = useRef<HTMLDivElement>(null);

  const instrument =
    MARKET_INSTRUMENTS.find((m) => m.id === selectedMarketId) ?? MARKET_INSTRUMENTS[0];

  const canConvertLbToMT = instrument.quoteUnit === '/ lb';

  // Sync live USD/MXN endpoint with SiteContext live FX rate so Header == Native == TradingView
  const series = useMemo(() => {
    const raw = [...instrument.history[timeframe]];
    if (instrument.id === 'usdmxn') {
      raw[raw.length - 1] = liveFX.USDMXN;
    }
    if (canConvertLbToMT && showMetricTon) {
      return raw.map((v) => Number((v * 2204.62).toFixed(2)));
    }
    return raw;
  }, [instrument, timeframe, liveFX.USDMXN, canConvertLbToMT, showMetricTon]);

  const activeDecimals = canConvertLbToMT && showMetricTon ? 2 : instrument.decimals;
  const activeUnit = canConvertLbToMT && showMetricTon ? '/ MT' : instrument.quoteUnit;

  const formatQuote = (val: number) =>
    `${instrument.quotePrefix}${val.toLocaleString('en-US', {
      minimumFractionDigits: activeDecimals,
      maximumFractionDigits: activeDecimals,
    })} ${activeUnit}`;

  const chartGeometry = useMemo(() => {
    const min = Math.min(...series) * 0.978;
    const max = Math.max(...series) * 1.018;
    const span = Math.max(0.0001, max - min);
    const width = 1080;
    const height = 360;
    const padX = 28;
    const padTop = 34;
    const padBottom = 46;
    const plotW = width - padX * 2;
    const plotH = height - padTop - padBottom;

    const toY = (v: number) => padTop + (1 - (v - min) / span) * plotH;

    const points = series.map((val, idx) => {
      const prevVal = idx > 0 ? series[idx - 1] : val * 0.996;
      const open = prevVal;
      const close = val;
      const high = Math.max(open, close) + span * 0.055;
      const low = Math.min(open, close) - span * 0.05;
      const x = padX + (idx / Math.max(1, series.length - 1)) * plotW;
      return {
        x,
        y: toY(val),
        val,
        open,
        close,
        yOpen: toY(open),
        yClose: toY(close),
        yHigh: toY(high),
        yLow: toY(low),
      };
    });

    // Secondary subtle benchmark depth wave
    const ghostPoints = series.map((val, idx) => {
      const x = padX + (idx / Math.max(1, series.length - 1)) * plotW;
      const offsetVal = val - span * (0.14 + Math.sin(idx * 0.7) * 0.035);
      return { x, y: toY(offsetVal) };
    });

    const linePath = buildSmoothSplinePath(points);
    const ghostPath = buildSmoothSplinePath(ghostPoints);
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
      height - padBottom
    ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

    return {
      points,
      linePath,
      ghostPath,
      areaPath,
      width,
      height,
      padX,
      padTop,
      padBottom,
      plotW,
      plotH,
      toY,
    };
  }, [series]);

  const activeScrub = useMemo(() => {
    const t = scrubT ?? 1;
    const val = evaluateCatmullRom(series, t);
    const x = chartGeometry.padX + t * chartGeometry.plotW;
    const y = chartGeometry.toY(val);
    const startVal = series[0];
    const deltaPct =
      scrubT === null
        ? instrument.changePct
        : ((val - startVal) / Math.max(0.0001, startVal)) * 100;
    const labels = PERIOD_LABELS[timeframe];
    const labelIdx = Math.min(labels.length - 1, Math.round(t * (labels.length - 1)));
    return {
      t,
      x,
      y,
      val,
      deltaPct,
      periodLabel: labels[labelIdx] ?? 'Close',
    };
  }, [scrubT, series, chartGeometry, timeframe, instrument.changePct]);

  const isPositive = activeScrub.deltaPct >= 0;
  const scrubClipPct = (activeScrub.x / chartGeometry.width) * 100;

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    setAmbientPos({ x: nx * 100, y: ny * 100 });
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * chartGeometry.width;
    const t = (px - chartGeometry.padX) / chartGeometry.plotW;
    setScrubT(Math.min(1, Math.max(0, t)));
  };

  return (
    <section
      id="market-desk"
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      className="relative bg-white py-28 sm:py-36 overflow-hidden"
    >
      {/* Interactive VisionOS Ambient Optical Aura following cursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-500"
        style={{
          background: `radial-gradient(620px circle at ${ambientPos.x}% ${ambientPos.y}%, rgba(122, 214, 38, 0.085), rgba(142, 210, 66, 0.025) 42%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Minimalist Header — Synced 1:1 with TradingView Symbol & Unit */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#4C990E]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7AD626] opacity-70" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7AD626]" />
              </span>
              <span>
                {lang === 'en' ? 'POLYMER & FX FUTURES DESK' : 'MESA DE FUTUROS DE POLÍMEROS Y FX'}
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3.5">
              <span className="font-mono-tech text-4xl sm:text-6xl font-semibold tracking-tight text-[#0D0F12]">
                <AnimatedQuote
                  value={activeScrub.val}
                  prefix={instrument.quotePrefix}
                  decimals={activeDecimals}
                />
              </span>

              <span className="font-mono-tech text-xs text-[#686E77]">{activeUnit}</span>

              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-mono-tech text-xs font-semibold ${
                  isPositive
                    ? 'bg-[#E3F4D0]/80 text-[#3B7A09]'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {isPositive ? '+' : ''}
                {activeScrub.deltaPct.toFixed(2)}%
              </span>

              {instrument.mtEquivalentLabel && !showMetricTon && (
                <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded-full bg-[#F4F5F7] text-[#686E77]">
                  {instrument.mtEquivalentLabel}
                </span>
              )}

              {scrubT !== null && (
                <span className="font-mono-tech text-[11px] text-[#686E77]">
                  · {activeScrub.periodLabel}
                </span>
              )}
            </div>

            <div className="text-xs text-[#686E77]">
              {instrument.name[lang]} ·{' '}
              <span className="font-mono-tech text-[#0D0F12] font-medium">{instrument.symbol}</span>{' '}
              · {instrument.exchange}
            </div>
          </div>

          {/* Minimalist Spring Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {canConvertLbToMT && chartMode !== 'tv' && (
              <div className="inline-flex p-1 rounded-full bg-[#F4F5F7] border border-black/[0.04]">
                {(
                  [
                    { isMT: false, label: '$/lb (NYMEX)' },
                    { isMT: true, label: '$/MT' },
                  ] as const
                ).map((opt) => {
                  const active = showMetricTon === opt.isMT;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setShowMetricTon(opt.isMT)}
                      className={`relative px-3 py-1 rounded-full font-mono-tech text-[11px] cursor-pointer ${
                        active ? 'text-[#0D0F12] font-semibold' : 'text-[#686E77]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="deskUnitSyncPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {chartMode !== 'tv' && (
              <div className="inline-flex p-1 rounded-full bg-[#F4F5F7] border border-black/[0.04]">
                {(['1W', '1M', '3M', '1Y'] as Timeframe[]).map((tf) => {
                  const active = timeframe === tf;
                  return (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => {
                        setTimeframe(tf);
                        setScrubT(null);
                      }}
                      className={`relative px-3 py-1 rounded-full font-mono-tech text-[11px] cursor-pointer ${
                        active ? 'text-[#0D0F12] font-semibold' : 'text-[#686E77]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="deskTfSyncPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tf}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="inline-flex p-1 rounded-full bg-[#F4F5F7] border border-black/[0.04]">
              {(
                [
                  { id: 'spline', node: <LineChart className="w-3.5 h-3.5" /> },
                  { id: 'candles', node: <CandlestickChart className="w-3.5 h-3.5" /> },
                  {
                    id: 'tv',
                    node: (
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                        TradingView
                      </span>
                    ),
                  },
                ] as const
              ).map((m) => {
                const active = chartMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      if (m.id === 'tv') setShowMetricTon(false);
                      setChartMode(m.id);
                    }}
                    className={`relative px-2.5 py-1 rounded-full text-[11px] font-mono-tech inline-flex items-center justify-center cursor-pointer ${
                      active ? 'text-white' : 'text-[#686E77]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="deskModeSyncPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0D0F12]"
                      />
                    )}
                    <span className="relative z-10">{m.node}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* FULL-HORIZON INTERACTIVE LUMINOUS CURVE STAGE OR OFFICIAL TRADINGVIEW WIDGET */}
        {chartMode === 'tv' ? (
          <motion.div
            key={`tv-${instrument.tradingViewSymbol}-${lang}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-3xl overflow-hidden border border-black/[0.08] bg-white h-[400px] shadow-[0_20px_50px_-12px_rgba(13,15,18,0.07)]"
          >
            <TradingViewWidget symbol={instrument.tradingViewSymbol} lang={lang} />
          </motion.div>
        ) : (
          <div className="relative w-full">
            {/* Floating Frosted-Glass Lens Tooltip following Magnetic Scrubber */}
            <AnimatePresence>
              {scrubT !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.14 }}
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full px-3.5 py-2 rounded-2xl maja-glass-light flex items-center gap-2.5 whitespace-nowrap"
                  style={{
                    left: `${Math.min(91, Math.max(9, (activeScrub.x / chartGeometry.width) * 100))}%`,
                    top: `${Math.max(8, (activeScrub.y / chartGeometry.height) * 100 - 5)}%`,
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                  <span className="font-mono-tech text-[11px] font-semibold text-[#0D0F12]">
                    {formatQuote(activeScrub.val)}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#686E77]">
                    {activeScrub.periodLabel}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <svg
              viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
              className="w-full h-[300px] sm:h-[365px] select-none overflow-visible touch-none cursor-crosshair"
              onPointerMove={handleSvgPointerMove}
              onPointerLeave={() => setScrubT(null)}
            >
              <defs>
                <linearGradient id="luminousAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={isPositive ? '#7AD626' : '#f59e0b'}
                    stopOpacity="0.26"
                  />
                  <stop
                    offset="55%"
                    stopColor={isPositive ? '#8ED242' : '#fbbf24'}
                    stopOpacity="0.08"
                  />
                  <stop
                    offset="100%"
                    stopColor={isPositive ? '#7AD626' : '#f59e0b'}
                    stopOpacity="0.0"
                  />
                </linearGradient>

                <linearGradient id="emeraldStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4C990E" />
                  <stop offset="55%" stopColor="#7AD626" />
                  <stop offset="100%" stopColor="#8ED242" />
                </linearGradient>

                <linearGradient id="scrubBeamGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7AD626" stopOpacity="0.0" />
                  <stop offset="35%" stopColor="#7AD626" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#7AD626" stopOpacity="0.0" />
                </linearGradient>

                <filter id="appleCurveBloom" x="-20%" y="-30%" width="140%" height="160%">
                  <feGaussianBlur stdDeviation="5.5" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <clipPath id="activeScrubClip">
                  <rect
                    x="0"
                    y="0"
                    width={`${scrubClipPct}%`}
                    height={chartGeometry.height}
                  />
                </clipPath>
              </defs>

              {/* Secondary Contract Benchmark Depth Wave */}
              {chartMode === 'spline' && (
                <path
                  d={chartGeometry.ghostPath}
                  fill="none"
                  stroke="rgba(13,15,18,0.07)"
                  strokeWidth="1.4"
                  strokeDasharray="4 6"
                />
              )}

              {chartMode === 'spline' ? (
                <>
                  <path
                    d={chartGeometry.linePath}
                    fill="none"
                    stroke="rgba(13,15,18,0.12)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  <g clipPath="url(#activeScrubClip)">
                    <motion.path
                      key={`area-${instrument.id}-${timeframe}-${showMetricTon ? 'mt' : 'lb'}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      d={chartGeometry.areaPath}
                      fill="url(#luminousAreaGrad)"
                    />
                    <motion.path
                      key={`line-${instrument.id}-${timeframe}-${showMetricTon ? 'mt' : 'lb'}`}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                      d={chartGeometry.linePath}
                      fill="none"
                      stroke={isPositive ? 'url(#emeraldStrokeGrad)' : '#d97706'}
                      strokeWidth="3.2"
                      filter="url(#appleCurveBloom)"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Autonomous Optical Comet gliding along the curve when idle */}
                  {scrubT === null && (
                    <circle r="4" fill="#FFFFFF" filter="url(#appleCurveBloom)">
                      <animateMotion
                        dur="5.2s"
                        repeatCount="indefinite"
                        path={chartGeometry.linePath}
                      />
                    </circle>
                  )}
                </>
              ) : (
                chartGeometry.points.map((pt, idx) => {
                  const bull = pt.close >= pt.open;
                  const color = bull ? '#59B012' : '#d97706';
                  const bodyTop = Math.min(pt.yOpen, pt.yClose);
                  const bodyH = Math.max(6, Math.abs(pt.yClose - pt.yOpen));
                  return (
                    <motion.g
                      key={`c-${instrument.id}-${timeframe}-${idx}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.025 }}
                    >
                      <line
                        x1={pt.x}
                        y1={pt.yHigh}
                        x2={pt.x}
                        y2={pt.yLow}
                        stroke={color}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <rect
                        x={pt.x - 10}
                        y={bodyTop}
                        width="20"
                        height={bodyH}
                        rx="4"
                        fill={color}
                      />
                    </motion.g>
                  );
                })
              )}

              {/* Soft Volumetric Spotlight Beam when Scrubbing */}
              {scrubT !== null && (
                <rect
                  x={activeScrub.x - 22}
                  y={chartGeometry.padTop - 10}
                  width="44"
                  height={chartGeometry.plotH + 18}
                  fill="url(#scrubBeamGrad)"
                  pointerEvents="none"
                />
              )}

              {/* Vertical Hairline Guide */}
              <line
                x1={activeScrub.x}
                y1={chartGeometry.padTop - 6}
                x2={activeScrub.x}
                y2={chartGeometry.height - chartGeometry.padBottom}
                stroke={scrubT !== null ? 'rgba(91,179,16,0.45)' : 'rgba(13,15,18,0.12)'}
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Interactive Precision Vernier Baseline Scale (macOS Dock magnification) */}
              {Array.from({ length: VERNIER_COUNT }, (_, i) => {
                const ratio = i / (VERNIER_COUNT - 1);
                const tx = chartGeometry.padX + ratio * chartGeometry.plotW;
                const dist = Math.abs(ratio - activeScrub.t);
                const proximity = Math.max(0, 1 - dist * 9);
                const tickH = 5 + proximity * 14;
                const baseY = chartGeometry.height - 14;
                return (
                  <line
                    key={`v-${i}`}
                    x1={tx}
                    y1={baseY - tickH}
                    x2={tx}
                    y2={baseY}
                    stroke={
                      proximity > 0.25
                        ? `rgba(122, 214, 38, ${0.35 + proximity * 0.65})`
                        : 'rgba(13, 15, 18, 0.11)'
                    }
                    strokeWidth={proximity > 0.4 ? 1.8 : 1}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Pulsing Sonar Beacon + Optical Glass Orb */}
              <g transform={`translate(${activeScrub.x}, ${activeScrub.y})`}>
                <circle r="18" fill={isPositive ? 'rgba(122,214,38,0.16)' : 'rgba(245,158,11,0.16)'}>
                  <animate
                    attributeName="r"
                    values="8;22;8"
                    dur="2.6s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.65;0;0.65"
                    dur="2.6s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  r="10"
                  fill={isPositive ? 'rgba(122,214,38,0.22)' : 'rgba(245,158,11,0.22)'}
                />
                <circle
                  r="6"
                  fill={isPositive ? '#7AD626' : '#f59e0b'}
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                />
              </g>
            </svg>
          </div>
        )}

        {/* Bottom Minimalist Instrument Pill Strip + Lock CTA */}
        <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {MARKET_INSTRUMENTS.map((item) => {
              const selected = item.id === instrument.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedMarketId(item.id);
                    setScrubT(null);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full font-mono-tech text-xs transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-[#686E77] hover:text-[#0D0F12]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="marketCleanTickerPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#0D0F12]"
                    />
                  )}
                  <span className="relative z-10">{item.symbol}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#686E77]">
              <Sparkles className="w-3 h-3 text-[#7AD626]" />
              {lang === 'en' ? 'Glide across curve to inspect' : 'Desliza sobre la curva'}
            </span>

            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => {
                const cat = POLYMER_CATEGORIES.find((c) => c.id === instrument.polymerCategoryId);
                triggerQuoteWithPrefill({
                  polymerCategory: cat?.shortName ?? 'Polyethylene (PE)',
                  grade: instrument.id === 'pet' ? 'Recycled' : 'Virgin',
                  notes: `Benchmark Lock: ${instrument.symbol} @ ${formatQuote(activeScrub.val)}`,
                  sourceLabel: instrument.symbol,
                });
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-medium transition-colors shadow-[0_10px_25px_rgba(13,15,18,0.16)] cursor-pointer"
            >
              <span>{lang === 'en' ? 'Lock Contract Price' : 'Fijar Precio Contrato'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};
