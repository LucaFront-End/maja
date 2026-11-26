export type Lang = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface PolymerCategory {
  id: string;
  slug: string;
  code: string;
  formula: string;
  name: LocalizedText;
  shortName: string;
  gradeTag: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  mfi: string;
  density: string;
  tensileMPa: number;
  thermalC: number;
  crystallinityPct: number;
  esgDelta: string;
  purity: string;
  accentHex: string;
  certifications: string[];
  subProducts: {
    sku: string;
    name: string;
    application: LocalizedText;
  }[];
  topology: 'linear' | 'isotactic' | 'aromatic' | 'elastomer' | 'circular';
}

export interface MarketInstrument {
  id: string;
  symbol: string;
  tradingViewSymbol: string;
  name: LocalizedText;
  exchange: string;
  quotePrefix: string;
  quoteUnit: string;
  decimals: number;
  basePrice: number;
  mtEquivalentLabel?: string;
  changePct: number;
  history: {
    '1W': number[];
    '1M': number[];
    '3M': number[];
    '1Y': number[];
  };
  polymerCategoryId: string;
}

export interface USCityHub {
  id: string;
  city: string;
  state: string;
  isHQ?: boolean;
  zoneId: string;
  lon: number;
  lat: number;
  coordsLabel: string;
  transitHours: string;
  nearestHub: string;
  topResins: string[];
  monthlyAllocationMT: string;
  slug: string;
}

export interface USSupplyZone {
  id: string;
  code: string;
  name: LocalizedText;
  leadTime: LocalizedText;
  logisticsMode: LocalizedText;
  summary: LocalizedText;
  statesCovered: string[];
  stateFips: string[];
  cities: USCityHub[];
}

export interface IndustrySector {
  id: string;
  slug: string;
  name: LocalizedText;
  eyebrow: LocalizedText;
  headline: LocalizedText;
  supplyMethod: LocalizedText;
  resins: string[];
  certifications: string[];
  metricLabel: LocalizedText;
  metricValue: string;
  image: string;
  visualType: 'packaging' | 'automotive' | 'construction' | 'electronics' | 'textiles';
}

export interface CircularStage {
  step: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  metric: string;
  metricLabel: LocalizedText;
  image: string;
}

export interface BlogArticle {
  id: string;
  tag: LocalizedText;
  readTime: string;
  date: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
}

export interface ExpressPolymerSKU {
  id: string;
  sku: string;
  title: string;
  category: string;
  grade: 'Virgin' | 'Recycled' | 'Specialty';
  mfi: string;
  packaging: LocalizedText;
  pricePerMT: number;
  originHub: string;
  inStockMT: number;
}

export const MAJA_COMPANY = {
  brand: 'MAJA WORLD WIDE',
  address: '2001 Timberloch PL. The Woodlands, TX 77380',
  office: 'Office #: 5121',
  phonePrimary: '+1 (346) 525-8360',
  phoneSecondary: '+1 (346) 525-8599',
  emailPrimary: 'info@majaworldwide.com',
  emailSecondary: 'majaworldwide@outlook.com',
  stats: {
    years: '20+',
    monthlyTons: '3,000+',
    branches: '15+',
    clients: '500+',
  },
};

