import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BlogArticle, Lang } from '../data/majaData';
import { getProductBySlugOrId } from '../data/productPagesData';

export interface QuotePrefill {
  polymerCategory?: string;
  grade?: 'Virgin' | 'Recycled' | 'Hybrid';
  industry?: string;
  city?: string;
  volume?: string;
  notes?: string;
  sourceLabel?: string;
}

export interface LiveFXMap {
  USDMXN: number;
  EURUSD: number;
  USDCAD: number;
  USDCNY: number;
}

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  liveFX: LiveFXMap;
  activeProductSlug: string | null;
  navigateToProduct: (slugOrId: string) => void;
  navigateHome: (targetSectionId?: string) => void;
  selectedMarketId: string;
  setSelectedMarketId: (id: string) => void;
  selectedCityId: string;
  setSelectedCityId: (id: string) => void;
  quotePrefill: QuotePrefill;
  prefillVersion: number;
  triggerQuoteWithPrefill: (prefill: QuotePrefill) => void;
  clearQuoteSource: () => void;
  activeBlogArticle: BlogArticle | null;
  setActiveBlogArticle: (article: BlogArticle | null) => void;
  isBlogDrawerOpen: boolean;
  setIsBlogDrawerOpen: (open: boolean) => void;
  isSalesModalOpen: boolean;
  setIsSalesModalOpen: (open: boolean) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
}

const DEFAULT_FX: LiveFXMap = {
  USDMXN: 19.6249,
  EURUSD: 1.0964,
  USDCAD: 1.4228,
  USDCNY: 6.6832,
};

function readProductSlugFromLocation(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/^\/products\/([^/]+)\/?$/i);
  if (!match) return null;
  return getProductBySlugOrId(match[1])?.slug ?? null;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('en');
  const [liveFX, setLiveFX] = useState<LiveFXMap>(DEFAULT_FX);
  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(() =>
    readProductSlugFromLocation()
  );
  const [selectedMarketId, setSelectedMarketId] = useState<string>('pp');
  const [selectedCityId, setSelectedCityId] = useState<string>('the-woodlands');
  const [prefillVersion, setPrefillVersion] = useState<number>(0);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>({
    polymerCategory: 'Polyethylene (PE)',
    grade: 'Virgin',
    volume: 'FTL (20 MT)',
  });
  const [activeBlogArticle, setActiveBlogArticle] = useState<BlogArticle | null>(null);
  const [isBlogDrawerOpen, setIsBlogDrawerOpen] = useState<boolean>(false);
  const [isSalesModalOpen, setIsSalesModalOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  // Sync browser Back/Forward buttons cleanly
  useEffect(() => {
    const onPopState = () => {
      setActiveProductSlug(readProductSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Single unified FX source so Header ribbon, Native Chart, and TradingView stay 100% synced
  useEffect(() => {
    let active = true;
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.rates) return;
        const r = data.rates;
        setLiveFX({
          USDMXN: Number((r.MXN ?? DEFAULT_FX.USDMXN).toFixed(4)),
          EURUSD: Number((r.EUR ? 1 / r.EUR : DEFAULT_FX.EURUSD).toFixed(4)),
          USDCAD: Number((r.CAD ?? DEFAULT_FX.USDCAD).toFixed(4)),
          USDCNY: Number((r.CNY ?? DEFAULT_FX.USDCNY).toFixed(4)),
        });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'es' : 'en'));

  const navigateToProduct = useCallback((slugOrId: string) => {
    const found = getProductBySlugOrId(slugOrId);
    if (!found) return;
    const nextUrl = `/products/${found.slug}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setActiveProductSlug(found.slug);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateHome = useCallback((targetSectionId?: string) => {
    const wasProductPage = readProductSlugFromLocation() !== null;
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setActiveProductSlug(null);

    if (targetSectionId) {
      if (!wasProductPage) {
        const el = document.getElementById(targetSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const triggerQuoteWithPrefill = useCallback(
    (prefill: QuotePrefill) => {
      setQuotePrefill((prev) => ({
        ...prev,
        ...prefill,
      }));
      setPrefillVersion((v) => v + 1);
      navigateHome('contact-form');
    },
    [navigateHome]
  );

  const clearQuoteSource = () => {
    setQuotePrefill((prev) => ({ ...prev, sourceLabel: undefined }));
  };

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        liveFX,
        activeProductSlug,
        navigateToProduct,
        navigateHome,
        selectedMarketId,
        setSelectedMarketId,
        selectedCityId,
        setSelectedCityId,
        quotePrefill,
        prefillVersion,
        triggerQuoteWithPrefill,
        clearQuoteSource,
        activeBlogArticle,
        setActiveBlogArticle,
        isBlogDrawerOpen,
        setIsBlogDrawerOpen,
        isSalesModalOpen,
        setIsSalesModalOpen,
        isChatOpen,
        setIsChatOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
};

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
