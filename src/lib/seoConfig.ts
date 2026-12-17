import { MAJA_COMPANY, type Lang } from '../data/majaData';
import {
  ORDERED_PRODUCT_IDS,
  PRODUCT_DETAILS_BY_ID,
  getProductBySlugOrId,
  type PolymerProductDetail,
} from '../data/productPagesData';
import {
  CATALOG_PRODUCTS,
  getCatalogProductBySlug,
  type CatalogPolymerItem,
} from '../data/catalogProductsData';
import {
  INDUSTRY_VERTICALS,
  getIndustryBySlugOrId,
  type IndustryVerticalDetail,
} from '../data/industriesPageData';

export const MAJA_SITE_URL = 'https://www.majaworldwide.com';
export const MAJA_SITE_NAME = 'Maja World Wide';
export const MAJA_DEFAULT_OG_IMAGE = `${MAJA_SITE_URL}/maja-logo-real-stacked.png`;

export interface SeoEntry {
  routePath: string;
  canonicalUrl: string;
  includeInSitemap: boolean;
  sitemapPriority: string;
  sitemapChangefreq: 'weekly' | 'monthly';
  title: string;
  description: string;
  ogType: 'website' | 'product';
  ogImage: string;
  h1: string;
  paragraphs: string[];
  jsonLd: Record<string, unknown>;
}

export interface ActiveRouteSnapshot {
  isCatalogOpen: boolean;
  isIndustriesOpen: boolean;
  activeIndustrySlug: string | null;
  activeProductSlug: string | null;
  activeCatalogItemSlug: string | null;
}

export function buildMajaCanonicalUrl(routePath: string): string {
  if (!routePath || routePath === '/') return `${MAJA_SITE_URL}/`;
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  return `${MAJA_SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

function toAbsoluteAssetUrl(assetPath?: string): string {
  if (!assetPath) return MAJA_DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  return `${MAJA_SITE_URL}${assetPath.startsWith('/') ? assetPath : `/${assetPath}`}`;
}

function buildOrganizationNode(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${MAJA_SITE_URL}/#organization`,
    name: 'Maja World Wide',
    legalName: MAJA_COMPANY.brand,
    url: `${MAJA_SITE_URL}/`,
    logo: `${MAJA_SITE_URL}/maja-logo-real-stacked.png`,
    email: MAJA_COMPANY.emailPrimary,
    telephone: MAJA_COMPANY.phonePrimary,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${MAJA_COMPANY.address}, ${MAJA_COMPANY.office}`,
      addressLocality: 'The Woodlands',
      addressRegion: 'TX',
      postalCode: '77380',
      addressCountry: 'US',
    },
  };
}

export function buildHomeSeo(lang: Lang = 'en'): SeoEntry {
  const canonicalUrl = buildMajaCanonicalUrl('/');
  const title =
    lang === 'es'
      ? 'Maja World Wide | Distribución de Polímeros y Resinas en EE. UU.'
      : 'Maja World Wide | Precision Polymers & Resin Distribution USA';
  const description =
    lang === 'es'
      ? 'Maja World Wide — Distribuidor líder en EE. UU. de resinas vírgenes (PE, PP, PS), polímeros de ingeniería (TPEE, ABS, PET) y reciclados certificados PCR/PIR desde The Woodlands, TX.'
      : 'Maja World Wide — Exclusive U.S. distributor of virgin resins, specialty TPEE/ABS polymers, and certified recycled plastics. 20+ years of supply chain leadership.';
  const h1 =
    lang === 'es'
      ? 'Distribución de Polímeros de Precisión y Resinas Termoplásticas en EE. UU.'
      : 'Precision Polymers & Thermoplastic Resin Distribution Across the United States';
  const paragraphs =
    lang === 'es'
      ? [
          description,
          'Suministro nacional en ferrotolva, pipa neumática, cajas Gaylord y sacos de 25 kg con Certificado de Análisis ASTM por lote.',
        ]
      : [
          description,
          'Nationwide bulk hopper railcar, pneumatic tanker, Gaylord octabin, and 25 kg bag supply across 48 contiguous U.S. states with batch ASTM Certificate of Analysis.',
        ];

  return {
    routePath: '/',
    canonicalUrl,
    includeInSitemap: true,
    sitemapPriority: '1.0',
    sitemapChangefreq: 'weekly',
    title,
    description,
    ogType: 'website',
    ogImage: MAJA_DEFAULT_OG_IMAGE,
    h1,
    paragraphs,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'WebSite',
          '@id': `${MAJA_SITE_URL}/#website`,
          url: canonicalUrl,
          name: MAJA_SITE_NAME,
          publisher: { '@id': `${MAJA_SITE_URL}/#organization` },
          inLanguage: lang,
        },
      ],
    },
  };
}

