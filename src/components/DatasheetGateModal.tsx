import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, FileText, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';

const QUICK_CITIES = ['Houston, TX', 'Los Angeles, CA', 'Chicago, IL', 'Miami, FL'];

/**
 * MANDATORY TECHNICAL DATA SHEET (TDS) REGISTRATION GATE MODAL
 * Automatically pulls the exact polymer being inspected (zero manual Product field),
 * captures ONLY Name, Phone, Email & City, opens the printable PDF datasheet,
 * saves which ficha was viewed, and hands the user directly into the live ChatWidget.
 */
export const DatasheetGateModal: React.FC = () => {
  const {
    lang,
    pendingDatasheetItem,
    registeredLead,
    closeDatasheetModal,
    completeDatasheetRegistration,
  } = useSite();

  const [name, setName] = useState(registeredLead?.name ?? '');
  const [phone, setPhone] = useState(registeredLead?.phone ?? '');
  const [mail, setMail] = useState(registeredLead?.mail ?? '');
  const [city, setCity] = useState(registeredLead?.city ?? '');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (pendingDatasheetItem && registeredLead) {
      setName(registeredLead.name);
      setPhone(registeredLead.phone);
      setMail(registeredLead.mail);
      setCity(registeredLead.city);
    }
    setError(null);
  }, [pendingDatasheetItem, registeredLead]);

  useEffect(() => {
    if (!pendingDatasheetItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDatasheetModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingDatasheetItem, closeDatasheetModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingDatasheetItem) return;
    if (!name.trim() || !phone.trim() || !mail.includes('@') || !city.trim()) {
      setError(
        lang === 'en'
          ? 'Please enter your Name, Phone, Email, and City to view the datasheet.'
          : 'Por favor ingresa tu Nombre, Teléfono, Correo y Ciudad para ver la ficha.'
      );
      return;
    }
    setError(null);
    completeDatasheetRegistration(
      {
        name,
        phone,
        mail,
        city,
      },
      pendingDatasheetItem
    );
  };

  return (
    <AnimatePresence>
      {pendingDatasheetItem && (
        <motion.div
          key="tds-gate-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeDatasheetModal}
          className="fixed inset-0 z-[60] bg-[#05070B]/60 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            key="tds-gate-card"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-[32px] bg-white text-[#0D0F12] border border-black/[0.08] shadow-[0_36px_90px_-16px_rgba(5,7,11,0.45)] max-sm:p-6 p-8"
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={closeDatasheetModal}
              aria-label={lang === 'en' ? 'Close modal' : 'Cerrar'}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F4F5F7] hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header with Auto-Pulled Polymer Product */}
            <div className="pr-8 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[10.5px] font-bold">
                <FileText className="w-3.5 h-3.5 shrink-0 text-[#4C990E]" />
                <span>
                  {pendingDatasheetItem.acronym} ·{' '}
                  {pendingDatasheetItem.acronym.toUpperCase().includes('MFI')
                    ? pendingDatasheetItem.mfi
                    : `MFI ${pendingDatasheetItem.mfi}`}
                </span>
              </div>

              <h3 className="font-display max-sm:text-xl text-2xl font-semibold tracking-[-0.03em] leading-snug text-[#0D0F12]">
                {lang === 'en'
                  ? `Download Technical Data Sheet on ${pendingDatasheetItem.name.en}`
                  : `Descargar Ficha Técnica de ${pendingDatasheetItem.name.es}`}
              </h3>

              <p className="text-xs text-[#686E77] leading-relaxed">
                {lang === 'en'
                  ? 'Enter your details below to open the official ASTM sheet and connect directly with our polymer chat desk.'
                  : 'Completa tus datos para abrir la ficha técnica oficial en PDF y continuar con nuestra mesa en el chat.'}
              </p>
            </div>

            {registeredLead && (
              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F5F7] font-mono-tech text-[10px] text-[#4C990E] font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                <span>
                  {lang === 'en'
                    ? 'Saved profile loaded — 1 click to open'
                    : 'Datos recordados — 1 clic para abrir'}
                </span>
              </div>
            )}

            {/* 4-Field Minimalist Form (Name, Phone, Email, City — Product is auto-pulled!) */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'Name *' : 'Nombre *'}
                className="w-full px-4.5 py-3.5 rounded-2xl bg-[#F6F7F9] border border-black/[0.07] focus:bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626] transition-colors"
              />

              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={lang === 'en' ? 'Phone / WhatsApp *' : 'Teléfono / WhatsApp *'}
                className="w-full px-4.5 py-3.5 rounded-2xl bg-[#F6F7F9] border border-black/[0.07] focus:bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626] transition-colors"
              />

              <input
                type="email"
                required
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                placeholder={lang === 'en' ? 'Email *' : 'Correo electrónico *'}
                className="w-full px-4.5 py-3.5 rounded-2xl bg-[#F6F7F9] border border-black/[0.07] focus:bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626] transition-colors"
              />

              <div className="space-y-2">
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={lang === 'en' ? 'City * (e.g. Houston, TX)' : 'Ciudad * (ej. Houston, TX)'}
                  className="w-full px-4.5 py-3.5 rounded-2xl bg-[#F6F7F9] border border-black/[0.07] focus:bg-white text-sm text-[#0D0F12] placeholder:text-[#686E77] focus:outline-none focus:ring-2 focus:ring-[#7AD626] transition-colors"
                />

                <div className="flex flex-wrap items-center gap-1.5">
                  {QUICK_CITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCity(c)}
                      className={`px-2.5 py-1 rounded-full font-mono-tech text-[10px] transition-colors cursor-pointer ${
                        city === c
                          ? 'bg-[#0D0F12] text-white font-semibold'
                          : 'bg-[#F4F5F7] text-[#686E77] hover:text-[#0D0F12]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-xs font-medium text-red-600 pt-0.5">{error}</p>}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#07090E] text-sm font-semibold shadow-[0_14px_32px_-8px_rgba(122,214,38,0.45)] transition-all cursor-pointer"
                >
                  <span>
                    {lang === 'en'
                      ? 'View Technical Sheet & Open Chat'
                      : 'Ver Ficha Técnica y Abrir Chat'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
