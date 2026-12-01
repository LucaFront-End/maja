import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  MessageSquare,
  ShieldCheck,
  X,
} from 'lucide-react';
import { MAJA_COMPANY } from '../data/majaData';
import {
  buildWhatsAppQuoteUrl,
  triggerPrintableDatasheetPdf,
} from '../data/catalogProductsData';
import { useSite } from '../context/SiteContext';
import { MajaLogo } from './MajaLogo';
import { WhatsAppIcon } from './catalog/WhatsAppIcon';

/**
 * OFFICIAL IN-APP TECHNICAL DATA SHEET (TDS) EXECUTIVE VIEWER
 * Eliminates ugly `about:blank` popups and zoomed-out mobile tables:
 * Renders a crisp, responsive, Apple-minimalist ASTM Technical Data Sheet right inside
 * Maja World Wide on both Mobile (390px) and Desktop, with 1-tap PDF Print/Save,
 * WhatsApp quote, and seamless handoff to the unlocked Live ChatWidget.
 */
export const DatasheetViewerModal: React.FC = () => {
  const {
    lang,
    activeDatasheetViewerItem,
    closeDatasheetViewer,
    registeredLead,
    setIsChatOpen,
  } = useSite();

  useEffect(() => {
    if (!activeDatasheetViewerItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDatasheetViewer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDatasheetViewerItem, closeDatasheetViewer]);

  const item = activeDatasheetViewerItem;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="tds-viewer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={closeDatasheetViewer}
          className="fixed inset-0 z-[65] bg-[#05070B]/70 backdrop-blur-md flex items-center justify-center max-sm:p-2.5 p-4 sm:p-6"
        >
          <motion.div
            key="tds-viewer-sheet"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] max-sm:rounded-[26px] rounded-[34px] bg-white text-[#0D0F12] border border-black/[0.08] shadow-[0_40px_100px_-16px_rgba(5,7,11,0.55)] flex flex-col overflow-hidden"
          >
            {/* STICKY TOP STUDIO DOCUMENT BAR */}
            <div className="shrink-0 bg-white/95 backdrop-blur-xl border-b border-black/[0.07] max-sm:px-4 px-7 max-sm:py-3.5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="sm:hidden flex items-center gap-2.5 min-w-0">
                  <MajaLogo variant="dark" showWordmark={false} size="sm" />
                  <div className="min-w-0">
                    <div className="font-display text-xs font-semibold tracking-tight text-[#0D0F12] leading-tight truncate">
                      Maja World Wide
                    </div>
                    <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.12em] text-[#4C990E] font-semibold truncate">
                      {lang === 'en' ? 'TECHNICAL SHEET' : 'FICHA TÉCNICA'}
                    </div>
                  </div>
                </div>

                <div className="max-sm:hidden flex items-center gap-3 min-w-0">
                  <MajaLogo variant="dark" layout="horizontal" size="sm" />
                  <span className="h-4 w-px bg-black/10" />
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4C990E] font-semibold truncate">
                    {lang === 'en' ? 'OFFICIAL TECHNICAL DATA SHEET' : 'FICHA TÉCNICA OFICIAL'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => triggerPrintableDatasheetPdf(item, lang, registeredLead)}
                  className="inline-flex items-center gap-1.5 max-sm:px-3 px-4 py-2 rounded-full bg-[#0D0F12] hover:bg-[#1E2229] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#7AD626] shrink-0" />
                  <span>
                    {lang === 'en' ? (
                      <>
                        <span className="sm:hidden">Save PDF</span>
                        <span className="max-sm:hidden">Save / Print PDF</span>
                      </>
                    ) : (
                      'Guardar PDF'
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={closeDatasheetViewer}
                  aria-label={lang === 'en' ? 'Close datasheet' : 'Cerrar ficha'}
                  className="w-9 h-9 rounded-full bg-[#F4F5F7] hover:bg-[#0D0F12] text-[#0D0F12] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* SCROLLABLE RESPONSIVE EXECUTIVE DATASHEET BODY */}
            <div className="flex-1 overflow-y-auto max-sm:p-5 p-7 sm:p-9 space-y-7">
              {/* Personalized Lead Dossier Strip */}
              {registeredLead && (
                <div className="px-4 py-2.5 rounded-2xl bg-[#F4F5F7] border border-black/[0.05] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="inline-flex items-center gap-2 text-[#0D0F12]">
                    <CheckCircle2 className="w-4 h-4 text-[#4C990E] shrink-0" />
                    <span>
                      <strong className="font-semibold">
                        {lang === 'en' ? 'Prepared for:' : 'Emitida para:'}
                      </strong>{' '}
                      {registeredLead.name} ({registeredLead.mail})
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#686E77]">
                    {registeredLead.city} · {registeredLead.phone}
                  </span>
                </div>
              )}

              {/* Hero Row: Polymer Overview + Studio Specimen Thumbnail */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-3 py-1 rounded-full bg-[#0D0F12] text-white font-mono-tech text-[10.5px] font-bold uppercase tracking-wider">
                      {item.acronym}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#E3F4D0] text-[#254D06] font-mono-tech text-[10.5px] font-bold uppercase tracking-wider">
                      {item.highlightBadge[lang]}
                    </span>
                  </div>

                  <h2 className="font-display max-sm:text-2xl text-3xl sm:text-4xl font-semibold tracking-[-0.035em] leading-tight text-[#0D0F12]">
                    {item.name[lang]}
                  </h2>

                  <div className="space-y-2 text-xs sm:text-sm text-[#4D4D4D] leading-relaxed">
                    {item.overviewParagraphs.map((p, idx) => (
                      <p key={idx}>{p[lang]}</p>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <div className="relative max-sm:h-40 h-44 rounded-[24px] overflow-hidden bg-[#07090E] border border-black/[0.08]">
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      className="w-full h-full object-cover opacity-92"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono-tech text-[10.5px] text-white">
                      <span className="text-[#7AD626] font-semibold">MFI {item.mfi}</span>
                      <span>{item.density}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ASTM Physical & Mechanical Properties (Responsive Mobile Cards + Clean Table) */}
              <div className="space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#4C990E] font-semibold">
                  {lang === 'en'
                    ? 'TYPICAL PHYSICAL & MECHANICAL PROPERTIES'
                    : 'PROPIEDADES FÍSICAS Y MECÁNICAS TÍPICAS'}
                </div>

                {/* Desktop / Tablet Crisp Table */}
                <div className="hidden sm:block rounded-2xl border border-black/[0.07] overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#F6F7F9] border-b border-black/[0.06] font-mono-tech text-[10.5px] uppercase tracking-wider text-[#686E77]">
                        <th className="py-3 px-4">{lang === 'en' ? 'Property' : 'Propiedad'}</th>
                        <th className="py-3 px-4">
                          {lang === 'en' ? 'ASTM Method' : 'Método ASTM'}
                        </th>
                        <th className="py-3 px-4">
                          {lang === 'en' ? 'Typical Value' : 'Valor Típico'}
                        </th>
                        <th className="py-3 px-4">{lang === 'en' ? 'Unit' : 'Unidad'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06] text-xs sm:text-sm">
                      {item.technicalSheet.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[#FAFBFD]">
                          <td className="py-3 px-4 font-medium text-[#0D0F12]">
                            {row.property[lang]}
                          </td>
                          <td className="py-3 px-4 font-mono-tech text-xs text-[#686E77]">
                            {row.method}
                          </td>
                          <td className="py-3 px-4 font-mono-tech font-bold text-[#0D0F12]">
                            {row.value}
                          </td>
                          <td className="py-3 px-4 font-mono-tech text-xs text-[#686E77]">
                            {row.unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Native Spec Stack (Zero horizontal squishing or tiny zoom!) */}
                <div className="sm:hidden divide-y divide-black/[0.06] rounded-2xl border border-black/[0.07] bg-white overflow-hidden">
                  {item.technicalSheet.map((row, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0D0F12] leading-snug">
                          {row.property[lang]}
                        </div>
                        <div className="font-mono-tech text-[10.5px] text-[#686E77] mt-0.5">
                          {row.method}
                        </div>
                      </div>
                      <div className="text-right shrink-0 font-mono-tech">
                        <span className="text-sm font-bold text-[#0D0F12]">{row.value}</span>
                        {row.unit !== '—' && (
                          <span className="block text-[10px] text-[#4C990E] font-semibold">
                            {row.unit}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications + Conversion Processes & Compliance */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-[#F6F7F9] border border-black/[0.05] space-y-3">
                  <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4C990E] font-semibold">
                    {lang === 'en' ? 'PRIMARY APPLICATIONS' : 'APLICACIONES PRINCIPALES'}
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#0D0F12]/85">
                    {item.applications.map((app, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7AD626] mt-1.5 shrink-0" />
                        <span>{app[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-[#F6F7F9] border border-black/[0.05] space-y-3.5">
                  <div className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4C990E] font-semibold">
                    {lang === 'en'
                      ? 'PROCESSES, PACKAGING & COMPLIANCE'
                      : 'PROCESOS, EMPAQUE Y NORMATIVAS'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.processes.map((proc, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-white border border-black/[0.07] font-mono-tech text-[11px] font-semibold text-[#0D0F12]"
                      >
                        {proc[lang]}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-[#4D4D4D] space-y-1 pt-1">
                    <div>
                      <strong className="text-[#0D0F12]">
                        {lang === 'en' ? 'Packaging:' : 'Presentación:'}
                      </strong>{' '}
                      {item.packaging[lang]}
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[#254D06] font-medium pt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#4C990E] shrink-0" />
                      <span>{item.certifications.join(' · ')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* HQ Footer Note */}
              <div className="pt-2 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10.5px] text-[#686E77]">
                <span>
                  {MAJA_COMPANY.brand} · {MAJA_COMPANY.address}
                </span>
                <span>
                  {lang === 'en'
                    ? 'Signed Batch ASTM CoA shipped with every lot.'
                    : 'Certificado ASTM por lote incluido en cada embarque.'}
                </span>
              </div>
            </div>

            {/* STICKY BOTTOM CONVERSION & CHAT HANDOFF BAR */}
            <div className="shrink-0 bg-[#07090E] text-white max-sm:px-4 px-7 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="max-sm:hidden text-xs text-white/70">
                {lang === 'en'
                  ? 'Your datasheet is saved in the live Polymer Chat.'
                  : 'Tu ficha quedó guardada en el Chat en vivo.'}
              </div>

              <div className="flex items-center max-sm:w-full gap-2">
                <button
                  type="button"
                  onClick={() => {
                    closeDatasheetViewer();
                    setIsChatOpen(true);
                  }}
                  className="max-sm:flex-1 h-10 whitespace-nowrap inline-flex items-center justify-center gap-2 max-sm:px-4 px-5 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#07090E] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">
                    {lang === 'en' ? 'Open Live Chat' : 'Ir al Chat'}
                  </span>
                  <span className="max-sm:hidden">
                    {lang === 'en' ? 'Continue in Live Chat' : 'Continuar en el Chat'}
                  </span>
                </button>

                <a
                  href={buildWhatsAppQuoteUrl({
                    lang,
                    productName: item.name[lang],
                    acronym: item.acronym,
                    stateOrCity: registeredLead?.city,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="max-sm:flex-1 h-10 whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-[#1DB954] hover:bg-[#19a34a] text-white text-xs font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