export const POLYMER_CATEGORIES: PolymerCategory[] = [
  {
    id: 'pe',
    slug: 'polyethylene-pe',
    code: '01 / PE',
    formula: '(C₂H₄)ₙ',
    name: {
      en: 'Polyethylene (HDPE • LDPE • LLDPE)',
      es: 'Polietileno (HDPE • LDPE • LLDPE)',
    },
    shortName: 'Polyethylene (PE)',
    gradeTag: {
      en: 'Virgin & Certified Blow / Film / Extrusion',
      es: 'Virgen y Certificado Soplado / Película / Extrusión',
    },
    headline: {
      en: 'Orthorhombic crystalline density to high-clarity film.',
      es: 'Densidad cristalina ortorrómbica hasta película de ultra claridad.',
    },
    description: {
      en: 'High-purity Virgin HDPE, LDPE, and C6/C8 LLDPE engineered for bimodal PE100 pressure piping, blow-molded chemical drums, high-speed stretch films, and FDA closures across U.S. plants.',
      es: 'HDPE, LDPE y LLDPE C6/C8 virgen de alta pureza diseñado para tubería bimodal PE100, tambores químicos por soplado, película stretch de alta velocidad y tapas FDA en plantas de EE. UU.',
    },
    mfi: '0.25 – 22.0 g/10min',
    density: '0.918 – 0.965 g/cm³',
    tensileMPa: 32,
    thermalC: 130,
    crystallinityPct: 84,
    esgDelta: '100% Monomaterial Recyclable',
    purity: '99.98%',
    accentHex: '#7AD626',
    certifications: ['FDA 21 CFR 177.1520', 'ASTM D3350', 'NSF/ANSI 61'],
    subProducts: [
      {
        sku: 'MWW-HDPE-BM55',
        name: 'HDPE Blow Molding HMW',
        application: { en: 'Industrial drums, chemical containers & bottles', es: 'Tambores industriales, envases químicos y botellas' },
      },
      {
        sku: 'MWW-LLDPE-C6',
        name: 'LLDPE Hexene/Octene Film',
        application: { en: 'High-puncture stretch & multilayer barrier films', es: 'Películas stretch y de barrera multicapa de alta punción' },
      },
      {
        sku: 'MWW-LDPE-INJ',
        name: 'LDPE High-Flow Injection',
        application: { en: 'Flexible lids, medical closures & masterbatch carrier', es: 'Tapas flexibles, cierres médicos y carrier de masterbatch' },
      },
    ],
    topology: 'linear',
  },
  {
    id: 'pp',
    slug: 'polypropylene-pp',
    code: '02 / PP',
    formula: '(C₃H₆)ₙ',
    name: {
      en: 'Polypropylene (Homo & Impact Copolymer)',
      es: 'Polipropileno (Homopolímero y Copolímero)',
    },
    shortName: 'Polypropylene (PP)',
    gradeTag: {
      en: '3₁ Isotactic Helix & Impact Copolymer Resins',
      es: 'Hélice Isotáctica 3₁ y Copolímero de Alto Impacto',
    },
    headline: {
      en: '165°C thermal endurance meets structural lightness.',
      es: 'Resistencia térmica de 165°C con ligereza estructural.',
    },
    description: {
      en: 'Virgin Homopolymer, Clarified Random, and Heterophasic Impact Copolymer Polypropylene engineered for Tier-1 automotive fascias, thin-wall packaging, medical devices, and spunbond fibers.',
      es: 'Polipropileno virgen Homopolímero, Random Clarificado y Copolímero Heterofásico de Impacto para fascias automotrices Tier-1, pared delgada, grado médico y fibras spunbond.',
    },
    mfi: '2.0 – 55.0 g/10min',
    density: '0.900 – 0.905 g/cm³',
    tensileMPa: 37,
    thermalC: 165,
    crystallinityPct: 72,
    esgDelta: '-22% Component Mass',
    purity: '99.97%',
    accentHex: '#8ED242',
    certifications: ['FDA Food Contact', 'UL 94 HB', 'ISO 10993'],
    subProducts: [
      {
        sku: 'MWW-PP-H35',
        name: 'PP Homopolymer Spunbond / Fiber',
        application: { en: 'Medical non-wovens, technical filaments & thermoforming', es: 'No tejidos médicos, filamentos técnicos y termoformado' },
      },
      {
        sku: 'MWW-PP-IC18',
        name: 'PP Heterophasic Impact Copolymer',
        application: { en: 'Automotive bumpers, EV battery casings & heavy crates', es: 'Defensas automotrices, carcasas EV y cajas logísticas' },
      },
      {
        sku: 'MWW-PP-RCP40',
        name: 'PP Optical Clarified Random',
        application: { en: 'Crystal-clear rigid containers & medical barrels', es: 'Envases rígidos cristalinos y cilindros médicos' },
      },
    ],
    topology: 'isotactic',
  },
  {
    id: 'ps',
    slug: 'polystyrene-ps',
    code: '03 / PS',
    formula: '(C₈H₈)ₙ',
    name: {
      en: 'Polystyrene (Optical GPPS & HIPS)',
      es: 'Poliestireno (GPPS Óptico y HIPS)',
    },
    shortName: 'Polystyrene (PS)',
    gradeTag: {
      en: 'Aromatic Ring Rigidity & Glass-Like Clarity',
      es: 'Rigidez Aromática y Claridad Grado Óptico',
    },
    headline: {
      en: 'Zero-shrink dimensional lock and optical brilliance.',
      es: 'Estabilidad dimensional cero-contracción y brillo óptico.',
    },
    description: {
      en: 'Crystal General Purpose Polystyrene (GPPS) and polybutadiene-toughened High-Impact Polystyrene (HIPS) built for refrigeration liners, XPS architectural insulation, and diagnostic labware.',
      es: 'Poliestireno Cristal (GPPS) y de Alto Impacto reforzado con polibutadieno (HIPS) para interiores de refrigeración, aislamiento XPS y material de diagnóstico.',
    },
    mfi: '2.5 – 14.0 g/10min',
    density: '1.04 – 1.05 g/cm³',
    tensileMPa: 45,
    thermalC: 104,
    crystallinityPct: 48,
    esgDelta: '±0.04% Mold Precision',
    purity: '99.96%',
    accentHex: '#60A5FA',
    certifications: ['ASTM D4549', 'FDA Compliant', 'UL 746B'],
    subProducts: [
      {
        sku: 'MWW-GPPS-150',
        name: 'GPPS Optical Crystal Grade',
        application: { en: 'LED light guides, diagnostic cuvettes & clear cases', es: 'Guías ópticas LED, cubetas de laboratorio y estuches' },
      },
      {
        sku: 'MWW-HIPS-475',
        name: 'HIPS High-Impact Thermoforming',
        application: { en: 'Appliance inner liners, displays & industrial trays', es: 'Interiores de línea blanca, displays y charolas' },
      },
    ],
    topology: 'aromatic',
  },
  {
    id: 'tpee',
    slug: 'engineering-tpee-abs',
    code: '04 / TPEE • ABS',
    formula: 'PBT-b-PTMG',
    name: {
      en: 'Engineering Polymers & TPEE Elastomers',
      es: 'Polímeros de Ingeniería y Elastómeros TPEE',
    },
    shortName: 'TPEE & Engineering',
    gradeTag: {
      en: 'Block Copolymer Elastomers & High-Impact ABS',
      es: 'Copolímeros en Bloque Elastoméricos y ABS',
    },
    headline: {
      en: 'Spring-steel elastic recovery from -40°C to +148°C.',
      es: 'Memoria elástica continua desde -40°C hasta +148°C.',
    },
    description: {
      en: 'Specialty Thermoplastic Polyester Elastomers (TPEE) and high-gloss ABS uniting vulcanized-rubber flex fatigue resistance with rapid injection-molding cycle times.',
      es: 'Elastómeros Termoplásticos de Poliéster (TPEE) y ABS de alto brillo que unen la resistencia a la fatiga del caucho vulcanizado con ciclos rápidos de inyección.',
    },
    mfi: '6.0 – 25.0 g/10min',
    density: '1.05 – 1.22 g/cm³',
    tensileMPa: 49,
    thermalC: 148,
    crystallinityPct: 66,
    esgDelta: 'Shore D 40 – 72',
    purity: '99.99%',
    accentHex: '#A3E635',
    certifications: ['IATF 16949 Supply', 'SAE J2260', 'RoHS / REACH'],
    subProducts: [
      {
        sku: 'MWW-TPEE-55D',
        name: 'TPEE Shore 55D Dynamic Flex',
        application: { en: 'CVJ automotive boots, hydraulic lines & rail pads', es: 'Guardapolvos CVJ, líneas hidráulicas y amortiguación' },
      },
      {
        sku: 'MWW-ABS-HI12',
        name: 'ABS High-Gloss Structural',
        application: { en: 'Precision electronics housings & automotive consoles', es: 'Carcasas electrónicas de precisión y consolas' },
      },
    ],
    topology: 'elastomer',
  },
  {
    id: 'recycled',
    slug: 'certified-recycled-pcr-pir',
    code: '05 / rPE • rPP',
    formula: 'CIRCULAR-ISO',
    name: {
      en: 'Certified Circular Polymers (PCR / PIR)',
      es: 'Polímeros Circulares Certificados (PCR / PIR)',
    },
    shortName: 'Recycled Polymers',
    gradeTag: {
      en: 'NIR-Sorted & Laser-Filtered ESG Resins',
      es: 'Resinas ESG Separadas por NIR y Filtración Láser',
    },
    headline: {
      en: 'Virgin-parity mechanical performance. 68% less CO₂e.',
      es: 'Desempeño mecánico grado virgen. 68% menos CO₂e.',
    },
    description: {
      en: 'Near-infrared sorted, hot-caustic washed, and twin-screw melt-filtered Post-Consumer (PCR) and Post-Industrial (PIR) pellets shipped with full ASTM batch Certificate of Analysis.',
      es: 'Pellets Post-Consumo (PCR) y Post-Industriales (PIR) clasificados por infrarrojo cercano, lavados en caliente y filtrados por doble husillo con CoA ASTM por lote.',
    },
    mfi: '0.4 – 24.0 g/10min',
    density: '0.902 – 0.958 g/cm³',
    tensileMPa: 30,
    thermalC: 134,
    crystallinityPct: 79,
    esgDelta: '-68% CO₂e / MT',
    purity: '99.40%',
    accentHex: '#7AD626',
    certifications: ['SCS Recycled Content', 'APR Design Guide', 'ASTM Batch CoA'],
    subProducts: [
      {
        sku: 'MWW-rHDPE-NAT',
        name: 'rHDPE Natural PCR Blow & Pipe',
        application: { en: 'Personal care bottles, corrugated pipe & pallets', es: 'Envases, tubería corrugada y tarimas industriales' },
      },
      {
        sku: 'MWW-rPP-BLK12',
        name: 'rPP Impact Stabilized Pellet',
        application: { en: 'Automotive wheel liners, battery trays & closures', es: 'Tolvas automotrices, charolas de batería y tapas' },
      },
      {
        sku: 'MWW-rLLDPE-CLR',
        name: 'rLLDPE Clear Reprocessed Film',
        application: { en: 'Heavy-duty shroud films, mailers & stretch wrap', es: 'Película termoencogible, sobres e-commerce y empaque' },
      },
    ],
    topology: 'circular',
  },
];

