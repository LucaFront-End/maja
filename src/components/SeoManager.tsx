import React, { useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { MAJA_SITE_NAME, resolveActiveSeo } from '../lib/seoConfig';

function upsertMetaByName(name: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertMetaByProperty(property: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('property', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(schema: Record<string, unknown>): void {
  let el = document.head.querySelector<HTMLScriptElement>('script#maja-seo-jsonld');
  if (!el) {
    el = document.createElement('script');
    el.id = 'maja-seo-jsonld';
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(schema);
}

export const SeoManager: React.FC = () => {
  const {
    lang,
    isCatalogOpen,
    isIndustriesOpen,
    activeIndustrySlug,
    activeProductSlug,
    activeCatalogItemSlug,
  } = useSite();

  useEffect(() => {
    const seo = resolveActiveSeo(
      {
        isCatalogOpen,
        isIndustriesOpen,
        activeIndustrySlug,
        activeProductSlug,
        activeCatalogItemSlug,
      },
      lang
    );

    document.documentElement.lang = lang;
    document.title = seo.title;
    upsertMetaByName('description', seo.description);
    upsertCanonical(seo.canonicalUrl);

    upsertMetaByProperty('og:title', seo.title);
    upsertMetaByProperty('og:description', seo.description);
    upsertMetaByProperty('og:url', seo.canonicalUrl);
    upsertMetaByProperty('og:type', seo.ogType);
    upsertMetaByProperty('og:site_name', MAJA_SITE_NAME);
    upsertMetaByProperty('og:image', seo.ogImage);

    upsertMetaByName('twitter:card', 'summary_large_image');
    upsertMetaByName('twitter:title', seo.title);
    upsertMetaByName('twitter:description', seo.description);
    upsertMetaByName('twitter:image', seo.ogImage);

    upsertJsonLd(seo.jsonLd);
  }, [
    lang,
    isCatalogOpen,
    isIndustriesOpen,
    activeIndustrySlug,
    activeProductSlug,
    activeCatalogItemSlug,
  ]);

  return null;
};

export default SeoManager;
