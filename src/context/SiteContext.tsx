import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BlogArticle, Lang } from '../data/majaData';
import { getProductBySlugOrId } from '../data/productPagesData';
import {
  getCatalogProductBySlug,
  type CatalogPolymerItem,
} from '../data/catalogProductsData';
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

export interface RegisteredLeadProfile {
  name: string;
  phone: string;
  mail: string;
  city: string;
}

export interface ViewedDatasheetRecord {
  slug: string;
  acronym: string;
  nameEn: string;
  nameEs: string;
  mfi: string;
  viewedAt: string;
}

export interface ChatMessageItem {
  sender: 'maja' | 'user';
  text: string;
  time: string;
  datasheetSlug?: string;
}

interface PersistedSessionData {
  lead: RegisteredLeadProfile | null;
  viewedDatasheets: ViewedDatasheetRecord[];
  lastViewedPolymerSlug: string | null;
  chatMessages: ChatMessageItem[];
}

const SESSION_STORAGE_KEY = 'maja_datasheet_lead_session_v1';

function loadPersistedSession(): PersistedSessionData {
  if (typeof window === 'undefined') {
    return {
      lead: null,
      viewedDatasheets: [],
      lastViewedPolymerSlug: null,
      chatMessages: [],
    };
  }
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return {
        lead: null,
        viewedDatasheets: [],
        lastViewedPolymerSlug: null,
        chatMessages: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSessionData>;
    return {
      lead: parsed.lead ?? null,
      viewedDatasheets: Array.isArray(parsed.viewedDatasheets) ? parsed.viewedDatasheets : [],
      lastViewedPolymerSlug: parsed.lastViewedPolymerSlug ?? null,
      chatMessages: Array.isArray(parsed.chatMessages) ? parsed.chatMessages : [],
    };
  } catch {
    return {
      lead: null,
      viewedDatasheets: [],
      lastViewedPolymerSlug: null,
      chatMessages: [],
    };
  }
}