export const MARKET_INSTRUMENTS: MarketInstrument[] = [
  {
    id: 'pp',
    symbol: 'NYMEX:PPP1!',
    tradingViewSymbol: 'NYMEX:PPP1!',
    name: { en: 'PP Polypropylene (PCW) Futures', es: 'PP Futuros de Polipropileno (PCW)' },
    exchange: 'NYMEX · FOB Houston',
    quotePrefix: '$',
    quoteUnit: '/ lb',
    decimals: 4,
    basePrice: 0.55,
    mtEquivalentLabel: '≈ $1,213 / MT',
    changePct: 0.82,
    history: {
      '1W': [0.541, 0.543, 0.545, 0.544, 0.547, 0.549, 0.55],
      '1M': [0.526, 0.53, 0.533, 0.531, 0.538, 0.541, 0.539, 0.544, 0.546, 0.548, 0.549, 0.55],
      '3M': [0.505, 0.512, 0.519, 0.522, 0.52, 0.529, 0.535, 0.539, 0.542, 0.545, 0.548, 0.55],
      '1Y': [0.474, 0.485, 0.496, 0.504, 0.501, 0.515, 0.523, 0.531, 0.537, 0.542, 0.546, 0.55],
    },
    polymerCategoryId: 'pp',
  },
  {
    id: 'hdpe',
    symbol: 'NYMEX:HPE1!',
    tradingViewSymbol: 'NYMEX:HPE1!',
    name: { en: 'HDPE High-Density PE (PCW) Futures', es: 'HDPE Polietileno Alta Densidad (PCW)' },
    exchange: 'NYMEX · US Gulf',
    quotePrefix: '$',
    quoteUnit: '/ lb',
    decimals: 4,
    basePrice: 0.53,
    mtEquivalentLabel: '≈ $1,168 / MT',
    changePct: 1.15,
    history: {
      '1W': [0.519, 0.521, 0.52, 0.524, 0.526, 0.528, 0.53],
      '1M': [0.502, 0.506, 0.504, 0.511, 0.516, 0.519, 0.517, 0.522, 0.525, 0.527, 0.529, 0.53],
      '3M': [0.478, 0.485, 0.491, 0.488, 0.499, 0.505, 0.503, 0.514, 0.52, 0.524, 0.527, 0.53],
      '1Y': [0.445, 0.456, 0.468, 0.461, 0.478, 0.492, 0.489, 0.503, 0.511, 0.518, 0.525, 0.53],
    },
    polymerCategoryId: 'pe',
  },
  {
    id: 'lldpe',
    symbol: 'NYMEX:LPE1!',
    tradingViewSymbol: 'NYMEX:LPE1!',
    name: { en: 'LLDPE Linear Low-Density PE Futures', es: 'LLDPE Polietileno Lineal Baja Densidad' },
    exchange: 'NYMEX · US Gulf',
    quotePrefix: '$',
    quoteUnit: '/ lb',
    decimals: 4,
    basePrice: 0.55,
    mtEquivalentLabel: '≈ $1,213 / MT',
    changePct: -0.18,
    history: {
      '1W': [0.553, 0.552, 0.554, 0.551, 0.551, 0.55, 0.55],
      '1M': [0.54, 0.544, 0.547, 0.551, 0.555, 0.556, 0.554, 0.553, 0.552, 0.551, 0.551, 0.55],
      '3M': [0.528, 0.532, 0.539, 0.546, 0.552, 0.558, 0.556, 0.553, 0.552, 0.551, 0.55, 0.55],
      '1Y': [0.51, 0.518, 0.526, 0.533, 0.54, 0.548, 0.556, 0.56, 0.555, 0.552, 0.551, 0.55],
    },
    polymerCategoryId: 'pe',
  },
  {
    id: 'pet',
    symbol: 'ZCE:PR1!',
    tradingViewSymbol: 'ZCE:PR1!',
    name: { en: 'PET Bottle-Grade Resin Futures', es: 'PET Futuros Resina Grado Botella' },
    exchange: 'ZCE · Global Benchmark',
    quotePrefix: '¥',
    quoteUnit: '/ MT',
    decimals: 0,
    basePrice: 8206,
    mtEquivalentLabel: '≈ $1,228 USD / MT',
    changePct: 0.54,
    history: {
      '1W': [8120, 8142, 8135, 8168, 8180, 8194, 8206],
      '1M': [7960, 8005, 8028, 8062, 8040, 8095, 8118, 8145, 8162, 8178, 8192, 8206],
      '3M': [7750, 7820, 7890, 7855, 7940, 8010, 8050, 8080, 8125, 8160, 8185, 8206],
      '1Y': [7520, 7640, 7760, 7830, 7790, 7910, 7990, 8045, 8095, 8140, 8175, 8206],
    },
    polymerCategoryId: 'recycled',
  },
  {
    id: 'cl',
    symbol: 'NYMEX:CL1!',
    tradingViewSymbol: 'NYMEX:CL1!',
    name: { en: 'WTI Crude Petrochemical Feedstock', es: 'Crudo WTI Base Petroquímica' },
    exchange: 'NYMEX · Cushing',
    quotePrefix: '$',
    quoteUnit: '/ bbl',
    decimals: 2,
    basePrice: 84.54,
    mtEquivalentLabel: 'Feedstock Index',
    changePct: 0.49,
    history: {
      '1W': [83.1, 83.45, 83.2, 83.85, 84.1, 84.13, 84.54],
      '1M': [79.8, 80.4, 81.1, 80.75, 81.6, 82.2, 81.95, 82.8, 83.4, 83.9, 84.13, 84.54],
      '3M': [75.4, 76.8, 78.1, 77.5, 79.2, 80.6, 81.2, 82.0, 82.7, 83.5, 84.13, 84.54],
      '1Y': [71.8, 73.5, 75.2, 76.9, 76.1, 78.4, 79.9, 81.2, 82.4, 83.3, 84.13, 84.54],
    },
    polymerCategoryId: 'tpee',
  },
  {
    id: 'usdmxn',
    symbol: 'FX:USDMXN',
    tradingViewSymbol: 'FX:USDMXN',
    name: { en: 'USD / MXN Exchange Rate', es: 'Tipo de Cambio USD / MXN' },
    exchange: 'FX Spot · Live Sync',
    quotePrefix: '$',
    quoteUnit: 'MXN',
    decimals: 4,
    basePrice: 19.6249,
    mtEquivalentLabel: 'North America FX',
    changePct: 0.24,
    history: {
      '1W': [19.48, 19.51, 19.49, 19.55, 19.58, 19.6, 19.6249],
      '1M': [19.12, 19.2, 19.18, 19.28, 19.35, 19.41, 19.38, 19.46, 19.52, 19.57, 19.6, 19.6249],
      '3M': [18.65, 18.8, 18.92, 19.05, 18.98, 19.15, 19.26, 19.34, 19.42, 19.5, 19.58, 19.6249],
      '1Y': [17.85, 18.1, 18.35, 18.52, 18.45, 18.78, 19.02, 19.18, 19.32, 19.45, 19.56, 19.6249],
    },
    polymerCategoryId: 'pe',
  },
];

