import type { LocalizedText } from './majaData';

export type IndustryId = 'packaging' | 'automotive' | 'construction' | 'electronics' | 'textiles';

export interface ManufacturedPartSpec {
  id: string;
  partName: LocalizedText;
  process: LocalizedText;
  virginPolymerSlug: string;
  virginLabel: string;
  circularPolymerSlug: string;
  circularLabel: string;
  meltWindow: string;
  cycleOrSpeed: string;
  failureSolved: LocalizedText;
  standard: string;
}

export interface IndustryVerticalDetail {
  id: IndustryId;
  slug: string;
  code: string;
  shortLabel: LocalizedText;
  name: LocalizedText;
  accentHex: string;
  heroEyebrow: LocalizedText;
  heroTitle: LocalizedText;
  heroThesis: LocalizedText;
  primaryKpiValue: string;
  primaryKpiLabel: LocalizedText;
  secondaryKpiValue: string;
  secondaryKpiLabel: LocalizedText;
  usCorridor: LocalizedText;
  image: string;
  cadCaption: LocalizedText;
  cadMetrics: [string, string, string];
  monographHeadline: LocalizedText;
  monographChallenge: LocalizedText;
  approvedPolymerSlugs: string[];
  certifications: string[];
  parts: [
    ManufacturedPartSpec,
    ManufacturedPartSpec,
    ManufacturedPartSpec,
    ManufacturedPartSpec,
  ];
}

export interface PlantProtocolStep {
  code: string;
  windowLabel: string;
  metric: string;
  metricSub: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  deliverable: LocalizedText;
}

export const PLANT_PROTOCOL_STEPS: PlantProtocolStep[] = [
  {
    code: '01',
    windowLabel: 'T + 00H',
    metric: '25 kg',
    metricSub: { en: 'Express Mold Qualification', es: 'Validación Express en Molde' },
    title: {
      en: 'Press-side resin qualification without halting production.',
      es: 'Calificación directa en máquina sin detener tu línea.',
    },
    description: {
      en: 'Before committing railcar or FTL volume, our Houston engineering desk dispatches 25 kg moisture-sealed validation lots matched to your exact screw L/D, hot-runner gate, and target MFI.',
      es: 'Antes de comprometer volumen por tráiler o ferrotolva, enviamos sacos de validación de 25 kg ajustados exactamente al husillo, colada caliente e índice de fluidez de tu línea.',
    },
    deliverable: {
      en: '25 kg Trial Lot + Processing Window Sheet',
      es: 'Saco Muestra 25 kg + Hoja de Parámetros',
    },
  },
  {
    code: '02',
    windowLabel: 'T + 12H',
    metric: '±0.02',
    metricSub: { en: 'MFI & Density Lot Lock', es: 'Control Estricta de Lote ASTM' },
    title: {
      en: 'Signed ASTM Certificate of Analysis locked prior to dispatch.',
      es: 'Certificado ASTM firmado y bloqueado antes de cada embarque.',
    },
    description: {
      en: 'Every lot is verified against ASTM D1238 melt flow, ASTM D792 density, Izod impact, and FDA/UL/NSF compliance — eliminating viscosity drift on unmanned 24/7 lines.',
      es: 'Cada lote se verifica bajo ASTM D1238 (MFI), ASTM D792 (densidad), impacto Izod y normas FDA/UL/NSF — eliminando variaciones de viscosidad en turnos continuos 24/7.',
    },
    deliverable: {
      en: 'Lot-Specific Digital & Printed ASTM CoA',
      es: 'CoA ASTM Digital e Impreso por Lote',
    },
  },
  {
    code: '03',
    windowLabel: 'T + 24H',
    metric: '15+ Hubs',
    metricSub: { en: 'Dedicated U.S. Buffer Stock', es: 'Inventario Buffer en EE. UU.' },
    title: {
      en: 'Regional safety stock positioned within hours of your plant.',
      es: 'Inventario de seguridad posicionado cerca de tu planta.',
    },
    description: {
      en: 'Anchored in The Woodlands, TX with bonded buffer inventory across California, Illinois, Georgia, Michigan, and Pennsylvania to insulate your plant from Gulf weather or rail delays.',
      es: 'Respaldados desde The Woodlands, TX con inventario estratégico en California, Illinois, Georgia, Michigan y Pensilvania para blindar tu operación ante retrasos ferroviarios.',
    },
    deliverable: {
      en: 'Dedicated Silo & Gaylord Safety Allocation',
      es: 'Reserva Dedicada en Silo y Gaylord',
    },
  },
  {
    code: '04',
    windowLabel: 'T + 48H',
    metric: '99.4%',
    metricSub: { en: 'On-Time Plant OEE Continuity', es: 'Continuidad Operativa Puntual' },
    title: {
      en: 'Silo-to-silo pneumatic, hopper railcar, or Gaylord JIT delivery.',
      es: 'Entrega JIT en ferrotolva, pipa neumática o cajas Gaylord.',
    },
    description: {
      en: 'Whether replenishing a 90 MT municipal pipe silo or delivering palletized 1,500 lb Gaylords to a cleanroom molder, shipments arrive on your dock window across all 48 contiguous states.',
      es: 'Ya sea abasteciendo un silo de 90 TM o entregando cajas Gaylord entarimadas para cuarto limpio, tus resinas llegan en ventana programada en los 48 estados contiguos.',
    },
    deliverable: {
      en: '24–72h Nationwide Dock & Silo Replenishment',
      es: 'Reposición Nacional a Silo o Andén 24–72h',
    },
  },
];