export function buildCatalogSeo(
  lang: Lang = 'en',
  opts: { routePath?: '/catalog' | '/products' } = {}
): SeoEntry {
  const routePath = opts.routePath ?? '/catalog';
  const canonicalUrl = buildMajaCanonicalUrl('/catalog');
  const title =
    lang === 'es'
      ? 'Catálogo Maestro de Polímeros y Resinas | Vírgenes, Ingeniería y PCR | Maja World Wide'
      : 'Polymer & Resin Master Catalog | Virgin, Engineering & PCR | Maja World Wide';
  const description =
    lang === 'es'
      ? 'Explora el catálogo completo de Maja World Wide: Polietileno (HDPE, LDPE, LLDPE), Polipropileno (PPHO, PPCO, PPR), Poliestireno (GPPS, HIPS), TPEE, ABS, PET y reciclados PCR/PIR.'
      : 'Explore Maja World Wide’s U.S. polymer catalog: Virgin Polyethylene (HDPE, LDPE, LLDPE), Polypropylene (PPHO, PPCO, PPR), Polystyrene (GPPS, HIPS), TPEE, ABS, PET, and Certified Recycled PCR/PIR resins.';
  const h1 =
    lang === 'es'
      ? 'Catálogo Maestro de Polímeros y Resinas Termoplásticas'
      : 'Master Polymer & Thermoplastic Resin Catalog';

  return {
    routePath,
    canonicalUrl,
    includeInSitemap: routePath === '/catalog',
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    title,
    description,
    ogType: 'website',
    ogImage: toAbsoluteAssetUrl('/images/product-pe.jpg'),
    h1,
    paragraphs: [
      description,
      `16 certified polymer grades across 5 resin families stocked in 15+ U.S. distribution hubs, anchored in The Woodlands, TX.`,
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'CollectionPage',
          url: canonicalUrl,
          name: title,
          description,
          isPartOf: { '@id': `${MAJA_SITE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: CATALOG_PRODUCTS.length,
            itemListElement: CATALOG_PRODUCTS.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name[lang],
              url: buildMajaCanonicalUrl(`/polymers/${item.slug}`),
            })),
          },
        },
      ],
    },
  };
}

export function buildIndustriesHubSeo(lang: Lang = 'en'): SeoEntry {
  const canonicalUrl = buildMajaCanonicalUrl('/industries');
  const title =
    lang === 'es'
      ? 'Industrias y Aplicaciones de Polímeros en EE. UU. | Maja World Wide'
      : 'Industrial Polymer Applications & U.S. Supply Sectors | Maja World Wide';
  const description =
    lang === 'es'
      ? 'Resinas termoplásticas y suministro JIT para Empaque, Automotriz Tier-1, Construcción y Tubería PE4710, Electrónica y Electrodomésticos, y Fibras Técnicas Spunbond.'
      : 'Engineered thermoplastic resins and JIT U.S. railcar, silo, and Gaylord supply across Packaging, Automotive Tier-1, Construction & Piping, Electronics & Appliances, and Technical Fibers.';
  const h1 =
    lang === 'es'
      ? 'Sectores Industriales y Soluciones de Ingeniería en Polímeros'
      : 'Industrial Sectors & Polymer Engineering Solutions';

  return {
    routePath: '/industries',
    canonicalUrl,
    includeInSitemap: true,
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    title,
    description,
    ogType: 'website',
    ogImage: toAbsoluteAssetUrl('/images/industry-packaging.jpg'),
    h1,
    paragraphs: [
      description,
      'Dedicated regional safety stock and batch ASTM Certificates of Analysis across Packaging & Containers, Automotive & Mobility, Construction & Piping, Electronics & Appliances, and Textiles & Technical Fibers.',
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'CollectionPage',
          url: canonicalUrl,
          name: title,
          description,
          isPartOf: { '@id': `${MAJA_SITE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: INDUSTRY_VERTICALS.length,
            itemListElement: INDUSTRY_VERTICALS.map((ind, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: ind.name[lang],
              url: buildMajaCanonicalUrl(`/industries/${ind.slug}`),
            })),
          },
        },
      ],
    },
  };
}