function nowClock(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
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
  /* Datasheet Registration Gate + Persistent Ficha Tracking + Chat Handoff */
  registeredLead: RegisteredLeadProfile | null;
  viewedDatasheets: ViewedDatasheetRecord[];
  lastViewedPolymerSlug: string | null;
  pendingDatasheetItem: CatalogPolymerItem | null;
  activeDatasheetViewerItem: CatalogPolymerItem | null;
  requestDatasheet: (item: CatalogPolymerItem) => void;
  closeDatasheetModal: () => void;
  closeDatasheetViewer: () => void;
  completeDatasheetRegistration: (lead: RegisteredLeadProfile, item: CatalogPolymerItem) => void;
  reopenUnlockedDatasheet: (slug: string) => void;
  chatUnlocked: boolean;
  chatMessages: ChatMessageItem[];
  unlockChatDirectly: (lead: RegisteredLeadProfile) => void;
  sendChatUserMessage: (text: string) => void;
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

  // Unified Lead + Viewed Datasheets + Chat History State
  const initialSession = loadPersistedSession();
  const [registeredLead, setRegisteredLead] = useState<RegisteredLeadProfile | null>(
    initialSession.lead
  );
  const [viewedDatasheets, setViewedDatasheets] = useState<ViewedDatasheetRecord[]>(
    initialSession.viewedDatasheets
  );
  const [lastViewedPolymerSlug, setLastViewedPolymerSlug] = useState<string | null>(
    initialSession.lastViewedPolymerSlug
  );
  const [pendingDatasheetItem, setPendingDatasheetItem] = useState<CatalogPolymerItem | null>(
    null
  );
  const [activeDatasheetViewerItem, setActiveDatasheetViewerItem] =
    useState<CatalogPolymerItem | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessageItem[]>(
    initialSession.chatMessages
  );
  const chatUnlocked = Boolean(registeredLead);

  // Persist lead, viewed datasheets, active polymer & chat messages
  useEffect(() => {
    try {
      const payload: PersistedSessionData = {
        lead: registeredLead,
        viewedDatasheets,
        lastViewedPolymerSlug,
        chatMessages,
      };
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [registeredLead, viewedDatasheets, lastViewedPolymerSlug, chatMessages]);

  // Automatically remember which polymer ficha page the user is viewing
  useEffect(() => {
    if (route.view === 'polymer') {
      setLastViewedPolymerSlug(route.slug);
    }
  }, [route]);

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
    setLastViewedPolymerSlug(item.slug);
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

  // =========================================================================
  // DATASHEET REGISTRATION GATE + PERSISTENT FICHA MEMORY + LIVE CHAT HANDOFF
  // =========================================================================
  const requestDatasheet = useCallback((item: CatalogPolymerItem) => {
    setLastViewedPolymerSlug(item.slug);
    setPendingDatasheetItem(item);
  }, []);

  const closeDatasheetModal = useCallback(() => {
    setPendingDatasheetItem(null);
  }, []);

  const closeDatasheetViewer = useCallback(() => {
    setActiveDatasheetViewerItem(null);
  }, []);

  const completeDatasheetRegistration = useCallback(
    (lead: RegisteredLeadProfile, item: CatalogPolymerItem) => {
      // 1. Save registered lead + viewed ficha record
      const cleanLead: RegisteredLeadProfile = {
        name: lead.name.trim(),
        phone: lead.phone.trim(),
        mail: lead.mail.trim(),
        city: lead.city.trim(),
      };
      setRegisteredLead(cleanLead);
      setLastViewedPolymerSlug(item.slug);

      const newRecord: ViewedDatasheetRecord = {
        slug: item.slug,
        acronym: item.acronym,
        nameEn: item.name.en,
        nameEs: item.name.es,
        mfi: item.mfi,
        viewedAt: nowClock(),
      };
      setViewedDatasheets((prev) => [
        newRecord,
        ...prev.filter((r) => r.slug !== item.slug),
      ]);

      // 2. Close gate modal, open crisp in-app DatasheetViewerModal, and unlock/route ChatWidget
      setPendingDatasheetItem(null);
      setActiveDatasheetViewerItem(item);

      const t = nowClock();
      const userSheetMsg: ChatMessageItem = {
        sender: 'user',
        time: t,
        datasheetSlug: item.slug,
        text:
          lang === 'en'
            ? `Technical Data Sheet unlocked: ${item.name.en} (${item.acronym})`
            : `Ficha Técnica abierta: ${item.name.es} (${item.acronym})`,
      };
      const mfiLabel = item.acronym.toUpperCase().includes('MFI')
        ? item.mfi
        : `MFI ${item.mfi}`;
      const conciergeReply: ChatMessageItem = {
        sender: 'maja',
        time: t,
        datasheetSlug: item.slug,
        text:
          lang === 'en'
            ? `Hi ${cleanLead.name}! We saved your Technical Data Sheet for ${item.name.en} (${item.acronym} · ${mfiLabel}) and connected our U.S. Polymer Desk for ${cleanLead.city}. Would you like delivered pricing or a 25 kg trial sample for this grade?`
            : `¡Hola ${cleanLead.name}! Guardamos la ficha técnica que estabas viendo — ${item.name.es} (${item.acronym} · ${mfiLabel}) — y conectamos a un asesor para entrega en ${cleanLead.city}. ¿Deseas cotizar volumen o solicitar muestra de 25 kg?`,
      };
      setChatMessages((prev) => [...prev, userSheetMsg, conciergeReply]);
      setIsChatOpen(true);
    },
    [lang]
  );

  const reopenUnlockedDatasheet = useCallback(
    (slug: string) => {
      const item = getCatalogProductBySlug(slug);
      if (!item) return;
      if (!registeredLead) {
        setPendingDatasheetItem(item);
        return;
      }
      setActiveDatasheetViewerItem(item);
    },
    [registeredLead]
  );

  const unlockChatDirectly = useCallback(
    (lead: RegisteredLeadProfile) => {
      const cleanLead: RegisteredLeadProfile = {
        name: lead.name.trim(),
        phone: lead.phone.trim(),
        mail: lead.mail.trim(),
        city: lead.city.trim(),
      };
      setRegisteredLead(cleanLead);
      const activePoly = lastViewedPolymerSlug
        ? getCatalogProductBySlug(lastViewedPolymerSlug)
        : null;

      const welcome: ChatMessageItem = {
        sender: 'maja',
        time: nowClock(),
        datasheetSlug: activePoly?.slug,
        text: activePoly
          ? lang === 'en'
            ? `Welcome ${cleanLead.name}! We see you are inspecting ${activePoly.name.en} (${activePoly.acronym}) for ${cleanLead.city}. How can our U.S. Polymer Desk assist your line today?`
            : `¡Bienvenido ${cleanLead.name}! Vemos que estás revisando ${activePoly.name.es} (${activePoly.acronym}) para entrega en ${cleanLead.city}. ¿En qué podemos apoyar tu producción hoy?`
          : lang === 'en'
          ? `Welcome ${cleanLead.name}! Our U.S. Polymer Desk is connected for ${cleanLead.city}. How can we assist your production line today?`
          : `¡Bienvenido ${cleanLead.name}! Nuestra mesa de polímeros está conectada para ${cleanLead.city}. ¿Cómo apoyamos tu línea hoy?`,
      };
      setChatMessages((prev) => (prev.length > 0 ? prev : [welcome]));
    },
    [lang, lastViewedPolymerSlug]
  );

  const sendChatUserMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const lower = trimmed.toLowerCase();
      const cityLabel = registeredLead?.city || (lang === 'en' ? 'your plant' : 'tu planta');
      const nameLabel = registeredLead?.name || '';
      const mailLabel = registeredLead?.mail || '';
      const phoneLabel = registeredLead?.phone || '';
      const latestSheet = viewedDatasheets[0]
        ? lang === 'en'
          ? viewedDatasheets[0].nameEn
          : viewedDatasheets[0].nameEs
        : lastViewedPolymerSlug
        ? getCatalogProductBySlug(lastViewedPolymerSlug)?.name[lang]
        : null;

      let reply = '';
      if (
        lower.includes('price') ||
        lower.includes('precio') ||
        lower.includes('cotiz') ||
        lower.includes('quote') ||
        lower.includes('hdpe') ||
        lower.includes('pp')
      ) {
        reply =
          lang === 'en'
            ? `We are preparing delivered FTL / Gaylord pricing${latestSheet ? ` on ${latestSheet}` : ''} to ${cityLabel} and will send the formal quote to ${mailLabel}.`
            : `Estamos preparando cotización puesta en ${cityLabel}${latestSheet ? ` para ${latestSheet}` : ''} y enviaremos el desglose formal a ${mailLabel}.`;
      } else if (
        lower.includes('time') ||
        lower.includes('lead') ||
        lower.includes('entrega') ||
        lower.includes('transit') ||
        lower.includes('tiempo')
      ) {
        reply =
          lang === 'en'
            ? `Estimated dispatch to ${cityLabel} is 24–48h from our nearest regional hub (15+ branches nationwide).`
            : `El despacho estimado hacia ${cityLabel} es de 24–48h desde nuestro hub regional más cercano.`;
      } else if (
        lower.includes('sample') ||
        lower.includes('muestra') ||
        lower.includes('25') ||
        lower.includes('coa') ||
        lower.includes('tds') ||
        lower.includes('ficha')
      ) {
        reply =
          lang === 'en'
            ? `Every 25 kg trial sample & bulk lot${latestSheet ? ` of ${latestSheet}` : ''} ships with a signed ASTM CoA. We have ${mailLabel} on file.`
            : `Cada saco muestra de 25 kg o lote${latestSheet ? ` de ${latestSheet}` : ''} incluye CoA ASTM firmado. Confirmaremos envío a ${mailLabel}.`;
      } else {
        reply =
          lang === 'en'
            ? `Got it${nameLabel ? `, ${nameLabel}` : ''}. A senior Maja advisor has your profile (${phoneLabel} · ${cityLabel})${latestSheet ? ` and your ${latestSheet} sheet` : ''} ready to lock allocation.`
            : `Recibido${nameLabel ? `, ${nameLabel}` : ''}. Nuestro asesor ya tiene tus datos (${phoneLabel} · ${cityLabel})${latestSheet ? ` y tu ficha de ${latestSheet}` : ''} para dar seguimiento inmediato.`;
      }

      const t = nowClock();
      setChatMessages((prev) => [
        ...prev,
        { sender: 'user', text: trimmed, time: t },
        { sender: 'maja', text: reply, time: t },
      ]);
    },
    [lang, registeredLead, viewedDatasheets, lastViewedPolymerSlug]
  );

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
        registeredLead,
        viewedDatasheets,
        lastViewedPolymerSlug,
        pendingDatasheetItem,
        activeDatasheetViewerItem,
        requestDatasheet,
        closeDatasheetModal,
        closeDatasheetViewer,
        completeDatasheetRegistration,
        reopenUnlockedDatasheet,
        chatUnlocked,
        chatMessages,
        unlockChatDirectly,
        sendChatUserMessage,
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