export const INDUSTRY_VERTICALS: IndustryVerticalDetail[] = [
  {
    id: 'packaging',
    slug: 'packaging-containers',
    code: '01',
    shortLabel: { en: 'Packaging', es: 'Empaque' },
    name: { en: 'Packaging & Containers', es: 'Empaques y Contenedores' },
    accentHex: '#7AD626',
    heroEyebrow: {
      en: '01 · MULTILAYER FILM, BLOW MOLDING & PCR PACKAGING',
      es: '01 · PELÍCULA MULTICAPA, SOPLADO Y EMPAQUE PCR',
    },
    heroTitle: {
      en: 'Sub-micron clarity. Zero-stop film & container velocity.',
      es: 'Claridad submicrónica. Velocidad continua en envase y película.',
    },
    heroThesis: {
      en: 'FDA food-contact virgin polyolefins and APR-certified natural PCR resins engineered for 5-to-9 layer blown film, thin-wall thermoforming, and UN-rated industrial blow molding.',
      es: 'Poliolefinas vírgenes grado FDA y resinas PCR naturales certificadas para película coextruida de 5 a 9 capas, termoformado de pared delgada y soplado industrial.',
    },
    primaryKpiValue: '99.98%',
    primaryKpiLabel: { en: 'Gel-Free Melt Purity', es: 'Pureza Libre de Geles' },
    secondaryKpiValue: '-68% CO₂e',
    secondaryKpiLabel: { en: 'Drop-In PCR Option', es: 'Opción PCR Directa' },
    usCorridor: {
      en: 'Houston, TX · Los Angeles, CA · Atlanta, GA',
      es: 'Houston, TX · Los Ángeles, CA · Atlanta, GA',
    },
    image: '/images/industry-packaging.jpg',
    cadCaption: {
      en: '5-LAYER CO-EXTRUSION BARRIER & HMW PARISON PROFILE',
      es: 'PERFIL DE COEXTRUSIÓN 5 CAPAS Y PARISON HMW',
    },
    cadMetrics: ['18 μm Gauge', 'FDA 21 CFR', 'ESCR > 1,000h'],
    monographHeadline: {
      en: 'Built for 24/7 blown-film towers & high-cavitation closures.',
      es: 'Diseñado para torres de película 24/7 y moldes multicavidad.',
    },
    monographChallenge: {
      en: 'Eliminates die-lip build-up, bubble instability, and environmental stress cracking in aggressive surfactant and food-grade packaging.',
      es: 'Elimina acumulación en labio de dado, inestabilidad de burbuja y fisuración por tensión ambiental (ESCR) en envases químicos y alimenticios.',
    },
    approvedPolymerSlugs: [
      'linear-low-density-polyethylene-lldpe',
      'high-density-polyethylene-blow-molding',
      'polypropylene-random-clarified-copolymer',
      'certified-recycled-hdpe-pcr',
    ],
    certifications: ['FDA 21 CFR 177.1520', 'APR Design Guide', 'CA SB-54 Ready'],
    parts: [
      {
        id: 'pkg-stretch',
        partName: {
          en: 'High-Pre-Stretch Pallet & Barrier Film',
          es: 'Película Stretch de Alto Pre-Estirado y Barrera',
        },
        process: { en: '5–9 Layer Blown / Cast Film', es: 'Película Soplada / Cast 5–9 Capas' },
        virginPolymerSlug: 'linear-low-density-polyethylene-lldpe',
        virginLabel: 'LLDPE C6/C8 (1.0–2.0 MFI)',
        circularPolymerSlug: 'certified-recycled-lldpe-film',
        circularLabel: 'rLLDPE Clear PCR Film',
        meltWindow: '190 – 225 °C',
        cycleOrSpeed: '650 m/min · 300% Stretch',
        failureSolved: {
          en: 'Prevents web tear and dart-drop puncture at 15–18 micron down-gauged thickness.',
          es: 'Evita ruptura de banda y perforación por dardo en calibres reducidos de 15–18 micras.',
        },
        standard: 'ASTM D1709 / FDA',
      },
      {
        id: 'pkg-drum',
        partName: {
          en: 'Industrial Chemical Drums & Household Bottles',
          es: 'Tambores Químicos y Botellas por Soplado',
        },
        process: { en: 'Extrusion Blow Molding', es: 'Extrusión Soplado Continuo / Acumulador' },
        virginPolymerSlug: 'high-density-polyethylene-blow-molding',
        virginLabel: 'HDPE HMW Blow (0.35 MFI)',
        circularPolymerSlug: 'certified-recycled-hdpe-pcr',
        circularLabel: 'rHDPE Natural PCR',
        meltWindow: '185 – 210 °C',
        cycleOrSpeed: 'High Parison Melt Strength',
        failureSolved: {
          en: 'Eliminates parison sag and surfactant ESCR top-load failure in stacked pallets.',
          es: 'Elimina colgado de parison y fallas ESCR por tensoactivos en estiba pesada.',
        },
        standard: 'ASTM D1693 / UN Rated',
      },
      {
        id: 'pkg-clearcup',
        partName: {
          en: 'Crystal-Clear Deli, Medical & Hot-Fill Containers',
          es: 'Envases Rígidos Cristalinos y Llenado en Caliente',
        },
        process: { en: 'Thin-Wall Injection Molding', es: 'Inyección de Pared Delgada' },
        virginPolymerSlug: 'polypropylene-random-clarified-copolymer',
        virginLabel: 'Clarified Random PP (40 MFI)',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Stabilized Grade',
        meltWindow: '210 – 245 °C',
        cycleOrSpeed: '3.6 sec Multi-Cavity',
        failureSolved: {
          en: 'Delivers glass-like <7% haze clarity while withstanding 100°C hot-fill & microwave use.',
          es: 'Logra transparencia tipo vidrio (<7% haze) soportando llenado a 100°C y microondas.',
        },
        standard: 'FDA Food Contact',
      },
      {
        id: 'pkg-petbottle',
        partName: {
          en: 'Carbonated Beverage Preforms & Thermoformed Trays',
          es: 'Preformas para Bebidas y Charolas Termoformadas',
        },
        process: { en: 'ISBM Preform & Sheet Extrusion', es: 'Inyección-Soplado ISBM y Lámina' },
        virginPolymerSlug: 'pet-polyethylene-terephthalate-resin',
        virginLabel: 'Bottle-Grade PET (IV 0.80–0.84)',
        circularPolymerSlug: 'certified-recycled-hdpe-pcr',
        circularLabel: 'Circular PCR Portfolio',
        meltWindow: '270 – 290 °C',
        cycleOrSpeed: 'Acetaldehyde < 1.0 ppm',
        failureSolved: {
          en: 'Locks CO₂ gas barrier and ultra-low acetaldehyde taste neutrality for beverages.',
          es: 'Asegura barrera de CO₂ y nivel ultra bajo de acetaldehído sin alterar sabor.',
        },
        standard: 'FDA 21 CFR 177.1630',
      },
    ],
  },
  {
    id: 'automotive',
    slug: 'automotive-mobility',
    code: '02',
    shortLabel: { en: 'Automotive', es: 'Automotriz' },
    name: { en: 'Automotive & Mobility', es: 'Automotriz y Movilidad' },
    accentHex: '#A3E635',
    heroEyebrow: {
      en: '02 · TIER-1 EXTERIOR FASCIAS, EV HOUSINGS & TPEE BOOTS',
      es: '02 · FASCIAS TIER-1, CARCASAS EV Y GUARDAPOLVOS TPEE',
    },
    heroTitle: {
      en: 'Sub-zero impact toughness meets -22% chassis mass.',
      es: 'Impacto bajo cero con 22% menos peso estructural.',
    },
    heroThesis: {
      en: 'JIT-buffered Heterophasic Impact Copolymer PP, dynamic Shore 40D–72D TPEE elastomers, and low-gloss/high-gloss ABS across Detroit, Ohio, Tennessee, and Texas corridors.',
      es: 'Inventario buffer JIT de PP Copolímero Heterofásico, elastómeros dinámicos TPEE 40D–72D y ABS estructural en los corredores de Detroit, Ohio, Tennessee y Texas.',
    },
    primaryKpiValue: '-40°/+148°C',
    primaryKpiLabel: { en: 'Dynamic Thermal Envelope', es: 'Rango Térmico Dinámico' },
    secondaryKpiValue: '36h JIT',
    secondaryKpiLabel: { en: 'Great Lakes & TX Buffer', es: 'Reposición JIT Automotriz' },
    usCorridor: {
      en: 'Detroit, MI · Chicago, IL · Dallas, TX · Charlotte, NC',
      es: 'Detroit, MI · Chicago, IL · Dallas, TX · Charlotte, NC',
    },
    image: '/images/industry-automotive.jpg',
    cadCaption: {
      en: 'TIER-1 MULTI-AXIAL IMPACT & CVJ FATIGUE ENVELOPE',
      es: 'ENVOLVENTE DE IMPACTO MULTIAXIAL Y FATIGA CVJ',
    },
    cadMetrics: ['5M+ Flex Cycles', '-30°C Ductile', 'IATF Lot CoA'],
    monographHeadline: {
      en: 'Replacing stamped metal & thermoset rubber on EV platforms.',
      es: 'Sustituyendo metal estampado y caucho vulcanizado en plataformas EV.',
    },
    monographChallenge: {
      en: 'Delivers zero tiger-striping on large bumper molds and 65% faster thermoplastic cycle times vs. cured EPDM boots.',
      es: 'Elimina marcas de flujo ("tiger stripes") en moldes grandes de defensa y reduce 65% el ciclo frente a caucho EPDM.',
    },
    approvedPolymerSlugs: [
      'polypropylene-impact-copolymer',
      'tpee-thermoplastic-polyester-elastomer',
      'abs-acrylonitrile-butadiene-styrene',
      'certified-recycled-pp-copolymer',
    ],
    certifications: ['IATF 16949 Aligned CoA', 'SAE J2260', 'UL 94 HB / FMVSS 302'],
    parts: [
      {
        id: 'auto-bumper',
        partName: {
          en: 'Exterior Bumper Fascias & Rocker Panels',
          es: 'Defensas Exteriores, Fascias y Estribos',
        },
        process: { en: 'Sequential Valve-Gate Injection', es: 'Inyección con Compuerta Secuencial' },
        virginPolymerSlug: 'polypropylene-impact-copolymer',
        virginLabel: 'PP Impact Copolymer (20 MFI)',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Black Impact Compound',
        meltWindow: '215 – 245 °C',
        cycleOrSpeed: '38 sec Large-Tonnage Press',
        failureSolved: {
          en: 'Prevents brittle shatter at -30°C cold-drop impact while eliminating weld-line blush.',
          es: 'Evita fractura frágil a -30°C y elimina marcas visibles en líneas de unión.',
        },
        standard: 'ISO 179 / OEM Spec',
      },
      {
        id: 'auto-cvj',
        partName: {
          en: 'CVJ Drive-Axle Boots, Air Ducts & Suspension Bumpers',
          es: 'Guardapolvos Homocinéticos CVJ y Ductos Turbo',
        },
        process: { en: 'Injection & Press-Blow Molding', es: 'Inyección y Prensa-Soplado' },
        virginPolymerSlug: 'tpee-thermoplastic-polyester-elastomer',
        virginLabel: 'TPEE Shore 55D Block Elastomer',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: '100% In-Plant Regrindable',
        meltWindow: '220 – 250 °C',
        cycleOrSpeed: '22 sec vs. 180s Rubber Cure',
        failureSolved: {
          en: 'Survives >5,000,000 flex cycles in hot axle grease up to 148°C without tearing.',
          es: 'Supera 5 millones de ciclos de flexión en grasa caliente hasta 148°C sin desgarre.',
        },
        standard: 'SAE J2260 / RoHS',
      },
      {
        id: 'auto-console',
        partName: {
          en: 'Interior Center Consoles, Pillars & Mirror Housings',
          es: 'Consolas Centrales, Pilares y Carcasas de Espejo',
        },
        process: { en: 'Precision Injection Molding', es: 'Inyección Cosmética de Precisión' },
        virginPolymerSlug: 'abs-acrylonitrile-butadiene-styrene',
        virginLabel: 'ABS High-Impact Structural',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Interior Trim Grade',
        meltWindow: '220 – 255 °C',
        cycleOrSpeed: '±0.05% Dimensional Fit',
        failureSolved: {
          en: 'Locks rattle-free snap-fit tolerances and paint/plating adhesion across cabin heat.',
          es: 'Garantiza ensambles snap-fit sin vibración y adherencia perfecta para pintura o cromo.',
        },
        standard: 'FMVSS 302 / UL 94 HB',
      },
      {
        id: 'auto-underbody',
        partName: {
          en: 'Wheel-Arch Liners, Battery Trays & Underbody Shields',
          es: 'Tolvas de Rueda, Charolas de Batería y Escudos Inferiores',
        },
        process: { en: 'High-Clamping Injection / Compression', es: 'Inyección de Alto Tonelaje' },
        virginPolymerSlug: 'polypropylene-impact-copolymer',
        virginLabel: 'PP Heterophasic Copolymer',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Certified Automotive PCR/PIR',
        meltWindow: '210 – 240 °C',
        cycleOrSpeed: 'OEM 30–100% Recycled Mandate',
        failureSolved: {
          en: 'Meets OEM circularity mandates with gravel-impact resilience and road-salt immunity.',
          es: 'Cumple metas OEM de contenido reciclado con alta resistencia a impacto de grava y sal.',
        },
        standard: 'ASTMBatch CoA / ESG',
      },
    ],
  },
  {
    id: 'construction',
    slug: 'construction-piping',
    code: '03',
    shortLabel: { en: 'Construction', es: 'Construcción' },
    name: { en: 'Construction & Piping', es: 'Construcción y Tubería' },
    accentHex: '#38BDF8',
    heroEyebrow: {
      en: '03 · MUNICIPAL PE4710 CONDUIT, GEOMEMBRANES & INSULATION',
      es: '03 · TUBERÍA MUNICIPAL PE4710, GEOMEMBRANAS Y AISLAMIENTO',
    },
    heroTitle: {
      en: '100-year hydrostatic pipe integrity. Railcar scale.',
      es: '100 años de vida hidrostática. Escala por ferrotolva.',
    },
    heroThesis: {
      en: 'Bimodal PE4710/PE100 HDPE, puncture-resistant C6/C8 LLDPE geomembranes, XPS-grade GPPS, and corrugated drainage rHDPE delivered direct to silo across all 48 states.',
      es: 'HDPE bimodal PE4710/PE100, geomembranas LLDPE anticorte, GPPS para espuma XPS y rHDPE para drenaje pluvial entregados directo a silo en los 48 estados.',
    },
    primaryKpiValue: 'PE4710',
    primaryKpiLabel: { en: '100-Yr Service Rating', es: 'Clasificación 100 Años' },
    secondaryKpiValue: '90+ MT',
    secondaryKpiLabel: { en: 'Hopper Railcar Supply', es: 'Abasto en Ferrotolva' },
    usCorridor: {
      en: 'The Woodlands, TX · Philadelphia, PA · Phoenix, AZ',
      es: 'The Woodlands, TX · Filadelfia, PA · Phoenix, AZ',
    },
    image: '/images/industry-construction.jpg',
    cadCaption: {
      en: 'SDR-11 BIMODAL HOOP-STRESS & SLOW CRACK GROWTH LOCK',
      es: 'ESFUERZO CIRCUNFERENCIAL SDR-11 Y RESISTENCIA A GRIETA LENTA',
    },
    cadMetrics: ['PENT > 500h', 'NSF/ANSI 61', 'ASTM D3350'],
    monographHeadline: {
      en: 'Engineered for municipal water, fiber-optic duct & civil liners.',
      es: 'Ingeniería para redes de agua potable, ducto fibra óptica y obra civil.',
    },
    monographChallenge: {
      en: 'Sustains zero-sag wall concentricity on large-diameter pipe dies up to 63-inch OD while exceeding PENT slow-crack standards.',
      es: 'Mantiene concentricidad sin escurrimiento en dados de gran diámetro superando ampliamente pruebas PENT de grieta lenta.',
    },
    approvedPolymerSlugs: [
      'high-density-polyethylene-hdpe',
      'linear-low-density-polyethylene-lldpe',
      'general-purpose-polystyrene-gpps',
      'certified-recycled-hdpe-pcr',
    ],
    certifications: ['NSF/ANSI 61 Potable', 'ASTM D3350 Cell Class', 'AASHTO M294'],
    parts: [
      {
        id: 'con-waterpipe',
        partName: {
          en: 'Potable Water, Gas Distribution & Telecom Micro-Duct',
          es: 'Tubería de Agua Potable, Gas y Microducto Telecom',
        },
        process: { en: 'Single-Screw Pipe Extrusion', es: 'Extrusión Continua de Tubería SDR' },
        virginPolymerSlug: 'high-density-polyethylene-hdpe',
        virginLabel: 'Bimodal HDPE PE4710 / PE100',
        circularPolymerSlug: 'certified-recycled-hdpe-pcr',
        circularLabel: 'rHDPE Non-Pressure Conduit',
        meltWindow: '195 – 225 °C',
        cycleOrSpeed: 'Zero-Sag High Melt Strength',
        failureSolved: {
          en: 'Prevents slow crack growth (SCG) and rapid crack propagation under 25 bar surge.',
          es: 'Previene propagación rápida y crecimiento lento de grieta bajo golpes de ariete.',
        },
        standard: 'NSF/ANSI 61 · ASTM D3350',
      },
      {
        id: 'con-corrugated',
        partName: {
          en: 'Double-Wall Corrugated Storm Sewer & Drainage Pipe',
          es: 'Tubería Corrugada de Doble Pared para Drenaje Pluvial',
        },
        process: { en: 'High-Speed Corrugator Extrusion', es: 'Extrusión en Corrugadora Continua' },
        virginPolymerSlug: 'high-density-polyethylene-blow-molding',
        virginLabel: 'HDPE HMW Extrusion',
        circularPolymerSlug: 'certified-recycled-hdpe-pcr',
        circularLabel: 'rHDPE Pipe-Grade PCR',
        meltWindow: '190 – 215 °C',
        cycleOrSpeed: ' ring Stiffness > SN8',
        failureSolved: {
          en: 'Cuts raw material cost up to 18% with ASTM-verified PCR while holding soil-load stiffness.',
          es: 'Reduce costo de materia prima con PCR certificado manteniendo rigidez anular bajo tierra.',
        },
        standard: 'AASHTO M294 / ASTM F2648',
      },
      {
        id: 'con-geomembrane',
        partName: {
          en: 'Containment Geomembranes & Vapor Barrier Liners',
          es: 'Geomembranas de Contención y Barreras de Vapor',
        },
        process: { en: 'Wide-Die Flat Sheet / Blown Film', es: 'Dado Plano Ancho / Geomembrana' },
        virginPolymerSlug: 'linear-low-density-polyethylene-lldpe',
        virginLabel: 'LLDPE C6/C8 Hexene/Octene',
        circularPolymerSlug: 'certified-recycled-lldpe-film',
        circularLabel: 'rLLDPE Vapor Barrier',
        meltWindow: '200 – 230 °C',
        cycleOrSpeed: '40–80 mil Puncture Shield',
        failureSolved: {
          en: 'Delivers multiaxial elongation >700% over uneven subgrade rock without puncture.',
          es: 'Ofrece elongación multiaxial >700% sobre terreno irregular sin punzonamiento.',
        },
        standard: 'GRI-GM17 / ASTM D6693',
      },
      {
        id: 'con-xps',
        partName: {
          en: 'Extruded Polystyrene (XPS) Thermal Insulation Board',
          es: 'Placa Aislante Térmica de Poliestireno Extruido (XPS)',
        },
        process: { en: 'Physical Foam Sheet Extrusion', es: 'Extrusión de Espuma Celda Cerrada' },
        virginPolymerSlug: 'general-purpose-polystyrene-gpps',
        virginLabel: 'GPPS High-MW Foam Grade',
        circularPolymerSlug: 'high-impact-polystyrene-hips',
        circularLabel: 'HIPS Architectural Profile',
        meltWindow: '185 – 215 °C',
        cycleOrSpeed: '98% Closed-Cell R-5/in',
        failureSolved: {
          en: 'Maintains uniform micro-cell nucleation without cell collapse for 50-year R-value.',
          es: 'Mantiene nucleación uniforme de celda cerrada sin colapso para aislamiento permanente.',
        },
        standard: 'ASTM C578',
      },
    ],
  },
  {
    id: 'electronics',
    slug: 'electronics-appliances',
    code: '04',
    shortLabel: { en: 'Electronics', es: 'Electrónica' },
    name: { en: 'Electronics & Appliances', es: 'Electrónica y Electrodomésticos' },
    accentHex: '#60A5FA',
    heroEyebrow: {
      en: '04 · REFRIGERATION LINERS, PRECISION HOUSINGS & LIGHT GUIDES',
      es: '04 · LÍNEA BLANCA, CARCASAS DE PRECISIÓN Y GUÍAS ÓPTICAS',
    },
    heroTitle: {
      en: '±0.04% dimensional lock and mirror-grade surfaces.',
      es: 'Tolerancia ±0.04% y superficies grado espejo.',
    },
    heroThesis: {
      en: 'Cyclopentane-resistant HIPS inner liners, optical 1.59 nD GPPS light-guide plates, mirror-gloss ABS enclosures, and dielectric TPEE robotic cable jacketing.',
      es: 'HIPS resistente a ciclopentano para refrigeración, GPPS óptico 1.59 nD para difusión LED, carcasas ABS alto brillo y recubrimiento dieléctrico TPEE.',
    },
    primaryKpiValue: '±0.04%',
    primaryKpiLabel: { en: 'Zero-Warp Mold Shrink', es: 'Estabilidad Dimensional' },
    secondaryKpiValue: '92 GU',
    secondaryKpiLabel: { en: 'Specular Surface Gloss', es: 'Brillo Superficial Espejo' },
    usCorridor: {
      en: 'Chicago, IL · San Diego, CA · Pittsburgh, PA · Miami, FL',
      es: 'Chicago, IL · San Diego, CA · Pittsburgh, PA · Miami, FL',
    },
    image: '/images/industry-electronics.jpg',
    cadCaption: {
      en: 'AMORPHOUS ZERO-WARP ENCLOSURE & ESCR LINER TELEMETRY',
      es: 'TELEMETRÍA AMORFA CERO-ALABEO Y RESISTENCIA ESCR',
    },
    cadMetrics: ['±0.04% Shrink', '1.59 nD Optic', 'RoHS / UL 94'],
    monographHeadline: {
      en: 'Amorphous dimensional accuracy for high-speed assembly lines.',
      es: 'Exactitud amorfa para líneas automatizadas de ensamble.',
    },
    monographChallenge: {
      en: 'Prevents post-mold warpage on thin bezels and resists cyclopentane blowing-agent micro-cracking in deep-draw appliance cabinets.',
      es: 'Impide el alabeo post-moldeo en biseles delgados y resiste microfisuras por agente espumante ciclopentano en gabinetes de refrigeración.',
    },
    approvedPolymerSlugs: [
      'high-impact-polystyrene-hips',
      'abs-acrylonitrile-butadiene-styrene',
      'general-purpose-polystyrene-gpps',
      'tpee-thermoplastic-polyester-elastomer',
    ],
    certifications: ['UL 94 HB / V-0 Compound Ready', 'RoHS 3 / REACH', 'ASTM D4549'],
    parts: [
      {
        id: 'elec-fridge',
        partName: {
          en: 'Refrigerator & Freezer Deep-Draw Inner Door Liners',
          es: 'Gabinetes y Contrapuertas Interiores de Refrigeración',
        },
        process: { en: 'Sheet Extrusion + Deep Thermoforming', es: 'Extrusión Lámina + Termoformado Profundo' },
        virginPolymerSlug: 'high-impact-polystyrene-hips',
        virginLabel: 'HIPS ESCR Appliance Grade',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Internal Structural Brackets',
        meltWindow: '200 – 235 °C',
        cycleOrSpeed: '4:1 Deep-Draw Uniformity',
        failureSolved: {
          en: 'Resists polyurethane cyclopentane foam attack and sub-zero thermal shock cracking.',
          es: 'Resiste el ataque químico del ciclopentano y choques térmicos bajo cero sin fisuras.',
        },
        standard: 'UL 746B / OEM ESCR',
      },
      {
        id: 'elec-housing',
        partName: {
          en: 'Smart-Home Enclosures, Routers & Small Appliances',
          es: 'Carcasas de Electrónica, Routers y Electrodomésticos',
        },
        process: { en: 'High-Gloss Injection Molding', es: 'Inyección de Alto Brillo Cosmético' },
        virginPolymerSlug: 'abs-acrylonitrile-butadiene-styrene',
        virginLabel: 'ABS High-Gloss 18–22 MFI',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Internal Chassis',
        meltWindow: '215 – 250 °C',
        cycleOrSpeed: 'Zero Sink-Mark Class-A Finish',
        failureSolved: {
          en: 'Eliminates warpage across thin-ribbed snap enclosures for robotic PCB pick-and-place.',
          es: 'Elimina alabeo en carcasas con costillas delgadas para ensamble robótico de PCBs.',
        },
        standard: 'UL 94 / RoHS / REACH',
      },
      {
        id: 'elec-lightguide',
        partName: {
          en: 'LED Light-Guide Diffusers & Optical Display Panels',
          es: 'Difusores Ópticos LED y Paneles de Iluminación',
        },
        process: { en: 'Optical Injection-Compression', es: 'Inyección-Compresión Grado Óptico' },
        virginPolymerSlug: 'general-purpose-polystyrene-gpps',
        virginLabel: 'GPPS Optical Crystal (90%+ Trans.)',
        circularPolymerSlug: 'polypropylene-random-clarified-copolymer',
        circularLabel: 'Clarified PP Diffuser Option',
        meltWindow: '200 – 230 °C',
        cycleOrSpeed: '1.59 nD · <0.8% Haze',
        failureSolved: {
          en: 'Delivers edge-to-edge luminance uniformity with zero yellowing or birefringence.',
          es: 'Brinda luminancia uniforme de borde a borde sin amarillamiento ni birrefringencia.',
        },
        standard: 'ASTM D1003 Optical',
      },
      {
        id: 'elec-cable',
        partName: {
          en: 'Robotic Drag-Chain Cable Jackets & Strain Reliefs',
          es: 'Recubrimiento de Cables Robóticos y Alivio de Tensión',
        },
        process: { en: 'High-Speed Wire Crosshead Extrusion', es: 'Extrusión de Recubrimiento de Cable' },
        virginPolymerSlug: 'tpee-thermoplastic-polyester-elastomer',
        virginLabel: 'TPEE Shore 40D–55D Dielectric',
        circularPolymerSlug: 'low-density-polyethylene-ldpe',
        circularLabel: 'LDPE Dielectric Insulation',
        meltWindow: '215 – 240 °C',
        cycleOrSpeed: '10M+ Torsion Cycles',
        failureSolved: {
          en: 'Outlasts PVC and TPU 4x in continuous industrial robot arm torsion & oil exposure.',
          es: 'Supera 4 veces al PVC y TPU en torsión continua de brazos robóticos y aceites.',
        },
        standard: 'RoHS / Dielectric CoA',
      },
    ],
  },
  {
    id: 'textiles',
    slug: 'textiles-fibers',
    code: '05',
    shortLabel: { en: 'Fibers', es: 'Fibras' },
    name: { en: 'Textiles & Technical Fibers', es: 'Textiles y Fibras Técnicas' },
    accentHex: '#8ED242',
    heroEyebrow: {
      en: '05 · SPUNBOND NON-WOVENS, RAFFIA TAPE & MONOFILAMENTS',
      es: '05 · NO TEJIDOS SPUNBOND, RAFIA Y MONOFILAMENTO TÉCNICO',
    },
    heroTitle: {
      en: '4,000 m/min filament draw with zero spinneret breaks.',
      es: 'Hilatura a 4,000 m/min con cero rupturas en hilera.',
    },
    heroThesis: {
      en: 'Sub-micron melt-filtered Homopolymer PP, high-tenacity raffia tape resins, fiber-grade PET, and elastic TPEE monofilaments engineered for Southeast & Midwest mills.',
      es: 'PP Homopolímero con filtración submicrónica, grados rafia de alta tenacidad, PET grado filamento y monofilamento elástico TPEE para plantas textiles en EE. UU.',
    },
    primaryKpiValue: '35 ± 0.8',
    primaryKpiLabel: { en: 'Narrow MFI Lock', es: 'Control Estrecho MFI' },
    secondaryKpiValue: '0.90 g/cm³',
    secondaryKpiLabel: { en: 'Specific Yield Advantage', es: 'Máximo Rendimiento m²/kg' },
    usCorridor: {
      en: 'Charlotte, NC · Atlanta, GA · Greenville, SC · Houston, TX',
      es: 'Charlotte, NC · Atlanta, GA · Greenville, SC · Houston, TX',
    },
    image: '/images/industry-textiles.jpg',
    cadCaption: {
      en: 'ANTI-GAS-FADING SPUNBOND & HIGH-TENACITY TAPE MATRIX',
      es: 'MATRIZ SPUNBOND ANTI-AMARILLAMIENTO Y CINTA DE ALTA TENACIDAD',
    },
    cadMetrics: ['< 1.2 Denier', 'Zero Gel Spikes', 'ISO 10993'],
    monographHeadline: {
      en: 'Clean-melt rheology for week-long uninterrupted spin packs.',
      es: 'Reología ultra limpia para campañas continuas sin cambio de mallas.',
    },
    monographChallenge: {
      en: 'Eliminates micro-gel filament snaps and screen-pack pressure spikes across 10,000-hole spunbond dies.',
      es: 'Elimina rupturas de filamento por microgeles y picos de presión en cabezales spunbond de más de 10,000 capilares.',
    },
    approvedPolymerSlugs: [
      'polypropylene-homopolymer-raffia-spunbond',
      'polypropylene-homopolymer-mfi12-ppho',
      'pet-polyethylene-terephthalate-resin',
      'tpee-thermoplastic-polyester-elastomer',
    ],
    certifications: ['ISO 10993 Biocompatible', 'Anti-Gas-Fading Stabilized', 'Lot-to-Lot CoA'],
    parts: [
      {
        id: 'tex-spunbond',
        partName: {
          en: 'Medical Surgical Gowns, Filtration & Hygiene Non-Wovens',
          es: 'Telas No Tejidas Médicas, Filtración e Higiene (SMS)',
        },
        process: { en: 'Spunbond / Meltblown (SMS)', es: 'Extrusión Spunbond / Meltblown' },
        virginPolymerSlug: 'polypropylene-homopolymer-raffia-spunbond',
        virginLabel: 'PP Homopolymer 35 MFI Spunbond',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Industrial Geotextile Backer',
        meltWindow: '220 – 250 °C',
        cycleOrSpeed: '4,200 m/min Filament Velocity',
        failureSolved: {
          en: 'Peroxide-free narrow MWD prevents smoke, odor, and capillary filament breaks.',
          es: 'Distribución molecular estrecha libre de humo que evita rupturas capilares.',
        },
        standard: 'ISO 10993 / AAMI PB70',
      },
      {
        id: 'tex-raffia',
        partName: {
          en: 'FIBC Bulk SuperSacks, Geotextiles & Carpet Backing',
          es: 'Súper Sacos FIBC (Big Bags), Geotextiles y Base de Alfombra',
        },
        process: { en: 'Slit-Film Tape Orientation (6:1 Draw)', es: 'Extrusión Cinta Estirada 6:1' },
        virginPolymerSlug: 'polypropylene-homopolymer-raffia-spunbond',
        virginLabel: 'PPHO Raffia Grade (3.4 MFI)',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'rPP Woven Strap Blend',
        meltWindow: '225 – 255 °C',
        cycleOrSpeed: 'Tenacity > 5.4 g/denier',
        failureSolved: {
          en: 'Minimizes water-carryover in quench baths while locking 2,000 kg FIBC safety factors.',
          es: 'Minimiza arrastre de agua en tina de enfriamiento logrando factor de seguridad 5:1.',
        },
        standard: 'ISO 21898 FIBC',
      },
      {
        id: 'tex-petfiber',
        partName: {
          en: 'High-Tenacity Technical Yarn, Strapping & Acoustic Felt',
          es: 'Hilo Técnico de Alta Tenacidad, Fleje y Fieltro Acústico',
        },
        process: { en: 'Melt Spinning & Solid-State Draw', es: 'Hilatura por Fusión y Estirado' },
        virginPolymerSlug: 'pet-polyethylene-terephthalate-resin',
        virginLabel: 'PET Fiber & Strap Resin',
        circularPolymerSlug: 'certified-recycled-pp-copolymer',
        circularLabel: 'Circular Acoustic Matrix',
        meltWindow: '275 – 292 °C',
        cycleOrSpeed: 'Low Creep High Modulus',
        failureSolved: {
          en: 'Holds tension on heavy steel/lumber strapping and automotive acoustic headliners.',
          es: 'Mantiene tensión sin relajación en fleje pesado y paneles acústicos automotrices.',
        },
        standard: 'ASTM D3950',
      },
      {
        id: 'tex-elastomer',
        partName: {
          en: 'Breathable Ergonomic Seating Mesh & Elastic Monofilament',
          es: 'Malla Ergonómica de Asientos y Monofilamento Elástico',
        },
        process: { en: 'Precision Monofilament Extrusion', es: 'Extrusión de Monofilamento Elástico' },
        virginPolymerSlug: 'tpee-thermoplastic-polyester-elastomer',
        virginLabel: 'TPEE Elastic Monofilament',
        circularPolymerSlug: 'polypropylene-homopolymer-mfi12-ppho',
        circularLabel: 'PPHO Structural Frame Yarn',
        meltWindow: '220 – 245 °C',
        cycleOrSpeed: 'Zero Sag After 200k Sit Cycles',
        failureSolved: {
          en: 'Replaces spandex/rubber with UV-stable, creep-free structural suspension mesh.',
          es: 'Sustituye elastano convencional con malla estructural sin deformación permanente.',
        },
        standard: 'BIFMA X5.1 Seating',
      },
    ],
  },
];