export function buildIndustryDetailSeo(
  industry: IndustryVerticalDetail,
  lang: Lang = 'en'
): SeoEntry {
  const routePath = `/industries/${industry.slug}`;
  const canonicalUrl = buildMajaCanonicalUrl(routePath);
  const title =
    lang === 'es'
      ? `Polímeros para ${industry.name.es} | Suministro en EE. UU. | Maja World Wide`
      : `${industry.name.en} Polymers & Resin Supply USA | Maja World Wide`;
  const description = industry.heroThesis[lang];
  const h1 = `${industry.name[lang]} — ${industry.heroTitle[lang]}`;

  return {
    routePath,
    canonicalUrl,
    includeInSitemap: true,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
    title,
    description,
    ogType: 'website',
    ogImage: toAbsoluteAssetUrl(industry.image),
    h1,
    paragraphs: [
      industry.heroThesis[lang],
      industry.monographChallenge[lang],
      `U.S. Distribution Corridors: ${industry.usCorridor[lang]}. Certifications: ${industry.certifications.join(', ')}.`,
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'WebPage',
          url: canonicalUrl,
          name: title,
          description,
          primaryImageOfPage: toAbsoluteAssetUrl(industry.image),
          isPartOf: { '@id': `${MAJA_SITE_URL}/#website` },
          about: {
            '@type': 'Service',
            name: `${industry.name[lang]} Polymer Distribution`,
            provider: { '@id': `${MAJA_SITE_URL}/#organization` },
            areaServed: 'US',
          },
        },
      ],
    },
  };
}

