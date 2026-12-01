import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, ShieldCheck, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

interface ChatLead {
  name: string;
  mail: string;
  phone: string;
  city: string;
}

interface ChatMessage {
  sender: 'maja' | 'user';
  text: string;
  time: string;
}

const US_CITY_CHIPS = [
  'Houston, TX',
  'Los Angeles, CA',
  'Miami, FL',
  'Chicago, IL',
  'Atlanta, GA',
  'Philadelphia, PA',
];

export const ChatWidget: React.FC = () => {
  const { lang, isChatOpen, setIsChatOpen, triggerQuoteWithPrefill } = useSite();

  const [lead, setLead] = useState<ChatLead>({
    name: '',
    mail: '',
    phone: '',
    city: '',
  });
  const [unlocked, setUnlocked] = useState(false);
  const [gateError, setGateError] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleUnlockChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.name.trim() || !lead.mail.includes('@') || !lead.phone.trim() || !lead.city.trim()) {
      setGateError(
        lang === 'en'
          ? 'All 4 fields (Name, Mail, Phone, City) are required to start chat.'
          : 'Los 4 campos (Nombre, Correo, Teléfono y Ciudad) son obligatorios.'
      );
      return;
    }
    setGateError(null);
    setUnlocked(true);
    setMessages([
      {
        sender: 'maja',
        time: nowTime(),
        text:
          lang === 'en'
            ? `Welcome ${lead.name}! Our U.S. Polymer Desk is connected for ${lead.city}. How can we assist your production line today?`
            : `¡Bienvenido ${lead.name}! Nuestra mesa de polímeros en EE. UU. está conectada para ${lead.city}. ¿Cómo apoyamos tu línea hoy?`,
      },
    ]);
  };

  const replyForPrompt = (text: string): string => {
    const lower = text.toLowerCase();
    if (
      lower.includes('hdpe') ||
      lower.includes('pp') ||
      lower.includes('price') ||
      lower.includes('precio')
    ) {
      return lang === 'en'
        ? `Current benchmark: Virgin HDPE ~$1,145/MT and PP ~$1,210/MT FOB Gulf Coast. We can quote delivered FTL pricing directly to ${lead.city}.`
        : `Referencia actual: HDPE Virgen ~$1,145/TM y PP ~$1,210/TM FOB Costa del Golfo. Podemos cotizar entrega FTL directa a ${lead.city}.`;
    }
    if (
      lower.includes('time') ||
      lower.includes('lead') ||
      lower.includes('entrega') ||
      lower.includes('transit') ||
      lower.includes('tiempo')
    ) {
      return lang === 'en'
        ? `Estimated dispatch to ${lead.city} is 24–48h via our nearest U.S. state hub (15+ state branches nationwide).`
        : `El despacho estimado a ${lead.city} es de 24–48h desde nuestro hub estatal más cercano (15+ sucursales en EE. UU.).`;
    }
    if (lower.includes('coa') || lower.includes('tds') || lower.includes('ficha')) {
      return lang === 'en'
        ? `Every shipment includes an ASTM Certificate of Analysis (MFI, Density, Tensile). We've noted ${lead.mail} to receive the PDF spec sheet.`
        : `Cada embarque incluye Certificado de Análisis ASTM (MFI, Densidad, Tensión). Enviaremos la ficha técnica a ${lead.mail}.`;
    }
    return lang === 'en'
      ? `Got it, ${lead.name}. A senior Maja engineer has your details (${lead.phone} • ${lead.city}) and can lock allocation immediately.`
      : `Recibido, ${lead.name}. Un ingeniero de Maja ya tiene tus datos (${lead.phone} • ${lead.city}) para confirmar tu asignación.`;
  };

  const sendUserMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { sender: 'user', text: trimmed, time: nowTime() };
    const botMsg: ChatMessage = {
      sender: 'maja',
      text: replyForPrompt(trimmed),
      time: nowTime(),
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const quickChips =
    lang === 'en'
      ? ['HDPE / PP Spot Pricing', `Lead Time to ${lead.city || 'my city'}`, 'Request CoA / TDS']
      : ['Precio Spot HDPE / PP', `Tiempo a ${lead.city || 'mi ciudad'}`, 'Solicitar CoA / Ficha'];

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
          </motion.button>
        ) : (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="max-sm:fixed max-sm:inset-x-3 max-sm:bottom-3 max-sm:max-h-[82vh] sm:w-[395px] rounded-[28px] bg-white border border-black/[0.1] shadow-[0_32px_90px_rgba(5,6,8,0.32)] overflow-hidden flex flex-col"
          >
            {/* Obsidian Header */}
            <div className="bg-[#06080B] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#7AD626]" />
                <div>
                  <div className="font-display text-sm font-semibold">
                    {lang === 'en' ? 'Maja Polymer Concierge' : 'Asistente Polímeros Maja'}
                  </div>
                  <div className="font-mono-tech text-[10px] text-white/55">
                    {lang === 'en' ? 'USA SUPPLY DESK • LIVE' : 'MESA EE. UU. • EN LÍNEA'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!unlocked ? (
              /* STEP 1: Mandatory 4-Field Lead Gate (Name, Mail, Phone, City) */
              <form onSubmit={handleUnlockChat} className="p-5 space-y-3.5 bg-[#F8F9FB]">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#E3F4D0]/70 border border-[#7AD626]/35">
                  <ShieldCheck className="w-4 h-4 text-[#4C990E] mt-0.5 shrink-0" />
                  <p className="text-[11px] text-[#254D06] leading-snug">
                    {lang === 'en'
                      ? 'Enter your Name, Mail, Phone, and U.S. City to connect directly with our polymer desk.'
                      : 'Ingresa tu Nombre, Correo, Teléfono y Ciudad en EE. UU. para iniciar el chat.'}
                  </p>
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={lead.name}
                    onChange={(e) => setLead({ ...lead, name: e.target.value })}
                    placeholder={lang === 'en' ? 'Your full name' : 'Tu nombre completo'}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                    Mail *
                  </label>
                  <input
                    type="email"
                    required
                    value={lead.mail}
                    onChange={(e) => setLead({ ...lead, mail: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={lead.phone}
                    onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                    placeholder="+1 (346) 555-0199"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-[#686E77] mb-1">
                    City (USA) *
                  </label>
                  <input
                    type="text"
                    required
                    value={lead.city}
                    onChange={(e) => setLead({ ...lead, city: e.target.value })}
                    placeholder="Houston, TX"
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-black/[0.1] text-xs focus:outline-none focus:border-[#7AD626]"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {US_CITY_CHIPS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setLead({ ...lead, city: c })}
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
              /* STEP 2: Unlocked Live Polymer Concierge */
              <div className="flex flex-col h-[390px]">
                <div className="px-4 py-2 bg-[#F4F5F7] border-b border-black/[0.06] flex items-center justify-between text-[10px] font-mono-tech text-[#686E77]">
                  <span className="truncate">
                    {lead.name} • {lead.city}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsChatOpen(false);
                      triggerQuoteWithPrefill({
                        city: lead.city,
                        notes: `Chat handoff from ${lead.name} (${lead.phone} / ${lead.mail})`,
                        sourceLabel: 'Chat Handoff',
                      });
                    }}
                    className="text-[#4C990E] font-semibold hover:underline shrink-0 cursor-pointer"
                  >
                    {lang === 'en' ? 'Send to Quote →' : 'Ir a Cotizar →'}
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'
                        }`}
                    >
                      <div
                        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${m.sender === 'user'
                            ? 'bg-[#0D0F12] text-white rounded-br-xs'
                            : 'bg-[#F4F5F7] text-[#0D0F12] rounded-bl-xs'
                          }`}
                      >
                        {m.text}
                      </div>
                      <span className="font-mono-tech text-[9px] text-[#686E77] mt-1 px-1">
                        {m.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="px-3 py-2 bg-[#F8F9FB] border-t border-black/[0.06] flex gap-1.5 overflow-x-auto">
                  {quickChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => sendUserMessage(chip)}
                      className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] hover:border-[#7AD626] text-[10px] font-medium text-[#0D0F12] whitespace-nowrap cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendUserMessage(input);
                  }}
                  className="p-3 bg-white border-t border-black/[0.06] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      lang === 'en' ? 'Ask about HDPE, PP, TPEE...' : 'Consulta sobre HDPE, PP...'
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