export interface ProcessHubRecommendation {
  id: string;
  label: LocalizedText;
  recommendedFormat: LocalizedText;
  recommendedCategorySlug: string;
  recommendedCategoryName: string;
  typicalMfi: string;
  leadWindow: string;
}

export const CONVERSION_PROCESS_OPTIONS: ProcessHubRecommendation[] = [
  {
    id: 'injection',
    label: { en: 'Injection Molding', es: 'Moldeo por Inyección' },
    recommendedFormat: {
      en: '1,500 lb Gaylords / Bulk Pneumatic Silo',
      es: 'Cajas Gaylord 1,500 lb / Pipa a Silo',
    },
    recommendedCategorySlug: 'polypropylene-pp',
    recommendedCategoryName: 'Polypropylene / ABS / TPEE',
    typicalMfi: '12 – 55 g/10min',
    leadWindow: '24–48h Regional U.S. Hub',
  },
  {
    id: 'film',
    label: { en: 'Blown & Cast Film', es: 'Película Soplada y Cast' },
    recommendedFormat: {
      en: '90 MT Hopper Railcar / SuperSacks',
      es: 'Ferrotolva 90 TM / Súper Sacos',
    },
    recommendedCategorySlug: 'polyethylene-pe',
    recommendedCategoryName: 'LLDPE C6/C8 · LDPE · rLLDPE',
    typicalMfi: '0.8 – 2.5 g/10min',
    leadWindow: '24–72h Gulf & Coastal Hubs',
  },
  {
    id: 'blow',
    label: { en: 'Extrusion Blow Molding', es: 'Extrusión Soplado' },
    recommendedFormat: {
      en: 'Bulk Silo Truck / 1,000 kg SuperSacks',
      es: 'Pipa Neumática / Súper Sacos 1,000 kg',
    },
    recommendedCategorySlug: 'polyethylene-pe',
    recommendedCategoryName: 'HDPE HMW · rHDPE Natural PCR',
    typicalMfi: '0.25 – 0.55 g/10min',
    leadWindow: '24–48h Nationwide Dispatch',
  },
  {
    id: 'pipe',
    label: { en: 'Pipe & Profile Extrusion', es: 'Tubería y Perfiles' },
    recommendedFormat: {
      en: '90+ MT Hopper Railcar / Pneumatic Bulk',
      es: 'Ferrotolva 90+ TM / Granel Neumático',
    },
    recommendedCategorySlug: 'polyethylene-pe',
    recommendedCategoryName: 'HDPE PE4710 / PE100 · rHDPE',
    typicalMfi: '0.10 – 0.45 g/10min',
    leadWindow: 'Contract Rail & Terminal Buffer',
  },
  {
    id: 'thermoform',
    label: { en: 'Sheet & Thermoforming', es: 'Lámina y Termoformado' },
    recommendedFormat: {
      en: 'Gaylord Boxes / Bulk Tanker',
      es: 'Cajas Gaylord / Pipa a Granel',
    },
    recommendedCategorySlug: 'polystyrene-ps',
    recommendedCategoryName: 'HIPS ESCR · GPPS · PP Thermoform',
    typicalMfi: '2.5 – 8.5 g/10min',
    leadWindow: '24–48h Midwest & West Hubs',
  },
  {
    id: 'fiber',
    label: { en: 'Spunbond & Raffia Fiber', es: 'Spunbond, Rafia y Fibra' },
    recommendedFormat: {
      en: 'Bulk Railcar / 1,000 kg SuperSacks',
      es: 'Ferrotolva / Súper Sacos 1,000 kg',
    },
    recommendedCategorySlug: 'polypropylene-pp',
    recommendedCategoryName: 'PPHO 35 MFI · Raffia · PET Fiber',
    typicalMfi: '3.4 – 38.0 g/10min',
    leadWindow: '24–48h Southeast & TX Hubs',
  },
];

export function getIndustryBySlugOrId(slugOrId?: string | null): IndustryVerticalDetail | null {
  if (!slugOrId) return null;
  const clean = slugOrId.trim().toLowerCase();
  return (
    INDUSTRY_VERTICALS.find((v) => v.slug === clean || v.id === clean) ?? null
  );
}
