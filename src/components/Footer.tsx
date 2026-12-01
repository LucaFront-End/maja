import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BLOG_ARTICLES, MAJA_COMPANY, POLYMER_CATEGORIES } from '../data/majaData';
import { useSite } from '../context/SiteContext';
import { MajaLogo } from './MajaLogo';

export const Footer: React.FC = () => {
  const {
    lang,
    navigateHome,
    navigateToCatalog,
    navigateToIndustry,
    navigateToProduct,
    setActiveBlogArticle,
    setIsBlogDrawerOpen,
  } = useSite();
  const [subEmail, setSubEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.includes('@')) return;
    setSubscribed(true);
    setSubEmail('');
  };

  return (
    <footer className="bg-[#090B0E] text-white border-t border-white/10 pt-16 max-sm:pb-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <MajaLogo variant="light" size="md" />
            <p className="text-xs sm:text-sm text-white/60 leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'The #1 U.S. partner for Virgin Polypropylene, Virgin Polyethylene, Virgin Polystyrene, Engineering TPEE, and Certified Recycled Polymers.'
                : 'Socio líder en EE. UU. para Polipropileno, Polietileno, Poliestireno Virgen, TPEE de Ingeniería y Polímeros Reciclados Certificados.'}
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#7AD626]/15 border border-[#7AD626]/40 text-xs text-[#7AD626]">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {lang === 'en'
                    ? 'Subscribed to Polymer Market Updates.'
                    : 'Suscrito a Actualizaciones del Mercado.'}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'Market brief email...' : 'Correo para boletín...'}
                  className="flex-1 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/10 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#7AD626]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-full bg-[#7AD626] hover:bg-[#8ED242] text-[#090B0E] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'en' ? 'Join' : 'Unirse'}
                </button>
              </form>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              {lang === 'en' ? 'NAVIGATION' : 'MENÚ'}
            </div>
            <ul className="space-y-2 text-xs text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => navigateHome('circular-process')}
                  className="hover:text-[#7AD626] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'About Us' : 'Nosotros'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={navigateToCatalog}
                  className="hover:text-[#7AD626] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Products Catalog' : 'Catálogo de Productos'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToIndustry()}
                  className="hover:text-[#7AD626] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Industries' : 'Industrias'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveBlogArticle(BLOG_ARTICLES[0]);
                    setIsBlogDrawerOpen(true);
                  }}
                  className="hover:text-[#7AD626] transition-colors cursor-pointer"
                >
                  Blog &amp; Insights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateHome('contact-form')}
                  className="hover:text-[#7AD626] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Contact' : 'Contacto'}
                </button>
              </li>
            </ul>
          </div>

          {/* Polymers */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              {lang === 'en' ? 'POLYMER PORTFOLIO' : 'PORTAFOLIO DE RESINAS'}
            </div>
            <ul className="space-y-2 text-xs text-white/75">
              {POLYMER_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigateToProduct(cat.slug)}
                    className="hover:text-[#7AD626] transition-colors inline-flex items-center gap-1 cursor-pointer text-left"
                  >
                    <span>{cat.name[lang]}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-50 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* U.S. Hubs & Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-white/45">
              {lang === 'en' ? 'U.S. HUBS & DIRECT CONTACT' : 'HUBS EE. UU. Y CONTACTO'}
            </div>
            <p className="text-xs text-white/65">
              California • Texas (HQ) • Florida • Georgia • Pennsylvania • Illinois
            </p>
            <div className="space-y-1.5 text-xs font-mono-tech text-white/80 pt-1">
              <div>{MAJA_COMPANY.address}</div>
              <div>{MAJA_COMPANY.phonePrimary}</div>
              <div>{MAJA_COMPANY.emailPrimary}</div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/45 font-mono-tech">
          <div>
            © {new Date().getFullYear()} {MAJA_COMPANY.brand}.{' '}
            {lang === 'en'
              ? 'Exclusive United States Distribution.'
              : 'Distribución Exclusiva en Estados Unidos.'}
          </div>
          <div>
            {lang === 'en'
              ? 'Apple-Minimalist Architecture • Wix Headless Ready'
              : 'Arquitectura Minimalista • Lista para Wix Headless'}
          </div>
        </div>
      </div>
    </footer>
  );
};
