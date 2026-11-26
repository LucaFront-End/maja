import type { LocalizedText } from './majaData';

export interface ProductGradeSKU {
  sku: string;
  name: string;
  processBadge: LocalizedText;
  mfiValue: string;
  densityValue: string;
  tensileMPa: number;
  flexuralModulusMPa: number;
  izodImpact: string;
  vicatTempC: number;
  barrelTempRangeC: [number, number];
  moldTempRangeC: [number, number];
  /** Normalized 0..100 radar scores: [Flow, Impact, Clarity, Stiffness, Thermal] */
  radarScores: [number, number, number, number, number];
  /** Shear viscosity curve (Pa·s) across 6 shear rates (10^1 .. 10^3.5 s^-1) at reference 210°C */
  baseViscosityCurve: [number, number, number, number, number, number];
  targetApplications: LocalizedText;
  astmMethodSummary: string;
}

export interface PhysicsBenchStage {
  step: string;
  label: LocalizedText;
  headline: LocalizedText;
  caption: LocalizedText;
  primaryMetric: string;
  primaryUnit: string;
  secondaryReadout: LocalizedText;
}

export interface GenesisAct {
  act: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  blueprintMetric: string;
  blueprintLabel: LocalizedText;
  image: string;
}

export interface PolymerProductDetail {
  id: 'pe' | 'pp' | 'ps' | 'tpee' | 'recycled';
  slug: string;
  casNumber: string;
  polymerFamilyTitle: LocalizedText;
  heroMonumentTitle: LocalizedText;
  heroWhisper: LocalizedText;
  ior: string;
  molecularStructureLabel: LocalizedText;
  accentHex: string;
  secondaryHex: string;
  heroImage: string;
  heroSpecs: {
    label: LocalizedText;
    value: string;
  }[];
  physicsProfile: {
    flowSpeed: number;
    elasticAmplitude: number;
    crystalOrder: number;
    stages: [PhysicsBenchStage, PhysicsBenchStage, PhysicsBenchStage];
  };
  grades: ProductGradeSKU[];
  genesisActs: [GenesisAct, GenesisAct, GenesisAct];
  packagingLeadNote: LocalizedText;
}

