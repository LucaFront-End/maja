import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Calculator,
  Check,
  ChevronDown,
  Copy,
  Mail,
  Menu,
  Send,
  Sparkles,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  INDUSTRIES,
  MAJA_COMPANY,
  MARKET_INSTRUMENTS,
  POLYMER_CATEGORIES,
  UI_COPY,
} from '../data/majaData';
import {
  buildWhatsAppQuoteUrl,
  getCatalogProductsByCategory,
} from '../data/catalogProductsData';
import type { PolymerProductDetail } from '../data/productPagesData';
import { useSite } from '../context/SiteContext';
import { MajaLogo } from './MajaLogo';
import { WhatsAppIcon } from './catalog/WhatsAppIcon';

type RibbonFilter = 'all' | 'fx' | 'polymers';
type NavHoverKey = 'about' | 'products' | 'industries' | 'blog' | 'contact' | null;

interface RibbonTickerItem {
  key: string;
  kind: 'fx' | 'polymer';
  badge: string;
  code: string;
  fullName: string;
  valueFormatted: string;
  subLabel: string;
  delta: number;
  series: number[];
  instrumentId: string | null;
}

function buildSparklinePaths(values: number[], w = 44, h = 16) {
  if (values.length < 2) return { line: '', area: '', lastX: w, lastY: h / 2 };
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.0001, max - min);
  const padY = 2.5;
  const plotH = h - padY * 2;

  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * (w - 3) + 1.5;
    const y = padY + (1 - (v - min) / span) * plotH;
    return { x, y };
  });

  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${h} L${pts[0].x.toFixed(1)},${h} Z`;
  const last = pts[pts.length - 1];
  return { line, area, lastX: last.x, lastY: last.y };
}

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    liveFX,
    isCatalogOpen,
    isIndustriesOpen,
    activeProductSlug,
    activeCatalogItemSlug,
    navigateToCatalog,
    navigateToIndustry,
    navigateToProduct,
    navigateToCatalogItem,
    navigateHome,
    setSelectedMarketId,
    setActiveBlogArticle,
    setIsBlogDrawerOpen,
  } = useSite();

  const [ribbonFilter, setRibbonFilter] = useState<RibbonFilter>('all');
  const [converterOpen, setConverterOpen] = useState(false);
  const [usdInput, setUsdInput] = useState('1000');
  const [lbPriceInput, setLbPriceInput] = useState('0.55');

  const [hoveredNav, setHoveredNav] = useState<NavHoverKey>(null);
  const [openMenu, setOpenMenu] = useState<'products' | 'industries' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mailOpen, setMailOpen] = useState(false);
  const [copiedMail, setCopiedMail] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  // Subtle specular spotlight coordinates inside the navbar island
  const navBarRef = useRef<HTMLDivElement>(null);
  const closeMenuTimerRef = useRef<number | null>(null);
  const [glowPos, setGlowPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const cancelCloseMenu = () => {
    if (closeMenuTimerRef.current !== null) {
      window.clearTimeout(closeMenuTimerRef.current);
      closeMenuTimerRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    cancelCloseMenu();
    closeMenuTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      setHoveredNav(null);
    }, 220);
  };

  useEffect(() => {
    return () => cancelCloseMenu();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 22);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollRatio(Math.min(1, Math.max(0, y / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeProductSlug]);

  const scrollToSection = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMailOpen(false);
    setConverterOpen(false);
    if (activeProductSlug && id === 'contact-form') {
      const productForm = document.getElementById('product-dispatch');
      if (productForm) {
        productForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (isIndustriesOpen && id === 'contact-form') {
      const indForm = document.getElementById('industry-allocation-desk');
      if (indForm) {
        indForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigateHome(id);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(MAJA_COMPANY.emailPrimary);
    setCopiedMail(true);
    setTimeout(() => setCopiedMail(false), 2000);
  };

  const handleNavMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = navBarRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
      active: true,
    });
  };

  const allTickerItems = useMemo<RibbonTickerItem[]>(() => {
    const fxList: RibbonTickerItem[] = [
      {
        key: 'USD/MXN',
        kind: 'fx',
        badge: 'FX',
        code: 'USD/MXN',
        fullName: lang === 'en' ? 'US Dollar / Mexican Peso Spot' : 'Dólar EE. UU. / Peso Mexicano',
        valueFormatted: `$${liveFX.USDMXN.toFixed(4)}`,
        subLabel: 'FX:USDMXN · Live Sync',
        delta: 0.24,
        series: [19.12, 19.2, 19.18, 19.28, 19.35, 19.41, 19.48, 19.55, 19.6, liveFX.USDMXN],
        instrumentId: 'usdmxn',
      },
      {
        key: 'EUR/USD',
        kind: 'fx',
        badge: 'FX',
        code: 'EUR/USD',
        fullName: lang === 'en' ? 'Euro / US Dollar Spot' : 'Euro / Dólar Estadounidense',
        valueFormatted: `$${liveFX.EURUSD.toFixed(4)}`,
        subLabel: 'FX:EURUSD · Interbank',
        delta: -0.14,
        series: [1.104, 1.102, 1.103, 1.101, 1.099, 1.1, 1.098, 1.097, liveFX.EURUSD],
        instrumentId: null,
      },
      {
        key: 'USD/CAD',
        kind: 'fx',
        badge: 'FX',
        code: 'USD/CAD',
        fullName: lang === 'en' ? 'US Dollar / Canadian Dollar' : 'Dólar EE. UU. / Dólar Canadiense',
        valueFormatted: `$${liveFX.USDCAD.toFixed(4)}`,
        subLabel: 'FX:USDCAD · North America',
        delta: 0.11,
        series: [1.412, 1.414, 1.413, 1.416, 1.418, 1.419, 1.421, liveFX.USDCAD],
        instrumentId: null,
      },
      {
        key: 'USD/CNY',
        kind: 'fx',
        badge: 'FX',
        code: 'USD/CNY',
        fullName: lang === 'en' ? 'US Dollar / Chinese Yuan' : 'Dólar EE. UU. / Yuan Chino',
        valueFormatted: `¥${liveFX.USDCNY.toFixed(4)}`,
        subLabel: 'FX:USDCNY · Global Resin FX',
        delta: 0.08,
        series: [6.65, 6.655, 6.66, 6.658, 6.665, 6.672, 6.678, liveFX.USDCNY],
        instrumentId: null,
      },
    ];

    const polyList: RibbonTickerItem[] = MARKET_INSTRUMENTS.filter((m) => m.id !== 'usdmxn').map(
      (m) => ({
        key: m.id,
        kind: 'polymer',
        badge: m.symbol.split(':')[0],
        code: m.symbol.split(':')[1] ?? m.symbol,
        fullName: m.name[lang],
        valueFormatted: `${m.quotePrefix}${m.basePrice.toLocaleString('en-US', {
          minimumFractionDigits: m.decimals,
          maximumFractionDigits: m.decimals,
        })}${m.quoteUnit}`,
        subLabel: `${m.symbol} · ${m.mtEquivalentLabel ?? m.exchange}`,
        delta: m.changePct,
        series: m.history['1M'],
        instrumentId: m.id,
      })
    );

    if (ribbonFilter === 'fx') return fxList;
    if (ribbonFilter === 'polymers') return polyList;
    return [
      fxList[0],
      polyList[0],
      polyList[1],
      fxList[1],
      polyList[2],
      polyList[3],
      fxList[2],
      polyList[4],
      fxList[3],
    ].filter(Boolean);
  }, [liveFX, lang, ribbonFilter]);

  const activePillTarget: NavHoverKey =
    hoveredNav ??
    openMenu ??
    (isIndustriesOpen
      ? 'industries'
      : isCatalogOpen || activeProductSlug || activeCatalogItemSlug
      ? 'products'
      : null);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      {/* =====================================================================
          TIER 1: WOW LIVE FX & POLYMER COMMAND RIBBON (42px Obsidian Glass)
          ===================================================================== */}
      <div className="pointer-events-auto relative max-sm:h-[34px] h-[42px] bg-[#05070B]/96 backdrop-blur-2xl text-white border-b border-white/[0.09] flex items-center">
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(122,214,38,0.45) 28%, rgba(255,255,255,0.22) 55%, transparent 100%)',
          }}
        />

        {/* LEFT DOCK */}
        <div className="hidden md:flex items-center gap-2.5 pl-4 pr-3 h-full bg-[#080B11] border-r border-white/[0.08] shrink-0 z-20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7AD626] opacity-80" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7AD626]" />
          </span>

          <div className="inline-flex items-center p-0.5 rounded-full bg-white/[0.05] border border-white/[0.07]">
            {(
              [
                { id: 'all', en: 'ALL', es: 'TODO' },
                { id: 'fx', en: 'FX', es: 'DIVISAS' },
                { id: 'polymers', en: 'RESINS', es: 'POLÍMEROS' },
              ] as const
            ).map((tab) => {
              const active = ribbonFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRibbonFilter(tab.id)}
                  className={`relative px-2 py-0.5 rounded-full font-mono-tech text-[9.5px] tracking-wider transition-colors cursor-pointer ${active ? 'text-[#05070B] font-bold' : 'text-white/55 hover:text-white'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="ribbonFilterActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#7AD626]"
                    />
                  )}
                  <span className="relative z-10">{lang === 'en' ? tab.en : tab.es}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CENTER MARQUEE */}
        <div className="maja-ticker-wrapper maja-ticker-mask flex-1 overflow-hidden h-full flex items-center">
          <div className="maja-ticker-track items-center gap-2.5 px-3">
            {[...allTickerItems, ...allTickerItems].map((item, idx) => {
              const up = item.delta >= 0;
              const spark = buildSparklinePaths(item.series, 42, 15);
              const gradId = `rib-spark-${item.key.replace(/[^a-zA-Z0-9]/g, '')}-${idx}`;

              return (
                <button
                  key={`${item.key}-${idx}`}
                  type="button"
                  onClick={() => {
                    if (item.instrumentId) setSelectedMarketId(item.instrumentId);
                    scrollToSection('market-desk');
                  }}
                  className="group inline-flex items-center gap-2.5 pl-2.5 pr-2 py-1 rounded-full bg-white/[0.035] hover:bg-white/[0.09] border border-white/[0.07] hover:border-[#7AD626]/50 transition-all cursor-pointer shrink-0"
                >
                  <span
                    className={`font-mono-tech text-[9px] px-1.5 py-0.2 rounded uppercase tracking-wider ${item.kind === 'polymer'
                      ? 'bg-[#7AD626]/15 text-[#7AD626]'
                      : 'bg-white/10 text-white/70'
                      }`}
                  >
                    {item.badge}
                  </span>

                  <span className="font-mono-tech text-[11px] font-medium text-white/85 group-hover:text-white">
                    {item.code}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold text-white">
                    {item.valueFormatted}
                  </span>

                  <svg width="42" height="15" viewBox="0 0 42 15" className="overflow-visible">
                    <defs>
                      <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor={up ? '#7AD626' : '#fbbf24'}
                          stopOpacity="0.42"
                        />
                        <stop
                          offset="100%"
                          stopColor={up ? '#7AD626' : '#fbbf24'}
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <path d={spark.area} fill={`url(#${gradId})`} />
                    <path
                      d={spark.line}
                      fill="none"
                      stroke={up ? '#7AD626' : '#fbbf24'}
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                    <circle
                      cx={spark.lastX}
                      cy={spark.lastY}
                      r="1.8"
                      fill={up ? '#7AD626' : '#fbbf24'}
                    />
                  </svg>

                  <span
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full font-mono-tech text-[9.5px] font-medium ${up
                      ? 'bg-[#7AD626]/14 text-[#7AD626]'
                      : 'bg-amber-400/15 text-amber-300'
                      }`}
                  >
                    {up ? (
                      <TrendingUp className="w-2.5 h-2.5" />
                    ) : (
                      <TrendingDown className="w-2.5 h-2.5" />
                    )}
                    {up ? '+' : ''}
                    {item.delta.toFixed(2)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT DOCK */}
        <div className="hidden lg:flex items-center px-3.5 h-full bg-[#080B11] border-l border-white/[0.08] shrink-0 z-20 relative">
          <button
            type="button"
            onClick={() => setConverterOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 font-mono-tech text-[10px] text-white/90 transition-colors cursor-pointer"
          >
            <Calculator className="w-3 h-3 text-[#7AD626]" />
            <span>1 USD = {liveFX.USDMXN.toFixed(2)} MXN</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          TIER 2: MORPHING LIQUID-GLASS NAVBAR ISLAND WITH MAGNETIC HOVER PILLS
          ===================================================================== */}
      <div
        className={`pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? 'px-2.5 sm:px-6 pt-1.5 sm:pt-2.5' : 'px-0 pt-0'
          }`}
      >
        <div
          ref={navBarRef}
          onMouseEnter={cancelCloseMenu}
          onMouseMove={handleNavMouseMove}
          onMouseLeave={() => {
            setGlowPos((p) => ({ ...p, active: false }));
            scheduleCloseMenu();
          }}
          className={`pointer-events-auto relative mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled
            ? 'max-w-6xl rounded-full bg-white/82 backdrop-blur-2xl saturate-180 border border-black/[0.08] shadow-[0_18px_50px_-12px_rgba(13,15,18,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]'
            : 'max-w-full bg-white/80 backdrop-blur-xl saturate-150 border-b border-black/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]'
            }`}
        >
          {/* Cursor-following subtle optical glass spotlight */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 overflow-hidden"
            style={{
              opacity: glowPos.active ? 1 : 0,
              background: `radial-gradient(260px circle at ${glowPos.x}% ${glowPos.y}%, rgba(122, 214, 38, 0.11), transparent 70%)`,
            }}
          />

          {/* Top specular edge sheen when floating */}
          {scrolled && (
            <div
              className="pointer-events-none absolute top-0 inset-x-10 h-[1px]"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(122,214,38,0.45) 35%, rgba(255,255,255,0.95) 55%, transparent 100%)',
              }}
            />
          )}

          <div
            className={`relative z-10 mx-auto flex items-center justify-between gap-2 sm:gap-4 transition-all duration-500 ${scrolled ? 'px-3.5 sm:px-6 h-[48px] sm:h-[54px]' : 'max-w-7xl px-3.5 sm:px-6 lg:px-8 h-[52px] sm:h-[60px]'
              }`}
          >
            {/* OFFICIAL LOGO WITH SUBTLE SPRING HOVER */}
            <motion.a
              href="/"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              onClick={(e) => {
                e.preventDefault();
                setOpenMenu(null);
                setMobileOpen(false);
                navigateHome();
              }}
              className="flex items-center shrink-0"
            >
              <MajaLogo variant="dark" layout="horizontal" size="md" />
            </motion.a>

            {/* CENTER NAVIGATION CAPSULE WITH MAGNETIC SLIDING PILL */}
            <nav
              className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-black/[0.035] border border-black/[0.045] shadow-[inset_0_1px_1px_rgba(0,0,0,0.03)]"
              aria-label="Main navigation"
              onMouseLeave={() => setHoveredNav(null)}
            >
              {/* 1. About Us */}
              <button
                type="button"
                onMouseEnter={() => {
                  setHoveredNav('about');
                  setOpenMenu(null);
                }}
                onClick={() => scrollToSection('circular-process')}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-medium text-[#0D0F12]/75 hover:text-[#0D0F12] transition-colors cursor-pointer"
              >
                {activePillTarget === 'about' && (
                  <motion.span
                    layoutId="navbarMagneticPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(13,15,18,0.08)] border border-black/[0.04]"
                  />
                )}
                <span className="relative z-10">{UI_COPY.nav.about[lang]}</span>
              </button>

              {/* 2. Products (Clicks to /catalog, Hovers Mega-Menu) */}
              <button
                type="button"
                onMouseEnter={() => {
                  cancelCloseMenu();
                  setHoveredNav('products');
                  setOpenMenu('products');
                }}
                onClick={() => {
                  cancelCloseMenu();
                  setOpenMenu(null);
                  navigateToCatalog();
                }}
                className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${isCatalogOpen || activeProductSlug || activeCatalogItemSlug || openMenu === 'products'
                  ? 'text-[#0D0F12] font-semibold'
                  : 'text-[#0D0F12]/75 hover:text-[#0D0F12]'
                  }`}
              >
                {activePillTarget === 'products' && (
                  <motion.span
                    layoutId="navbarMagneticPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(13,15,18,0.08)] border border-black/[0.04]"
                  />
                )}
                {(isCatalogOpen || activeProductSlug || activeCatalogItemSlug) && (
                  <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                )}
                <span className="relative z-10">{UI_COPY.nav.products[lang]}</span>
                <ChevronDown
                  className={`relative z-10 w-3 h-3 text-[#686E77] transition-transform duration-300 ${openMenu === 'products' ? 'rotate-180 text-[#4C990E]' : ''
                    }`}
                />
              </button>

              {/* 3. Industries (Clicks to /industries, Hovers Mega-Menu) */}
              <button
                type="button"
                onMouseEnter={() => {
                  cancelCloseMenu();
                  setHoveredNav('industries');
                  setOpenMenu('industries');
                }}
                onClick={() => {
                  cancelCloseMenu();
                  setOpenMenu(null);
                  navigateToIndustry();
                }}
                className={`relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${isIndustriesOpen || openMenu === 'industries'
                  ? 'text-[#0D0F12] font-semibold'
                  : 'text-[#0D0F12]/75 hover:text-[#0D0F12]'
                  }`}
              >
                {activePillTarget === 'industries' && (
                  <motion.span
                    layoutId="navbarMagneticPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(13,15,18,0.08)] border border-black/[0.04]"
                  />
                )}
                {isIndustriesOpen && (
                  <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[#7AD626]" />
                )}
                <span className="relative z-10">{UI_COPY.nav.industries[lang]}</span>
                <ChevronDown
                  className={`relative z-10 w-3 h-3 text-[#686E77] transition-transform duration-300 ${openMenu === 'industries' ? 'rotate-180 text-[#4C990E]' : ''
                    }`}
                />
              </button>

              {/* 4. Blog */}
              <button
                type="button"
                onMouseEnter={() => {
                  setHoveredNav('blog');
                  setOpenMenu(null);
                }}
                onClick={() => {
                  setActiveBlogArticle(BLOG_ARTICLES[0]);
                  setIsBlogDrawerOpen(true);
                }}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-medium text-[#0D0F12]/75 hover:text-[#0D0F12] transition-colors cursor-pointer"
              >
                {activePillTarget === 'blog' && (
                  <motion.span
                    layoutId="navbarMagneticPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(13,15,18,0.08)] border border-black/[0.04]"
                  />
                )}
                <span className="relative z-10">{UI_COPY.nav.blog[lang]}</span>
              </button>

              {/* 5. Contact */}
              <button
                type="button"
                onMouseEnter={() => {
                  setHoveredNav('contact');
                  setOpenMenu(null);
                }}
                onClick={() => scrollToSection('contact-form')}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-medium text-[#0D0F12]/75 hover:text-[#0D0F12] transition-colors cursor-pointer"
              >
                {activePillTarget === 'contact' && (
                  <motion.span
                    layoutId="navbarMagneticPill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(13,15,18,0.08)] border border-black/[0.04]"
                  />
                )}
                <span className="relative z-10">{UI_COPY.nav.contact[lang]}</span>
              </button>
            </nav>

            {/* RIGHT UTILITIES: Lang Toggle + Mail Popover + Shimmer Primary CTA + Mobile Burger */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.045] border border-black/[0.04]">
                {(['en', 'es'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`relative px-2.5 py-1 rounded-full text-[10px] font-mono-tech font-semibold uppercase transition-colors cursor-pointer ${active ? 'text-[#0D0F12]' : 'text-[#686E77] hover:text-[#0D0F12]'
                        }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="navCleanLangPill"
                          transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.1)]"
                        />
                      )}
                      <span className="relative z-10">{code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Direct Mail Button */}
              <div className="relative hidden sm:block">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setMailOpen((v) => !v)}
                  aria-label={UI_COPY.nav.mailTooltip[lang]}
                  className={`w-8.5 h-8.5 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${mailOpen
                    ? 'bg-[#0D0F12] text-[#7AD626] border-[#0D0F12]'
                    : 'bg-white/70 hover:bg-white text-[#0D0F12] border-black/[0.07]'
                    }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                </motion.button>

                <AnimatePresence>
                  {mailOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: 6, scale: 0.96, filter: 'blur(4px)' }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-3 w-70 rounded-[24px] maja-studio-card p-4 z-50"
                    >
                      <p className="text-xs font-medium text-[#0D0F12] mb-3 font-mono-tech">
                        {MAJA_COMPANY.emailPrimary}
                      </p>
                      <div className="flex flex-col gap-2">
                        <a
                          href={`mailto:${MAJA_COMPANY.emailPrimary}`}
                          className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-medium transition-colors"
                        >
                          <Send className="w-3.5 h-3.5 text-[#7AD626]" />
                          {lang === 'en' ? 'Send Email' : 'Enviar Correo'}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#0D0F12] text-xs font-medium transition-colors cursor-pointer"
                        >
                          {copiedMail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#4C990E]" />
                              {lang === 'en' ? 'Copied' : 'Copiado'}
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#686E77]" />
                              {lang === 'en' ? 'Copy Address' : 'Copiar Correo'}
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* PRIMARY CTA WITH DIAGONAL SPECULAR SHIMMER SWEEP (Desktop/Tablet; on phones lives inside Mobile Drawer) */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('contact-form')}
                className="max-sm:hidden group relative overflow-hidden inline-flex items-center gap-1.5 px-4 sm:px-4.5 py-2 rounded-full bg-[#0D0F12] text-white text-xs font-medium shadow-[0_8px_22px_-6px_rgba(13,15,18,0.35)] hover:shadow-[0_10px_28px_-4px_rgba(122,214,38,0.28)] border border-white/10 cursor-pointer"
              >
                {/* Specular light sweep on hover */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span className="relative z-10">{UI_COPY.nav.cta[lang]}</span>
                <ArrowUpRight className="relative z-10 w-3.5 h-3.5 text-[#7AD626] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              {/* Mobile Menu Toggle (< lg) */}
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
                className="lg:hidden w-8.5 h-8.5 rounded-full flex items-center justify-center bg-black/[0.05] text-[#0D0F12] cursor-pointer"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* LIVE SCROLL PROGRESS HAIRLINE BEAM */}
          <div
            className={`pointer-events-none absolute bottom-0 overflow-hidden h-[1.5px] ${scrolled ? 'inset-x-8 rounded-full' : 'inset-x-0'
              }`}
          >
            <div
              className="h-full origin-left transition-transform duration-100 ease-out"
              style={{
                transform: `scaleX(${scrollRatio.toFixed(4)})`,
                background: 'linear-gradient(90deg, #7AD626 0%, #A3E635 65%, #38BDF8 100%)',
              }}
            />
          </div>
        </div>

        {/* =====================================================================
            FLOATING VISION-OS GLASS MEGA-MENU (Zero dead-zone bridge + grace timer)
           ===================================================================== */}
        <AnimatePresence>
          {openMenu && (
            <div
              onMouseEnter={cancelCloseMenu}
              onMouseLeave={scheduleCloseMenu}
              className="pointer-events-auto hidden lg:block max-w-6xl mx-auto pt-2.5"
            >
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.985, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -6, scale: 0.985, filter: 'blur(4px)' }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-[28px] bg-white/95 backdrop-blur-3xl saturate-180 border border-black/[0.08] shadow-[0_30px_80px_-20px_rgba(13,15,18,0.20),inset_0_1px_0_rgba(255,255,255,0.95)] overflow-hidden"
              >
                <div className="p-6">
                  {openMenu === 'products' ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-1">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#686E77]">
                          <Sparkles className="w-3 h-3 text-[#7AD626]" />
                          {lang === 'en'
                            ? 'POLYMER CATALOG · CATEGORIES & SUB-PRODUCTS'
                            : 'CATÁLOGO DE POLÍMEROS · CATEGORÍAS Y SUBPRODUCTOS'}
                        </span>
                        <div className="flex items-center gap-4">
                          <a
                            href={buildWhatsAppQuoteUrl({ lang })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803d] hover:underline"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>{lang === 'en' ? 'Quote on WhatsApp' : 'Cotizar por WhatsApp'}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              navigateToCatalog();
                            }}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0D0F12] text-white text-xs font-semibold hover:bg-[#1E2229] cursor-pointer"
                          >
                            <span>
                              {lang === 'en' ? 'View Full Catalog (16)' : 'Ver Catálogo Completo (16)'}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-5 gap-3.5">
                        {POLYMER_CATEGORIES.map((cat) => {
                          const isCurrent = activeProductSlug === cat.slug;
                          const subProds = getCatalogProductsByCategory(
                            cat.id as PolymerProductDetail['id']
                          );
                          return (
                            <div
                              key={cat.id}
                              className={`p-4 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${isCurrent
                                ? 'bg-[#0D0F12] text-white border-[#0D0F12] shadow-lg'
                                : 'bg-[#F6F7F9]/90 hover:bg-white text-[#0D0F12] border-black/[0.05] hover:border-[#7AD626]/60'
                                }`}
                            >
                              <div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenu(null);
                                    navigateToProduct(cat.slug);
                                  }}
                                  className="w-full text-left group cursor-pointer"
                                >
                                  <div className="flex items-center justify-between">
                                    <span
                                      className={`font-mono-tech text-[10px] font-semibold ${isCurrent ? 'text-[#7AD626]' : 'text-[#4C990E]'
                                        }`}
                                    >
                                      {cat.code}
                                    </span>
                                    <ArrowUpRight
                                      className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isCurrent ? 'text-[#7AD626]' : 'text-[#686E77]'
                                        }`}
                                    />
                                  </div>
                                  <div className="font-display text-sm font-semibold mt-1.5 group-hover:text-[#4C990E] transition-colors">
                                    {cat.shortName}
                                  </div>
                                </button>

                                {/* Direct Sub-Product Links (Tier 3) */}
                                <div className="mt-3 pt-2.5 border-t border-current/10 space-y-1">
                                  {subProds.map((sp) => (
                                    <button
                                      key={sp.id}
                                      type="button"
                                      onClick={() => {
                                        setOpenMenu(null);
                                        navigateToCatalogItem(sp.slug);
                                      }}
                                      className={`block w-full text-left text-[11px] py-0.5 truncate transition-colors cursor-pointer ${activeCatalogItemSlug === sp.slug
                                        ? 'text-[#7AD626] font-semibold'
                                        : isCurrent
                                          ? 'text-white/70 hover:text-white'
                                          : 'text-[#686E77] hover:text-[#0D0F12]'
                                        }`}
                                    >
                                      · {sp.acronym}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-1">
                        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#686E77]">
                          <Sparkles className="w-3 h-3 text-[#7AD626]" />
                          {lang === 'en'
                            ? 'INDUSTRIAL SECTORS · 5 U.S. MANUFACTURING VERTICALS'
                            : 'SECTORES INDUSTRIALES · 5 VERTICALES DE MANUFACTURA'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigateToIndustry();
                          }}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#0D0F12] text-white text-xs font-semibold hover:bg-[#1E2229] cursor-pointer"
                        >
                          <span>
                            {lang === 'en'
                              ? 'Explore Industries Page'
                              : 'Abrir Página de Industrias'}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                        </button>
                      </div>

                      <div className="grid grid-cols-5 gap-3.5">
                        {INDUSTRIES.map((ind) => (
                          <button
                            key={ind.id}
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              navigateToIndustry(ind.slug);
                            }}
                            className="group text-left rounded-2xl overflow-hidden bg-[#0D0F12] text-white relative h-34 p-4 flex flex-col justify-between border border-black/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                          >
                            <img
                              src={ind.image}
                              alt={ind.name[lang]}
                              className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-108 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                            <span className="relative z-10 font-mono-tech text-[10px] text-[#7AD626]">
                              {ind.metricValue}
                            </span>
                            <div className="relative z-10 text-xs font-semibold text-white flex items-center justify-between gap-1">
                              <span>{ind.name[lang]}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* =====================================================================
            RESPONSIVE MOBILE GLASS DRAWER (< lg)
           ===================================================================== */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto lg:hidden mx-3 mt-2 rounded-[26px] bg-white/95 backdrop-blur-2xl border border-black/[0.08] shadow-2xl p-5 space-y-4"
            >
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    navigateToCatalog();
                  }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#0D0F12] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'Open Full Polymer Catalog (16)'
                      : 'Ver Catálogo Completo (16)'}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
                </button>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#686E77] px-2 pt-1">
                  {lang === 'en' ? 'POLYMER CATEGORIES' : 'CATEGORÍAS'}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {POLYMER_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        navigateToProduct(cat.slug);
                      }}
                      className={`text-left px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${activeProductSlug === cat.slug
                        ? 'bg-[#0D0F12] text-white'
                        : 'bg-[#F4F5F7] text-[#0D0F12]'
                        }`}
                    >
                      <span className="block font-mono-tech text-[9.5px] text-[#4C990E]">
                        {cat.code}
                      </span>
                      {cat.shortName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('circular-process')}
                    className="px-3.5 py-2 rounded-full bg-[#F4F5F7] text-xs font-medium text-[#0D0F12]"
                  >
                    {UI_COPY.nav.about[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      navigateToIndustry();
                    }}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium ${
                      isIndustriesOpen
                        ? 'bg-[#0D0F12] text-white font-semibold'
                        : 'bg-[#F4F5F7] text-[#0D0F12]'
                    }`}
                  >
                    {UI_COPY.nav.industries[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setActiveBlogArticle(BLOG_ARTICLES[0]);
                      setIsBlogDrawerOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-full bg-[#F4F5F7] text-xs font-medium text-[#0D0F12]"
                  >
                    {UI_COPY.nav.blog[lang]}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href={buildWhatsAppQuoteUrl({ lang })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#1DB954] text-white text-xs font-semibold"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact-form')}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#0D0F12] text-white text-xs font-semibold"
                  >
                    <span>{UI_COPY.nav.cta[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#7AD626]" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* INLINE FX & $/LB <-> $/MT QUICK CONVERTER POPOVER */}
      <AnimatePresence>
        {converterOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto hidden lg:block absolute top-[112px] right-6 w-80 rounded-[24px] maja-glass-dark p-4 z-50 text-white space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#7AD626] flex items-center gap-1.5">
                <ArrowLeftRight className="w-3 h-3" />
                {lang === 'en' ? 'FX & RESIN UNIT CALCULATOR' : 'CALCULADORA FX Y RESINAS'}
              </span>
              <button
                type="button"
                onClick={() => setConverterOpen(false)}
                className="text-xs text-white/50 hover:text-white cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono-tech text-[9.5px] text-white/55 uppercase">
                USD → MXN
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={usdInput}
                  onChange={(e) => setUsdInput(e.target.value)}
                  className="w-28 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono-tech text-xs text-white focus:outline-none focus:border-[#7AD626]"
                />
                <div className="font-mono-tech text-xs text-[#7AD626] font-semibold">
                  = $
                  {(Number(usdInput || 0) * liveFX.USDMXN).toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  })}{' '}
                  MXN
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <label className="block font-mono-tech text-[9.5px] text-white/55 uppercase">
                {lang === 'en'
                  ? 'NYMEX $/LB → METRIC TON ($/MT)'
                  : 'CONVERSIÓN $/LB → TONELADA MÉTRICA'}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.01"
                  value={lbPriceInput}
                  onChange={(e) => setLbPriceInput(e.target.value)}
                  className="w-28 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono-tech text-xs text-white focus:outline-none focus:border-[#7AD626]"
                />
                <div className="font-mono-tech text-xs text-white font-semibold">
                  = $
                  {(Number(lbPriceInput || 0) * 2204.62).toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}{' '}
                  <span className="text-white/55">/ MT</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
