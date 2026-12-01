import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, MessageSquare, Send, ShieldCheck, X } from 'lucide-react';
import {
  buildWhatsAppQuoteUrl,
  getCatalogProductBySlug,
} from '../data/catalogProductsData';
import { useSite } from '../context/SiteContext';
import { WhatsAppIcon } from './catalog/WhatsAppIcon';

const US_CITY_CHIPS = [
  'Houston, TX',
  'Los Angeles, CA',
  'Miami, FL',
  'Chicago, IL',
  'Atlanta, GA',
  'Philadelphia, PA',
];

export const ChatWidget: React.FC = () => {
  const {
    lang,
    isChatOpen,
    setIsChatOpen,
    triggerQuoteWithPrefill,
    registeredLead,
    viewedDatasheets,
    lastViewedPolymerSlug,
    chatUnlocked,
    chatMessages,
    unlockChatDirectly,
    sendChatUserMessage,
    reopenUnlockedDatasheet,
  } = useSite();

  const [name, setName] = useState(registeredLead?.name ?? '');
  const [phone, setPhone] = useState(registeredLead?.phone ?? '');
  const [mail, setMail] = useState(registeredLead?.mail ?? '');
  const [city, setCity] = useState(registeredLead?.city ?? '');
  const [gateError, setGateError] = useState<string | null>(null);
  const [input, setInput] = useState('');

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (registeredLead) {
      setName(registeredLead.name);
      setPhone(registeredLead.phone);
      setMail(registeredLead.mail);
      setCity(registeredLead.city);
    }
  }, [registeredLead]);

  useEffect(() => {
    if (!isChatOpen) return;
    const raf = window.requestAnimationFrame(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [chatMessages, isChatOpen, chatUnlocked]);

  const activePolymer = lastViewedPolymerSlug
    ? getCatalogProductBySlug(lastViewedPolymerSlug)
    : viewedDatasheets[0]
    ? getCatalogProductBySlug(viewedDatasheets[0].slug)
    : null;

  const handleUnlockChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !mail.includes('@') || !city.trim()) {
      setGateError(
        lang === 'en'
          ? 'Name, Phone, Email, and City are required to start chat.'
          : 'Nombre, Teléfono, Correo y Ciudad son obligatorios.'
      );
      return;
    }
    setGateError(null);
    unlockChatDirectly({ name, phone, mail, city });
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendChatUserMessage(trimmed);
    setInput('');
  };

  const cityLabel = registeredLead?.city || city || (lang === 'en' ? 'my city' : 'mi ciudad');
  const quickChips = activePolymer
    ? lang === 'en'
      ? [
          `Price for ${activePolymer.acronym}`,
          `25 kg Sample of ${activePolymer.acronym}`,
          `Lead time to ${cityLabel}`,
        ]
      : [
          `Precio de ${activePolymer.acronym}`,
          `Muestra 25 kg ${activePolymer.acronym}`,
          `Entrega en ${cityLabel}`,
        ]
    : lang === 'en'
    ? ['HDPE / PP Spot Pricing', `Lead Time to ${cityLabel}`, 'Request 25 kg Sample']
    : ['Precio Spot HDPE / PP', `Entrega en ${cityLabel}`, 'Solicitar Muestra 25 kg'];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50">
      <AnimatePresence mode="wait">
        {!isChatOpen ? (
          <motion.button
            key="chat-trigger"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            aria-label={lang === 'en' ? 'Maja U.S. Desk' : 'Chat Maja EE. UU.'}
            onClick={() => setIsChatOpen(true)}
            className="group relative inline-flex items-center justify-center max-sm:w-12 max-sm:h-12 sm:gap-3 sm:pl-4 sm:pr-5 sm:py-3.5 rounded-full bg-[#080A0E] text-white shadow-[0_22px_50px_rgba(5,6,8,0.42)] border border-white/15 cursor-pointer"
          >
            <span className="max-sm:absolute max-sm:top-2 max-sm:right-2 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7AD626] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7AD626]" />
            </span>
            <span className="max-sm:hidden text-xs font-medium tracking-wide">
              {lang === 'en' ? 'Maja U.S. Desk' : 'Chat Maja EE. UU.'}
            </span>
            <MessageSquare className="w-4 h-4 text-[#7AD626]" />
            {viewedDatasheets.length > 0 && (
              <span className="max-sm:hidden px-1.5 py-0.5 rounded-full bg-[#7AD626] text-[#080A0E] font-mono-tech text-[9.5px] font-bold">
                {viewedDatasheets.length}
              </span>
            )}
          </motion.button>
        ) : (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="max-sm:fixed max-sm:inset-x-3 max-sm:bottom-3 max-sm:max-h-[84vh] sm:w-[405px] rounded-[28px] bg-white border border-black/[0.1] shadow-[0_32px_90px_rgba(5,6,8,0.32)] overflow-hidden flex flex-col"
          >
            {/* Obsidian Header */}
            <div className="bg-[#06080B] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-[#7AD626]" />
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold truncate">
                    {lang === 'en' ? 'Maja Polymer Concierge' : 'Asistente Polímeros Maja'}
                  </div>
                  <div className="font-mono-tech text-[10px] text-white/55 truncate">
                    {activePolymer
                      ? `${activePolymer.acronym} • ${lang === 'en' ? 'LIVE DESK' : 'EN LÍNEA'}`
                      : lang === 'en'
                      ? 'USA SUPPLY DESK • LIVE'
                      : 'MESA EE. UU. • EN LÍNEA'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 shrink-0 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!chatUnlocked ? (
              /* STEP 1: Mandatory 4-Field Lead Gate (Name, Phone, Email, City + Auto-Pulled Product) */
              <form onSubmit={handleUnlockChat} className="p-5 space-y-3 bg-[#F8F9FB] overflow-y-auto">
                {activePolymer ? (
                  <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#E3F4D0]/80 border border-[#7AD626]/40">
                    <FileText className="w-4 h-4 text-[#4C990E] shrink-0" />
                    <div className="min-w-0 text-[11px] text-[#254D06]">
                      <span className="font-mono-tech font-bold block">
                        {lang === 'en' ? 'ACTIVE POLYMER:' : 'POLÍMERO DETECTADO:'}{' '}
                        {activePolymer.acronym}
                      </span>
                      <span className="truncate block">{activePolymer.name[lang]}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#E3F4D0]/70 border border-[#7AD626]/35">
                    <ShieldCheck className="w-4 h-4 text-[#4C990E] mt-0.5 shrink-0" />
                    <p className="text-[11px] text-[#254D06] leading-snug">
                      {lang === 'en'
                        ? 'Enter your Name, Phone, Email, and City to connect directly with our polymer desk.'
                        : 'Ingresa tu Nombre, Teléfono, Correo y Ciudad para iniciar el chat directo.'}
                    </p>
                  </div>
                )}

                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'en' ? 'Name *' : 'Nombre *'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                />

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={lang === 'en' ? 'Phone / WhatsApp *' : 'Teléfono / WhatsApp *'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                />

                <input
                  type="email"
                  required
                  value={mail}
                  onChange={(e) => setMail(e.target.value)}
                  placeholder={lang === 'en' ? 'Email *' : 'Correo electrónico *'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                />

                <div>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={lang === 'en' ? 'City * (e.g. Houston, TX)' : 'Ciudad * (ej. Houston, TX)'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {US_CITY_CHIPS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCity(c)}
                        className="px-2 py-0.5 rounded-full bg-white border border-black/[0.08] hover:border-[#7AD626] text-[10px] text-[#32363C] cursor-pointer"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {gateError && <p className="text-[11px] text-red-600">{gateError}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Start Live Polymer Chat' : 'Iniciar Chat en Vivo'}
                </button>
              </form>
            ) : (
              /* STEP 2: Unlocked Live Polymer Concierge + Saved Datasheets Strip */
              <div className="flex flex-col max-sm:h-[370px] h-[410px]">
                {/* Top Lead + Direct WhatsApp / Quote Handoff Bar */}
                <div className="px-4 py-2 bg-[#F4F5F7] border-b border-black/[0.06] flex items-center justify-between gap-2 text-[10px] font-mono-tech text-[#686E77]">
                  <span className="truncate">
                    {registeredLead?.name} • {registeredLead?.city}
                  </span>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <a
                      href={buildWhatsAppQuoteUrl({
                        lang,
                        productName: activePolymer?.name[lang],
                        acronym: activePolymer?.acronym,
                        stateOrCity: registeredLead?.city,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#15803d] font-semibold hover:underline"
                    >
                      <WhatsAppIcon className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsChatOpen(false);
                        triggerQuoteWithPrefill({
                          city: registeredLead?.city,
                          notes: `Chat handoff from ${registeredLead?.name} (${registeredLead?.phone} / ${registeredLead?.mail})${
                            activePolymer ? ` · Ficha: ${activePolymer.name[lang]}` : ''
                          }`,
                          sourceLabel: activePolymer?.acronym ?? 'Chat Handoff',
                        });
                      }}
                      className="text-[#4C990E] font-semibold hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Quote →' : 'Cotizar →'}
                    </button>
                  </div>
                </div>

                {/* Saved Viewed Datasheets Memory Bar */}
                {viewedDatasheets.length > 0 && (
                  <div className="px-3.5 py-2 bg-[#F2F9EA] border-b border-[#7AD626]/25 flex items-center gap-1.5 overflow-x-auto">
                    <span className="font-mono-tech text-[9.5px] uppercase tracking-wider text-[#254D06] font-semibold shrink-0">
                      {lang === 'en' ? 'Saved Sheets:' : 'Fichas vistas:'}
                    </span>
                    {viewedDatasheets.map((ds) => (
                      <button
                        key={ds.slug}
                        type="button"
                        onClick={() => reopenUnlockedDatasheet(ds.slug)}
                        title={lang === 'en' ? ds.nameEn : ds.nameEs}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#7AD626]/40 hover:bg-[#0D0F12] hover:text-white font-mono-tech text-[10px] font-semibold text-[#0D0F12] whitespace-nowrap transition-colors cursor-pointer shrink-0"
                      >
                        <FileText className="w-2.5 h-2.5 text-[#4C990E]" />
                        <span>{ds.acronym}</span>
                        <ArrowUpRight className="w-2.5 h-2.5 opacity-65" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Messages Stream */}
                <div
                  ref={scrollContainerRef}
                  className="flex-1 overflow-y-auto p-4 space-y-3 bg-white"
                >
                  {chatMessages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${
                        m.sender === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                          m.sender === 'user'
                            ? 'bg-[#0D0F12] text-white rounded-br-xs'
                            : 'bg-[#F4F5F7] text-[#0D0F12] rounded-bl-xs'
                        }`}
                      >
                        <div>{m.text}</div>
                        {m.datasheetSlug && m.sender === 'maja' && (
                          <button
                            type="button"
                            onClick={() => reopenUnlockedDatasheet(m.datasheetSlug!)}
                            className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-black/[0.08] hover:border-[#7AD626] font-mono-tech text-[10px] font-semibold text-[#0D0F12] cursor-pointer"
                          >
                            <FileText className="w-3 h-3 text-[#4C990E]" />
                            <span>
                              {lang === 'en' ? 'Open Technical Sheet PDF' : 'Reabrir Ficha PDF'}
                            </span>
                            <ArrowUpRight className="w-3 h-3 text-[#4C990E]" />
                          </button>
                        )}
                      </div>
                      <span className="font-mono-tech text-[9px] text-[#686E77] mt-1 px-1">
                        {m.time}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Quick Prompt Chips */}
                <div className="px-3 py-2 bg-[#F8F9FB] border-t border-black/[0.06] flex gap-1.5 overflow-x-auto">
                  {quickChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleSend(chip)}
                      className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] hover:border-[#7AD626] text-[10px] font-medium text-[#0D0F12] whitespace-nowrap cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend(input);
                  }}
                  className="p-3 bg-white border-t border-black/[0.06] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      lang === 'en' ? 'Ask about pricing, MFI, CoA...' : 'Consulta precio, MFI, muestras...'
                    }
                    className="flex-1 px-3.5 py-2 rounded-full bg-[#F4F5F7] text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#05070A] flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