export const US_SUPPLY_ZONES: USSupplyZone[] = [
  {
    id: 'zone-gulf',
    code: 'ZONE 01',
    name: {
      en: 'Gulf Coast & South Central HQ',
      es: 'Costa del Golfo y Sede Central Sur',
    },
    leadTime: {
      en: 'Same-Day / 24h Silo & Railcar',
      es: 'Mismo Día / 24h Silo y Ferrotolva',
    },
    logisticsMode: {
      en: 'Petrochemical Port + Rail Intermodal',
      es: 'Puerto Petroquímico + Intermodal Ferroviario',
    },
    summary: {
      en: 'Anchored at our corporate headquarters in The Woodlands / Houston, TX — direct pipeline to primary North American polymerization reactors and bulk pneumatic silos.',
      es: 'Anclado en nuestra sede corporativa en The Woodlands / Houston, TX — conexión directa a los complejos petroquímicos primarios y silos neumáticos a granel.',
    },
    statesCovered: ['TX', 'LA', 'OK', 'AR', 'NM', 'KS', 'MS'],
    stateFips: ['48', '22', '40', '05', '35', '20', '28'],
    cities: [
      {
        id: 'the-woodlands',
        city: 'The Woodlands',
        state: 'TX',
        isHQ: true,
        zoneId: 'zone-gulf',
        lon: -95.4613,
        lat: 30.1658,
        coordsLabel: '30.1658° N, 95.4613° W',
        transitHours: 'HQ • Same-Day Dispatch',
        nearestHub: '2001 Timberloch PL (HQ)',
        topResins: ['Virgin HDPE', 'PP Copolymer', 'TPEE', 'rHDPE'],
        monthlyAllocationMT: '1,100+ MT/mo',
        slug: 'the-woodlands-tx',
      },
      {
        id: 'houston',
        city: 'Houston',
        state: 'TX',
        zoneId: 'zone-gulf',
        lon: -95.3698,
        lat: 29.7604,
        coordsLabel: '29.7604° N, 95.3698° W',
        transitHours: '4–12h Port & Terminal',
        nearestHub: 'Houston Ship Channel Terminal',
        topResins: ['HDPE Blow Molding', 'LLDPE Film', 'PP Homo'],
        monthlyAllocationMT: '850+ MT/mo',
        slug: 'houston-tx',
      },
      {
        id: 'dallas',
        city: 'Dallas',
        state: 'TX',
        zoneId: 'zone-gulf',
        lon: -96.797,
        lat: 32.7767,
        coordsLabel: '32.7767° N, 96.7970° W',
        transitHours: '12–24h Dedicated FTL',
        nearestHub: 'DFW Logistics Park',
        topResins: ['PP Injection', 'HIPS', 'Recycled PCR'],
        monthlyAllocationMT: '420+ MT/mo',
        slug: 'dallas-tx',
      },
    ],
  },
  {
    id: 'zone-west',
    code: 'ZONE 02',
    name: {
      en: 'West Coast Pacific Corridor',
      es: 'Corredor Pacífico Costa Oeste',
    },
    leadTime: {
      en: '24–72h Regional CA Hub & Intermodal',
      es: '24–72h Hub California e Intermodal',
    },
    logisticsMode: {
      en: 'Inland Empire Bonded Silos + Rail',
      es: 'Silos en California + Ferrocarril',
    },
    summary: {
      en: 'Dedicated safety-stock warehousing serving Southern California thermoformers, film extruders, and ESG-mandated PCR packaging lines.',
      es: 'Inventario de seguridad dedicado para termoformadores del sur de California, extrusoras de película y plantas con mandato PCR ESG.',
    },
    statesCovered: ['CA', 'AZ', 'NV', 'WA', 'OR', 'UT', 'CO', 'ID', 'MT', 'WY'],
    stateFips: ['06', '04', '32', '53', '41', '49', '08', '16', '30', '56'],
    cities: [
      {
        id: 'los-angeles',
        city: 'Los Angeles',
        state: 'CA',
        zoneId: 'zone-west',
        lon: -118.2437,
        lat: 34.0522,
        coordsLabel: '34.0522° N, 118.2437° W',
        transitHours: '24h Local CA Hub / 60h Rail',
        nearestHub: 'Inland Empire CA Terminal',
        topResins: ['rHDPE PCR', 'LLDPE C6', 'GPPS Optical'],
        monthlyAllocationMT: '540+ MT/mo',
        slug: 'los-angeles-ca',
      },
      {
        id: 'san-diego',
        city: 'San Diego',
        state: 'CA',
        zoneId: 'zone-west',
        lon: -117.1611,
        lat: 32.7157,
        coordsLabel: '32.7157° N, 117.1611° W',
        transitHours: '24–36h SoCal Fleet',
        nearestHub: 'Otay / SoCal Hub',
        topResins: ['PP Clarified', 'ABS', 'TPEE'],
        monthlyAllocationMT: '260+ MT/mo',
        slug: 'san-diego-ca',
      },
      {
        id: 'phoenix',
        city: 'Phoenix',
        state: 'AZ',
        zoneId: 'zone-west',
        lon: -112.074,
        lat: 33.4484,
        coordsLabel: '33.4484° N, 112.0740° W',
        transitHours: '36–48h I-10 Corridor',
        nearestHub: 'Phoenix West Industrial Hub',
        topResins: ['HDPE Pipe PE100', 'HIPS', 'PP Impact'],
        monthlyAllocationMT: '210+ MT/mo',
        slug: 'phoenix-az',
      },
    ],
  },
  {
    id: 'zone-southeast',
    code: 'ZONE 03',
    name: {
      en: 'Southeast Industrial Belt',
      es: 'Cinturón Industrial del Sureste',
    },
    leadTime: {
      en: '24–48h Regional Fleet Dispatch',
      es: '24–48h Despacho Flota Regional',
    },
    logisticsMode: {
      en: 'Georgia & Florida Distribution Centers',
      es: 'Centros de Distribución Georgia y Florida',
    },
    summary: {
      en: 'High-frequency resin replenishment supporting Southeast automotive OEMs, spunbond textile mills, and food-grade container manufacturers.',
      es: 'Reabastecimiento de alta frecuencia para OEMs automotrices del sureste, textiles spunbond y fabricantes de envases grado alimenticio.',
    },
    statesCovered: ['GA', 'FL', 'NC', 'SC', 'AL', 'TN', 'KY'],
    stateFips: ['13', '12', '37', '45', '01', '47', '21'],
    cities: [
      {
        id: 'atlanta',
        city: 'Atlanta',
        state: 'GA',
        zoneId: 'zone-southeast',
        lon: -84.388,
        lat: 33.749,
        coordsLabel: '33.7490° N, 84.3880° W',
        transitHours: '24–36h Southeast Hub',
        nearestHub: 'Atlanta South Polymer Yard',
        topResins: ['PP Spunbond', 'LLDPE Stretch', 'rPP'],
        monthlyAllocationMT: '480+ MT/mo',
        slug: 'atlanta-ga',
      },
      {
        id: 'miami',
        city: 'Miami',
        state: 'FL',
        zoneId: 'zone-southeast',
        lon: -80.1918,
        lat: 25.7617,
        coordsLabel: '25.7617° N, 80.1918° W',
        transitHours: '24h South FL Terminal',
        nearestHub: 'Miami-Dade Distribution Hub',
        topResins: ['HDPE Bottles', 'PET', 'LDPE Film'],
        monthlyAllocationMT: '340+ MT/mo',
        slug: 'miami-fl',
      },
      {
        id: 'charlotte',
        city: 'Charlotte',
        state: 'NC',
        zoneId: 'zone-southeast',
        lon: -80.8431,
        lat: 35.2271,
        coordsLabel: '35.2271° N, 80.8431° W',
        transitHours: '36–48h Piedmont Rail',
        nearestHub: 'Carolinas Fiber & Molding Hub',
        topResins: ['PP Homopolymer', 'TPEE', 'ABS'],
        monthlyAllocationMT: '290+ MT/mo',
        slug: 'charlotte-nc',
      },
    ],
  },
  {
    id: 'zone-northeast',
    code: 'ZONE 04',
    name: {
      en: 'Northeast & Mid-Atlantic Corridor',
      es: 'Corredor Noreste y Atlántico Medio',
    },
    leadTime: {
      en: '24–48h Pennsylvania & NJ Terminals',
      es: '24–48h Terminales Pensilvania y NJ',
    },
    logisticsMode: {
      en: 'Rail Transload + Direct Gaylord / Bulk',
      es: 'Trasbordo Ferroviario + Gaylord / Granel',
    },
    summary: {
      en: 'Strategic Pennsylvania transload yards keeping Northeast pharmaceutical, rigid packaging, and consumer electronics extruders running JIT.',
      es: 'Patios estratégicos en Pensilvania manteniendo abastecimiento Just-In-Time para empaque farmacéutico, rígido y electrónica en el Noreste.',
    },
    statesCovered: ['PA', 'NJ', 'NY', 'VA', 'MD', 'MA', 'CT'],
    stateFips: ['42', '34', '36', '51', '24', '10', '09', '25', '44', '33', '50', '23', '54', '11'],
    cities: [
      {
        id: 'philadelphia',
        city: 'Philadelphia',
        state: 'PA',
        zoneId: 'zone-northeast',
        lon: -75.1652,
        lat: 39.9526,
        coordsLabel: '39.9526° N, 75.1652° W',
        transitHours: '24–36h Mid-Atlantic Hub',
        nearestHub: 'PA Keystone Polymer Terminal',
        topResins: ['HDPE Rigid', 'PP Clarified', 'rHDPE'],
        monthlyAllocationMT: '390+ MT/mo',
        slug: 'philadelphia-pa',
      },
      {
        id: 'pittsburgh',
        city: 'Pittsburgh',
        state: 'PA',
        zoneId: 'zone-northeast',
        lon: -79.9959,
        lat: 40.4406,
        coordsLabel: '40.4406° N, 79.9959° W',
        transitHours: '36h Appalachian Corridor',
        nearestHub: 'Western PA Bulk Silo',
        topResins: ['HDPE Piping', 'ABS', 'HIPS'],
        monthlyAllocationMT: '275+ MT/mo',
        slug: 'pittsburgh-pa',
      },
    ],
  },
  {
    id: 'zone-midwest',
    code: 'ZONE 05',
    name: {
      en: 'Midwest Manufacturing Core',
      es: 'Núcleo Manufacturero del Medio Oeste',
    },
    leadTime: {
      en: '24–48h Rail-to-Truck Bulk Transload',
      es: '24–48h Trasbordo Rail-to-Truck',
    },
    logisticsMode: {
      en: 'Great Lakes Automotive & Molding Network',
      es: 'Red Automotriz e Inyección Grandes Lagos',
    },
    summary: {
      en: 'Precision-timed PP Copolymer, ABS, and TPEE allocations serving Tier-1 automotive molders, industrial sheet extruders, and agricultural film plants.',
      es: 'Asignaciones cronometradas de PP Copolímero, ABS y TPEE para moldeadores automotrices Tier-1, extrusores industriales y película agrícola.',
    },
    statesCovered: ['IL', 'MI', 'OH', 'IN', 'WI', 'MN', 'MO', 'IA'],
    stateFips: ['17', '26', '39', '18', '55', '27', '19', '29', '38', '46', '31'],
    cities: [
      {
        id: 'chicago',
        city: 'Chicago',
        state: 'IL',
        zoneId: 'zone-midwest',
        lon: -87.6298,
        lat: 41.8781,
        coordsLabel: '41.8781° N, 87.6298° W',
        transitHours: '24–36h Midwest Rail Hub',
        nearestHub: 'Chicagoland Intermodal Yard',
        topResins: ['LLDPE', 'PP Impact', 'rPP'],
        monthlyAllocationMT: '510+ MT/mo',
        slug: 'chicago-il',
      },
      {
        id: 'detroit',
        city: 'Detroit',
        state: 'MI',
        zoneId: 'zone-midwest',
        lon: -83.0458,
        lat: 42.3314,
        coordsLabel: '42.3314° N, 83.0458° W',
        transitHours: '36–48h Tier-1 Auto JIT',
        nearestHub: 'Metro Detroit Specialty Hub',
        topResins: ['PP Copolymer', 'TPEE', 'ABS'],
        monthlyAllocationMT: '430+ MT/mo',
        slug: 'detroit-mi',
      },
    ],
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'packaging',
    slug: 'packaging-containers',
    name: { en: 'Packaging & Containers', es: 'Empaques y Contenedores' },
    eyebrow: { en: '01 / HIGH-SPEED FILM & RIGID', es: '01 / PELÍCULA Y ENVASE RÍGIDO' },
    headline: {
      en: 'FDA-certified optical clarity, barrier integrity, and PCR readiness.',
      es: 'Claridad óptica certificada FDA, integridad de barrera y disponibilidad PCR.',
    },
    supplyMethod: {
      en: 'We deliver lot-consistent virgin LLDPE, LDPE, HDPE, clarified PP, and APR-aligned recycled rHDPE via bulk hopper railcar, pneumatic truck, or 25kg bags to sustain maximum OEE on multilayer film and blow-molding lines.',
      es: 'Suministramos LLDPE, LDPE, HDPE, PP clarificado y rHDPE reciclado en ferrotolva, pipa neumática o sacos de 25kg para sostener máxima eficiencia en líneas multicapa y de soplado.',
    },
    resins: ['LLDPE C6/C8', 'HDPE Blow Molding', 'Clarified PP', 'rHDPE PCR'],
    certifications: ['FDA 21 CFR', 'APR Design Guide', 'Food-Grade CoA'],
    metricLabel: { en: 'Optical & Gel Purity', es: 'Pureza Óptica y Geles' },
    metricValue: '99.98%',
    image: '/images/industry-packaging.jpg',
    visualType: 'packaging',
  },
  {
    id: 'automotive',
    slug: 'automotive-mobility',
    name: { en: 'Automotive & Mobility', es: 'Automotriz y Movilidad' },
    eyebrow: { en: '02 / LIGHTWEIGHT & POWERTRAIN', es: '02 / LIGEREZA Y TREN MOTRIZ' },
    headline: {
      en: 'Impact-modified polymers cutting vehicle weight without structural creep.',
      es: 'Polímeros modificados al impacto que reducen masa vehicular sin deformación.',
    },
    supplyMethod: {
      en: 'Maja positions JIT buffer inventory of Heterophasic Impact PP, high-gloss ABS, and heat-stabilized TPEE elastomers across Texas and Great Lakes automotive corridors.',
      es: 'Maja posiciona inventario buffer JIT de PP Copolímero de Impacto, ABS alto brillo y elastómeros TPEE estabilizados al calor en corredores automotrices de Texas y Grandes Lagos.',
    },
    resins: ['PP Impact Copolymer', 'TPEE Elastomer', 'ABS High-Impact', 'rPP Compound'],
    certifications: ['IATF-Aligned Lot CoA', 'SAE J2260', 'UL 94 HB'],
    metricLabel: { en: 'Operating Window', es: 'Ventana Térmica' },
    metricValue: '-40° to +148°C',
    image: '/images/industry-automotive.jpg',
    visualType: 'automotive',
  },
  {
    id: 'construction',
    slug: 'construction-piping',
    name: { en: 'Construction & Piping', es: 'Construcción y Tubería' },
    eyebrow: { en: '03 / INFRASTRUCTURE & EXTRUSION', es: '03 / INFRAESTRUCTURA Y EXTRUSIÓN' },
    headline: {
      en: '100-year hydrostatic pipe endurance and closed-cell thermal efficiency.',
      es: '100 años de resistencia hidrostática y eficiencia térmica estructural.',
    },
    supplyMethod: {
      en: 'From bimodal PE4710/PE100 HDPE for municipal water and gas mains to XPS polystyrene insulation and rHDPE corrugated storm conduits, we lock multi-quarter bulk railcar allocations nationwide.',
      es: 'Desde HDPE bimodal PE4710/PE100 para redes hidráulicas y gas hasta poliestireno XPS y drenaje pluvial de rHDPE, aseguramos contratos trimestrales por ferrotolva en todo EE. UU.',
    },
    resins: ['HDPE PE4710 / PE100', 'LLDPE Geomembrane', 'GPPS / XPS', 'rHDPE Pipe'],
    certifications: ['ASTM D3350', 'NSF/ANSI 61', 'PPI TR-4'],
    metricLabel: { en: 'Hydrostatic Grade', es: 'Grado Hidrostático' },
    metricValue: 'PE4710 / PE100',
    image: '/images/industry-construction.jpg',
    visualType: 'construction',
  },
  {
    id: 'electronics',
    slug: 'electronics-appliances',
    name: { en: 'Electronics & Appliances', es: 'Electrónica y Electrodomésticos' },
    eyebrow: { en: '04 / PRECISION ENCLOSURES', es: '04 / CARCASAS DE PRECISIÓN' },
    headline: {
      en: 'Dielectric insulation, mirror-gloss surfaces, and micro-tolerance molding.',
      es: 'Aislamiento dieléctrico, superficies espejo y moldeo de micro-tolerancia.',
    },
    supplyMethod: {
      en: 'Narrow-MFI ABS, HIPS, and specialty TPEE cable-jacketing polymers delivered within 24–48h from regional U.S. hubs to appliance OEMs and precision enclosure molders.',
      es: 'ABS de índice estrecho, HIPS y TPEE para recubrimiento dieléctrico entregados en 24–48h desde nuestros hubs regionales a fabricantes de línea blanca y electrónica.',
    },
    resins: ['ABS High-Gloss', 'HIPS Liner Grade', 'TPEE Jacket', 'PP Flame-Retardant'],
    certifications: ['UL 94 V-0 / HB', 'RoHS', 'REACH'],
    metricLabel: { en: 'Dimensional Lock', es: 'Precisión Dimensional' },
    metricValue: '±0.04%',
    image: '/images/industry-electronics.jpg',
    visualType: 'electronics',
  },
  {
    id: 'textiles',
    slug: 'textiles-fibers',
    name: { en: 'Textiles & Technical Fibers', es: 'Textiles y Fibras Técnicas' },
    eyebrow: { en: '05 / SPUNBOND & MONOFILAMENT', es: '05 / SPUNBOND Y MONOFILAMENTO' },
    headline: {
      en: 'Sub-micron melt cleanliness for high-velocity filament spinning.',
      es: 'Limpieza submicrónica de fundido para hilatura continua de alta velocidad.',
    },
    supplyMethod: {
      en: 'High-MFI Homopolymer PP (25–55 g/10min) and fiber-grade PET engineered with ultra-low gel counts to eliminate spinneret breaks in medical non-wovens and geotextiles.',
      es: 'PP Homopolímero de alto MFI (25–55 g/10min) y PET grado fibra con conteo ultra bajo de geles para eliminar rupturas en no tejidos médicos y geotextiles.',
    },
    resins: ['PP 35-MFI Spunbond', 'PET Filament', 'TPEE Elastic Fiber'],
    certifications: ['ISO 10993', 'Sub-Micron Filtered', 'Lot-to-Lot CoA'],
    metricLabel: { en: 'MFI Consistency', es: 'Consistencia MFI' },
    metricValue: '35 ± 0.8 g/10m',
    image: '/images/industry-textiles.jpg',
    visualType: 'textiles',
  },
];