export function buildCategoryDetailSeo(
  category: PolymerProductDetail,
  lang: Lang = 'en'
): SeoEntry {
  const routePath = `/products/${category.slug}`;
  const canonicalUrl = buildMajaCanonicalUrl(routePath);
  const title =
    lang === 'es'
      ? `${category.polymerFamilyTitle.es} | Distribuidor en EE. UU. | Maja World Wide`
      : `${category.polymerFamilyTitle.en} Supplier USA | Maja World Wide`;
  const description = `${category.heroWhisper[lang]} ${category.packagingLeadNote[lang]}`;
  const h1 = category.polymerFamilyTitle[lang];

  return {
    routePath,
    canonicalUrl,
    includeInSitemap: true,
    sitemapPriority: '0.9',
    sitemapChangefreq: 'weekly',
    title,
    description,
    ogType: 'product',
    ogImage: toAbsoluteAssetUrl(category.heroImage),
    h1,
    paragraphs: [
      category.heroWhisper[lang],
      category.packagingLeadNote[lang],
      `Grades available: ${category.grades.map((g) => `${g.name} (${g.sku})`).join(', ')}.`,
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'CollectionPage',
          url: canonicalUrl,
          name: title,
          description,
          primaryImageOfPage: toAbsoluteAssetUrl(category.heroImage),
          isPartOf: { '@id': `${MAJA_SITE_URL}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            name: category.polymerFamilyTitle[lang],
            numberOfItems: category.grades.length,
            itemListElement: category.grades.map((grade, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `${grade.name} (${grade.sku})`,
            })),
          },
        },
      ],
    },
  };
}

export function buildPolymerDetailSeo(
  item: CatalogPolymerItem,
  lang: Lang = 'en'
): SeoEntry {
  const routePath = `/polymers/${item.slug}`;
  const canonicalUrl = buildMajaCanonicalUrl(routePath);
  const title =
    lang === 'es'
      ? `${item.name.es} (${item.acronym}) | Ficha Técnica y Venta | Maja World Wide`
      : `${item.name.en} (${item.acronym}) | Technical Data & Bulk Supply | Maja World Wide`;
  const description =
    lang === 'es'
      ? `${item.shortSummary.es} Fluidez: ${item.mfi}, Densidad: ${item.density}. Suministro en EE. UU. con CoA ASTM.`
      : `${item.shortSummary.en} MFI: ${item.mfi}, Density: ${item.density}. Supplied across the U.S. with batch ASTM CoA.`;
  const h1 = `${item.name[lang]} (${item.acronym})`;

  return {
    routePath,
    canonicalUrl,
    includeInSitemap: true,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
    title,
    description,
    ogType: 'product',
    ogImage: toAbsoluteAssetUrl(item.image),
    h1,
    paragraphs: [
      item.shortSummary[lang],
      ...item.overviewParagraphs.map((p) => p[lang]),
      `MFI: ${item.mfi} · Density: ${item.density} · Packaging: ${item.packaging[lang]} · Compliance: ${item.certifications.join(', ')}.`,
    ],
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(),
        {
          '@type': 'Product',
          name: item.name[lang],
          sku: item.id.toUpperCase(),
          mpn: item.acronym,
          description,
          image: toAbsoluteAssetUrl(item.image),
          url: canonicalUrl,
          category: item.processTitle[lang],
          brand: {
            '@type': 'Brand',
            name: MAJA_SITE_NAME,
          },
          additionalProperty: [
            {
              '@type': 'PropertyValue',
              name: 'Melt Flow Index',
              value: item.mfi,
            },
            {
              '@type': 'PropertyValue',
              name: 'Density',
              value: item.density,
            },
            {
              '@type': 'PropertyValue',
              name: 'Packaging',
              value: item.packaging[lang],
            },
            {
              '@type': 'PropertyValue',
              name: 'Compliance & Certifications',
              value: item.certifications.join(', '),
            },
          ],
          offers: {
            '@type': 'Offer',
            url: canonicalUrl,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            areaServed: 'US',
            seller: { '@id': `${MAJA_SITE_URL}/#organization` },
          },
        },
      ],
    },
  };
}

export function resolveActiveSeo(
  state: ActiveRouteSnapshot,
  lang: Lang = 'en'
): SeoEntry {
  if (state.activeCatalogItemSlug) {
    const item = getCatalogProductBySlug(state.activeCatalogItemSlug);
    if (item) return buildPolymerDetailSeo(item, lang);
  }

  if (state.activeProductSlug) {
    const category = getProductBySlugOrId(state.activeProductSlug);
    if (category) return buildCategoryDetailSeo(category, lang);
  }

  if (state.isIndustriesOpen) {
    if (state.activeIndustrySlug) {
      const industry = getIndustryBySlugOrId(state.activeIndustrySlug);
      if (industry) return buildIndustryDetailSeo(industry, lang);
    }
    return buildIndustriesHubSeo(lang);
  }

  if (state.isCatalogOpen) {
    return buildCatalogSeo(lang, { routePath: '/catalog' });
  }

  return buildHomeSeo(lang);
}

export function getAllPrerenderRoutes(lang: Lang = 'en'): SeoEntry[] {
  const routes: SeoEntry[] = [
    buildHomeSeo(lang),
    buildCatalogSeo(lang, { routePath: '/catalog' }),
    buildCatalogSeo(lang, { routePath: '/products' }),
    buildIndustriesHubSeo(lang),
    ...INDUSTRY_VERTICALS.map((industry) => buildIndustryDetailSeo(industry, lang)),
    ...ORDERED_PRODUCT_IDS.map((id) => buildCategoryDetailSeo(PRODUCT_DETAILS_BY_ID[id], lang)),
    ...CATALOG_PRODUCTS.map((item) => buildPolymerDetailSeo(item, lang)),
  ];

  return routes;
}