export const PRODUCT_DETAILS_BY_ID: Record<PolymerProductDetail['id'], PolymerProductDetail> = {
  pe: {
    id: 'pe',
    slug: 'polyethylene-pe',
    casNumber: 'CAS 9002-88-4',
    polymerFamilyTitle: {
      en: 'Polyethylene · HDPE / LDPE / LLDPE',
      es: 'Polietileno · HDPE / LDPE / LLDPE',
    },
    heroMonumentTitle: {
      en: 'Polyethylene.',
      es: 'Polietileno.',
    },
    heroWhisper: {
      en: 'From bimodal 100-year pressure pipe to sub-20-micron puncture-proof stretch film.',
      es: 'Desde tubería bimodal de 100 años hasta película stretch ultradelgada anticorte.',
    },
    ior: '1.54 nD',
    molecularStructureLabel: {
      en: 'Orthorhombic Crystalline Folded-Chain',
      es: 'Cadena Plegada Cristalina Ortorrómbica',
    },
    accentHex: '#7AD626',
    secondaryHex: '#38BDF8',
    heroImage: '/images/product-pe.jpg',
    heroSpecs: [
      { label: { en: 'Density Window', es: 'Ventana de Densidad' }, value: '0.918 – 0.965 g/cm³' },
      { label: { en: 'Melt Flow (190°C)', es: 'Fluidez MFI (190°C)' }, value: '0.25 – 22.0 g/10m' },
      { label: { en: 'Lot Purity', es: 'Pureza por Lote' }, value: '99.98% FDA' },
    ],
    physicsProfile: {
      flowSpeed: 1.0,
      elasticAmplitude: 0.78,
      crystalOrder: 0.88,
      stages: [
        {
          step: '01',
          label: { en: 'Rheology', es: 'Reología' },
          headline: {
            en: 'Zero melt-fracture shear thinning.',
            es: 'Adelgazamiento por corte sin fractura de fundido.',
          },
          caption: {
            en: 'Tailored bimodal molecular weight distribution keeps bubble stability locked at maximum extruder RPM.',
            es: 'Distribución bimodal de peso molecular que mantiene estabilidad de burbuja al máximo RPM de extrusión.',
          },
          primaryMetric: '0.35',
          primaryUnit: 'g / 10 min HMW',
          secondaryReadout: {
            en: '190°C / 2.16 kg · ASTM D1238',
            es: '190°C / 2.16 kg · ASTM D1238',
          },
        },
        {
          step: '02',
          label: { en: 'Mechanics', es: 'Mecánica' },
          headline: {
            en: 'ESCR endurance under chemical & hydrostatic stress.',
            es: 'Resistencia ESCR ante carga química e hidrostática.',
          },
          caption: {
            en: 'Hexene & octene short-chain branches tie crystalline lamellae together to arrest slow crack growth.',
            es: 'Ramificaciones C6 y C8 enlazan las lamelas cristalinas deteniendo la propagación de fisuras.',
          },
          primaryMetric: '>1,000',
          primaryUnit: 'hrs ESCR F50',
          secondaryReadout: {
            en: '32 MPa Tensile · 680% Elongation',
            es: '32 MPa Tensión · 680% Elongación',
          },
        },
        {
          step: '03',
          label: { en: 'Crystallinity', es: 'Cristalinidad' },
          headline: {
            en: '84% orthorhombic barrier lock down to -60°C.',
            es: '84% de empaquetamiento ortorrómbico hasta -60°C.',
          },
          caption: {
            en: 'Sub-zero impact ductility paired with moisture-vapor barrier perfection for FDA & municipal lines.',
            es: 'Ductilidad bajo cero y barrera absoluta al vapor de agua para grado alimenticio e infraestructura.',
          },
          primaryMetric: '84%',
          primaryUnit: 'Crystalline Phase',
          secondaryReadout: {
            en: '-60°C Brittle Point · +130°C Peak',
            es: '-60°C Fragilidad · +130°C Pico',
          },
        },
      ],
    },
    grades: [
      {
        sku: 'MWW-HDPE-BM55',
        name: 'HDPE Copolymer Blow Molding 5502',
        processBadge: { en: 'Extrusion Blow Molding', es: 'Soplado de Extrusión' },
        mfiValue: '0.35 g/10min',
        densityValue: '0.955 g/cm³',
        tensileMPa: 29,
        flexuralModulusMPa: 1350,
        izodImpact: '240 J/m',
        vicatTempC: 127,
        barrelTempRangeC: [185, 215],
        moldTempRangeC: [15, 35],
        radarScores: [38, 88, 46, 86, 82],
        baseViscosityCurve: [3400, 2250, 1380, 790, 420, 215],
        targetApplications: {
          en: 'Jerrycans, household chemical bottles, industrial containers & food jugs',
          es: 'Porrones industriales, envases químicos, galones alimenticios y tambores',
        },
        astmMethodSummary: 'ASTM D1238 · ASTM D1505 · FDA 21 CFR 177.1520',
      },
      {
        sku: 'MWW-LLDPE-C6',
        name: 'LLDPE C6 Hexene High-Puncture Film',
        processBadge: { en: 'Blown & Cast Stretch Film', es: 'Película Soplada y Cast' },
        mfiValue: '1.0 – 2.0 g/10min',
        densityValue: '0.918 g/cm³',
        tensileMPa: 36,
        flexuralModulusMPa: 340,
        izodImpact: 'No Break',
        vicatTempC: 102,
        barrelTempRangeC: [195, 235],
        moldTempRangeC: [20, 35],
        radarScores: [58, 97, 88, 42, 68],
        baseViscosityCurve: [2100, 1490, 960, 580, 330, 175],
        targetApplications: {
          en: 'High-prestretch pallet wrap, heavy-duty agricultural & multilayer barrier films',
          es: 'Película stretch de alto pre-estirado, empaque agrícola y coextrusión multicapa',
        },
        astmMethodSummary: 'ASTM D1709 Dart >420g · FDA Direct Food Contact',
      },
      {
        sku: 'MWW-HDPE-PE4710',
        name: 'HDPE Bimodal PE4710 / PE100 Pressure Pipe',
        processBadge: { en: 'Municipal Pipe & Sheet', es: 'Tubería de Presión y Lámina' },
        mfiValue: '0.08 g/10min (HLMI 8.5)',
        densityValue: '0.959 g/cm³',
        tensileMPa: 34,
        flexuralModulusMPa: 1520,
        izodImpact: '310 J/m',
        vicatTempC: 130,
        barrelTempRangeC: [195, 225],
        moldTempRangeC: [18, 30],
        radarScores: [28, 95, 35, 96, 86],
        baseViscosityCurve: [4600, 2950, 1760, 980, 510, 260],
        targetApplications: {
          en: 'Potable water mains, natural gas distribution, mining slurry & geothermal conduits',
          es: 'Redes de agua potable, gas natural, conducción minera y ductos geotérmicos',
        },
        astmMethodSummary: 'ASTM D3350 Cell 445574C · NSF/ANSI 61 · PPI TR-4',
      },
      {
        sku: 'MWW-LDPE-INJ22',
        name: 'LDPE High-Flow Optical & Closure Grade',
        processBadge: { en: 'High-Speed Injection', es: 'Inyección Alta Velocidad' },
        mfiValue: '22.0 g/10min',
        densityValue: '0.923 g/cm³',
        tensileMPa: 17,
        flexuralModulusMPa: 260,
        izodImpact: 'No Break',
        vicatTempC: 94,
        barrelTempRangeC: [170, 210],
        moldTempRangeC: [15, 30],
        radarScores: [94, 78, 84, 34, 60],
        baseViscosityCurve: [680, 510, 355, 225, 140, 82],
        targetApplications: {
          en: 'Flexible snap lids, medical caps, color masterbatch carrier & thin-wall seals',
          es: 'Tapas flexibles, cierres farmacéuticos, carrier de masterbatch y sellos',
        },
        astmMethodSummary: 'ASTM D1238 · USP Class VI / FDA 177.1520',
      },
    ],
    genesisActs: [
      {
        act: '01',
        eyebrow: { en: 'GAS-PHASE & SLURRY PURITY', es: 'PUREZA FASE GAS Y SLURRY' },
        title: {
          en: 'Sub-50 ppm gel count before it enters your silo.',
          es: 'Menos de 50 ppm de geles antes de tocar tu silo.',
        },
        summary: {
          en: 'Direct Gulf Coast reactor lots screened for catalyst ash, volatiles, and narrow comonomer dispersion.',
          es: 'Lotes directos de reactor en la Costa del Golfo auditados en cenizas, volátiles y dispersión de comonómero.',
        },
        blueprintMetric: '<50 ppm',
        blueprintLabel: { en: 'Micro-Gel Threshold', es: 'Umbral de Micro-Geles' },
        image: '/images/story-01-materials.jpg',
      },
      {
        act: '02',
        eyebrow: { en: 'DIE SWELL & BUBBLE LOCK', es: 'HINCHAMIENTO Y BURBUJA' },
        title: {
          en: 'Uniform parison wall & gauge precision at full line speed.',
          es: 'Espesor de vela y calibre uniforme a máxima velocidad.',
        },
        summary: {
          en: 'Predictable extensional viscosity prevents parison sag in large drums and edge-weave on 9-layer cast lines.',
          es: 'Viscosidad extensional controlada que evita colapso de vela en tambores y oscilación en líneas de 9 capas.',
        },
        blueprintMetric: '±1.2%',
        blueprintLabel: { en: 'Film Gauge Stability', es: 'Estabilidad de Calibre' },
        image: '/images/industry-packaging.jpg',
      },
      {
        act: '03',
        eyebrow: { en: 'FINISHED INDUSTRIAL PART', es: 'PIEZA INDUSTRIAL EN SERVICIO' },
        title: {
          en: '100-year buried infrastructure & zero-leak containment.',
          es: 'Infraestructura de 100 años y contención cero fugas.',
        },
        summary: {
          en: 'Delivered nationwide from Texas, California, Georgia, Illinois, and Pennsylvania terminals in 24–72h.',
          es: 'Despachado en EE. UU. desde terminales en Texas, California, Georgia, Illinois y Pensilvania en 24–72h.',
        },
        blueprintMetric: '100 YRS',
        blueprintLabel: { en: 'Hydrostatic Service Rating', es: 'Vida Útil Hidrostática' },
        image: '/images/product-pe.jpg',
      },
    ],
    packagingLeadNote: {
      en: 'Stocked in Houston, Los Angeles, Chicago & Philadelphia · Bulk Railcar, Pneumatic Tanker & 25kg Trial Bags.',
      es: 'Stock activo en Houston, Los Ángeles, Chicago y Filadelfia · Ferrotolva, Pipa Neumática y Sacos Muestra 25kg.',
    },
  },

  pp: {
    id: 'pp',
    slug: 'polypropylene-pp',
    casNumber: 'CAS 9003-07-0',
    polymerFamilyTitle: {
      en: 'Polypropylene · Homo / Random / Impact',
      es: 'Polipropileno · Homo / Random / Impacto',
    },
    heroMonumentTitle: {
      en: 'Polypropylene.',
      es: 'Polipropileno.',
    },
    heroWhisper: {
      en: 'Isotactic 3₁ helical stiffness at 0.900 g/cm³ — the lightest structural commodity polymer on earth.',
      es: 'Rigidez helicoidal isotáctica 3₁ a 0.900 g/cm³ — la resina estructural más ligera de la industria.',
    },
    ior: '1.49 nD',
    molecularStructureLabel: {
      en: 'Isotactic 3₁ Helical & Heterophasic Matrix',
      es: 'Hélice Isotáctica 3₁ y Matriz Heterofásica',
    },
    accentHex: '#8ED242',
    secondaryHex: '#A3E635',
    heroImage: '/images/product-pp.jpg',
    heroSpecs: [
      { label: { en: 'Specific Gravity', es: 'Peso Específico' }, value: '0.900 – 0.905 g/cm³' },
      { label: { en: 'Melt Flow (230°C)', es: 'Fluidez MFI (230°C)' }, value: '2.0 – 55.0 g/10m' },
      { label: { en: 'Melting Peak', es: 'Punto de Fusión' }, value: '165°C Autoclave' },
    ],
    physicsProfile: {
      flowSpeed: 1.45,
      elasticAmplitude: 0.92,
      crystalOrder: 0.82,
      stages: [
        {
          step: '01',
          label: { en: 'Rheology', es: 'Reología' },
          headline: {
            en: 'Ultra-fast cavity fill up to 55 MFI without flash.',
            es: 'Llenado ultrarrápido hasta 55 MFI sin rebaba.',
          },
          caption: {
            en: 'Controlled-rheology peroxide-free grades slash thin-wall injection cycle times by up to 18%.',
            es: 'Grados de reología controlada que reducen hasta 18% el tiempo de ciclo en inyección de pared delgada.',
          },
          primaryMetric: '55.0',
          primaryUnit: 'g / 10 min Max MFI',
          secondaryReadout: {
            en: '230°C / 2.16 kg · Sub-Micron Clean',
            es: '230°C / 2.16 kg · Filtración Submicrónica',
          },
        },
        {
          step: '02',
          label: { en: 'Mechanics', es: 'Mecánica' },
          headline: {
            en: 'Living-hinge fatigue & heterophasic -30°C impact absorption.',
            es: 'Fatiga infinita en bisagra viva e impacto heterofásico a -30°C.',
          },
          caption: {
            en: 'Dispersed EPR elastomer micro-domains absorb multi-axial automotive crash energy without stress whitening.',
            es: 'Micro-dominios elastoméricos EPR absorben energía multiaxial automotriz sin blanqueamiento por esfuerzo.',
          },
          primaryMetric: '1,780',
          primaryUnit: 'MPa Flex Modulus',
          secondaryReadout: {
            en: '37 MPa Yield · >1M Hinge Cycles',
            es: '37 MPa Fluencia · >1M Ciclos Bisagra',
          },
        },
        {
          step: '03',
          label: { en: 'Thermal', es: 'Térmica' },
          headline: {
            en: '165°C steam-sterilization & under-hood thermal stability.',
            es: '165°C de resistencia a autoclave y compartimento de motor.',
          },
          caption: {
            en: 'Nucleated alpha-crystalline lamellae hold dimensional flatness straight out of high-speed hot-runner molds.',
            es: 'Lamelas alfa-cristalinas nucleadas conservan planicidad dimensional al salir de colada caliente.',
          },
          primaryMetric: '165°C',
          primaryUnit: 'Crystalline Melt',
          secondaryReadout: {
            en: 'HDT 112°C @ 0.45 MPa · UL 94 HB',
            es: 'HDT 112°C @ 0.45 MPa · UL 94 HB',
          },
        },
      ],
    },
    grades: [
      {
        sku: 'MWW-PP-IC20',
        name: 'PP Heterophasic Impact Copolymer 20 MFI',
        processBadge: { en: 'Automotive & Crate Injection', es: 'Inyección Automotriz y Cajas' },
        mfiValue: '20.0 g/10min',
        densityValue: '0.902 g/cm³',
        tensileMPa: 28,
        flexuralModulusMPa: 1420,
        izodImpact: '410 J/m (-20°C)',
        vicatTempC: 150,
        barrelTempRangeC: [210, 250],
        moldTempRangeC: [25, 50],
        radarScores: [76, 94, 42, 82, 88],
        baseViscosityCurve: [1450, 980, 620, 365, 205, 112],
        targetApplications: {
          en: 'Tier-1 bumper fascias, EV battery housings, heavy pails & returnable logistics totes',
          es: 'Fascias automotrices Tier-1, carcasas de batería EV, cubetas industriales y cajas',
        },
        astmMethodSummary: 'ASTM D1238 · SAE J2260 · UL 94 HB',
      },
      {
        sku: 'MWW-PP-H35',
        name: 'PP Homopolymer Spunbond & Fiber Grade',
        processBadge: { en: 'Spunbond & Multifilament', es: 'Spunbond y Multifilamento' },
        mfiValue: '35.0 g/10min',
        densityValue: '0.905 g/cm³',
        tensileMPa: 37,
        flexuralModulusMPa: 1680,
        izodImpact: '42 J/m',
        vicatTempC: 156,
        barrelTempRangeC: [220, 260],
        moldTempRangeC: [20, 40],
        radarScores: [92, 48, 68, 91, 93],
        baseViscosityCurve: [890, 640, 410, 245, 142, 78],
        targetApplications: {
          en: 'Medical surgical non-wovens, filtration media, geotextiles & high-tenacity strapping',
          es: 'No tejidos quirúrgicos médicos, medios filtrantes, geotextiles y flejes técnicos',
        },
        astmMethodSummary: 'ISO 10993 Biocompatible · Anti-Gas-Fading Stabilized',
      },
      {
        sku: 'MWW-PP-RCP45',
        name: 'PP Millad-Clarified Random Copolymer',
        processBadge: { en: 'Thin-Wall & Medical Clear', es: 'Pared Delgada y Grado Médico' },
        mfiValue: '45.0 g/10min',
        densityValue: '0.901 g/cm³',
        tensileMPa: 31,
        flexuralModulusMPa: 1180,
        izodImpact: '68 J/m',
        vicatTempC: 138,
        barrelTempRangeC: [205, 245],
        moldTempRangeC: [15, 35],
        radarScores: [96, 66, 94, 72, 80],
        baseViscosityCurve: [720, 520, 340, 205, 118, 66],
        targetApplications: {
          en: 'Syringe barrels, microwaveable crystal food containers & high-clarity housewares',
          es: 'Cilindros de jeringa, envases transparentes para microondas y contenedores ópticos',
        },
        astmMethodSummary: 'Haze <7% (1mm) · FDA 21 CFR 177.1520 · USP Class VI',
      },
      {
        sku: 'MWW-PP-TF03',
        name: 'PP High-Melt-Strength Thermoforming 3 MFI',
        processBadge: { en: 'Sheet Extrusion & Thermoform', es: 'Lámina y Termoformado' },
        mfiValue: '3.2 g/10min',
        densityValue: '0.905 g/cm³',
        tensileMPa: 38,
        flexuralModulusMPa: 1820,
        izodImpact: '55 J/m',
        vicatTempC: 158,
        barrelTempRangeC: [215, 250],
        moldTempRangeC: [30, 60],
        radarScores: [42, 62, 74, 96, 95],
        baseViscosityCurve: [2980, 1940, 1190, 680, 370, 192],
        targetApplications: {
          en: 'Hot-fill beverage cups, rigid barrier trays, corrugated sheet & chemical tanks',
          es: 'Vasos hot-fill, charolas rígidas de barrera, lámina corrugada y tanques químicos',
        },
        astmMethodSummary: 'ASTM D790 High-Modulus Nucleated · Hot-Fill 121°C',
      },
    ],
    genesisActs: [
      {
        act: '01',
        eyebrow: { en: 'Ziegler-Natta & Metallocene Stereo-Control', es: 'Estereocontrol Metaloceno' },
        title: {
          en: '98.5% isotactic index for crisp crystalline snap.',
          es: '98.5% de índice isotáctico para rigidez inmediata.',
        },
        summary: {
          en: 'Ultra-low xylene solubles guarantee odorless, taste-free pellets ready for medical and food-contact molding.',
          es: 'Solubles en xileno ultrabajos garantizan pellets sin olor ni transferencia para moldeo médico y alimenticio.',
        },
        blueprintMetric: '98.5%',
        blueprintLabel: { en: 'Isotacticity Index', es: 'Índice de Isotacticidad' },
        image: '/images/story-02-lab.jpg',
      },
      {
        act: '02',
        eyebrow: { en: 'SPINNERET & MULTI-CAVITY FLOW', es: 'FLUJO EN HILERA Y MULTICAVIDAD' },
        title: {
          en: '128-cavity hot runners & 4,000 m/min filament draw.',
          es: 'Moldes de 128 cavidades e hilatura a 4,000 m/min.',
        },
        summary: {
          en: 'Zero screen-pack pressure spikes across week-long spunbond campaigns and sub-4-second thin-wall cycles.',
          es: 'Cero picos de presión en mallas filtrantes durante campañas continuas de spunbond y ciclos bajo 4 segundos.',
        },
        blueprintMetric: '3.8 sec',
        blueprintLabel: { en: 'Thin-Wall Cycle Benchmark', es: 'Ciclo Pared Delgada' },
        image: '/images/industry-textiles.jpg',
      },
      {
        act: '03',
        eyebrow: { en: 'FINISHED INDUSTRIAL PART', es: 'PIEZA INDUSTRIAL EN SERVICIO' },
        title: {
          en: '22% lighter automotive modules & crystal medical devices.',
          es: 'Módulos automotrices 22% más ligeros y grado médico.',
        },
        summary: {
          en: 'JIT buffer allocations staged in The Woodlands, Detroit, Atlanta, and Inland Empire CA.',
          es: 'Inventario buffer Just-In-Time posicionado en The Woodlands, Detroit, Atlanta y California.',
        },
        blueprintMetric: '-22%',
        blueprintLabel: { en: 'Component Mass Reduction', es: 'Reducción de Peso' },
        image: '/images/product-pp.jpg',
      },
    ],
    packagingLeadNote: {
      en: 'Stocked in The Woodlands HQ, Detroit, Atlanta & SoCal · Railcar, 1,000kg SuperSacks & 25kg Trial Bags.',
      es: 'Stock en The Woodlands HQ, Detroit, Atlanta y California · Ferrotolva, Súper Sacos 1,000kg y Muestra 25kg.',
    },
  },

  ps: {
    id: 'ps',
    slug: 'polystyrene-ps',
    casNumber: 'CAS 9003-53-6',
    polymerFamilyTitle: {
      en: 'Polystyrene · Optical GPPS & HIPS',
      es: 'Poliestireno · GPPS Óptico y HIPS',
    },
    heroMonumentTitle: {
      en: 'Polystyrene.',
      es: 'Poliestireno.',
    },
    heroWhisper: {
      en: '90% optical light transmission and ±0.04% amorphous zero-shrink dimensional lock.',
      es: '90% de transmisión lumínica y precisión dimensional amorfa de ±0.04% sin contracción.',
    },
    ior: '1.59 nD',
    molecularStructureLabel: {
      en: 'Phenyl-Ring Amorphous Optical Glass Polymer',
      es: 'Polímero Amorfo de Anillo Fenilo Grado Óptico',
    },
    accentHex: '#60A5FA',
    secondaryHex: '#7AD626',
    heroImage: '/images/product-ps.jpg',
    heroSpecs: [
      { label: { en: 'Light Transmission', es: 'Transmisión Óptica' }, value: '90.2% ASTM D1003' },
      { label: { en: 'Mold Shrinkage', es: 'Contracción en Molde' }, value: '0.004 in/in' },
      { label: { en: 'Tensile Strength', es: 'Resistencia a Tensión' }, value: '45 MPa Rigid' },
    ],
    physicsProfile: {
      flowSpeed: 1.15,
      elasticAmplitude: 0.55,
      crystalOrder: 0.94,
      stages: [
        {
          step: '01',
          label: { en: 'Rheology', es: 'Reología' },
          headline: {
            en: 'Newtonian mirror-gloss replication of micro-optic prism tooling.',
            es: 'Replicación espejo de micro-prismas ópticos en molde.',
          },
          caption: {
            en: 'Amorphous melt transitions smoothly across glass-transition Tg without crystallization warpage or sink marks.',
            es: 'Transición vítrea amorfa libre de cristalización que elimina alabeo, rechupes y distorsión óptica.',
          },
          primaryMetric: '0.04%',
          primaryUnit: 'Dimensional Variance',
          secondaryReadout: {
            en: '200°C / 5.0 kg · Residual Monomer <200 ppm',
            es: '200°C / 5.0 kg · Monómero Residual <200 ppm',
          },
        },
        {
          step: '02',
          label: { en: 'Mechanics', es: 'Mecánica' },
          headline: {
            en: '3,100 MPa flexural rigidity or grafted polybutadiene toughness.',
            es: '3,100 MPa de módulo en GPPS o tenacidad injertada en HIPS.',
          },
          caption: {
            en: 'Salami-morphology rubber domains in HIPS arrest craze propagation during deep-draw appliance thermoforming.',
            es: 'Dominios de polibutadieno injertado en HIPS absorben impacto durante termoformado profundo de línea blanca.',
          },
          primaryMetric: '3,100',
          primaryUnit: 'MPa Flexural Modulus',
          secondaryReadout: {
            en: '45 MPa GPPS · 115 J/m HIPS Impact',
            es: '45 MPa GPPS · 115 J/m Impacto HIPS',
          },
        },
        {
          step: '03',
          label: { en: 'Optics & XPS', es: 'Óptica y XPS' },
          headline: {
            en: '1.59 refractive index clarity & R-5.0 closed-cell insulation.',
            es: 'Índice refractivo de 1.59 y aislamiento celda cerrada R-5.0.',
          },
          caption: {
            en: 'Sub-1.0% haze for LED light-guides and diagnostic labware, or high-viscosity cell lock for XPS foam board.',
            es: 'Haze menor a 1.0% para guías LED y diagnóstico clínico, o alta viscosidad para placa aislante XPS.',
          },
          primaryMetric: '<0.8%',
          primaryUnit: 'Optical Haze',
          secondaryReadout: {
            en: 'Vicat 104°C · UL 746B / FDA 177.1640',
            es: 'Vicat 104°C · UL 746B / FDA 177.1640',
          },
        },
      ],
    },
    grades: [
      {
        sku: 'MWW-GPPS-150',
        name: 'GPPS High-Molecular Optical Crystal',
        processBadge: { en: 'Optical Injection & XPS Sheet', es: 'Inyección Óptica y XPS' },
        mfiValue: '3.0 g/10min',
        densityValue: '1.045 g/cm³',
        tensileMPa: 48,
        flexuralModulusMPa: 3150,
        izodImpact: '22 J/m',
        vicatTempC: 104,
        barrelTempRangeC: [190, 240],
        moldTempRangeC: [30, 60],
        radarScores: [48, 35, 99, 97, 74],
        baseViscosityCurve: [2650, 1780, 1080, 610, 330, 170],
        targetApplications: {
          en: 'LED light-guide plates, medical Petri dishes, cuvettes & XPS architectural foam',
          es: 'Guías ópticas LED, cajas Petri médicas, cubetas de diagnóstico y espuma XPS',
        },
        astmMethodSummary: 'ASTM D4549 · Transmittance 90.2% · USP Class VI',
      },
      {
        sku: 'MWW-GPPS-HF14',
        name: 'GPPS High-Flow Thin-Wall Crystal 14 MFI',
        processBadge: { en: 'Fast-Cycle Multi-Cavity', es: 'Inyección Multicavidad Rápida' },
        mfiValue: '14.0 g/10min',
        densityValue: '1.040 g/cm³',
        tensileMPa: 42,
        flexuralModulusMPa: 2950,
        izodImpact: '19 J/m',
        vicatTempC: 96,
        barrelTempRangeC: [180, 225],
        moldTempRangeC: [20, 45],
        radarScores: [90, 32, 98, 91, 66],
        baseViscosityCurve: [980, 690, 440, 260, 148, 80],
        targetApplications: {
          en: 'Cosmetic compacts, crystal drinkware, display cases & precision laboratory pipettes',
          es: 'Estuches cosméticos, vasos cristalinos, vitrinas y pipetas de laboratorio',
        },
        astmMethodSummary: 'FDA 21 CFR 177.1640 · Haze 0.7%',
      },
      {
        sku: 'MWW-HIPS-475',
        name: 'HIPS ESCR Deep-Draw Thermoforming Grade',
        processBadge: { en: 'Appliance Liner Thermoform', es: 'Termoformado Línea Blanca' },
        mfiValue: '3.5 g/10min',
        densityValue: '1.045 g/cm³',
        tensileMPa: 27,
        flexuralModulusMPa: 2050,
        izodImpact: '115 J/m',
        vicatTempC: 99,
        barrelTempRangeC: [195, 240],
        moldTempRangeC: [30, 55],
        radarScores: [52, 86, 40, 79, 72],
        baseViscosityCurve: [2420, 1620, 990, 565, 305, 158],
        targetApplications: {
          en: 'Refrigerator inner door liners (cyclopentane resistant), dairy cups & industrial dunnage trays',
          es: 'Interiores de refrigerador resistentes a ciclopentano, envases lácteos y charolas',
        },
        astmMethodSummary: 'High Cyclopentane ESCR · UL 94 HB · FDA Compliant',
      },
      {
        sku: 'MWW-HIPS-GL85',
        name: 'HIPS Super-Gloss Injection Housing Grade',
        processBadge: { en: 'Consumer Electronics & POS', es: 'Electrónica y Displays' },
        mfiValue: '8.5 g/10min',
        densityValue: '1.048 g/cm³',
        tensileMPa: 31,
        flexuralModulusMPa: 2280,
        izodImpact: '96 J/m',
        vicatTempC: 98,
        barrelTempRangeC: [190, 235],
        moldTempRangeC: [35, 60],
        radarScores: [78, 80, 62, 84, 70],
        baseViscosityCurve: [1390, 960, 605, 355, 198, 106],
        targetApplications: {
          en: 'Small appliance enclosures, printer bezels, point-of-sale displays & smart home frames',
          es: 'Carcasas de electrodomésticos, biseles electrónicos, displays y marcos de precisión',
        },
        astmMethodSummary: '60° Specular Gloss >92 GU · RoHS / REACH',
      },
    ],
    genesisActs: [
      {
        act: '01',
        eyebrow: { en: 'CONTINUOUS MASS POLYMERIZATION', es: 'POLIMERIZACIÓN CONTINUA EN MASA' },
        title: {
          en: 'Water-white pellets free of yellowing oligomers.',
          es: 'Pellets cristal agua libres de oligómeros amarillentos.',
        },
        summary: {
          en: 'Vacuum devolatilization strips residual styrene monomer below 200 ppm for cleanroom medical molding.',
          es: 'Desvolatilización al vacío reduce el estireno residual bajo 200 ppm para moldeo en cuarto limpio.',
        },
        blueprintMetric: '<200 ppm',
        blueprintLabel: { en: 'Residual Monomer Purity', es: 'Pureza Monómero Residual' },
        image: '/images/story-02-lab.jpg',
      },
      {
        act: '02',
        eyebrow: { en: 'ZERO-SHRINK AMORPHOUS FREEZE', es: 'SOLIDIFICACIÓN AMORFA CERO CONTRACCIÓN' },
        title: {
          en: 'Optical prism fidelity & deep-draw corner wall uniformity.',
          es: 'Fidelidad óptica de prisma y espesor uniforme en termoformado.',
        },
        summary: {
          en: 'Isotropic cooling eliminates post-mold warpage across wide-span appliance liners and optical lenses.',
          es: 'Enfriamiento isotrópico elimina deformación post-moldeo en paneles amplios y lentes ópticos.',
        },
        blueprintMetric: '90.2%',
        blueprintLabel: { en: 'Luminous Transmittance', es: 'Transmitancia Lumínica' },
        image: '/images/industry-electronics.jpg',
      },
      {
        act: '03',
        eyebrow: { en: 'FINISHED INDUSTRIAL PART', es: 'PIEZA INDUSTRIAL EN SERVICIO' },
        title: {
          en: 'Diagnostic clarity, mirror enclosures & R-5 XPS envelopes.',
          es: 'Claridad diagnóstica, carcasas espejo y aislamiento XPS.',
        },
        summary: {
          en: 'Dispatched from Dallas, Los Angeles, Pittsburgh, and Chicago hubs in moisture-sealed liners or bulk.',
          es: 'Despachado desde hubs en Dallas, Los Ángeles, Pittsburgh y Chicago en bolsa sellada o granel.',
        },
        blueprintMetric: '1.59 nD',
        blueprintLabel: { en: 'Optical Refractive Index', es: 'Índice de Refracción' },
        image: '/images/product-ps.jpg',
      },
    ],
    packagingLeadNote: {
      en: 'Stocked in Dallas, Los Angeles, Pittsburgh & Chicago · Bulk Hopper, Gaylord Octabins & 25kg Trial Bags.',
      es: 'Stock en Dallas, Los Ángeles, Pittsburgh y Chicago · Ferrotolva, Octabines Gaylord y Muestra 25kg.',
    },
  },

  tpee: {
    id: 'tpee',
    slug: 'engineering-tpee-abs',
    casNumber: 'PBT-b-PTMG · CAS 9086-55-9',
    polymerFamilyTitle: {
      en: 'TPEE Block Elastomers & Engineering ABS',
      es: 'Elastómeros en Bloque TPEE y ABS de Ingeniería',
    },
    heroMonumentTitle: {
      en: 'TPEE & Engineering.',
      es: 'TPEE e Ingeniería.',
    },
    heroWhisper: {
      en: 'Vulcanized-rubber flex fatigue endurance fused with 20-second thermoplastic injection speed.',
      es: 'Resistencia a la fatiga del caucho vulcanizado con ciclos de inyección termoplástica de 20 segundos.',
    },
    ior: '1.52 nD',
    molecularStructureLabel: {
      en: 'Crystalline PBT Hard-Block + Polyether Soft-Segment',
      es: 'Bloque Duro PBT Cristalino + Segmento Suave Poliéter',
    },
    accentHex: '#A3E635',
    secondaryHex: '#60A5FA',
    heroImage: '/images/product-tpee.jpg',
    heroSpecs: [
      { label: { en: 'Thermal Window', es: 'Ventana Operativa' }, value: '-40°C to +148°C' },
      { label: { en: 'Hardness Spectrum', es: 'Rango de Dureza' }, value: 'Shore 40D – 72D' },
      { label: { en: 'Tensile Ultimate', es: 'Tensión Última' }, value: '49 MPa Dynamic' },
    ],
    physicsProfile: {
      flowSpeed: 1.25,
      elasticAmplitude: 1.35,
      crystalOrder: 0.78,
      stages: [
        {
          step: '01',
          label: { en: 'Melt Phase', es: 'Fase Fundida' },
          headline: {
            en: 'Rapid PBT hard-segment crystallization cuts cycle time 65% vs. rubber.',
            es: 'Cristalización rápida de bloques PBT reduce 65% el ciclo frente al caucho.',
          },
          caption: {
            en: 'Zero vulcanization curing — flows cleanly into ultra-thin bellows, corrugated boots, and robotic cable jackets.',
            es: 'Sin vulcanización: fluye con precisión en fuelles delgados, guardapolvos y recubrimiento robótico.',
          },
          primaryMetric: '-65%',
          primaryUnit: 'Cycle Time vs. EPDM',
          secondaryReadout: {
            en: '230°C / 2.16 kg · Pre-Dried Foil Sealed',
            es: '230°C / 2.16 kg · Empaque Barrera Aluminio',
          },
        },
        {
          step: '02',
          label: { en: 'Elastic Recovery', es: 'Memoria Elástica' },
          headline: {
            en: '5,000,000+ Ross flex cycles without micro-tearing or creep.',
            es: 'Más de 5,000,000 de ciclos de flexión sin desgarre ni fluencia.',
          },
          caption: {
            en: 'Reversible hydrogen-bonded polyether soft blocks snap back instantaneously under high-frequency shock.',
            es: 'Segmentos suaves de poliéter recuperan su geometría al instante bajo vibración e impacto continuo.',
          },
          primaryMetric: '550%',
          primaryUnit: 'Elastic Strain Recovery',
          secondaryReadout: {
            en: '49 MPa Break · Tear 145 kN/m',
            es: '49 MPa Ruptura · Desgarre 145 kN/m',
          },
        },
        {
          step: '03',
          label: { en: 'Extreme Thermal', es: 'Extremo Térmico' },
          headline: {
            en: 'Unwavering modulus from -40°C Arctic cold to +148°C oil immersion.',
            es: 'Módulo intacto desde -40°C árticos hasta +148°C en fluidos.',
          },
          caption: {
            en: 'Impervious to hydraulic oils, lithium greases, hydrocarbon fuels, and UV-ozone degradation.',
            es: 'Inmune a aceites hidráulicos, grasas automotrices, hidrocarburos y degradación por ozono.',
          },
          primaryMetric: '188°C',
          primaryUnit: 'DSC Melting Point (55D)',
          secondaryReadout: {
            en: 'IATF-Aligned Lot CoA · SAE J2260 / RoHS',
            es: 'CoA por Lote IATF · SAE J2260 / RoHS',
          },
        },
      ],
    },
    grades: [
      {
        sku: 'MWW-TPEE-40D',
        name: 'TPEE Shore 40D Acoustic & Sub-Zero Flex',
        processBadge: { en: 'Soft-Touch & Cold-Impact Molding', es: 'Inyección y Extrusión 40D' },
        mfiValue: '10.0 g/10min',
        densityValue: '1.12 g/cm³',
        tensileMPa: 32,
        flexuralModulusMPa: 75,
        izodImpact: 'No Break (-40°C)',
        vicatTempC: 136,
        barrelTempRangeC: [195, 220],
        moldTempRangeC: [25, 45],
        radarScores: [72, 99, 55, 45, 84],
        baseViscosityCurve: [1680, 1140, 710, 415, 230, 125],
        targetApplications: {
          en: 'Silent gear dampers, wearable straps, cold-climate seals & pneumatic coiled hoses',
          es: 'Amortiguadores silenciosos, correas técnicas, sellos criogénicos y mangueras en espiral',
        },
        astmMethodSummary: 'ASTM D2240 Shore 40D · -40°C Charpy No Break',
      },
      {
        sku: 'MWW-TPEE-55D',
        name: 'TPEE Shore 55D Automotive CVJ & Hydraulic',
        processBadge: { en: 'Blow-Molded Boots & Extrusion', es: 'Guardapolvos CVJ y Ductos' },
        mfiValue: '12.0 g/10min',
        densityValue: '1.19 g/cm³',
        tensileMPa: 44,
        flexuralModulusMPa: 210,
        izodImpact: 'No Break (-40°C)',
        vicatTempC: 174,
        barrelTempRangeC: [220, 245],
        moldTempRangeC: [35, 55],
        radarScores: [78, 97, 52, 72, 95],
        baseViscosityCurve: [1420, 970, 610, 360, 202, 110],
        targetApplications: {
          en: 'Automotive CVJ drive-shaft boots, high-pressure hydraulic lines & railway tie pads',
          es: 'Guardapolvos automotrices CVJ, mangueras hidráulicas de alta presión y pads ferroviarios',
        },
        astmMethodSummary: 'SAE J2260 · Grease Immersion 148°C · RoHS',
      },
      {
        sku: 'MWW-TPEE-72D',
        name: 'TPEE Shore 72D High-Modulus Structural Spring',
        processBadge: { en: 'Precision Gear & Fiber Jacketing', es: 'Engranajes y Fibra Óptica' },
        mfiValue: '18.0 g/10min',
        densityValue: '1.25 g/cm³',
        tensileMPa: 49,
        flexuralModulusMPa: 580,
        izodImpact: '185 J/m (-30°C)',
        vicatTempC: 196,
        barrelTempRangeC: [235, 260],
        moldTempRangeC: [45, 65],
        radarScores: [84, 86, 58, 90, 99],
        baseViscosityCurve: [1180, 810, 515, 305, 172, 94],
        targetApplications: {
          en: 'Optical-fiber buffer tubes, robotic drag-chain cables, spring clips & airbag doors',
          es: 'Tubos buffer de fibra óptica, cables robóticos, clips estructurales y cubiertas airbag',
        },
        astmMethodSummary: 'ASTM D638 49 MPa · DSC Melt 214°C · UL 94 HB',
      },
      {
        sku: 'MWW-ABS-HI12',
        name: 'Engineering ABS High-Impact Mirror Gloss',
        processBadge: { en: 'Precision Structural Enclosures', es: 'Carcasas de Ingeniería' },
        mfiValue: '19.0 g/10min (220°C/10kg)',
        densityValue: '1.05 g/cm³',
        tensileMPa: 46,
        flexuralModulusMPa: 2450,
        izodImpact: '260 J/m',
        vicatTempC: 103,
        barrelTempRangeC: [215, 250],
        moldTempRangeC: [45, 70],
        radarScores: [82, 90, 74, 94, 78],
        baseViscosityCurve: [1520, 1020, 640, 375, 210, 114],
        targetApplications: {
          en: 'EV interior consoles, electroplated emblems, power-tool housings & medical carts',
          es: 'Consolas interiores EV, emblemas cromables, carcasas de herramientas y equipo médico',
        },
        astmMethodSummary: 'UL 94 HB / V-0 Available · RoHS / REACH',
      },
    ],
    genesisActs: [
      {
        act: '01',
        eyebrow: { en: 'MOISTURE-LOCKED FOIL PACKAGING', es: 'EMPAQUE BARRERA CONTRA HUMEDAD' },
        title: {
          en: '<0.05% moisture sealed in aluminum-lined bags.',
          es: '<0.05% de humedad sellada en sacos laminados de aluminio.',
        },
        summary: {
          en: 'Prevents hydrolytic viscosity drop so your press starts molding immediately with minimal hopper drying.',
          es: 'Previene degradación hidrolítica para iniciar producción inmediata con secado mínimo en tolva.',
        },
        blueprintMetric: '<0.05%',
        blueprintLabel: { en: 'Sealed Moisture Content', es: 'Humedad Garantizada' },
        image: '/images/story-03-warehouse.jpg',
      },
      {
        act: '02',
        eyebrow: { en: 'MICRO-PHASE BLOCK SEPARATION', es: 'SEPARACIÓN DE FASES EN BLOQUE' },
        title: {
          en: 'Thermoplastic speed with cross-linked elastomer memory.',
          es: 'Velocidad termoplástica con memoria de caucho reticulado.',
        },
        summary: {
          en: 'Runners and sprues are 100% re-grindable in-plant — eliminating thermoset rubber scrap completely.',
          es: 'Coladas 100% reprocesables en planta, eliminando el desperdicio irreversible del caucho vulcanizado.',
        },
        blueprintMetric: '5M+',
        blueprintLabel: { en: 'Dynamic Flex Cycles', es: 'Ciclos de Flexión Dinámica' },
        image: '/images/industry-automotive.jpg',
      },
      {
        act: '03',
        eyebrow: { en: 'FINISHED INDUSTRIAL PART', es: 'PIEZA INDUSTRIAL EN SERVICIO' },
        title: {
          en: 'Drivetrain boots, robotic umbilicals & EV interiors.',
          es: 'Guardapolvos motrices, cables robóticos e interiores EV.',
        },
        summary: {
          en: 'Dedicated specialty inventory staged in Chicago, Detroit, Charlotte, San Diego, and The Woodlands.',
          es: 'Inventario especializado en Chicago, Detroit, Charlotte, San Diego y The Woodlands, TX.',
        },
        blueprintMetric: '148°C',
        blueprintLabel: { en: 'Continuous Fluid Endurance', es: 'Resistencia Continua en Aceite' },
        image: '/images/product-tpee.jpg',
      },
    ],
    packagingLeadNote: {
      en: 'Stocked in Chicago, Detroit, Charlotte & The Woodlands · 25kg Foil Moisture-Barrier Bags & Sealed Octabins.',
      es: 'Stock en Chicago, Detroit, Charlotte y The Woodlands · Sacos Aluminio 25kg Barrera Humedad y Octabines.',
    },
  },

  recycled: {
    id: 'recycled',
    slug: 'certified-recycled-pcr-pir',
    casNumber: 'ISO 14021 · SCS / APR PCR-PIR',
    polymerFamilyTitle: {
      en: 'Certified Circular Polymers · rHDPE / rPP / rLLDPE',
      es: 'Polímeros Circulares Certificados · rHDPE / rPP / rLLDPE',
    },
    heroMonumentTitle: {
      en: 'Circular PCR.',
      es: 'Circular PCR.',
    },
    heroWhisper: {
      en: 'NIR-sorted, hot-caustic washed, and laser melt-filtered to drop straight into virgin tooling with 68% less CO₂e.',
      es: 'Separado por NIR, lavado cáustico y filtrado láser para correr en moldes vírgenes con 68% menos CO₂e.',
    },
    ior: '1.53 nD',
    molecularStructureLabel: {
      en: 'Chain-Stabilized Re-Compounded Circular Matrix',
      es: 'Matriz Circular Re-Estabilizada y Filtrada por Fusión',
    },
    accentHex: '#7AD626',
    secondaryHex: '#34D399',
    heroImage: '/images/product-recycled.jpg',
    heroSpecs: [
      { label: { en: 'Carbon Reduction', es: 'Reducción de Huella' }, value: '-68% kg CO₂e/MT' },
      { label: { en: 'Laser Melt Filter', es: 'Filtración Láser' }, value: '90 – 110 µm' },
      { label: { en: 'Polymer Purity', es: 'Pureza Polimérica' }, value: '99.4% ASTM CoA' },
    ],
    physicsProfile: {
      flowSpeed: 1.08,
      elasticAmplitude: 0.84,
      crystalOrder: 0.85,
      stages: [
        {
          step: '01',
          label: { en: 'MFI Lock', es: 'Control MFI' },
          headline: {
            en: '±0.08 g/10min lot-to-lot MFI homogenization.',
            es: 'Homogeneización de MFI ±0.08 g/10min lote a lote.',
          },
          caption: {
            en: 'Twin-screw reactive stabilization + silo cross-blending eliminates the viscosity swings of generic regrind.',
            es: 'Doble husillo con estabilización antioxidante y homogeneización en silo elimina variaciones de viscosidad.',
          },
          primaryMetric: '±0.08',
          primaryUnit: 'MFI Lot Tolerance',
          secondaryReadout: {
            en: '110 µm Continuous Laser Screen · Zero Metal/Paper',
            es: 'Filtro Láser Continuo 110 µm · Cero Contaminantes',
          },
        },
        {
          step: '02',
          label: { en: 'Mechanics', es: 'Mecánica' },
          headline: {
            en: '96% virgin tensile & top-load parity on existing molds.',
            es: '96% de paridad mecánica virgen en tus mismos moldes.',
          },
          caption: {
            en: 'Engineered to run at 25% to 100% PCR blend ratios without derating bottle top-load or pallet rack deflection.',
            es: 'Formulado para correr del 25% al 100% PCR sin sacrificar carga vertical en envases ni rigidez en tarimas.',
          },
          primaryMetric: '96%',
          primaryUnit: 'Virgin Mechanical Parity',
          secondaryReadout: {
            en: '30 MPa Tensile · OIT >25 min @ 200°C',
            es: '30 MPa Tensión · Estabilidad Oxidativa OIT >25m',
          },
        },
        {
          step: '03',
          label: { en: 'ESG Verified', es: 'ESG Verificado' },
          headline: {
            en: '68% verified Scope-3 carbon reduction per metric ton.',
            es: '68% menos emisiones Alcance 3 verificadas por tonelada.',
          },
          caption: {
            en: 'Complies with California SB 54, Washington, and New Jersey post-consumer resin mandates with full audit trail.',
            es: 'Cumple mandatos PCR estatales en California, Washington y Nueva Jersey con trazabilidad documental completa.',
          },
          primaryMetric: '-1.42',
          primaryUnit: 'MT CO₂e Saved / MT Resin',
          secondaryReadout: {
            en: 'SCS / APR Aligned · Batch ASTM CoA',
            es: 'Alineado SCS / APR · CoA ASTM por Lote',
          },
        },
      ],
    },
    grades: [
      {
        sku: 'MWW-rHDPE-NAT',
        name: 'Certified Natural rHDPE PCR Blow Molding',
        processBadge: { en: 'Personal Care & Bottle Blow', es: 'Soplado de Envases Naturales' },
        mfiValue: '0.45 g/10min',
        densityValue: '0.954 g/cm³',
        tensileMPa: 28,
        flexuralModulusMPa: 1290,
        izodImpact: '215 J/m',
        vicatTempC: 125,
        barrelTempRangeC: [185, 210],
        moldTempRangeC: [15, 32],
        radarScores: [42, 86, 78, 84, 80],
        baseViscosityCurve: [3150, 2090, 1290, 740, 395, 204],
        targetApplications: {
          en: 'Shampoo & detergent bottles, household PCR containers & color-matched retail packaging',
          es: 'Botellas de cuidado personal, detergentes, envases retail con mandato PCR y porrones',
        },
        astmMethodSummary: '90µm Laser Filtered · Vacuum Deodorized · APR Aligned',
      },
      {
        sku: 'MWW-rHDPE-PIPE',
        name: 'rHDPE Structural Corrugated Pipe & Conduit',
        processBadge: { en: 'Drainage Pipe & Pallet Extrusion', es: 'Tubería Corrugada e Inyección' },
        mfiValue: '0.35 – 0.60 g/10min',
        densityValue: '0.952 g/cm³',
        tensileMPa: 27,
        flexuralModulusMPa: 1240,
        izodImpact: '230 J/m',
        vicatTempC: 124,
        barrelTempRangeC: [190, 220],
        moldTempRangeC: [18, 35],
        radarScores: [40, 88, 35, 86, 82],
        baseViscosityCurve: [3280, 2160, 1340, 770, 410, 210],
        targetApplications: {
          en: 'AASHTO storm-water corrugated pipe, telecom underground conduits & heavy pallets',
          es: 'Tubería pluvial corrugada, ductos subterráneos de telecomunicaciones y tarimas',
        },
        astmMethodSummary: 'AASHTO M294 / ASTM F2648 Compatible · Carbon Black Stabilized',
      },
      {
        sku: 'MWW-rPP-IC16',
        name: 'rPP Impact-Modified Circular Copolymer 16 MFI',
        processBadge: { en: 'Automotive & Industrial Molding', es: 'Inyección Automotriz e Industrial' },
        mfiValue: '16.0 g/10min',
        densityValue: '0.912 g/cm³',
        tensileMPa: 26,
        flexuralModulusMPa: 1340,
        izodImpact: '340 J/m',
        vicatTempC: 146,
        barrelTempRangeC: [205, 240],
        moldTempRangeC: [25, 50],
        radarScores: [74, 90, 40, 80, 86],
        baseViscosityCurve: [1580, 1060, 665, 390, 218, 118],
        targetApplications: {
          en: 'Automotive wheel-arch liners, underbody shields, battery trays & nursery containers',
          es: 'Tolvas automotrices, escudos inferiores, charolas de batería y contenedores industriales',
        },
        astmMethodSummary: 'Elastomer-Toughened PIR/PCR · OEM ESG Compliant',
      },
      {
        sku: 'MWW-rLLDPE-CLR',
        name: 'rLLDPE Clear Post-Industrial / PCR Film Pellet',
        processBadge: { en: 'E-Commerce Mailers & Shroud Film', es: 'Película Empaque y E-Commerce' },
        mfiValue: '1.2 g/10min',
        densityValue: '0.922 g/cm³',
        tensileMPa: 31,
        flexuralModulusMPa: 360,
        izodImpact: 'No Break',
        vicatTempC: 100,
        barrelTempRangeC: [190, 225],
        moldTempRangeC: [20, 35],
        radarScores: [56, 92, 76, 44, 68],
        baseViscosityCurve: [2220, 1550, 995, 595, 338, 180],
        targetApplications: {
          en: 'Transit shrink hoods, e-commerce poly mailers, trash liners & protective packaging',
          es: 'Capuchones termoencogibles, sobres e-commerce, bolsas industriales y empaque secundario',
        },
        astmMethodSummary: '100% Audited U.S. Feedstock · Sub-110µm Melt Screened',
      },
    ],
    genesisActs: [
      {
        act: '01',
        eyebrow: { en: 'HYPERSPECTRAL NIR & CAUSTIC WASH', es: 'SEPARACIÓN NIR Y LAVADO CÁUSTICO' },
        title: {
          en: 'Optical polymer sorting & 85°C friction purification.',
          es: 'Clasificación hiperespectral y purificación a 85°C.',
        },
        summary: {
          en: 'High-speed near-infrared sensors isolate single-polymer bale streams before adhesives and organics are stripped.',
          es: 'Sensores NIR aíslan corrientes monomaterial antes de eliminar adhesivos, tintas y residuos orgánicos.',
        },
        blueprintMetric: '99.4%',
        blueprintLabel: { en: 'NIR Polymer Purity', es: 'Pureza Óptica NIR' },
        image: '/images/circular-macro.jpg',
      },
      {
        act: '02',
        eyebrow: { en: 'TWIN-SCREW LASER DEVOLATILIZATION', es: 'DOBLE HUSILLO Y FILTRACIÓN LÁSER' },
        title: {
          en: '90µm continuous laser filtration + vacuum odor stripping.',
          es: 'Filtro láser continuo de 90µm y desodorización al vacío.',
        },
        summary: {
          en: 'Antioxidant restabilization locks oxidative induction time (OIT) so pellets withstand multi-pass extrusion.',
          es: 'Re-estabilización antioxidante protege la cadena molecular para correr a velocidad virgen sin degradación.',
        },
        blueprintMetric: '90 µm',
        blueprintLabel: { en: 'Continuous Laser Filter', es: 'Malla Láser Continua' },
        image: '/images/story-02-lab.jpg',
      },
      {
        act: '03',
        eyebrow: { en: 'FINISHED INDUSTRIAL PART', es: 'PIEZA INDUSTRIAL EN SERVICIO' },
        title: {
          en: 'Retail PCR mandates met without slowing your plant.',
          es: 'Mandatos PCR cumplidos sin frenar tu línea de producción.',
        },
        summary: {
          en: 'Ready inventory in Los Angeles, Houston, Philadelphia, and Atlanta with full chain-of-custody documentation.',
          es: 'Inventario listo en Los Ángeles, Houston, Filadelfia y Atlanta con cadena de custodia verificada.',
        },
        blueprintMetric: '-68%',
        blueprintLabel: { en: 'Scope-3 Carbon Footprint', es: 'Huella de Carbono Alcance 3' },
        image: '/images/product-recycled.jpg',
      },
    ],
    packagingLeadNote: {
      en: 'Stocked in Los Angeles, Houston, Philadelphia & Atlanta · Bulk Gaylord Boxes (1,500 lb), SuperSacks & 25kg Trial Bags.',
      es: 'Stock en Los Ángeles, Houston, Filadelfia y Atlanta · Cajas Gaylord (1,500 lb), Súper Sacos y Muestra 25kg.',
    },
  },
};

export const ORDERED_PRODUCT_IDS: PolymerProductDetail['id'][] = [
  'pe',
  'pp',
  'ps',
  'tpee',
  'recycled',
];

export function getProductBySlugOrId(slugOrId: string): PolymerProductDetail | null {
  const clean = slugOrId.trim().toLowerCase();
  for (const id of ORDERED_PRODUCT_IDS) {
    const p = PRODUCT_DETAILS_BY_ID[id];
    if (p.id === clean || p.slug === clean) return p;
  }
  return null;
}