export const CIRCULAR_STAGES: CircularStage[] = [
  {
    step: '01',
    eyebrow: {
      en: 'DUAL PORTFOLIO',
      es: 'PORTAFOLIO DUAL',
    },
    title: {
      en: 'Virgin Purity & Recycled Performance.',
      es: 'Pureza Virgen y Desempeño Reciclado.',
    },
    description: {
      en: 'Choose 99.98% pure virgin resins for critical FDA & pressure applications, or certified recycled polymers that cut carbon footprint by 68% without slowing your machines.',
      es: 'Elige resinas vírgenes con 99.98% de pureza para aplicaciones críticas, o polímeros reciclados certificados que reducen emisiones 68% manteniendo el ritmo de tu línea.',
    },
    metric: '99.98%',
    metricLabel: { en: 'Purity Standard', es: 'Estándar de Pureza' },
    image: '/images/story-01-materials.jpg',
  },
  {
    step: '02',
    eyebrow: {
      en: 'QUALITY GUARANTEED',
      es: 'CALIDAD GARANTIZADA',
    },
    title: {
      en: 'Lab-Certified. Every Single Lot.',
      es: 'Certificado en Laboratorio. Cada Lote.',
    },
    description: {
      en: 'Zero guesswork on your factory floor. Every shipment arrives with a verified ASTM Certificate of Analysis covering Melt Flow Index, density, and mechanical strength.',
      es: 'Cero sorpresas en tu planta. Cada embarque incluye Certificado de Análisis ASTM verificando Índice de Fluidez (MFI), densidad y resistencia mecánica.',
    },
    metric: '100%',
    metricLabel: { en: 'ASTM Lot Certified', es: 'Lotes Certificados ASTM' },
    image: '/images/story-02-lab.jpg',
  },
  {
    step: '03',
    eyebrow: {
      en: 'U.S. INVENTORY SCALE',
      es: 'ESCALA EN ESTADOS UNIDOS',
    },
    title: {
      en: '3,000+ Tons Ready Across 15+ Hubs.',
      es: '3,000+ Toneladas Listas en 15+ Hubs.',
    },
    description: {
      en: 'Backed by 20+ years of leadership from our headquarters in The Woodlands, TX, we hold domestic buffer stock near your plant so your production never stops.',
      es: 'Con más de 20 años de respaldo desde nuestra sede en The Woodlands, TX, mantenemos inventario físico en EE. UU. cerca de tu planta para que nunca detengas producción.',
    },
    metric: '3,000+ MT',
    metricLabel: { en: 'Monthly U.S. Supply', es: 'Suministro Mensual EE. UU.' },
    image: '/images/story-03-warehouse.jpg',
  },
  {
    step: '04',
    eyebrow: {
      en: 'NATIONWIDE LOGISTICS',
      es: 'LOGÍSTICA NACIONAL',
    },
    title: {
      en: 'From Our Silos to Yours in 24–72h.',
      es: 'De Nuestros Silos a tu Planta en 24–72h.',
    },
    description: {
      en: 'Flexible fulfillment tailored to your volume — bulk hopper railcars, pneumatic tanker trucks, gaylord boxes, or 25kg bags delivered on time across all 48 states.',
      es: 'Entregas adaptadas a tu operación: ferrotolvas a granel, pipas neumáticas, cajas gaylord o sacos de 25kg entregados puntualmente en los 48 estados contiguos.',
    },
    metric: '24–72h',
    metricLabel: { en: 'Nationwide Dispatch', es: 'Despacho en EE. UU.' },
    image: '/images/story-04-logistics.jpg',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'polymer-logistics-usa',
    tag: { en: 'SUPPLY CHAIN & LOGISTICS', es: 'CADENA DE SUMINISTRO' },
    readTime: '4 min',
    date: 'Q4 2026',
    title: {
      en: 'How Polymer Logistics Shape Industrial Efficiency Across the USA',
      es: 'Cómo la Logística de Polímeros Impulsa la Eficiencia Industrial en EE. UU.',
    },
    excerpt: {
      en: 'Why regional buffer hubs in Texas, California, Georgia, and Pennsylvania cut resin lead times by up to 62% for high-volume extruders.',
      es: 'Por qué los hubs regionales en Texas, California, Georgia y Pensilvania reducen hasta 62% los tiempos de entrega para extrusoras.',
    },
    body: [
      {
        en: 'In today’s competitive U.S. manufacturing landscape, plant efficiency is dictated as much by raw material logistics as by machine cycle time. Single-source Gulf Coast shipping exposes converters in California or Pennsylvania to weather and rail bottlenecks.',
        es: 'En el competitivo entorno manufacturero de EE. UU., la eficiencia de planta depende tanto de la logística de materia prima como del tiempo de ciclo. Depender de un único punto de embarque expone a plantas en California o Pensilvania a cuellos de botella ferroviarios.',
      },
      {
        en: 'Maja World Wide mitigates supply chain volatility by operating 15+ strategic state distribution points backed by our headquarters in The Woodlands, TX — delivering 3,000+ MT monthly with predictable 24–72h replenishment.',
        es: 'Maja World Wide mitiga esta volatilidad operando más de 15 puntos estatales estratégicos respaldados por nuestra sede en The Woodlands, TX — entregando más de 3,000 TM mensuales con reposición predecible en 24–72h.',
      },
    ],
  },
  {
    id: 'virgin-vs-recycled',
    tag: { en: 'MATERIAL ENGINEERING', es: 'INGENIERÍA DE MATERIALES' },
    readTime: '5 min',
    date: 'Q4 2026',
    title: {
      en: 'Virgin vs. Recycled Resins: Which One Does Your Industry Need?',
      es: 'Resinas Vírgenes vs. Recicladas: ¿Cuál Necesita su Industria?',
    },
    excerpt: {
      en: 'Balancing FDA compliance, mechanical stress thresholds, and corporate ESG mandates with virgin and re-engineered PCR/PIR blends.',
      es: 'Equilibrando cumplimiento FDA, resistencia mecánica y mandatos ESG con resinas vírgenes y mezclas PCR/PIR.',
    },
    body: [
      {
        en: 'Direct food-contact packaging, medical syringes, and high-pressure PE100 gas piping require the absolute molecular purity and narrow weight distribution of certified virgin resins.',
        es: 'El empaque en contacto directo con alimentos, dispositivos médicos y tubería de presión exigen la pureza molecular absoluta de resinas vírgenes certificadas.',
      },
      {
        en: 'Conversely, secondary packaging, industrial pallets, drainage piping, and non-cosmetic automotive components achieve substantial cost savings and -68% CO₂ reductions by adopting Maja’s ASTM-verified PCR and PIR grades.',
        es: 'Por otro lado, empaques secundarios, tarimas, drenaje y componentes automotrices internos logran ahorros relevantes y 68% menos emisiones con nuestros grados PCR y PIR verificados bajo norma ASTM.',
      },
    ],
  },
  {
    id: 'circular-polymers-future',
    tag: { en: 'SUSTAINABILITY & ESG', es: 'SOSTENIBILIDAD Y ESG' },
    readTime: '4 min',
    date: 'Q4 2026',
    title: {
      en: 'The Role of Recycled Polymers in Building a Sustainable Future',
      es: 'El Rol de los Polímeros Reciclados en un Futuro Industrial Sostenible',
    },
    excerpt: {
      en: 'How twin-screw melt filtration and NIR optical sorting closed the performance gap between circular plastics and virgin feedstocks.',
      es: 'Cómo la filtración por fusión y la separación óptica cerraron la brecha de desempeño frente a resinas vírgenes.',
    },
    body: [
      {
        en: 'Sustainability is no longer an optional CSR initiative — major U.S. retailers and automotive OEMs now enforce strict minimum recycled-content thresholds across packaging and molded parts.',
        es: 'La sostenibilidad dejó de ser opcional: grandes cadenas y armadoras en EE. UU. ahora exigen porcentajes mínimos de contenido reciclado en empaques y piezas moldeadas.',
      },
      {
        en: 'By pairing high-purity NIR sorting with tight MFI stabilization, Maja World Wide supplies recycled HDPE, PP, and LLDPE pellets engineered to run seamlessly on existing virgin tooling.',
        es: 'Al combinar separación óptica NIR con estabilización estricta de MFI, Maja World Wide suministra pellets reciclados de HDPE, PP y LLDPE listos para correr en moldes existentes.',
      },
    ],
  },
];

