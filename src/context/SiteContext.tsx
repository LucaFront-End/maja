import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BlogArticle, Lang } from '../data/majaData';
import { getProductBySlugOrId } from '../data/productPagesData';
import { getCatalogProductBySlug } from '../data/catalogProductsData';
import { getIndustryBySlugOrId } from '../data/industriesPageData';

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

type ActiveRouteState =
  | { view: 'home' }
  | { view: 'catalog' }
  | { view: 'industries'; slug: string | null }
  | { view: 'category'; slug: string }
  | { view: 'polymer'; slug: string };

function parseRouteFromLocation(): ActiveRouteState {
  if (typeof window === 'undefined') return { view: 'home' };
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/catalog' || path === '/products') {
    return { view: 'catalog' };
  }

  if (path === '/industries') {
    return { view: 'industries', slug: null };
  }

  const indMatch = path.match(/^\/industries\/([^/]+)$/i);
  if (indMatch) {
    const foundInd = getIndustryBySlugOrId(indMatch[1]);
    return { view: 'industries', slug: foundInd ? foundInd.slug : null };
  }

  const catMatch = path.match(/^\/products\/([^/]+)$/i);
  if (catMatch) {
    const found = getProductBySlugOrId(catMatch[1]);
    if (found) return { view: 'category', slug: found.slug };
  }

  const polyMatch = path.match(/^\/polymers\/([^/]+)$/i);
  if (polyMatch) {
    const item = getCatalogProductBySlug(polyMatch[1]);
    if (item) return { view: 'polymer', slug: item.slug };
  }

  return { view: 'home' };
}

interface SiteContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  liveFX: LiveFXMap;
  isCatalogOpen: boolean;
  isIndustriesOpen: boolean;
  activeIndustrySlug: string | null;
  activeProductSlug: string | null;
  activeCatalogItemSlug: string | null;
  navigateHome: (targetSectionId?: string) => void;
  navigateToCatalog: () => void;
  navigateToIndustry: (slug?: string, opts?: { preserveScroll?: boolean }) => void;
  navigateToProduct: (slugOrId: string) => void;
  navigateToCatalogItem: (itemSlug: string) => void;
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

const SiteContext = createContext<SiteContextValue | null>(null);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>('en');
  const [liveFX, setLiveFX] = useState<LiveFXMap>(DEFAULT_FX);
  const [route, setRoute] = useState<ActiveRouteState>(() => parseRouteFromLocation());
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

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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

  const navigateToCatalog = useCallback(() => {
    if (window.location.pathname !== '/catalog') {
      window.history.pushState({}, '', '/catalog');
    }
    setRoute({ view: 'catalog' });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToIndustry = useCallback(
    (slug?: string, opts?: { preserveScroll?: boolean }) => {
      const matched = slug ? getIndustryBySlugOrId(slug) : null;
      const nextUrl = matched ? `/industries/${matched.slug}` : '/industries';
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute({ view: 'industries', slug: matched ? matched.slug : null });
      if (!opts?.preserveScroll) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  const navigateToProduct = useCallback((slugOrId: string) => {
    const found = getProductBySlugOrId(slugOrId);
    if (!found) return;
    const nextUrl = `/products/${found.slug}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute({ view: 'category', slug: found.slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateToCatalogItem = useCallback((itemSlug: string) => {
    const item = getCatalogProductBySlug(itemSlug);
    if (!item) return;
    const nextUrl = `/polymers/${item.slug}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute({ view: 'polymer', slug: item.slug });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const navigateHome = useCallback((targetSectionId?: string) => {
    const wasAway = parseRouteFromLocation().view !== 'home';
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setRoute({ view: 'home' });

    if (targetSectionId) {
      if (!wasAway) {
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

  const isCatalogOpen = route.view === 'catalog';
  const isIndustriesOpen = route.view === 'industries';
  const activeIndustrySlug = route.view === 'industries' ? route.slug : null;
  const activeProductSlug = route.view === 'category' ? route.slug : null;
  const activeCatalogItemSlug = route.view === 'polymer' ? route.slug : null;

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        liveFX,
        isCatalogOpen,
        isIndustriesOpen,
        activeIndustrySlug,
        activeProductSlug,
        activeCatalogItemSlug,
        navigateHome,
        navigateToCatalog,
        navigateToIndustry,
        navigateToProduct,
        navigateToCatalogItem,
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
