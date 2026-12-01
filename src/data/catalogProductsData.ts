import { MAJA_COMPANY, type Lang, type LocalizedText } from './majaData';
import type { PolymerProductDetail } from './productPagesData';

export interface TechnicalPropertyRow {
  property: LocalizedText;
  method: string;
  value: string;
  unit: string;
}

export interface CatalogPolymerItem {
  id: string;
  slug: string;
  acronym: string;
  categoryId: PolymerProductDetail['id'];
  categorySlug: string;
  familyGroup: 'virgin' | 'engineering' | 'recycled';
  name: LocalizedText;
  processTitle: LocalizedText;
  shortSummary: LocalizedText;
  overviewParagraphs: LocalizedText[];
  highlightBadge: LocalizedText;
  mfi: string;
  density: string;
  packaging: LocalizedText;
  applications: LocalizedText[];
  processes: LocalizedText[];
  certifications: string[];
  technicalSheet: TechnicalPropertyRow[];
  image: string;
  similarSlugs: string[];
}

/**
 * Official Maja World Wide WhatsApp Business deep-link generator (+1 346-525-8360).
 */
export const MAJA_WHATSAPP_NUMBER = '13465258360';

export function buildWhatsAppQuoteUrl(params: {
  lang: Lang;
  productName?: string;
  acronym?: string;
  stateOrCity?: string;
  volume?: string;
}): string {
  const { lang, productName, acronym, stateOrCity, volume } = params;
  let message = '';

  if (lang === 'en') {
    if (productName) {
      message = `Hello Maja World Wide, I would like to request a quote and technical datasheet for *${productName}*${acronym ? ` (${acronym})` : ''}.`;
      if (volume) message += ` Estimated volume: ${volume}.`;
      if (stateOrCity) message += ` Delivery location: ${stateOrCity}.`;
    } else {
      message =
        'Hello Maja World Wide, I would like to request pricing and availability from your polymer catalog in the United States.';
    }
  } else {
    if (productName) {
      message = `Hola Maja World Wide, me gustaría cotizar y recibir la ficha técnica de *${productName}*${acronym ? ` (${acronym})` : ''}.`;
      if (volume) message += ` Volumen estimado: ${volume}.`;
      if (stateOrCity) message += ` Destino en EE. UU.: ${stateOrCity}.`;
    } else {
      message =
        'Hola Maja World Wide, me gustaría solicitar cotización y disponibilidad de su catálogo de polímeros.';
    }
  }

  return `https://wa.me/${MAJA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Triggers native browser Print / Save-as-PDF via a hidden iframe (ZERO ugly about:blank tabs!),
 * complete with viewport meta, official Maja World Wide logo, and responsive A4 styling.
 */
export function triggerPrintableDatasheetPdf(
  item: CatalogPolymerItem,
  lang: Lang,
  lead?: { name: string; phone: string; mail: string; city: string } | null
): void {
  if (typeof document === 'undefined') return;

  const existing = document.getElementById('maja-tds-print-frame');
  if (existing) existing.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'maja-tds-print-frame';
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const origin = window.location.origin;
  const rowsHtml = item.technicalSheet
    .map(
      (r) => `
      <tr>
        <td>${r.property[lang]}</td>
        <td class="mono">${r.method}</td>
        <td class="mono bold">${r.value}</td>
        <td class="mono muted">${r.unit}</td>
      </tr>`
    )
    .join('');

  const appsHtml = item.applications.map((a) => `<li>${a[lang]}</li>`).join('');
  const procsHtml = item.processes.map((p) => `<span class="pill">${p[lang]}</span>`).join(' ');
  const leadBannerHtml = lead
    ? `<div class="lead-bar">
        <span><strong>${lang === 'en' ? 'Prepared for:' : 'Emitida para:'}</strong> ${escapeHtml(lead.name)} (${escapeHtml(lead.mail)})</span>
        <span class="mono">${escapeHtml(lead.city)} · ${escapeHtml(lead.phone)}</span>
      </div>`
    : '';

  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${item.name[lang]} — Technical Data Sheet | ${MAJA_COMPANY.brand}</title>
  <style>
    @page { size: auto; margin: 14mm; }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    body { margin: 0; padding: 12px 16px; color: #0D0F12; background: #FFFFFF; line-height: 1.5; max-width: 820px; margin-inline: auto; }
    .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #0D0F12; padding-bottom: 16px; margin-bottom: 20px; gap: 16px; }
    .logo-row { display: flex; align-items: center; gap: 10px; }
    .logo-icon { height: 34px; width: auto; }
    .logo-word { height: 15px; width: auto; }
    .meta-right { text-align: right; font-size: 11px; color: #686E77; }
    .lead-bar { margin: -6px 0 18px; padding: 9px 14px; border-radius: 10px; background: #F6F7F9; border: 1px solid #E5E7EB; font-size: 11.5px; color: #374151; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .tag { display: inline-block; background: #E3F4D0; color: #254D06; font-size: 10.5px; font-weight: 700; padding: 4px 11px; border-radius: 999px; margin-bottom: 8px; letter-spacing: 0.04em; }
    h1 { font-size: 25px; margin: 4px 0 10px; letter-spacing: -0.025em; line-height: 1.15; }
    p { color: #4D4D4D; font-size: 13px; margin: 0 0 10px; }
    h2 { font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em; color: #4C990E; margin: 22px 0 8px; }
    table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 12.5px; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #E5E7EB; }
    th { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.08em; color: #686E77; background: #F8F9FB; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    .bold { font-weight: 700; color: #0D0F12; }
    .muted { color: #686E77; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 14px; }
    ul { margin: 0; padding-left: 18px; font-size: 12.5px; color: #374151; }
    li { margin-bottom: 5px; }
    .pill { display: inline-block; padding: 4px 10px; border-radius: 999px; background: #F3F4F6; font-size: 11.5px; margin: 0 5px 5px 0; font-weight: 600; }
    .footer { margin-top: 28px; padding-top: 12px; border-top: 1px solid #E5E7EB; display: flex; justify-content: space-between; font-size: 10.5px; color: #686E77; gap: 12px; }
  </style>
</head>
<body>
  <div class="top">
    <div class="logo-row">
      <img src="${origin}/maja-icon-real.png" alt="Maja" class="logo-icon" />
      <img src="${origin}/maja-wordmark-real.png" alt="${MAJA_COMPANY.brand}" class="logo-word" />
    </div>
    <div class="meta-right">
      <div style="font-weight:700;color:#0D0F12;">TECHNICAL DATA SHEET</div>
      <div>${MAJA_COMPANY.address} · ${MAJA_COMPANY.phonePrimary}</div>
    </div>
  </div>
  ${leadBannerHtml}

  <span class="tag">${item.acronym} · ${item.highlightBadge[lang]}</span>
  <h1>${item.name[lang]}</h1>
  ${item.overviewParagraphs.map((p) => `<p>${p[lang]}</p>`).join('')}

  <h2>${lang === 'en' ? 'Typical Physical & Mechanical Properties' : 'Propiedades Físicas y Mecánicas Típicas'}</h2>
  <table>
    <thead>
      <tr>
        <th>${lang === 'en' ? 'Property' : 'Propiedad'}</th>
        <th>${lang === 'en' ? 'ASTM Method' : 'Método ASTM'}</th>
        <th>${lang === 'en' ? 'Typical Value' : 'Valor Típico'}</th>
        <th>${lang === 'en' ? 'Unit' : 'Unidad'}</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="grid">
    <div>
      <h2>${lang === 'en' ? 'Primary Applications' : 'Aplicaciones Principales'}</h2>
      <ul>${appsHtml}</ul>
    </div>
    <div>
      <h2>${lang === 'en' ? 'Conversion Processes & Packaging' : 'Procesos y Presentación'}</h2>
      <div>${procsHtml}</div>
      <p style="margin-top:10px;"><strong>${lang === 'en' ? 'Packaging:' : 'Presentación:'}</strong> ${item.packaging[lang]}</p>
      <p><strong>${lang === 'en' ? 'Compliance:' : 'Normativas:'}</strong> ${item.certifications.join(' · ')}</p>
    </div>
  </div>

  <div class="footer">
    <span>${MAJA_COMPANY.brand} · ${MAJA_COMPANY.emailPrimary}</span>
    <span>${lang === 'en' ? 'Batch ASTM Certificate of Analysis supplied with every shipment.' : 'Certificado de Análisis ASTM por lote incluido en cada embarque.'}</span>
  </div>
</body>
</html>`;

  const doc = iframe.contentWindow?.document;
  if (!doc) return;
  doc.open();
  doc.write(html);
  doc.close();

  window.setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
  }, 280);
}