export const EXPRESS_POLYMER_SKUS: ExpressPolymerSKU[] = [
  {
    id: 'sku-hdpe',
    sku: 'MWW-HDPE-5502',
    title: 'Virgin HDPE Blow Molding (5502 Grade)',
    category: 'Polyethylene (PE)',
    grade: 'Virgin',
    mfi: '0.35 g/10min',
    packaging: { en: '25kg Bags / Gaylord / Bulk Silo', es: 'Sacos 25kg / Gaylord / Silo' },
    pricePerMT: 1145,
    originHub: 'Houston, TX',
    inStockMT: 420,
  },
  {
    id: 'sku-pp',
    sku: 'MWW-PP-IC20',
    title: 'Virgin PP Impact Copolymer (Automotive/Crate)',
    category: 'Polypropylene (PP)',
    grade: 'Virgin',
    mfi: '20.0 g/10min',
    packaging: { en: '1,000kg SuperSacks / Railcar', es: 'Súper Sacos 1,000kg / Tolva' },
    pricePerMT: 1210,
    originHub: 'The Woodlands, TX',
    inStockMT: 310,
  },
  {
    id: 'sku-rhdpe',
    sku: 'MWW-rHDPE-PCR',
    title: 'Certified rHDPE Natural PCR Pellet',
    category: 'Recycled Polymers (PCR)',
    grade: 'Recycled',
    mfi: '0.45 g/10min',
    packaging: { en: 'Gaylord Boxes (1,500 lb)', es: 'Cajas Gaylord (1,500 lb)' },
    pricePerMT: 1025,
    originHub: 'Los Angeles, CA',
    inStockMT: 265,
  },
  {
    id: 'sku-tpee',
    sku: 'MWW-TPEE-55D',
    title: 'Specialty TPEE Elastomer Shore 55D',
    category: 'TPEE & Engineering',
    grade: 'Specialty',
    mfi: '12.0 g/10min',
    packaging: { en: '25kg Moisture-Barrier Foil Bags', es: 'Sacos Barrera Humedad 25kg' },
    pricePerMT: 2840,
    originHub: 'Chicago, IL',
    inStockMT: 85,
  },
];

