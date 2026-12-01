import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, PackageCheck, X, Zap } from 'lucide-react';
import { BLOG_ARTICLES, EXPRESS_POLYMER_SKUS } from '../data/majaData';
import { useSite } from '../context/SiteContext';

/**
 * Editorial Blog Insights Drawer + Polymer Direct Sales Landing Modal
 * so every navigation item & "Polymer Sales Landing" preview works seamlessly.
 */
export const Overlays: React.FC = () => {
  const {
    lang,
    activeBlogArticle,
    setActiveBlogArticle,
    isBlogDrawerOpen,
    setIsBlogDrawerOpen,
    isSalesModalOpen,
    setIsSalesModalOpen,
    triggerQuoteWithPrefill,
  } = useSite();

  const [gradeFilter, setGradeFilter] = useState<'All' | 'Virgin' | 'Recycled' | 'Specialty'>('All');

  const filteredSkus =
    gradeFilter === 'All'
      ? EXPRESS_POLYMER_SKUS
      : EXPRESS_POLYMER_SKUS.filter((s) => s.grade === gradeFilter);

  return (
    <>
      {/* BLOG INSIGHTS DRAWER */}
      {isBlogDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xl bg-white h-full overflow-y-auto p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.08]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#59B012]" />
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#111315]">
                    {lang === 'en' ? 'MAJA POLYMER INSIGHTS' : 'NOTICIAS Y ANÁLISIS MAJA'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBlogDrawerOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#F5F6F8] hover:bg-black/10 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Article Selector Pills */}
              <div className="flex flex-wrap gap-2">
                {BLOG_ARTICLES.map((art, i) => {
                  const active = activeBlogArticle?.id === art.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setActiveBlogArticle(art)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#111315] text-white'
                          : 'bg-[#F5F6F8] text-[#6E737B] hover:text-[#111315]'
                      }`}
                    >
                      0{i + 1}. {art.tag[lang]}
                    </button>
                  );
                })}
              </div>

              {activeBlogArticle && (
                <article className="space-y-4">
                  <div className="font-mono-tech text-[11px] text-[#59B012]">
                    {activeBlogArticle.tag[lang]} • {activeBlogArticle.readTime} •{' '}
                    {activeBlogArticle.date}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#111315] leading-snug">
                    {activeBlogArticle.title[lang]}
                  </h3>
                  <p className="text-sm font-medium text-[#4D4D4D] leading-relaxed">
                    {activeBlogArticle.excerpt[lang]}
                  </p>
                  <div className="space-y-3 pt-2 border-t border-black/[0.06]">
                    {activeBlogArticle.body.map((p, idx) => (
                      <p key={idx} className="text-sm text-[#6E737B] leading-relaxed">
                        {p[lang]}
                      </p>
                    ))}
                  </div>
                </article>
              )}
            </div>

            <div className="pt-6 mt-8 border-t border-black/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setIsBlogDrawerOpen(false);
                  triggerQuoteWithPrefill({
                    sourceLabel: activeBlogArticle?.title[lang] ?? 'Blog Insights',
                  });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111315] text-white text-xs font-semibold hover:bg-[#23262B] cursor-pointer"
              >
                <span>
                  {lang === 'en'
                    ? 'Request Technical Consultation'
                    : 'Solicitar Asesoría Técnica'}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#7AD626]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* POLYMER DIRECT SALES LANDING EXPRESS MODAL */}
      {isSalesModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl rounded-[28px] bg-white border border-black/[0.1] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-[#090B0E] text-white max-sm:px-4 px-6 max-sm:py-4 py-5 flex items-start sm:items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono-tech max-sm:text-[9px] text-[10px] uppercase tracking-widest text-[#7AD626]">
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  {lang === 'en'
                    ? 'EXPRESS POLYMER SALES LANDING • U.S. READY STOCK'
                    : 'LANDING DE VENTA DIRECTA DE POLÍMEROS • STOCK EE. UU.'}
                </div>
                <h3 className="font-display max-sm:text-lg text-xl sm:text-2xl font-semibold mt-1">
                  {lang === 'en'
                    ? 'Direct U.S. Resin Allocation & Spot Inventory'
                    : 'Asignación Directa de Resinas e Inventario Spot en EE. UU.'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSalesModalOpen(false)}
                className="w-9 h-9 shrink-0 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-sm:p-4 p-6 overflow-y-auto space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex max-sm:w-full max-sm:justify-between p-1 rounded-full bg-[#F5F6F8]">
                  {(['All', 'Virgin', 'Recycled', 'Specialty'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setGradeFilter(f)}
                      className={`max-sm:px-3 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                        gradeFilter === f
                          ? 'bg-[#111315] text-white'
                          : 'text-[#6E737B] hover:text-[#111315]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <span className="font-mono-tech text-[11px] text-[#59B012]">
                  {lang === 'en'
                    ? 'FOB U.S. Hubs • 24–72h Dispatch'
                    : 'FOB Hubs EE. UU. • Despacho 24–72h'}
                </span>
              </div>

              {/* Express SKU Allocation Rows */}
              <div className="divide-y divide-black/[0.06] border border-black/[0.07] rounded-2xl overflow-hidden">
                {filteredSkus.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 bg-white hover:bg-[#FAFBFD] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded bg-[#E3F4D0] text-[#2E5D08]">
                          {item.sku}
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#6E737B]">
                          {item.originHub} • {item.inStockMT} MT
                        </span>
                      </div>
                      <div className="font-display text-base font-semibold text-[#111315]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#6E737B]">
                        MFI: {item.mfi} • {item.packaging[lang]}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className="font-mono-tech text-lg font-semibold text-[#111315]">
                          ${item.pricePerMT.toLocaleString()}/MT
                        </div>
                        <div className="font-mono-tech text-[10px] text-[#59B012] flex items-center gap-1">
                          <PackageCheck className="w-3 h-3" /> CoA Ready
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSalesModalOpen(false);
                          triggerQuoteWithPrefill({
                            polymerCategory: item.category,
                            grade: item.grade === 'Recycled' ? 'Recycled' : 'Virgin',
                            city: item.originHub,
                            notes: `Express Sales Order: ${item.sku} (${item.title}) @ $${item.pricePerMT}/MT`,
                            sourceLabel: item.sku,
                          });
                        }}
                        className="px-4 py-2 rounded-full bg-[#111315] hover:bg-[#23262B] text-white text-xs font-semibold cursor-pointer"
                      >
                        {lang === 'en' ? 'Reserve Lot' : 'Reservar Lote'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