export const CATALOG_PRODUCTS: CatalogPolymerItem[] = [
  // ===========================================================================
  // 1. VIRGIN POLYETHYLENE (PE) — 4 PRODUCTS
  // ===========================================================================
  {
    id: 'pe-hdpe-blow',
    slug: 'high-density-polyethylene-blow-molding',
    acronym: 'HDPE · SOPLADO',
    categoryId: 'pe',
    categorySlug: 'polyethylene-pe',
    familyGroup: 'virgin',
    name: {
      en: 'High-Density Polyethylene (Blow Molding)',
      es: 'Polietileno de Alta Densidad (Soplado)',
    },
    processTitle: {
      en: 'Extrusion & Compression Blow Molding',
      es: 'Moldeo por Soplado y Compresión',
    },
    shortSummary: {
      en: 'High-rigidity, impact-resistant HDPE copolymer with superior ESCR stress-crack protection for chemical, food, and personal care containers.',
      es: 'Copolímero HDPE de alta rigidez y resistencia al impacto y a la tensofisuración (ESCR), ideal para envases químicos, alimenticios y farmacéuticos.',
    },
    overviewParagraphs: [
      {
        en: 'Maja World Wide’s High-Density Polyethylene (Blow Molding) is engineered specifically for high-speed extrusion blow molding thanks to its exceptional balance of wall stiffness, drop-impact strength, and parison melt stability.',
        es: 'El Polietileno de Alta Densidad (Soplado) de Maja World Wide es ideal para moldeo por soplado gracias a su alta rigidez, estabilidad de vela y sobresaliente resistencia al impacto.',
      },
      {
        en: 'It delivers superior Environmental Stress Crack Resistance (ESCR), making it fully compatible with surfactants, detergents, household chemicals, and FDA food-contact packaging, with sustainable bio-attributed options compliant with ASTM D6866.',
        es: 'Cuenta con excelente resistencia a la tensofisuración ambiental (ESCR) y es totalmente compatible con productos químicos, detergentes y tensoactivos, cumpliendo normativas FDA y opciones renovables bajo ASTM D6866.',
      },
    ],
    highlightBadge: {
      en: 'High ESCR · FDA & ASTM D6866 Options',
      es: 'Alto ESCR · Grado FDA y ASTM D6866',
    },
    mfi: '0.35 g/10min',
    density: '0.955 g/cm³',
    packaging: {
      en: '25 kg Bags, 1,500 lb Gaylord Boxes & Bulk Hopper Railcar',
      es: 'Sacos de 25 kg, Cajas Gaylord (1,500 lb) y Ferrotolva a Granel',
    },
    applications: [
      {
        en: 'Rigid containers for cosmetics and pharmaceutical products',
        es: 'Contenedores rígidos para cosméticos y productos farmacéuticos',
      },
      {
        en: 'Compression-molded caps and precision closures',
        es: 'Tapas y cierres moldeados por compresión',
      },
      {
        en: 'FDA-compliant dairy, juice, and food-grade bottles',
        es: 'Envases para productos alimenticios y bebidas',
      },
      {
        en: 'Household cleaning, detergent, agrochemical, and health containers',
        es: 'Envases para productos de limpieza, tensoactivos y cuidado de la salud',
      },
    ],
    processes: [
      { en: 'Extrusion Blow Molding', es: 'Moldeo por Soplado' },
      { en: 'Compression Closure Molding', es: 'Compresión de Tapas' },
      { en: 'Jerrycan & Drum Co-Extrusion', es: 'Coextrusión de Porrones' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'ASTM D3350', 'ASTM D6866 Available'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '0.35', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.955', unit: 'g/cm³' },
      { property: { en: 'Tensile Strength at Yield', es: 'Resistencia a la Tensión (Fluencia)' }, method: 'ASTM D638', value: '29', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,350', unit: 'MPa' },
      { property: { en: 'ESCR (10% Igepal, F50)', es: 'Tensofisuración ESCR (F50)' }, method: 'ASTM D1693', value: '>120', unit: 'hrs' },
      { property: { en: 'Vicat Softening Temperature', es: 'Temperatura de Ablandamiento Vicat' }, method: 'ASTM D1525', value: '127', unit: '°C' },
    ],
    image: '/images/polymers/poly-hdpe-blow.jpg',
    similarSlugs: [
      'linear-low-density-polyethylene-lldpe',
      'low-density-polyethylene-ldpe',
      'high-density-polyethylene-hdpe',
      'polypropylene-homopolymer-mfi12-ppho',
    ],
  },
  {
    id: 'pe-lldpe',
    slug: 'linear-low-density-polyethylene-lldpe',
    acronym: 'LLDPE',
    categoryId: 'pe',
    categorySlug: 'polyethylene-pe',
    familyGroup: 'virgin',
    name: {
      en: 'Linear Low-Density Polyethylene (LLDPE)',
      es: 'Polietileno Lineal de Baja Densidad (LLDPE)',
    },
    processTitle: {
      en: 'Blown & Cast Stretch Film / Rotomolding',
      es: 'Película Stretch Soplada, Cast y Rotomoldeo',
    },
    shortSummary: {
      en: 'Flexible C4/C6/C8 linear polyethylene offering superior puncture resistance, elongation, and seal integrity for stretch and multilayer films.',
      es: 'Material flexible y tenaz con alta resistencia al rasgado y punción, ideal para película stretch, empaques flexibles y coextrusión.',
    },
    overviewParagraphs: [
      {
        en: 'Virgin Linear Low-Density Polyethylene (LLDPE) combines short-chain alpha-olefin branching (Butene, Hexene, and Octene) to deliver unmatched dart-impact strength, tensile elongation, and downgauging capability on high-output film lines.',
        es: 'El Polietileno Lineal de Baja Densidad (LLDPE) virgen ofrece una estructura molecular con ramificaciones cortas que proporciona extraordinaria elongación, resistencia al dardo y reducción de calibre en líneas de película.',
      },
      {
        en: 'Supplied across all 48 contiguous U.S. states with narrow Melt Flow tolerances to eliminate gauge bands and sustain 250%+ pallet pre-stretch performance.',
        es: 'Distribuido en los 48 estados contiguos de EE. UU. con estricta consistencia de fluidez para sostener pre-estirados superiores al 250% sin rupturas.',
      },
    ],
    highlightBadge: {
      en: 'High Puncture & Dart Impact · FDA',
      es: 'Alta Punción y Elongación · Grado FDA',
    },
    mfi: '1.0 – 2.0 g/10min',
    density: '0.918 g/cm³',
    packaging: {
      en: '25 kg Bags, SuperSacks & Bulk Hopper Railcar',
      es: 'Sacos de 25 kg, Súper Sacos y Ferrotolva',
    },
    applications: [
      { en: 'High-prestretch industrial pallet wrap', es: 'Película stretch industrial de alto pre-estirado' },
      { en: 'Multilayer food & frozen barrier lamination films', es: 'Películas multicapa para alimentos y congelados' },
      { en: 'Heavy-duty agricultural & greenhouse films', es: 'Película agrícola e invernaderos de larga duración' },
      { en: 'Industrial liners, pouches & flexible bags', es: 'Bolsas industriales, liners y empaque flexible' },
    ],
    processes: [
      { en: 'Blown Film Extrusion', es: 'Película Soplada' },
      { en: 'Cast Film Extrusion', es: 'Película Plana (Cast)' },
      { en: 'Multilayer Co-Extrusion', es: 'Coextrusión Multicapa' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'ASTM D1709', 'Kosher / Food Contact'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '1.0 / 2.0', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.918', unit: 'g/cm³' },
      { property: { en: 'Dart Drop Impact (25 µm)', es: 'Impacto al Dardo (25 µm)' }, method: 'ASTM D1709', value: '420', unit: 'g' },
      { property: { en: 'Tensile Elongation at Break', es: 'Elongación a la Ruptura' }, method: 'ASTM D882', value: '690', unit: '%' },
      { property: { en: 'Elmendorf Tear Strength', es: 'Resistencia al Rasgado Elmendorf' }, method: 'ASTM D1922', value: '380', unit: 'g' },
      { property: { en: 'Melting Point (DSC)', es: 'Punto de Fusión (DSC)' }, method: 'ASTM D3418', value: '122', unit: '°C' },
    ],
    image: '/images/polymers/poly-lldpe.jpg',
    similarSlugs: [
      'low-density-polyethylene-ldpe',
      'high-density-polyethylene-blow-molding',
      'certified-recycled-lldpe-film',
      'polypropylene-homopolymer-mfi12-ppho',
    ],
  },
  {
    id: 'pe-ldpe',
    slug: 'low-density-polyethylene-ldpe',
    acronym: 'LDPE',
    categoryId: 'pe',
    categorySlug: 'polyethylene-pe',
    familyGroup: 'virgin',
    name: {
      en: 'Low-Density Polyethylene (LDPE)',
      es: 'Polietileno de Baja Densidad (LDPE)',
    },
    processTitle: {
      en: 'Clarity Film, Shrink Hoods & High-Flow Injection',
      es: 'Película Óptica, Termoencogible e Inyección',
    },
    shortSummary: {
      en: 'High-clarity, high-melt-strength branched polyethylene engineered for shrink films, optical bags, extrusion coating, and flexible lids.',
      es: 'Polietileno altamente flexible, brillante y procesable para bolsas transparentes, película termoencogible, laminación y tapas flexibles.',
    },
    overviewParagraphs: [
      {
        en: 'Virgin Low-Density Polyethylene (LDPE) features long-chain branching produced in high-pressure tubular and autoclave reactors, providing superior bubble stability, optical gloss, low haze, and wide heat-seal windows.',
        es: 'El Polietileno de Baja Densidad (LDPE) virgen destaca por sus ramificaciones de cadena larga que brindan excelente estabilidad de burbuja, brillo óptico, baja opacidad y amplio rango de termosellado.',
      },
      {
        en: 'Available in film grades (0.25–2.5 MFI), extrusion coating grades, and high-flow injection molding grades (20+ MFI) for closures and color masterbatch compounding.',
        es: 'Disponible tanto en grados película y termoencogible (0.25–2.5 MFI) como en grados de alta fluidez para inyección de tapas y carrier de masterbatch.',
      },
    ],
    highlightBadge: {
      en: 'Optical Gloss & Superior Bubble Lock',
      es: 'Alto Brillo Óptico y Termosellado',
    },
    mfi: '0.30 – 22.0 g/10min',
    density: '0.922 g/cm³',
    packaging: {
      en: '25 kg Bags, Gaylord Boxes & Pneumatic Bulk',
      es: 'Sacos de 25 kg, Cajas Gaylord y Pipa Neumática',
    },
    applications: [
      { en: 'Shrink-bundling beverage & industrial transit hoods', es: 'Película termoencogible para bebidas y tarimas' },
      { en: 'High-clarity retail, bakery & produce bags', es: 'Bolsas de alta transparencia para panadería y alimentos' },
      { en: 'Paperboard & aluminum foil extrusion coating', es: 'Recubrimiento por extrusión en cartón y aluminio' },
      { en: 'Flexible snap-on lids, droppers & masterbatch carrier', es: 'Tapas flexibles, goteros farmacéuticos y masterbatch' },
    ],
    processes: [
      { en: 'Blown Clarity & Shrink Film', es: 'Película Soplada y Termoencogible' },
      { en: 'Extrusion Coating', es: 'Laminación por Extrusión' },
      { en: 'Injection Molding', es: 'Moldeo por Inyección' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'USP Class VI Select Grades', 'ASTM D1248'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '0.75 – 2.0', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.922', unit: 'g/cm³' },
      { property: { en: 'Optical Haze (50 µm)', es: 'Opacidad / Haze (50 µm)' }, method: 'ASTM D1003', value: '5.8', unit: '%' },
      { property: { en: 'Specular Gloss (45°)', es: 'Brillo Especular (45°)' }, method: 'ASTM D2457', value: '74', unit: 'GU' },
      { property: { en: 'Tensile Strength at Break', es: 'Resistencia a la Ruptura' }, method: 'ASTM D882', value: '24', unit: 'MPa' },
      { property: { en: 'Vicat Softening Point', es: 'Punto Ablandamiento Vicat' }, method: 'ASTM D1525', value: '95', unit: '°C' },
    ],
    image: '/images/polymers/poly-ldpe.jpg',
    similarSlugs: [
      'linear-low-density-polyethylene-lldpe',
      'high-density-polyethylene-blow-molding',
      'high-density-polyethylene-hdpe',
      'general-purpose-polystyrene-gpps',
    ],
  },
  {
    id: 'pe-hdpe-pipe-inj',
    slug: 'high-density-polyethylene-hdpe',
    acronym: 'HDPE · EXTRUSIÓN / INY',
    categoryId: 'pe',
    categorySlug: 'polyethylene-pe',
    familyGroup: 'virgin',
    name: {
      en: 'High-Density Polyethylene (Pipe & Injection HDPE)',
      es: 'Polietileno de Alta Densidad (HDPE Tubería e Inyección)',
    },
    processTitle: {
      en: 'PE4710 Pipe Extrusion, Sheet & Structural Injection',
      es: 'Extrusión de Tubería PE4710, Lámina e Inyección',
    },
    shortSummary: {
      en: 'Rigid, chemically inert high-density polyethylene engineered for municipal pressure piping, industrial pails, crates, and geomembranes.',
      es: 'Polietileno rígido y químicamente inerte para tuberías de presión, cubetas industriales, cajas agrícolas y geomembranas.',
    },
    overviewParagraphs: [
      {
        en: 'Maja World Wide supplies bimodal PE4710/PE100 pipe-extrusion HDPE alongside narrow-MWD injection molding HDPE (4–20 MFI) for structural totes, 5-gallon pails, pallets, and heavy industrial housings.',
        es: 'Maja World Wide suministra tanto HDPE bimodal PE4710/PE100 para tubería de infraestructura como grados de inyección de distribución estrecha (4–20 MFI) para cubetas de 19L, cajas logísticas y tarimas.',
      },
      {
        en: 'High crystallinity (84%) delivers outstanding tensile modulus, zero moisture absorption, and sub-zero impact durability down to -60°C.',
        es: 'Su alta cristalinidad (84%) garantiza máxima rigidez estructural, nula absorción de humedad y tenacidad al impacto hasta -60°C.',
      },
    ],
    highlightBadge: {
      en: 'PE4710 / NSF-61 & Structural Molding',
      es: 'Grado Tubería PE4710 e Inyección Pesada',
    },
    mfi: '0.08 – 8.0 g/10min',
    density: '0.959 g/cm³',
    packaging: {
      en: '90 MT Bulk Hopper Railcar, SuperSacks & 25 kg Bags',
      es: 'Ferrotolva 90 TM, Súper Sacos y Sacos de 25 kg',
    },
    applications: [
      { en: 'Municipal potable water, gas & mining pressure pipes', es: 'Tubería hidráulica potable, gas natural y minería' },
      { en: '5-gallon industrial pails, crates & structural pallets', es: 'Cubetas industriales, cajas agrícolas y tarimas' },
      { en: 'Geomembranes & chemical containment liners', es: 'Geomembranas y recubrimiento de contención' },
      { en: 'Beverage caps & heavy-wall technical moldings', es: 'Tapas para bebidas y piezas técnicas de pared gruesa' },
    ],
    processes: [
      { en: 'Pipe & Profile Extrusion', es: 'Extrusión de Tubería y Perfil' },
      { en: 'Structural Injection Molding', es: 'Inyección Estructural' },
      { en: 'Sheet & Geomembrane', es: 'Extrusión de Lámina' },
    ],
    certifications: ['ASTM D3350', 'NSF/ANSI 61', 'PPI TR-4', 'FDA 177.1520'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '0.08 (Pipe) / 7.0 (Inj)', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.959', unit: 'g/cm³' },
      { property: { en: 'Tensile Strength at Yield', es: 'Tensión en Fluencia' }, method: 'ASTM D638', value: '34', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,520', unit: 'MPa' },
      { property: { en: 'Notched Izod Impact', es: 'Impacto Izod Ranurado' }, method: 'ASTM D256', value: '310', unit: 'J/m' },
      { property: { en: 'Melting Point', es: 'Punto de Fusión' }, method: 'ASTM D3418', value: '131', unit: '°C' },
    ],
    image: '/images/polymers/poly-hdpe-pipe.jpg',
    similarSlugs: [
      'high-density-polyethylene-blow-molding',
      'certified-recycled-hdpe-pcr',
      'polypropylene-impact-copolymer',
      'linear-low-density-polyethylene-lldpe',
    ],
  },

  // ===========================================================================
  // 2. VIRGIN POLYPROPYLENE (PP) — 4 PRODUCTS
  // ===========================================================================
  {
    id: 'pp-ppho-mfi12',
    slug: 'polypropylene-homopolymer-mfi12-ppho',
    acronym: 'PPHO · MFI 12',
    categoryId: 'pp',
    categorySlug: 'polypropylene-pp',
    familyGroup: 'virgin',
    name: {
      en: 'Polypropylene Homopolymer MFI 12 (PPHO)',
      es: 'Polipropileno Homopolímero MFI 12 (PPHO)',
    },
    processTitle: {
      en: 'General Purpose & Living-Hinge Injection Molding',
      es: 'Inyección General, Tapas y Bisagra Viva',
    },
    shortSummary: {
      en: 'Versatile 12 MFI virgin homopolymer polypropylene uniting rapid multi-cavity mold fill, high surface gloss, and infinite living-hinge endurance.',
      es: 'Polipropileno homopolímero virgen MFI 12 con equilibrio ideal entre fluidez en molde multicavidad, rigidez superficial y resistencia en bisagra viva.',
    },
    overviewParagraphs: [
      {
        en: 'Polypropylene Homopolymer MFI 12 (PPHO) is the benchmark general-purpose injection molding resin across U.S. packaging, consumer goods, and medical device plants, offering 0.905 g/cm³ lightweight yield and crisp dimensional stability.',
        es: 'El Polipropileno Homopolímero MFI 12 (PPHO) es el grado líder para inyección de propósito general en empaque, consumo y sector médico, combinando bajo peso específico (0.905 g/cm³) con excelente estabilidad dimensional.',
      },
      {
        en: 'Its high isotacticity index (>98%) delivers steam-autoclave thermal resistance up to 165°C, chemical inertness, and zero stress-whitening on flip-top closures.',
        es: 'Su alto índice isotáctico (>98%) proporciona resistencia térmica hasta 165°C para esterilización, inercia química total y millones de ciclos en tapas flip-top.',
      },
    ],
    highlightBadge: {
      en: 'FDA Food Contact · >1M Hinge Cycles',
      es: 'Grado Alimenticio FDA · Bisagra Viva',
    },
    mfi: '12.0 g/10min',
    density: '0.905 g/cm³',
    packaging: {
      en: '25 kg Bags, 1,000 kg SuperSacks & Bulk Railcar',
      es: 'Sacos de 25 kg, Súper Sacos 1,000 kg y Ferrotolva',
    },
    applications: [
      { en: 'Flip-top living-hinge dispensing caps & closures', es: 'Tapas flip-top con bisagra viva y cierres' },
      { en: 'Rigid food containers, tubs & housewares', es: 'Envases rígidos para alimentos y artículos del hogar' },
      { en: 'Laboratory & medical disposable components', es: 'Componentes médicos desechables y de laboratorio' },
      { en: 'Small appliance internal brackets & housings', es: 'Soportes y piezas internas de electrodomésticos' },
    ],
    processes: [
      { en: 'Multi-Cavity Injection Molding', es: 'Inyección Multicavidad' },
      { en: 'Hot-Runner Closure Molding', es: 'Inyección por Colada Caliente' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'UL 94 HB', 'USP Class VI Available'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '12.0', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.905', unit: 'g/cm³' },
      { property: { en: 'Tensile Strength at Yield', es: 'Tensión en Fluencia' }, method: 'ASTM D638', value: '35', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,550', unit: 'MPa' },
      { property: { en: 'Heat Deflection Temp (0.45 MPa)', es: 'Temperatura Deflexión HDT' }, method: 'ASTM D648', value: '104', unit: '°C' },
      { property: { en: 'Melting Peak', es: 'Punto de Fusión' }, method: 'ASTM D3418', value: '165', unit: '°C' },
    ],
    image: '/images/polymers/poly-ppho-mfi12.jpg',
    similarSlugs: [
      'polypropylene-homopolymer-raffia-spunbond',
      'polypropylene-impact-copolymer',
      'polypropylene-random-clarified-copolymer',
      'high-density-polyethylene-blow-molding',
    ],
  },
  {
    id: 'pp-ppho-raffia-fiber',
    slug: 'polypropylene-homopolymer-raffia-spunbond',
    acronym: 'PPHO · RAFIA / FIBRA',
    categoryId: 'pp',
    categorySlug: 'polypropylene-pp',
    familyGroup: 'virgin',
    name: {
      en: 'Polypropylene Homopolymer (Raffia, Thermoform & Spunbond)',
      es: 'Polipropileno Homopolímero (Rafia, Termoformado y Fibra)',
    },
    processTitle: {
      en: 'Raffia Tape (MFI 3.5) & Spunbond Non-Woven (MFI 35)',
      es: 'Cinta Rafia (MFI 3.5), Lámina y Spunbond (MFI 35)',
    },
    shortSummary: {
      en: 'Ultra-clean virgin homopolymer PP tailored in low-MFI extrusion/raffia grades and high-MFI sub-micron filtered spunbond filament grades.',
      es: 'Homopolímero virgen de ultra limpieza disponible en grados extrusión/rafia (MFI 3.5) e hilatura continua spunbond (MFI 35).',
    },
    overviewParagraphs: [
      {
        en: 'Engineered with ultra-low gel and catalyst-residue counts, Maja World Wide’s extrusion and fiber homopolymer grades prevent tape breaks on high-draw raffia looms and eliminate spinneret pressure spikes on 4,000 m/min spunbond lines.',
        es: 'Con conteo ultrabajo de geles y residuos catalíticos, este Polipropileno Homopolímero evita rupturas en telares de rafia de alto estiramiento y mantiene presión estable en hileras spunbond de alta velocidad.',
      },
      {
        en: 'Anti-gas-fading stabilization protects whiteness across medical non-wovens, FIBC SuperSacks, Carpet backing, and hot-fill thermoformed food trays.',
        es: 'Estabilizado contra amarillamiento para no tejidos médicos, súper sacos FIBC, geotextiles, cuerdas y lámina para termoformado.',
      },
    ],
    highlightBadge: {
      en: 'Sub-Micron Clean · ISO 10993 & FDA',
      es: 'Limpieza Submicrónica · Rafia y Spunbond',
    },
    mfi: '3.2 / 35.0 g/10min',
    density: '0.905 g/cm³',
    packaging: {
      en: 'Bulk Hopper Railcar, 1,000 kg SuperSacks & 25 kg Bags',
      es: 'Ferrotolva a Granel, Súper Sacos 1,000 kg y Sacos 25 kg',
    },
    applications: [
      { en: 'Woven raffia sacks, FIBC bulk bags & strapping', es: 'Sacos tejidos de rafia, FIBC y fleje industrial' },
      { en: 'Medical surgical masks, gowns & hygiene non-wovens', es: 'No tejidos quirúrgicos médicos, batas y filtración' },
      { en: 'Geotextiles, ropes & technical monofilaments', es: 'Geotextiles, cuerdas y monofilamentos técnicos' },
      { en: 'Rigid thermoformed cups, lids & hot-fill trays', es: 'Vasos termoformados, tapas y charolas hot-fill' },
    ],
    processes: [
      { en: 'Spunbond & Multifilament Spinning', es: 'Hilatura Spunbond y Multifilamento' },
      { en: 'Slit-Film Raffia Extrusion', es: 'Extrusión de Cinta Rafia' },
      { en: 'Sheet Extrusion & Thermoforming', es: 'Extrusión de Lámina y Termoformado' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'ISO 10993', 'REACH Compliant'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '3.4 (Raffia) / 35 (Fiber)', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.905', unit: 'g/cm³' },
      { property: { en: 'Tensile Strength at Yield', es: 'Tensión en Fluencia' }, method: 'ASTM D638', value: '37', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,680', unit: 'MPa' },
      { property: { en: 'Water Carry-Over', es: 'Arrastre de Agua (Rafia)' }, method: 'Internal', value: 'Low / Bajo', unit: '—' },
      { property: { en: 'Vicat Softening Point', es: 'Punto Ablandamiento Vicat' }, method: 'ASTM D1525', value: '156', unit: '°C' },
    ],
    image: '/images/polymers/poly-ppho-raffia.jpg',
    similarSlugs: [
      'polypropylene-homopolymer-mfi12-ppho',
      'polypropylene-impact-copolymer',
      'pet-polyethylene-terephthalate-resin',
      'polypropylene-random-clarified-copolymer',
    ],
  },
  {
    id: 'pp-copo-impact',
    slug: 'polypropylene-impact-copolymer',
    acronym: 'PPCO · IMPACTO',
    categoryId: 'pp',
    categorySlug: 'polypropylene-pp',
    familyGroup: 'virgin',
    name: {
      en: 'Polypropylene Impact Copolymer (PPCO)',
      es: 'Polipropileno Copolímero de Impacto (PPCO)',
    },
    processTitle: {
      en: 'Automotive Tier-1, EV Casings & Heavy Industrial Molding',
      es: 'Inyección Automotriz Tier-1, Baterías y Uso Rudo',
    },
    shortSummary: {
      en: 'Heterophasic ethylene-propylene impact copolymer delivering extreme sub-zero drop strength without sacrificing structural stiffness.',
      es: 'Copolímero heterofásico con caucho EPR disperso que brinda máxima absorción de impacto bajo cero para autopartes, cubetas y cajas.',
    },
    overviewParagraphs: [
      {
        en: 'Maja World Wide’s Polypropylene Impact Copolymer (PPCO) integrates finely dispersed elastomeric ethylene-propylene rubber phases inside an isotactic homopolymer matrix, multiplying notched Izod impact resistance down to -30°C.',
        es: 'El Polipropileno Copolímero de Impacto de Maja World Wide integra micro-dominios elastoméricos dentro de una matriz cristalina isotáctica, multiplicando la resistencia al impacto hasta -30°C sin fractura frágil.',
      },
      {
        en: 'Positioned in Texas, Great Lakes, and Southeast hubs for JIT delivery to automotive Tier-1 molders, battery manufacturers, and industrial pail producers.',
        es: 'Disponible con entrega Just-In-Time desde nuestros hubs de EE. UU. para moldeadores automotrices Tier-1, fabricantes de acumuladores y envases industriales.',
      },
    ],
    highlightBadge: {
      en: '-30°C Sub-Zero Impact · Automotive Grade',
      es: 'Impacto -30°C · Grado Automotriz e Industrial',
    },
    mfi: '8.0 – 30.0 g/10min',
    density: '0.902 g/cm³',
    packaging: {
      en: '1,000 kg SuperSacks, Gaylords & Bulk Hopper Railcar',
      es: 'Súper Sacos 1,000 kg, Gaylord y Ferrotolva',
    },
    applications: [
      { en: 'Automotive bumper fascias, door trims & instrument panels', es: 'Fascias automotrices, paneles interiores y consolas' },
      { en: 'Automotive & EV starter/module battery casings', es: 'Cajas de baterías automotrices y módulos EV' },
      { en: 'Heavy-duty 5-gallon paint & construction pails', es: 'Cubetas industriales de uso rudo y pintura' },
      { en: 'Cold-chain freezer totes, pallets & luggage shells', es: 'Cajas para cámara fría, tarimas y contenedores' },
    ],
    processes: [
      { en: 'High-Tonnage Injection Molding', es: 'Inyección de Alto Tonelaje' },
      { en: 'Structural Foam & Gas-Assist', es: 'Inyección Estructural' },
    ],
    certifications: ['SAE J2260', 'UL 94 HB', 'FDA 21 CFR 177.1520 Select Grades'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '20.0', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.902', unit: 'g/cm³' },
      { property: { en: 'Notched Izod Impact (23°C)', es: 'Impacto Izod Ranurado (23°C)' }, method: 'ASTM D256', value: '410', unit: 'J/m' },
      { property: { en: 'Notched Izod Impact (-20°C)', es: 'Impacto Izod (-20°C)' }, method: 'ASTM D256', value: '95', unit: 'J/m' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,420', unit: 'MPa' },
      { property: { en: 'Vicat Softening Point', es: 'Punto Ablandamiento Vicat' }, method: 'ASTM D1525', value: '150', unit: '°C' },
    ],
    image: '/images/polymers/poly-pp-copo.jpg',
    similarSlugs: [
      'certified-recycled-pp-copolymer',
      'tpee-thermoplastic-polyester-elastomer',
      'abs-acrylonitrile-butadiene-styrene',
      'polypropylene-homopolymer-mfi12-ppho',
    ],
  },
  {
    id: 'pp-random-clarified',
    slug: 'polypropylene-random-clarified-copolymer',
    acronym: 'PPR · CLARIFICADO',
    categoryId: 'pp',
    categorySlug: 'polypropylene-pp',
    familyGroup: 'virgin',
    name: {
      en: 'Polypropylene Random Clarified & Thin-Wall (PPR)',
      es: 'Polipropileno Random Clarificado y Pared Delgada',
    },
    processTitle: {
      en: 'High-Clarity Thin-Wall Food & Medical Injection',
      es: 'Inyección Cristalina de Pared Delgada y Grado Médico',
    },
    shortSummary: {
      en: 'Next-generation Millad-clarified random copolymer PP combining glass-like transparency, microwave heat resistance, and 45+ MFI fast cycles.',
      es: 'Copolímero random clarificado de transparencia cristalina, apto para microondas, llenado en caliente y ciclos ultrarrápidos.',
    },
    overviewParagraphs: [
      {
        en: 'Clarified Random Copolymer Polypropylene unites optical brilliance (<7% haze at 1 mm) with 45 g/10min high melt flow, enabling sub-4-second molding cycles on thin-wall food packaging, deli cups, and medical syringe barrels.',
        es: 'El Polipropileno Random Clarificado combina transparencia óptica (<7% haze) con alta fluidez (45 g/10min), logrando ciclos menores a 4 segundos en envases de pared delgada y cilindros de jeringas médicas.',
      },
      {
        en: 'Organoleptically neutral (zero odor or taste transfer) and resistant to Both freezer storage and 110°C microwave reheating.',
        es: 'Libre de olor o sabor residual, soporta refrigeración y recalentamiento directo en microondas sin deformación.',
      },
    ],
    highlightBadge: {
      en: 'Crystal Clarity · Microwave & Medical',
      es: 'Alta Transparencia · Microondas y Médico',
    },
    mfi: '40.0 – 55.0 g/10min',
    density: '0.901 g/cm³',
    packaging: {
      en: '25 kg Bags, Octabin Gaylords & Pneumatic Bulk',
      es: 'Sacos de 25 kg, Octabines Gaylord y Pipa Neumática',
    },
    applications: [
      { en: 'Crystal-clear microwaveable food & meal-prep containers', es: 'Contenedores transparentes para alimentos y microondas' },
      { en: 'Medical syringe barrels, pill vials & diagnostic cups', es: 'Cilindros de jeringas, viales médicos y dosificadores' },
      { en: 'Cosmetic jars & transparent storage organizers', es: 'Tarros cosméticos y organizadores cristalinos' },
      { en: 'Injection stretch blow-molded (ISBM) hot-fill bottles', es: 'Botellas ISBM de llenado en caliente' },
    ],
    processes: [
      { en: 'High-Speed Thin-Wall Injection', es: 'Inyección Rápida Pared Delgada' },
      { en: 'ISBM Blow Molding', es: 'Inyección-Soplado ISBM' },
    ],
    certifications: ['FDA 21 CFR 177.1520', 'USP Class VI', 'ISO 10993'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '45.0', unit: 'g/10 min' },
      { property: { en: 'Optical Haze (1.0 mm plaque)', es: 'Haze Óptico (placa 1.0 mm)' }, method: 'ASTM D1003', value: '6.5', unit: '%' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.901', unit: 'g/cm³' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,180', unit: 'MPa' },
      { property: { en: 'Notched Izod Impact (23°C)', es: 'Impacto Izod Ranurado' }, method: 'ASTM D256', value: '68', unit: 'J/m' },
      { property: { en: 'Vicat Softening Point', es: 'Punto Ablandamiento Vicat' }, method: 'ASTM D1525', value: '138', unit: '°C' },
    ],
    image: '/images/polymers/poly-pp-clarified.jpg',
    similarSlugs: [
      'polypropylene-homopolymer-mfi12-ppho',
      'general-purpose-polystyrene-gpps',
      'pet-polyethylene-terephthalate-resin',
      'low-density-polyethylene-ldpe',
    ],
  },

  // ===========================================================================
  // 3. VIRGIN POLYSTYRENE (PS) — 2 PRODUCTS
  // ===========================================================================
  {
    id: 'ps-gpps',
    slug: 'general-purpose-polystyrene-gpps',
    acronym: 'GPPS · CRISTAL',
    categoryId: 'ps',
    categorySlug: 'polystyrene-ps',
    familyGroup: 'virgin',
    name: {
      en: 'General Purpose Crystal Polystyrene (GPPS)',
      es: 'Poliestireno Cristal Virgen (GPPS)',
    },
    processTitle: {
      en: 'Optical Injection Molding, Labware & XPS Foam Insulation',
      es: 'Inyección Óptica, Laboratorio y Aislamiento XPS',
    },
    shortSummary: {
      en: 'Water-white amorphous polystyrene with 90.2% light transmittance, high stiffness, and ±0.04% zero-shrink dimensional precision.',
      es: 'Poliestireno cristal con 90.2% de transmisión lumínica, excelente rigidez, estabilidad dimensional cero-contracción y aislamiento térmico.',
    },
    overviewParagraphs: [
      {
        en: 'General Purpose Crystal Polystyrene (GPPS) delivers glass-like 1.59 refractive index brilliance, high flexural modulus (3,150 MPa), and amorphous solidification that locks complex optical geometries without post-mold warpage.',
        es: 'El Poliestireno Cristal Virgen (GPPS) ofrece transparencia grado vidrio (índice refractivo 1.59), alto módulo de rigidez (3,150 MPa) y enfriamiento amorfo libre de contracción o alabeo.',
      },
      {
        en: 'Widely specified across the United States for diagnostic medical labware, LED light-guide panels, rigid clear packaging, and extruded polystyrene (XPS) architectural thermal insulation boards.',
        es: 'Ampliamente utilizado en material clínico y de diagnóstico, difusores ópticos LED, estuches transparentes y placas aislantes térmicas XPS para construcción.',
      },
    ],
    highlightBadge: {
      en: '90.2% Optical Clarity · ±0.04% Precision',
      es: '90.2% Claridad Óptica · Cero Contracción',
    },
    mfi: '3.0 – 14.0 g/10min',
    density: '1.045 g/cm³',
    packaging: {
      en: '25 kg Moisture-Sealed Bags, Gaylords & Bulk Railcar',
      es: 'Sacos de 25 kg, Octabines Gaylord y Ferrotolva',
    },
    applications: [
      { en: 'Petri dishes, diagnostic cuvettes & clinical labware', es: 'Cajas Petri, cubetas de diagnóstico y material médico' },
      { en: 'LED light-guide plates, lenses & prismatic diffusers', es: 'Guías de luz LED, lentes y difusores prismáticos' },
      { en: 'XPS closed-cell architectural thermal insulation foam', es: 'Placa aislante térmica XPS para construcción' },
      { en: 'Cosmetic compacts, bakery domes & crystal drinkware', es: 'Estuches cosméticos, domos alimenticios y vasos cristal' },
    ],
    processes: [
      { en: 'Precision Optical Injection', es: 'Inyección Óptica de Precisión' },
      { en: 'XPS Foam Sheet Extrusion', es: 'Extrusión Espumada XPS' },
      { en: 'Co-Extruded Gloss Cap Layer', es: 'Coextrusión Capa Brillante' },
    ],
    certifications: ['FDA 21 CFR 177.1640', 'USP Class VI', 'ASTM D4549', 'UL 94 HB'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (200°C / 5.0 kg)', es: 'Índice de Fluidez (200°C / 5.0 kg)' }, method: 'ASTM D1238', value: '3.0 – 14.0', unit: 'g/10 min' },
      { property: { en: 'Light Transmittance', es: 'Transmitancia Lumínica' }, method: 'ASTM D1003', value: '90.2', unit: '%' },
      { property: { en: 'Refractive Index', es: 'Índice de Refracción' }, method: 'ASTM D542', value: '1.59', unit: 'nD' },
      { property: { en: 'Tensile Strength', es: 'Resistencia a la Tensión' }, method: 'ASTM D638', value: '48', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '3,150', unit: 'MPa' },
      { property: { en: 'Vicat Softening Temperature', es: 'Temperatura Vicat' }, method: 'ASTM D1525', value: '104', unit: '°C' },
    ],
    image: '/images/polymers/poly-gpps.jpg',
    similarSlugs: [
      'high-impact-polystyrene-hips',
      'abs-acrylonitrile-butadiene-styrene',
      'polypropylene-random-clarified-copolymer',
      'pet-polyethylene-terephthalate-resin',
    ],
  },
  {
    id: 'ps-hips',
    slug: 'high-impact-polystyrene-hips',
    acronym: 'HIPS · ALTO IMPACTO',
    categoryId: 'ps',
    categorySlug: 'polystyrene-ps',
    familyGroup: 'virgin',
    name: {
      en: 'High-Impact Polystyrene (HIPS)',
      es: 'Poliestireno de Alto Impacto (HIPS)',
    },
    processTitle: {
      en: 'Deep-Draw Sheet Thermoforming & Appliance Enclosures',
      es: 'Termoformado Profundo, Línea Blanca e Inyección',
    },
    shortSummary: {
      en: 'Polybutadiene rubber-modified polystyrene engineered for deep-draw refrigerator liners, food service packaging, and impact housings.',
      es: 'Poliestireno reforzado con polibutadieno para interiores de refrigeradores, charolas termoformadas, envases lácteos y carcasas.',
    },
    overviewParagraphs: [
      {
        en: 'High-Impact Polystyrene (HIPS) grafts polybutadiene elastomer particles into a rigid polystyrene matrix, delivering exceptional deep-draw thermoforming uniformity, punch/trim cleanliness, and cyclopentane ESCR resistance.',
        es: 'El Poliestireno de Alto Impacto (HIPS) incorpora dominios de caucho polibutadieno injertado que proporcionan extraordinaria tenacidad, uniformidad de pared en termoformado profundo y facilidad de troquelado.',
      },
      {
        en: 'Supplied in extrusion/thermoforming grades (3–4 MFI) and high-gloss injection molding grades (8–12 MFI) across U.S. appliance and packaging plants.',
        es: 'Disponible en grados extrusión/termoformado (3–4 MFI) e inyección de alto brillo (8–12 MFI) con entrega inmediata en EE. UU.',
      },
    ],
    highlightBadge: {
      en: 'Deep-Draw Thermoform · Cyclopentane ESCR',
      es: 'Termoformado Profundo y Línea Blanca',
    },
    mfi: '3.5 – 8.5 g/10min',
    density: '1.045 g/cm³',
    packaging: {
      en: 'Bulk Hopper Railcar, Gaylord Boxes & 25 kg Bags',
      es: 'Ferrotolva a Granel, Cajas Gaylord y Sacos 25 kg',
    },
    applications: [
      { en: 'Refrigerator & freezer inner door/cabinet liners', es: 'Interiores y contrapuertas de refrigeradores' },
      { en: 'Yogurt multipacks, dairy cups & food-service lids', es: 'Vasos lácteos, tapas alimenticias y charolas' },
      { en: 'Point-of-sale displays, signage & printable sheet', es: 'Displays publicitarios, señalización y lámina impresa' },
      { en: 'Consumer electronics & small appliance housings', es: 'Carcasas de electrónica y electrodomésticos' },
    ],
    processes: [
      { en: 'Sheet Extrusion & Thermoforming', es: 'Extrusión de Lámina y Termoformado' },
      { en: 'Injection Molding', es: 'Moldeo por Inyección' },
    ],
    certifications: ['FDA 21 CFR 177.1640', 'UL 94 HB', 'RoHS / REACH'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (200°C / 5.0 kg)', es: 'Índice de Fluidez (200°C / 5.0 kg)' }, method: 'ASTM D1238', value: '3.5 (Sheet) / 8.5 (Inj)', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '1.045', unit: 'g/cm³' },
      { property: { en: 'Notched Izod Impact', es: 'Impacto Izod Ranurado' }, method: 'ASTM D256', value: '115', unit: 'J/m' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '2,050', unit: 'MPa' },
      { property: { en: 'Elongation at Break', es: 'Elongación a la Ruptura' }, method: 'ASTM D638', value: '50', unit: '%' },
      { property: { en: 'Vicat Softening Temperature', es: 'Temperatura Vicat' }, method: 'ASTM D1525', value: '99', unit: '°C' },
    ],
    image: '/images/polymers/poly-hips.jpg',
    similarSlugs: [
      'general-purpose-polystyrene-gpps',
      'abs-acrylonitrile-butadiene-styrene',
      'polypropylene-impact-copolymer',
      'tpee-thermoplastic-polyester-elastomer',
    ],
  },

  // ===========================================================================
  // 4. ENGINEERING & SPECIALTY POLYMERS (TPEE, ABS, PET) — 3 PRODUCTS
  // ===========================================================================
  {
    id: 'eng-tpee',
    slug: 'tpee-thermoplastic-polyester-elastomer',
    acronym: 'TPEE · 40D–72D',
    categoryId: 'tpee',
    categorySlug: 'engineering-tpee-abs',
    familyGroup: 'engineering',
    name: {
      en: 'TPEE Thermoplastic Polyester Elastomer',
      es: 'Elastómero Termoplástico de Poliéster (TPEE)',
    },
    processTitle: {
      en: 'Dynamic Automotive Boots, Hydraulics & Robotic Cables',
      es: 'Guardapolvos CVJ, Líneas Hidráulicas y Robótica',
    },
    shortSummary: {
      en: 'Block copolymer elastomer combining vulcanized-rubber flex fatigue (>5M cycles) from -40°C to +148°C with rapid thermoplastic molding.',
      es: 'Copolímero en bloque que une la resistencia a la fatiga del caucho (-40°C a +148°C) con ciclos rápidos de inyección y extrusión.',
    },
    overviewParagraphs: [
      {
        en: 'Thermoplastic Polyester Elastomer (TPEE) pairs crystalline PBT hard segments with flexible polyether soft blocks, delivering spring-steel elastic recovery, tear strength, and resistance to oils, greases, and fuels.',
        es: 'El Elastómero Termoplástico de Poliéster (TPEE) combina bloques cristalinos de PBT con segmentos flexibles de poliéter, ofreciendo memoria elástica superior y resistencia total a aceites, grasas e hidrocarburos.',
      },
      {
        en: 'Supplied in moisture-sealed 25 kg aluminum-lined bags across Shore 40D, 55D, and 72D hardness grades.',
        es: 'Entregado en sacos laminados de aluminio de 25 kg sellados contra humedad en durezas Shore 40D, 55D y 72D.',
      },
    ],
    highlightBadge: {
      en: '-40°C to +148°C · Shore 40D–72D',
      es: 'Ventana -40°C a +148°C · Shore 40D–72D',
    },
    mfi: '10.0 – 18.0 g/10min',
    density: '1.19 g/cm³',
    packaging: {
      en: '25 kg Foil Moisture-Barrier Bags & Sealed Octabins',
      es: 'Sacos Barrera Humedad Aluminio 25 kg y Octabines',
    },
    applications: [
      { en: 'Automotive CVJ drive-shaft boots & air-intake ducts', es: 'Guardapolvos automotrices CVJ y ductos de aire' },
      { en: 'High-pressure hydraulic hoses & pneumatic tubing', es: 'Mangueras hidráulicas de alta presión y neumáticas' },
      { en: 'Robotic drag-chain umbilicals & optical fiber jackets', es: 'Cables robóticos de flexión continua y fibra óptica' },
      { en: 'Railway shock pads, silent gears & recoil springs', es: 'Pads ferroviarios, engranajes silenciosos y resortes' },
    ],
    processes: [
      { en: 'Injection Molding', es: 'Moldeo por Inyección' },
      { en: 'Exchange / Press-Blow Molding', es: 'Soplado Técnico de Fuelles' },
      { en: 'Wire, Tube & Cable Extrusion', es: 'Extrusión de Cable y Tubo' },
    ],
    certifications: ['SAE J2260', 'IATF-Aligned Lot CoA', 'RoHS / REACH', 'UL 94 HB'],
    technicalSheet: [
      { property: { en: 'Hardness (Shore D)', es: 'Dureza (Shore D)' }, method: 'ASTM D2240', value: '40D / 55D / 72D', unit: 'Shore D' },
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '12.0 (55D)', unit: 'g/10 min' },
      { property: { en: 'Tensile Strength at Break', es: 'Resistencia a la Ruptura' }, method: 'ASTM D638', value: '44 – 49', unit: 'MPa' },
      { property: { en: 'Elongation at Break', es: 'Elongación a la Ruptura' }, method: 'ASTM D638', value: '550', unit: '%' },
      { property: { en: 'Charpy Notched Impact (-40°C)', es: 'Impacto Charpy (-40°C)' }, method: 'ISO 179', value: 'No Break', unit: '—' },
      { property: { en: 'Melting Point (DSC)', es: 'Punto de Fusión (DSC)' }, method: 'ASTM D3418', value: '203', unit: '°C' },
    ],
    image: '/images/polymers/poly-tpee.jpg',
    similarSlugs: [
      'abs-acrylonitrile-butadiene-styrene',
      'polypropylene-impact-copolymer',
      'pet-polyethylene-terephthalate-resin',
      'high-impact-polystyrene-hips',
    ],
  },
  {
    id: 'eng-abs',
    slug: 'abs-acrylonitrile-butadiene-styrene',
    acronym: 'ABS · INGENIERÍA',
    categoryId: 'tpee',
    categorySlug: 'engineering-tpee-abs',
    familyGroup: 'engineering',
    name: {
      en: 'ABS (Acrylonitrile Butadiene Styrene)',
      es: 'Polímero de Ingeniería ABS (Acrilonitrilo Butadieno Estireno)',
    },
    processTitle: {
      en: 'High-Gloss Enclosures, Automotive Trim & Electroplating',
      es: 'Carcasas Alto Brillo, Interiores Automotrices y Cromado',
    },
    shortSummary: {
      en: 'High-impact engineering terpolymer uniting styrene mirror gloss, acrylonitrile chemical rigidity, and butadiene impact toughness.',
      es: 'Terpolímero de ingeniería que fusiona acabado espejo, rigidez estructural y resistencia superior al impacto para electrónica y automotriz.',
    },
    overviewParagraphs: [
      {
        en: 'Maja World Wide’s virgin ABS terpolymer balances acrylonitrile chemical/thermal resistance, butadiene low-temperature impact absorption, and styrene processability with >94 GU mirror surface finish.',
        es: 'El polímero ABS virgen de Maja World Wide equilibra la resistencia química y térmica del acrilonitrilo, la absorción de impacto del butadieno y el acabado superficial espejo del estireno.',
      },
      {
        en: 'Ideal for precision consumer electronics, power-tool housings, EV interior trim, and chrome-electroplated automotive grilles.',
        es: 'Ideal para carcasas electrónicas de micro-tolerancia, herramientas eléctricas, consolas interiores automotrices y piezas cromadas.',
      },
    ],
    highlightBadge: {
      en: 'Mirror Gloss >94 GU · High Impact',
      es: 'Acabado Espejo · Alta Tenacidad',
    },
    mfi: '19.0 g/10min (220°C/10kg)',
    density: '1.05 g/cm³',
    packaging: {
      en: '25 kg Bags, 1,000 kg SuperSacks & Gaylord Boxes',
      es: 'Sacos de 25 kg, Súper Sacos 1,000 kg y Gaylord',
    },
    applications: [
      { en: 'Consumer electronics, routers & smart-home enclosures', es: 'Carcasas electrónicas, cómputo y línea blanca' },
      { en: 'Automotive interior consoles, pillars & plated emblems', es: 'Consolas automotrices, pilares y emblemas cromados' },
      { en: 'Power-tool housings, helmets & protective gear', es: 'Herramientas eléctricas, cascos y equipo protector' },
      { en: 'Medical equipment housings & diagnostic carts', es: 'Carcasas de equipos médicos y carros clínicos' },
    ],
    processes: [
      { en: 'Precision Injection Molding', es: 'Inyección de Precisión' },
      { en: 'Sheet Extrusion & Vacuum Forming', es: 'Extrusión y Termoformado' },
    ],
    certifications: ['UL 94 HB / V-0 Grades', 'RoHS', 'REACH', 'ISO 9001'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (220°C / 10 kg)', es: 'Índice de Fluidez (220°C / 10 kg)' }, method: 'ASTM D1238', value: '19.0', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '1.05', unit: 'g/cm³' },
      { property: { en: 'Notched Izod Impact', es: 'Impacto Izod Ranurado' }, method: 'ASTM D256', value: '260', unit: 'J/m' },
      { property: { en: 'Tensile Strength at Yield', es: 'Tensión en Fluencia' }, method: 'ASTM D638', value: '46', unit: 'MPa' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '2,450', unit: 'MPa' },
      { property: { en: 'Vicat Softening Point', es: 'Punto Ablandamiento Vicat' }, method: 'ASTM D1525', value: '103', unit: '°C' },
    ],
    image: '/images/polymers/poly-abs.jpg',
    similarSlugs: [
      'tpee-thermoplastic-polyester-elastomer',
      'high-impact-polystyrene-hips',
      'polypropylene-impact-copolymer',
      'general-purpose-polystyrene-gpps',
    ],
  },
  {
    id: 'eng-pet',
    slug: 'pet-polyethylene-terephthalate-resin',
    acronym: 'PET · IV 0.80–0.84',
    categoryId: 'tpee',
    categorySlug: 'engineering-tpee-abs',
    familyGroup: 'engineering',
    name: {
      en: 'PET (Polyethylene Terephthalate) Bottle & Sheet Grade',
      es: 'Resina PET (Tereftalato de Polietileno) Grado Botella y Lámina',
    },
    processTitle: {
      en: 'ISBM Beverage Preforms, APET Thermoform & Technical Fiber',
      es: 'Preformas ISBM, Lámina APET y Fibra Técnica',
    },
    shortSummary: {
      en: 'Crystal-clear, CO₂-barrier polyester resin with ultra-low acetaldehyde (<1 ppm) for beverage bottles, APET clamshells, and strapping.',
      es: 'Poliéster cristalino con alta barrera a gases y acetaldehído <1 ppm para preformas de bebidas, domos APET y fleje.',
    },
    overviewParagraphs: [
      {
        en: 'Bottle- and sheet-grade Polyethylene Terephthalate (PET) with controlled Intrinsic Viscosity (IV 0.80 ± 0.02 dL/g for water/food and 0.84 dL/g for CSD carbonated beverages) delivers glass-like sparkle, shatter resistance, and gas-barrier retention.',
        es: 'El Tereftalato de Polietileno (PET) con viscosidad intrínseca controlada (IV 0.80 y 0.84 dL/g) ofrece brillo cristalino, alta resistencia mecánica a la presión interna y barrera superior al CO₂ y oxígeno.',
      },
      {
        en: 'Ultra-low acetaldehyde (<1.0 ppm) preserves pure taste in spring water, juices, edible oils, and FDA food clamshells.',
        es: 'Su contenido de acetaldehído menor a 1.0 ppm preserva intacto el sabor en agua purificada, bebidas carbonatadas, aceites y empaques APET.',
      },
    ],
    highlightBadge: {
      en: 'AA < 1.0 ppm · FDA Direct Food & Beverage',
      es: 'AA < 1.0 ppm · Grado Botella y Alimentos FDA',
    },
    mfi: 'IV 0.80 – 0.84 dL/g',
    density: '1.39 g/cm³',
    packaging: {
      en: '1,100 kg SuperSacks & Bulk Hopper Railcar',
      es: 'Súper Sacos de 1,100 kg y Ferrotolva a Granel',
    },
    applications: [
      { en: 'Purified water, CSD soft drink & juice preforms/bottles', es: 'Preformas y botellas para agua, refrescos y jugos' },
      { en: 'APET crystal thermoformed fruit & bakery clamshells', es: 'Domos y charolas cristalinas APET para alimentos' },
      { en: 'Edible oil, condiment & personal-care wide-mouth jars', es: 'Envases para aceites comestibles, salsas y cosmética' },
      { en: 'High-tenacity polyester strapping & technical staple fiber', es: 'Fleje poliéster de alta tenacidad y fibra técnica' },
    ],
    processes: [
      { en: 'ISBM Preform & Stretch Blow', es: 'Inyección-Estirado-Soplado (ISBM)' },
      { en: 'APET Sheet Extrusion', es: 'Extrusión de Lámina APET' },
    ],
    certifications: ['FDA 21 CFR 177.1630', 'EU 10/2011', '100% Recyclable Code #1'],
    technicalSheet: [
      { property: { en: 'Intrinsic Viscosity (IV)', es: 'Viscosidad Intrínseca (IV)' }, method: 'ASTM D4603', value: '0.80 / 0.84', unit: 'dL/g' },
      { property: { en: 'Acetaldehyde Content', es: 'Contenido de Acetaldehído (AA)' }, method: 'ASTM F2013', value: '< 1.0', unit: 'ppm' },
      { property: { en: 'Crystalline Density', es: 'Densidad Cristalina' }, method: 'ASTM D792', value: '1.39', unit: 'g/cm³' },
      { property: { en: 'Melting Peak (DSC)', es: 'Punto de Fusión (DSC)' }, method: 'ASTM D3418', value: '248', unit: '°C' },
      { property: { en: 'Color b* Value', es: 'Color b* (Blancura)' }, method: 'HunterLab', value: '-1.5 ± 1.0', unit: '—' },
      { property: { en: 'Moisture Content (Max)', es: 'Humedad de Salida' }, method: 'Karl Fischer', value: '< 0.25', unit: '%' },
    ],
    image: '/images/polymers/poly-pet.jpg',
    similarSlugs: [
      'polypropylene-random-clarified-copolymer',
      'high-density-polyethylene-blow-molding',
      'general-purpose-polystyrene-gpps',
      'certified-recycled-hdpe-pcr',
    ],
  },

  // ===========================================================================
  // 5. CERTIFIED RECYCLED POLYMERS (PCR / PIR) — 3 PRODUCTS
  // ===========================================================================
  {
    id: 'rec-rhdpe',
    slug: 'certified-recycled-hdpe-pcr',
    acronym: 'rHDPE · PCR / PIR',
    categoryId: 'recycled',
    categorySlug: 'certified-recycled-pcr-pir',
    familyGroup: 'recycled',
    name: {
      en: 'Certified Recycled HDPE (Natural & Black rHDPE)',
      es: 'Polietileno de Alta Densidad Reciclado Certificado (rHDPE)',
    },
    processTitle: {
      en: 'PCR Bottle Blow Molding, Corrugated Pipe & Pallets',
      es: 'Soplado de Envases PCR, Tubería Corrugada y Tarimas',
    },
    shortSummary: {
      en: 'NIR-sorted, hot-caustic washed, and 90µm laser-filtered rHDPE pellets cutting CO₂e emissions by 68% at full virgin line speed.',
      es: 'Pellets rHDPE clasificados por NIR, lavados en caliente y filtrados por láser (90µm) que reducen 68% la huella de carbono.',
    },
    overviewParagraphs: [
      {
        en: 'Maja World Wide’s Certified Recycled HDPE (rHDPE) eliminates the viscosity swings and odor issues of conventional regrind through hyperspectral NIR sorting, 85°C caustic friction washing, vacuum deodorization, and 90 µm continuous laser melt filtration.',
        es: 'El rHDPE Certificado de Maja World Wide supera las variaciones del reciclado convencional mediante clasificación óptica NIR, lavado cáustico a 85°C, desodorización al vacío y filtración láser continua de 90 µm.',
      },
      {
        en: 'Available in Natural PCR blow-molding pellets for personal care/detergent mandates (CA SB-54, WA, NJ) and carbon-stabilized black pipe/pallet grades.',
        es: 'Disponible en grado Natural PCR para botellas de cuidado personal y detergentes con mandato ESG, así como en grado negro estructural para tubería pluvial y tarimas.',
      },
    ],
    highlightBadge: {
      en: '-68% CO₂e · 90µm Laser Filtered PCR',
      es: '-68% CO₂e · Filtración Láser 90µm',
    },
    mfi: '0.45 g/10min (±0.08)',
    density: '0.954 g/cm³',
    packaging: {
      en: '1,500 lb Gaylord Boxes, SuperSacks & Bulk Silo',
      es: 'Cajas Gaylord (1,500 lb), Súper Sacos y Granel',
    },
    applications: [
      { en: 'PCR personal care, shampoo & household detergent bottles', es: 'Envases PCR de cuidado personal, shampoo y detergentes' },
      { en: 'Corrugated storm-water drainage & telecom conduits', es: 'Tubería corrugada pluvial y ductos eléctricos' },
      { en: 'Heavy-duty export & warehouse plastic pallets', es: 'Tarimas plásticas industriales y cajas de retorno' },
      { en: 'Trash carts, agricultural bins & construction profiles', es: 'Contenedores urbanos, cajas agrícolas y perfiles' },
    ],
    processes: [
      { en: 'Extrusion Blow Molding (25–100% PCR)', es: 'Moldeo por Soplado (25–100% PCR)' },
      { en: 'Corrugated Pipe Extrusion', es: 'Extrusión de Tubería Corrugada' },
      { en: 'Structural Injection', es: 'Inyección Estructural' },
    ],
    certifications: ['SCS / APR Aligned', 'ISO 14021', 'CA SB-54 Ready', 'Batch ASTM CoA'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '0.45 ± 0.08', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.954', unit: 'g/cm³' },
      { property: { en: 'Melt Filtration Screen', es: 'Malla de Filtración Láser' }, method: 'Laser Continuous', value: '90', unit: 'µm' },
      { property: { en: 'Tensile Strength at Yield', es: 'Tensión en Fluencia' }, method: 'ASTM D638', value: '28', unit: 'MPa' },
      { property: { en: 'Oxidative Induction Time (200°C)', es: 'Estabilidad Oxidativa OIT' }, method: 'ASTM D3895', value: '> 25', unit: 'min' },
      { property: { en: 'Verified Carbon Footprint Delta', es: 'Reducción Huella de Carbono' }, method: 'ISO 14040 LCA', value: '-68', unit: '% CO₂e' },
    ],
    image: '/images/polymers/poly-rhdpe.jpg',
    similarSlugs: [
      'high-density-polyethylene-blow-molding',
      'certified-recycled-pp-copolymer',
      'certified-recycled-lldpe-film',
      'high-density-polyethylene-hdpe',
    ],
  },
  {
    id: 'rec-rpp',
    slug: 'certified-recycled-pp-copolymer',
    acronym: 'rPP · IMPACTO',
    categoryId: 'recycled',
    categorySlug: 'certified-recycled-pcr-pir',
    familyGroup: 'recycled',
    name: {
      en: 'Certified Recycled Polypropylene (rPP Impact Pellet)',
      es: 'Polipropileno Reciclado Certificado (rPP de Impacto)',
    },
    processTitle: {
      en: 'Automotive ESG Molding, Crates, Pails & Closures',
      es: 'Inyección Automotriz ESG, Cajas, Cubetas y Tapas',
    },
    shortSummary: {
      en: 'Elastomer-stabilized circular rPP copolymer engineered for non-cosmetic automotive components, industrial pails, and retail closures.',
      es: 'Copolímero circular rPP estabilizado al impacto para componentes automotrices, cubetas industriales, tarimas y tapas.',
    },
    overviewParagraphs: [
      {
        en: 'Re-compounded from audited U.S. post-industrial and post-consumer polypropylene streams with impact modifiers and thermal antioxidants, Maja’s rPP delivers reliable 16 MFI cavity fill and high Izod toughness.',
        es: 'Re-formulado a partir de corrientes auditadas en EE. UU. con modificadores de impacto y antioxidantes térmicos, el rPP de Maja asegura fluidez constante de 16 MFI y alta tenacidad.',
      },
      {
        en: 'Helps automotive Tier-1 suppliers and industrial packaging converters meet 30–50% recycled content OEM targets immediately.',
        es: 'Permite a proveedores automotrices Tier-1 y fabricantes de envases cumplir de inmediato metas OEM del 30% al 50% de contenido reciclado.',
      },
    ],
    highlightBadge: {
      en: 'OEM ESG Ready · Impact Stabilized',
      es: 'Cumplimiento OEM ESG · Alto Impacto',
    },
    mfi: '16.0 g/10min',
    density: '0.912 g/cm³',
    packaging: {
      en: '1,000 kg SuperSacks & 1,500 lb Gaylord Boxes',
      es: 'Súper Sacos 1,000 kg y Cajas Gaylord',
    },
    applications: [
      { en: 'Automotive wheel-arch liners, underbody shields & trays', es: 'Tolvas automotrices, escudos inferiores y charolas' },
      { en: 'Industrial paint pails, totes & returnable crates', es: 'Cubetas industriales, cajas logísticas y contenedores' },
      { en: 'Horticultural pots, nursery trays & landscape edging', es: 'Macetas, charolas agrícolas y mobiliario exterior' },
      { en: 'Non-food household caps, hangers & utility housings', es: 'Tapas de limpieza, ganchos y carcasas utilitarias' },
    ],
    processes: [
      { en: 'Injection Molding', es: 'Moldeo por Inyección' },
      { en: 'Profile & Sheet Extrusion', es: 'Extrusión de Perfil y Lámina' },
    ],
    certifications: ['ISO 14021', 'Batch ASTM CoA', 'RoHS Compliant'],
    technicalSheet: [
      { property: { en: 'Melt Flow Rate (230°C / 2.16 kg)', es: 'Índice de Fluidez (230°C / 2.16 kg)' }, method: 'ASTM D1238', value: '16.0 ± 1.5', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.912', unit: 'g/cm³' },
      { property: { en: 'Notched Izod Impact (23°C)', es: 'Impacto Izod Ranurado' }, method: 'ASTM D256', value: '340', unit: 'J/m' },
      { property: { en: 'Flexural Modulus', es: 'Módulo de Flexión' }, method: 'ASTM D790', value: '1,340', unit: 'MPa' },
      { property: { en: 'Ash Content', es: 'Contenido de Cenizas' }, method: 'ASTM D5630', value: '< 1.2', unit: '%' },
      { property: { en: 'Melt Filtration', es: 'Filtración en Fundido' }, method: 'Laser Screen', value: '110', unit: 'µm' },
    ],
    image: '/images/polymers/poly-rpp.jpg',
    similarSlugs: [
      'polypropylene-impact-copolymer',
      'certified-recycled-hdpe-pcr',
      'certified-recycled-lldpe-film',
      'polypropylene-homopolymer-mfi12-ppho',
    ],
  },
  {
    id: 'rec-rlldpe',
    slug: 'certified-recycled-lldpe-film',
    acronym: 'rLLDPE · PELÍCULA',
    categoryId: 'recycled',
    categorySlug: 'certified-recycled-pcr-pir',
    familyGroup: 'recycled',
    name: {
      en: 'Certified Recycled LLDPE / LDPE Film Pellet',
      es: 'Polietileno Lineal Reciclado Certificado Grado Película (rLLDPE)',
    },
    processTitle: {
      en: 'Blown Film, E-Commerce Mailers, Liners & Shrink Shrouds',
      es: 'Película Soplada, Sobres E-Commerce, Bolsas y Empaque',
    },
    shortSummary: {
      en: 'Translucent, sub-110µm melt-filtered circular LLDPE/LDPE pellets engineered for blown film extrusion without bubble breaks.',
      es: 'Pellet circular translúcido filtrado a menos de 110 µm diseñado para correr en extrusión de película soplada con burbuja estable.',
    },
    overviewParagraphs: [
      {
        en: 'Sourced from clean commercial distribution stretch wrap and post-industrial film trim, Maja World Wide’s rLLDPE pellet is twin-screw degassed and sub-110 µm filtered to run smoothly in monolayer and 3/5-layer core film structures.',
        es: 'Obtenido de película limpia post-industrial y comercial auditada en EE. UU., nuestro pellet rLLDPE es desgasificado en doble husillo y filtrado bajo 110 µm para integrarse en películas monocapa o capa central coextruida.',
      },
      {
        en: 'Delivers immediate ESG compliance for e-commerce poly mailers, heavy-duty can liners, construction vapor barriers, and transit shrink wrap.',
        es: 'Ideal para cumplir metas de sustentabilidad en sobres de comercio electrónico, bolsas de uso pesado, barreras de vapor para construcción y empaque secundario.',
      },
    ],
    highlightBadge: {
      en: 'Film-Grade Filtered · Natural Translucent',
      es: 'Grado Película · Translúcido Natural',
    },
    mfi: '1.2 g/10min',
    density: '0.922 g/cm³',
    packaging: {
      en: '1,500 lb Gaylord Boxes & 1,000 kg SuperSacks',
      es: 'Cajas Gaylord (1,500 lb) y Súper Sacos 1,000 kg',
    },
    applications: [
      { en: 'E-commerce poly mailers & retail shopping bags', es: 'Sobres e-commerce y bolsas comerciales con sello PCR' },
      { en: 'Core layer in 3-layer & 5-layer stretch/collate films', es: 'Capa central en coextrusión de 3 y 5 capas' },
      { en: 'Heavy-duty institutional & industrial trash liners', es: 'Bolsas institucionales e industriales de alta resistencia' },
      { en: 'Construction vapor barriers & protective sheeting', es: 'Barreras de vapor para construcción y cubiertas' },
    ],
    processes: [
      { en: 'Blown Film Extrusion', es: 'Extrusión de Película Soplada' },
      { en: 'Multilayer Co-Extrusion Core', es: 'Coextrusión Capa Media' },
    ],
    certifications: ['APR / SCS Aligned', 'ISO 14021', 'Batch ASTM CoA'],
    technicalSheet: [
      { property: { en: 'Melt Flow Index (190°C / 2.16 kg)', es: 'Índice de Fluidez (190°C / 2.16 kg)' }, method: 'ASTM D1238', value: '1.2 ± 0.2', unit: 'g/10 min' },
      { property: { en: 'Density', es: 'Densidad' }, method: 'ASTM D792', value: '0.922', unit: 'g/cm³' },
      { property: { en: 'Tensile Elongation at Break', es: 'Elongación a la Ruptura' }, method: 'ASTM D882', value: '560', unit: '%' },
      { property: { en: 'Melt Filtration', es: 'Filtración Continua' }, method: 'Laser Filter', value: '110', unit: 'µm' },
      { property: { en: 'Moisture Content', es: 'Humedad Máxima' }, method: 'ASTM D6980', value: '< 0.08', unit: '%' },
      { property: { en: 'Carbon Footprint Reduction', es: 'Reducción de Carbono' }, method: 'LCA Benchmark', value: '-65', unit: '% CO₂e' },
    ],
    image: '/images/polymers/poly-rlldpe.jpg',
    similarSlugs: [
      'linear-low-density-polyethylene-lldpe',
      'low-density-polyethylene-ldpe',
      'certified-recycled-hdpe-pcr',
      'certified-recycled-pp-copolymer',
    ],
  },
];

export function getCatalogProductBySlug(slug: string): CatalogPolymerItem | null {
  const clean = slug.trim().toLowerCase();
  return CATALOG_PRODUCTS.find((p) => p.slug === clean || p.id === clean) ?? null;
}

export function getCatalogProductsByCategory(
  categoryId: PolymerProductDetail['id']
): CatalogPolymerItem[] {
  return CATALOG_PRODUCTS.filter((p) => p.categoryId === categoryId);
}