export interface PartnerReview {
  id: string;
  initials: string;
  author: string;
  role: LocalizedText;
  companyType: LocalizedText;
  city: string;
  quote: LocalizedText;
  impactValue: string;
  impactLabel: LocalizedText;
  suppliedSku: string;
  polymerCategory: string;
  grade: 'Virgin' | 'Recycled' | 'Hybrid';
  yearsPartner: string;
}

export const PARTNER_REVIEWS: PartnerReview[] = [
  {
    id: 'rev-houston',
    initials: 'MR',
    author: 'Marcus Reynolds',
    role: {
      en: 'VP of Extrusion Operations',
      es: 'VP de Operaciones de Extrusión',
    },
    companyType: {
      en: 'High-Barrier Flexible Packaging Plant',
      es: 'Planta de Empaque Flexible de Alta Barrera',
    },
    city: 'Houston, TX',
    quote: {
      en: 'In four years running Maja’s Virgin LLDPE and HDPE on 24/7 high-speed blown-film lines, we have recorded zero unplanned resin stops. Every lot matches its Melt Flow Certificate to the decimal.',
      es: 'En cuatro años corriendo LLDPE y HDPE virgen de Maja en líneas continuas 24/7 de película soplada, registramos cero paros no programados por materia prima. Cada lote coincide al decimal con su CoA.',
    },
    impactValue: '0 hrs',
    impactLabel: {
      en: 'Resin Downtime in 4 Years',
      es: 'Paros por Resina en 4 Años',
    },
    suppliedSku: 'MWW-LLDPE-C6',
    polymerCategory: 'Polyethylene (PE)',
    grade: 'Virgin',
    yearsPartner: '4+ YRS',
  },
  {
    id: 'rev-la',
    initials: 'EC',
    author: 'Elena Castellanos',
    role: {
      en: 'Director of Sustainable Packaging',
      es: 'Directora de Empaque Sustentable',
    },
    companyType: {
      en: 'Consumer & Personal Care Blow Molder',
      es: 'Transformador de Envases por Soplado',
    },
    city: 'Los Angeles, CA',
    quote: {
      en: 'Most recycled resins forced us to slow cycle times. Maja’s certified natural rHDPE dropped straight into our California tooling at full virgin line speed while cutting resin carbon emissions by 68%.',
      es: 'La mayoría de resinas recicladas nos obligaban a bajar velocidad de ciclo. El rHDPE natural certificado de Maja entró directo a nuestros moldes en California a velocidad virgen reduciendo 68% la huella de carbono.',
    },
    impactValue: '-68%',
    impactLabel: {
      en: 'Verified CO₂e Footprint',
      es: 'Reducción Verificada CO₂e',
    },
    suppliedSku: 'MWW-rHDPE-NAT',
    polymerCategory: 'Recycled Polymers',
    grade: 'Recycled',
    yearsPartner: '3+ YRS',
  },
  {
    id: 'rev-detroit',
    initials: 'DK',
    author: 'David Kowalski',
    role: {
      en: 'Chief Procurement Officer',
      es: 'Director General de Compras',
    },
    companyType: {
      en: 'Tier-1 Automotive Molding Group',
      es: 'Grupo Moldeador Automotriz Tier-1',
    },
    city: 'Detroit, MI',
    quote: {
      en: 'Having Maja hold dedicated Impact PP and TPEE buffer stock in the Great Lakes corridor cut our replenishment window to 36 hours. They operate like an extension of our plant, not a broker.',
      es: 'Tener inventario dedicado de PP de Impacto y TPEE con Maja en Grandes Lagos redujo nuestro reabastecimiento a 36 horas. Operan como una extensión de nuestra planta, no como un intermediario.',
    },
    impactValue: '36h',
    impactLabel: {
      en: 'JIT Hub Replenishment',
      es: 'Reposición JIT a Planta',
    },
    suppliedSku: 'MWW-PP-IC18',
    polymerCategory: 'Polypropylene (PP)',
    grade: 'Virgin',
    yearsPartner: '6+ YRS',
  },
  {
    id: 'rev-atlanta',
    initials: 'SL',
    author: 'Sarah Lindqvist',
    role: {
      en: 'Plant Operations Director',
      es: 'Directora de Operaciones de Planta',
    },
    companyType: {
      en: 'Technical Spunbond & Non-Wovens Mill',
      es: 'Planta de Textiles Técnicos Spunbond',
    },
    city: 'Atlanta, GA',
    quote: {
      en: 'Spinneret cleanliness is everything at 35 MFI. Maja’s homopolymer polypropylene runs week after week without screen-pack pressure spikes, backed by quarterly railcar pricing we can forecast on.',
      es: 'La limpieza submicrónica lo es todo a 35 MFI. El polipropileno homopolímero de Maja corre semana tras semana sin picos de presión en filtros, con contratos trimestrales por ferrotolva totalmente predecibles.',
    },
    impactValue: '99.98%',
    impactLabel: {
      en: 'Melt Filtration Purity',
      es: 'Pureza de Filtración',
    },
    suppliedSku: 'MWW-PP-H35',
    polymerCategory: 'Polypropylene (PP)',
    grade: 'Virgin',
    yearsPartner: '5+ YRS',
  },
  {
    id: 'rev-philly',
    initials: 'JT',
    author: 'Jonathan Vance',
    role: {
      en: 'VP of Supply Chain',
      es: 'VP de Cadena de Suministro',
    },
    companyType: {
      en: 'Municipal Infrastructure & Pipe Extruder',
      es: 'Extrusora de Tubería e Infraestructura',
    },
    city: 'Philadelphia, PA',
    quote: {
      en: 'When coastal rail bottlenecks hit the Northeast, Maja routed pneumatic bulk tankers from their Pennsylvania terminal overnight. That reliability kept a 480-ton municipal contract ahead of schedule.',
      es: 'Cuando hubo cuellos de botella ferroviarios en el Noreste, Maja despachó pipas neumáticas desde su terminal de Pensilvania de un día para otro, salvando un contrato municipal de 480 toneladas.',
    },
    impactValue: '480 MT',
    impactLabel: {
      en: 'Monthly Silo Contract',
      es: 'Contrato Mensual a Silo',
    },
    suppliedSku: 'MWW-HDPE-BM55',
    polymerCategory: 'Polyethylene (PE)',
    grade: 'Virgin',
    yearsPartner: '7+ YRS',
  },
];

export const UI_COPY = {
  nav: {
    about: { en: 'About Us', es: 'Nosotros' },
    products: { en: 'Products', es: 'Productos' },
    industries: { en: 'Industries', es: 'Industrias' },
    blog: { en: 'Blog', es: 'Blog' },
    contact: { en: 'Contact', es: 'Contacto' },
    cta: { en: 'Get a Quote', es: 'Cotizar Ahora' },
    mailTooltip: { en: 'Direct U.S. Sales Mail', es: 'Correo Directo Ventas EE. UU.' },
    usExclusive: { en: 'USA ONLY SERVICE', es: 'SERVICIO EXCLUSIVO EE. UU.' },
  },
  hero: {
    eyebrow: {
      en: 'EXCLUSIVE U.S. POLYMER DISTRIBUTION • THE WOODLANDS, TX',
      es: 'DISTRIBUCIÓN EXCLUSIVA EN EE. UU. • THE WOODLANDS, TX',
    },
    titleLine1: {
      en: 'Precision Polymers.',
      es: 'Polímeros de Precisión.',
    },
    titleLine2: {
      en: 'Engineered for American Industry.',
      es: 'Ingeniería para la Industria de EE. UU.',
    },
    subtitle: {
      en: '20+ years delivering virgin resins, specialty TPEE elastomers, and certified circular polymers across all 48 contiguous U.S. states with surgical supply-chain certainty.',
      es: 'Más de 20 años suministrando resinas vírgenes, elastómeros TPEE y polímeros circulares certificados en los 48 estados contiguos de EE. UU. con certeza logística absoluta.',
    },
    primaryCta: { en: 'Request Allocation', es: 'Solicitar Asignación' },
    secondaryCta: { en: 'Explore 3D Lineup', es: 'Explorar Portafolio 3D' },
    directStoreCta: { en: 'Polymer Sales Express', es: 'Venta Directa Polímeros' },
  },
};
