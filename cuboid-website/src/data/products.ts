import { withBase } from '../utils/url';

export type CabinCategory =
  | 'Porta Cabin'
  | 'Portable Office Cabin'
  | 'Premium Office Cabins'
  | 'Container Office'
  | 'Container Cafe'
  | 'Labour Colony'
  | 'Container House'
  | 'Security Cabin'
  | 'Portable Toilet'
  | 'Industrial Shed'
  | 'Pre-Engineered Building'
  | 'Prefab Building'
  | 'Prefabricated House'
  | 'PUF Panel';

export interface CabinMedia {
  image: string;
  thumbnail: string;
  video: string;
  gallery?: string[];
}

export interface CabinProduct {
  id: string;
  slug: string;
  name: string;
  category: CabinCategory;
  tagline: string;
  dimensions: string;
  area: string;
  priceStarting: number;
  isPopular?: boolean;
  image?: string;
  thumbnail?: string;
  video?: string;
  gallery?: string[];
  description: string;
  specs: {
    structure: string;
    walls: string;
    roof: string;
    flooring: string;
    electrical: string;
    doorsWindows: string;
    insulation: string;
  };
  features: string[];
}

export const CATEGORIES: CabinCategory[] = [
  'Porta Cabin',
  'Portable Office Cabin',
  'Premium Office Cabins',
  'Container Office',
  'Container Cafe',
  'Labour Colony',
  'Container House',
  'Security Cabin',
  'Portable Toilet',
  'Industrial Shed',
  'Pre-Engineered Building',
  'Prefab Building',
  'Prefabricated House',
  'PUF Panel'
];

export const CATEGORY_MEDIA_MAP: Record<CabinCategory, CabinMedia> = {
  'Porta Cabin': {
    image: '/images/showcase/cuboid-site-office-inauguration.jpg',
    thumbnail: '/images/thumbnails/cuboid-site-office-inauguration.webp',
    video: '/videos/cuboid-office-wooden-interior.mp4',
    gallery: [
      '/images/showcase/cuboid-site-office-inauguration.jpg',
      '/images/showcase/cuboid-standard-office-cabin-white.jpg'
    ]
  },
  'Portable Office Cabin': {
    image: '/images/showcase/cuboid-standard-office-cabin-white.jpg',
    thumbnail: '/images/thumbnails/cuboid-standard-office-cabin-white.webp',
    video: '/videos/cuboid-puf-panel-interior-walkthrough.mp4',
    gallery: [
      '/images/showcase/cuboid-standard-office-cabin-white.jpg',
      '/images/showcase/cuboid-site-office-inauguration.jpg'
    ]
  },
  'Premium Office Cabins': {
    image: '/images/showcase/cuboid-premium-office-cabin.jpg',
    thumbnail: '/images/thumbnails/cuboid-premium-office-cabin.jpg',
    video: '/videos/cuboid-premium-office-setup-tour.mp4',
    gallery: [
      '/images/showcase/cuboid-premium-office-cabin.jpg',
      '/images/showcase/cuboid-premium-office-windows-interior.jpg',
      '/images/showcase/cuboid-premium-office-fluted-wall.jpg'
    ]
  },
  'Container Office': {
    image: '/images/showcase/cuboid-green-terrace-cabin.jpg',
    thumbnail: '/images/thumbnails/cuboid-green-terrace-cabin.webp',
    video: '/videos/cuboid-glass-facade-office-tour.mp4',
    gallery: [
      '/images/showcase/cuboid-green-terrace-cabin.jpg'
    ]
  },
  'Container Cafe': {
    image: '/images/showcase/cuboid-container-cafe.jpg',
    thumbnail: '/images/thumbnails/cuboid-container-cafe.webp',
    video: '/videos/cuboid-container-cafe-kiosk.mp4',
    gallery: [
      '/images/showcase/cuboid-container-cafe.jpg'
    ]
  },
  'Labour Colony': {
    image: '/images/showcase/cuboid-labour-colony.jpg',
    thumbnail: '/images/thumbnails/cuboid-labour-colony.webp',
    video: '/videos/cuboid-two-storey-bunkhouse-sunset.mp4',
    gallery: [
      '/images/showcase/cuboid-labour-colony.jpg'
    ]
  },
  'Container House': {
    image: '/images/showcase/cuboid-prefab-two-storey-villa.jpg',
    thumbnail: '/images/thumbnails/cuboid-prefab-two-storey-villa.webp',
    video: '/videos/cuboid-prefab-residence-full-tour.mp4',
    gallery: [
      '/images/showcase/cuboid-prefab-two-storey-villa.jpg',
      '/images/showcase/cuboid-villa-wooden-deck-veranda.jpg',
      '/images/showcase/cuboid-villa-balcony-view.jpg',
      '/images/showcase/cuboid-villa-ground-terrace.jpg'
    ]
  },
  'Security Cabin': {
    image: '/images/showcase/cuboid-security-cabin.jpg',
    thumbnail: '/images/thumbnails/cuboid-security-cabin.webp',
    video: '/videos/cuboid-container-cafe-yellow.mp4',
    gallery: [
      '/images/showcase/cuboid-security-cabin.jpg'
    ]
  },
  'Portable Toilet': {
    image: '/images/showcase/cuboid-portable-toilet.jpg',
    thumbnail: '/images/thumbnails/cuboid-portable-toilet.webp',
    video: '/videos/cuboid-green-terrace-cabin-deck.mp4',
    gallery: [
      '/images/showcase/cuboid-portable-toilet.jpg'
    ]
  },
  'Industrial Shed': {
    image: '/images/showcase/cuboid-industrial-shed.jpg',
    thumbnail: '/images/thumbnails/cuboid-industrial-shed.webp',
    video: '/videos/cuboid-specialized-equipment-chamber.mp4',
    gallery: [
      '/images/showcase/cuboid-industrial-shed.jpg'
    ]
  },
  'Pre-Engineered Building': {
    image: '/images/showcase/cuboid-peb-warehouse.jpg',
    thumbnail: '/images/thumbnails/cuboid-peb-warehouse.webp',
    video: '/videos/cuboid-specialized-equipment-chamber.mp4',
    gallery: [
      '/images/showcase/cuboid-peb-warehouse.jpg'
    ]
  },
  'Prefab Building': {
    image: '/images/showcase/cuboid-prefab-building.jpg',
    thumbnail: '/images/thumbnails/cuboid-prefab-building.webp',
    video: '/videos/cuboid-two-storey-bunkhouse-sunset.mp4',
    gallery: [
      '/images/showcase/cuboid-prefab-building.jpg'
    ]
  },
  'Prefabricated House': {
    image: '/images/showcase/cuboid-villa-wooden-deck-veranda.jpg',
    thumbnail: '/images/thumbnails/cuboid-villa-wooden-deck-veranda.webp',
    video: '/videos/cuboid-villa-patio-tour.mp4',
    gallery: [
      '/images/showcase/cuboid-villa-wooden-deck-veranda.jpg',
      '/images/showcase/cuboid-villa-veranda-lounge.jpg',
      '/images/showcase/cuboid-villa-exterior-entrance.jpg'
    ]
  },
  'PUF Panel': {
    image: '/images/showcase/cuboid-puf-panels.jpg',
    thumbnail: '/images/thumbnails/cuboid-puf-panels.webp',
    video: '/videos/cuboid-puf-panel-interior-walkthrough.mp4',
    gallery: [
      '/images/showcase/cuboid-puf-panels.jpg'
    ]
  }
};

export function getProductMedia(product: CabinProduct): CabinMedia {
  const catMedia = CATEGORY_MEDIA_MAP[product.category] || CATEGORY_MEDIA_MAP['Portable Office Cabin'];
  return {
    image: withBase(product.image || catMedia.image),
    thumbnail: withBase(product.thumbnail || catMedia.thumbnail),
    video: withBase(product.video || catMedia.video),
    gallery: (product.gallery || catMedia.gallery)?.map(withBase)
  };
}

export const PRODUCTS: CabinProduct[] = [
  {
    id: "CP-PORTA-01",
    slug: "porta-cabin",
    name: "Porta Cabin",
    category: "Porta Cabin",
    tagline: "Versatile relocatable site cabin engineered with heavy ISMC frame & dual-tone finish",
    dimensions: "20' L × 10' W × 8.5' H",
    area: "200 sq.ft",
    priceStarting: 145000,
    isPopular: true,
    image: "/images/showcase/cuboid-site-office-inauguration.jpg",
    thumbnail: "/images/thumbnails/cuboid-site-office-inauguration.webp",
    video: "/videos/cuboid-office-wooden-interior.mp4",
    description: "Our flagship multi-utility Porta Cabin built for rugged site environments. Designed with high-tensile steel chassis, anti-rust epoxy undercarriage primer, pre-coated insulated panels, and custom welded entrance steps. Provides immediate turnkey accommodation for project engineers, supervisors, and site operations.",
    specs: {
      structure: "ISMC 100x50mm steel channel base frame with 50x50mm tubular vertical columns and crane lifting lugs",
      walls: "50mm high-density PUF insulated sandwich panels with pre-coated GI sheet skins",
      roof: "Corrugated galvanized steel sheet with thermal PUF core and weatherproof silicone sealing",
      flooring: "18mm marine ply base overlaid with 1.5mm heavy-duty anti-static vinyl sheet",
      electrical: "Concealed fire-retardant copper wiring, LED batten lights, 16A/6A sockets, and MCB distribution board",
      doorsWindows: "1x Insulated flush door with heavy stainless latch lock, 2x Aluminum sliding windows with wire mesh",
      insulation: "CFC-free PUF (Polyurethane Foam) 40kg/m³ density for optimum heat control"
    },
    features: [
      "Heavy-Duty ISMC 100mm Base Chassis",
      "Plug-and-Play Turnkey Delivery",
      "Weatherproof Anti-Rust Epoxy Primer",
      "4-Point Overhead Crane Lifting Lugs",
      "Dual-Tone Charcoal/Blush Finish",
      "Zero Maintenance Marine Ply Flooring"
    ]
  },
  {
    id: "CP-OFF-01",
    slug: "portable-office-cabin",
    name: "Portable Office Cabin",
    category: "Portable Office Cabin",
    tagline: "High-productivity turnkey site office for project engineers & managers",
    dimensions: "20' L × 10' W × 8.5' H",
    area: "200 sq.ft",
    priceStarting: 155000,
    isPopular: true,
    image: "/images/showcase/cuboid-standard-office-cabin-white.jpg",
    thumbnail: "/images/thumbnails/cuboid-standard-office-cabin-white.webp",
    video: "/videos/cuboid-puf-panel-interior-walkthrough.mp4",
    description: "Engineered specifically for engineering conglomerates and infrastructure developers. Features acoustic PUF insulation, pre-wired AC conduits, concealed modular electrical points, and aluminum sliding windows with safety wire mesh. Keeps your management team focused in comfort, regardless of site temperature.",
    specs: {
      structure: "ISMC 100x50mm structural channel base frame with tubular steel vertical pillars & anti-rust epoxy primer",
      walls: "50mm PUF sandwich panels with 0.5mm pre-coated galvanized iron (GI) outer and inner skins",
      roof: "Insulated GI corrugated roof with internal drainage slope and weatherproof joint sealant",
      flooring: "18mm marine ply base overlaid with 1.5mm heavy-duty anti-static vinyl sheet",
      electrical: "Concealed fire-retardant copper wiring, 4x 16A/6A sockets, 2x LED batten lights, MCB distribution board",
      doorsWindows: "1x Insulated flush door with heavy mortise lock, 2x Aluminum sliding windows with wire mesh & safety grills",
      insulation: "High-density CFC-free PUF (Polyurethane Foam) 40kg/m³ density"
    },
    features: [
      "Pre-Wired 1.5T AC Sockets & MCBs",
      "Sound Dampened PUF Sandwich Panels",
      "Concealed Flame-Retardant FRLS Wiring",
      "Zero Undercarriage Deflection",
      "Aluminum UPVC Sliding Windows",
      "Ready for Immediate Site Deployment"
    ]
  },
  {
    id: "CP-PREM-01",
    slug: "premium-office-cabins",
    name: "Premium Office Cabins",
    category: "Premium Office Cabins",
    tagline: "Executive luxury modular office suite with fluted wood paneling, tiled floor & workstation",
    dimensions: "20' L × 10' W × 9' H",
    area: "200 sq.ft",
    priceStarting: 265000,
    isPopular: true,
    image: "/images/showcase/cuboid-premium-office-cabin.jpg",
    thumbnail: "/images/thumbnails/cuboid-premium-office-cabin.jpg",
    video: "/videos/cuboid-premium-office-setup-tour.mp4",
    gallery: [
      "/images/showcase/cuboid-premium-office-cabin.jpg",
      "/images/showcase/cuboid-premium-office-windows-interior.jpg",
      "/images/showcase/cuboid-premium-office-fluted-wall.jpg"
    ],
    description: "Our flagship executive Premium Office Cabins engineered for director offices, sales lounges, and project headquarters. Features architectural fluted WPC acoustic wall paneling, designer floral accent wall finish, seamless false ceiling with recessed square LED downlights and twin rotary ceiling fans, marble-veined vitrified floor tiles with matching skirting, a built-in L-shaped oak executive workstation, and Fenstra-grade UPVC sliding windows with MS safety grilles.",
    specs: {
      structure: "Heavy ISMC 100x50mm structural steel base frame with tubular pillars, corner lifting lugs & anti-rust epoxy primer",
      walls: "60mm PUF insulated sandwich panels finished internally with fluted WPC wood slat paneling & designer accent cladding",
      roof: "Insulated corrugated GI sheet roof with seamless acoustic false ceiling & concealed monsoon drainage pitch",
      flooring: "18mm heavy-duty marine/cement board overlaid with marble-finish vitrified floor tiles & 100mm matching tile skirting",
      electrical: "Concealed FRLS copper wiring, recessed square LED panels, twin rotary ceiling fans, split-AC point & modular sockets",
      doorsWindows: "1x Insulated executive flush door with mortise lock, 3x UPVC multi-track sliding windows with safety bars & wire mesh",
      insulation: "60mm CFC-free high-density PUF core (40kg/m³) with acoustic wooden slat dampening"
    },
    features: [
      "Architectural Fluted WPC Wood Slat Feature Wall",
      "Built-In L-Shaped Executive Workstation & Drawers",
      "Marble-Veined Vitrified Tile Flooring & Skirting",
      "Seamless False Ceiling with LED Panels & Rotary Fans",
      "UPVC Multi-Track Sliding Windows with Safety Grilles",
      "Designer Accent Wall & Concealed AC / Power Outlets"
    ]
  },
  {
    id: "CP-CONT-01",
    slug: "container-office",
    name: "Container Office",
    category: "Container Office",
    tagline: "Modern repurposed shipping container office with rooftop terrace deck & full glazing",
    dimensions: "20' L × 8' W × 8.5' H",
    area: "160 sq.ft",
    priceStarting: 175000,
    isPopular: true,
    image: "/images/showcase/cuboid-green-terrace-cabin.jpg",
    thumbnail: "/images/thumbnails/cuboid-green-terrace-cabin.webp",
    video: "/videos/cuboid-glass-facade-office-tour.mp4",
    description: "An architectural marvel combining heavy Corten shipping container strength with executive modern styling. Fitted with panoramic toughened glass sliding portals, upper terrace viewing deck with safety railings, recessed LED spotlights, and premium wood-grain interior vinyl finishes.",
    specs: {
      structure: "Heavy-gauge Corten steel corrugated container body reinforced with structural steel square hollow sections",
      walls: "Interior framework with 50mm glasswool/PUF insulation paneled in pre-laminated MDF boards with aluminum edge beading",
      roof: "Corten ribbed steel container roof insulated with 50mm PUF board & waterproof bitumen membrane",
      flooring: "28mm container marine hardwood ply overlaid with 2.0mm commercial wood-grain vinyl planks",
      electrical: "Concealed wiring in PVC conduits, 6x 16A switch-sockets, 4x recessed LED ceiling spotlights, split-AC provision",
      doorsWindows: "Full-height toughened glass sliding door portal in dark powder-coated aluminum framing",
      insulation: "50mm High-Density PUF/Glasswool core with thermal barrier foil"
    },
    features: [
      "Panoramic Toughened Glass Facade",
      "Rooftop Deck & Balcony Railing",
      "Premium Wood-Grain Interior Vinyl",
      "Corten Steel Extreme Weather Resistance",
      "Concealed Split AC Pre-Installation",
      "Turnkey Plug-and-Play Electrical Board"
    ]
  },
  {
    id: "CP-CAFE-01",
    slug: "container-cafe",
    name: "Container Cafe",
    category: "Container Cafe",
    tagline: "Commercial converted shipping container cafe, food truck & kiosk with hydraulic awnings",
    dimensions: "16' L × 8' W × 8.5' H",
    area: "128 sq.ft",
    priceStarting: 195000,
    isPopular: true,
    image: "/images/showcase/cuboid-container-cafe.jpg",
    thumbnail: "/images/thumbnails/cuboid-container-cafe.webp",
    video: "/videos/cuboid-container-cafe-kiosk.mp4",
    description: "Ready-to-operate commercial hospitality and fast-food kiosk. Engineered with gas-strut hydraulic flip-up service awning counters, commercial food-grade stainless steel preparation tables, roof wind-turbine ventilator, and heavy-duty 32A three-phase commercial electrical distribution.",
    specs: {
      structure: "Heavy-duty corrugated steel container frame with reinforced corner castings and structural counter bracing",
      walls: "PUF insulated sandwich panels lined internally with food-grade washable aluminum composite panels (ACP)",
      roof: "Ribbed steel container roof with rotary wind-turbine exhaust ventilator and LED ambient strips",
      flooring: "Heavy-duty aluminum chequered plate / anti-skid commercial ceramic tile finish",
      electrical: "32A/16A dedicated appliance points for espresso machines, fryers, refrigeration & POS systems",
      doorsWindows: "Gas-strut assisted fold-up hydraulic serving shutters with exterior fold-down customer wooden counters",
      insulation: "50mm high-efficiency PUF insulation for kitchen thermal regulation"
    },
    features: [
      "Gas-Strut Hydraulic Awning Windows",
      "Fold-Down Wooden Customer Counters",
      "Roof Wind-Turbine Smoke Ventilator",
      "Food-Grade Stainless Interior Prep Tops",
      "Commercial 32A Dedicated Appliance Lines",
      "Water Inlet & Grease Trap Drainage Port"
    ]
  },
  {
    id: "CP-LAB-01",
    slug: "labour-colony",
    name: "Labour Colony Modular Bunkhouse",
    category: "Labour Colony",
    tagline: "High-capacity modular workforce accommodation bunkhouse with heavy thermal insulation",
    dimensions: "40' L × 10' W × 8.5' H",
    area: "400 sq.ft",
    priceStarting: 285000,
    isPopular: false,
    image: "/images/showcase/cuboid-labour-colony.jpg",
    thumbnail: "/images/thumbnails/cuboid-labour-colony.webp",
    video: "/videos/cuboid-two-storey-bunkhouse-sunset.mp4",
    description: "Designed for rapid deployment on major infrastructure, mining, highway, and mega-plant projects. Accommodates up to 16 workers comfortably with double-decker bunk spacing, cross-ventilation windows, multi-fan ceiling brackets, and heavy fire-retardant thermal insulation.",
    specs: {
      structure: "Heavy ISMC 125x65mm steel channel frame with 100mm intermediate joists for multi-occupancy load capacity",
      walls: "50mm PUF sandwich panels with 0.5mm pre-coated galvanized iron skins on both sides",
      roof: "Corrugated GI sheet roof with internal PUF insulation and built-in drainage slope",
      flooring: "18mm waterproof marine ply base with 1.5mm anti-skid vinyl sheet",
      electrical: "Concealed wiring, 8x ceiling fan points, 8x LED tube fixtures, 8x mobile charging sockets, MCB DB box",
      doorsWindows: "2x Heavy insulated flush entry doors, 6x Aluminum sliding windows with safety grills & mosquito nets",
      insulation: "40kg/m³ density CFC-free Polyurethane Foam core"
    },
    features: [
      "Accommodates Up to 16 Personnel (Bunk Ready)",
      "Multi-Unit Stackable Design for Compact Footprint",
      "6x Cross-Ventilation Windows with Mosquito Mesh",
      "Heavy ISMC 125mm Steel Undercarriage",
      "Low Operational Heating & Cooling Costs",
      "Rapid Bolt-Together Multi-Cabin Colony Deployment"
    ]
  },
  {
    id: "CP-HOUSE-01",
    slug: "container-house",
    name: "Container House (DOLMA Villa Series)",
    category: "Container House",
    tagline: "Architectural 2-storey modular container residence with timber veranda & panoramic balcony",
    dimensions: "40' L × 12' W × 17' H",
    area: "480 sq.ft",
    priceStarting: 550000,
    isPopular: true,
    image: "/images/showcase/cuboid-prefab-two-storey-villa.jpg",
    thumbnail: "/images/thumbnails/cuboid-prefab-two-storey-villa.webp",
    video: "/videos/cuboid-prefab-residence-full-tour.mp4",
    description: "Inspired by our custom DOLMA Army Family Villa installation. A turnkey two-storey modular residence featuring a spacious ground floor lounge, designer timber veranda, upper cantilevered balcony, concealed kitchen conduits, ensuite bathroom, and architectural wall paneling.",
    specs: {
      structure: "Twin stacked structural steel ISMC channel frames with external steel staircase and balcony cantilevers",
      walls: "80mm premium PUF insulated sandwich wall panels with exterior corrugated texture and interior wood-grain panels",
      roof: "Pitched weather-shield architectural roof overlay with internal PUF core and rainwater downspout system",
      flooring: "Heavy-duty steel subfloor with marine ply and luxury click-lock wood-texture flooring",
      electrical: "Concealed FRLS copper conduits, designer LED ambient fixtures, AC points in all rooms, main distribution panel",
      doorsWindows: "Toughened glass sliding patio doors, UPVC soundproof double-glazed bedroom windows with insect mesh",
      insulation: "80mm High-Density 42kg/m³ PUF envelope ensuring quiet climate-controlled living"
    },
    features: [
      "2-Storey Modular Luxury Architectural Villa",
      "Upper Viewing Deck Balcony with Safety Railing",
      "Ground Level Timber-Finished Veranda & Lounge",
      "Soundproof UPVC Double-Glazed Windows",
      "Turnkey Plumbing & Ensuite Bathroom Ready",
      "Designed for Farmhouses, Resorts & Private Estates"
    ]
  },
  {
    id: "CP-SEC-01",
    slug: "security-cabin",
    name: "Security Cabin",
    category: "Security Cabin",
    tagline: "Compact 360-degree all-weather security guard cabin with tinted aluminum sliding windows",
    dimensions: "6' L × 4' W × 8' H",
    area: "24 sq.ft",
    priceStarting: 65000,
    isPopular: false,
    image: "/images/showcase/cuboid-security-cabin.jpg",
    thumbnail: "/images/thumbnails/cuboid-security-cabin.webp",
    video: "/videos/cuboid-container-cafe-yellow.mp4",
    description: "Compact, durable, and weather-sealed sentry post engineered for commercial gates, industrial plant checkpoints, IT parks, and residential societies. Features panoramic 360-degree visibility windows, built-in writing ledge, ceiling fan, and external floodlight bracket.",
    specs: {
      structure: "ISMC 75x40mm steel base with 40x40mm hollow square pillar vertical frame & corner lifting hooks",
      walls: "40mm PUF sandwich insulated panels with pre-coated off-white GI sheets",
      roof: "Corrugated insulated GI canopy roof with 150mm weather overhang all around",
      flooring: "18mm marine ply with heavy-duty anti-slip rubber / vinyl matting",
      electrical: "1x LED tube light, 1x ceiling fan hook & point, 2x 6A sockets, 1x external light point, MCB control",
      doorsWindows: "1x Insulated door with cylinder lock, 3x Aluminum sliding windows with tinted glass on all outer faces",
      insulation: "40mm PUF core providing excellent thermal comfort for 24/7 security personnel"
    },
    features: [
      "360-Degree Panoramic Site Line Visibility",
      "150mm Weather Overhang Canopy Shield",
      "Built-in Writing Desk & Shelf Space",
      "Heavy-Duty Lockable Flush Door",
      "Forklift Pockets & Top Crane Lifting Lugs",
      "Pre-Wired for Boom Barrier & Intercom Controls"
    ]
  },
  {
    id: "CP-TOIL-01",
    slug: "portable-toilet",
    name: "Portable Toilet Sanitary Cabin",
    category: "Portable Toilet",
    tagline: "Hygienic all-weather modular sanitary restroom cabin with complete internal plumbing",
    dimensions: "4' L × 4' W × 7.5' H",
    area: "16 sq.ft",
    priceStarting: 48000,
    isPopular: false,
    image: "/images/showcase/cuboid-portable-toilet.jpg",
    thumbnail: "/images/thumbnails/cuboid-portable-toilet.webp",
    video: "/videos/cuboid-green-terrace-cabin-deck.mp4",
    description: "Self-contained single-occupancy sanitary unit engineered for construction sites, remote yards, outdoor events, and plant expansions. Configurable with Indian WC or Western commode, overhead water tank provision, wash basin, health faucet, and louvered ventilation.",
    specs: {
      structure: "Anti-corrosion epoxy painted steel base frame with FRP / GI corrosion-proof superstructure",
      walls: "Waterproof insulated sandwich panels / heavy molded FRP with smooth antimicrobial interior surfaces",
      roof: "Translucent FRP / insulated GI roof allowing natural daylighting",
      flooring: "Molded anti-skid FRP / aluminum chequered floor with direct slope floor drain",
      electrical: "Waterproof bulkhead light fixture with exterior switch and concealed PVC piping",
      doorsWindows: "FRP waterproof door with occupancy lock latch, top louvers for continuous ventilation",
      insulation: "Closed-cell thermal core preventing condensation and heat buildup"
    },
    features: [
      "Choice of Indian Squat or Western Commode",
      "Complete Internal CPVC Plumbing & Sanitary Fittings",
      "Direct Connection to Septic Tank or Overhead Tank",
      "Anti-Corrosion Washable Antimicrobial Surfaces",
      "Anti-Slip Chequered Floor with Rapid Drainage",
      "Forklift Pockets for Easy On-Site Relocation"
    ]
  },
  {
    id: "CP-SHED-01",
    slug: "industrial-shed",
    name: "Industrial Shed & Workshop",
    category: "Industrial Shed",
    tagline: "Clear-span structural steel industrial shed for factories, workshops & maintenance bays",
    dimensions: "30' L × 15' W × 12' H",
    area: "450 sq.ft",
    priceStarting: 340000,
    isPopular: false,
    image: "/images/showcase/cuboid-industrial-shed.jpg",
    thumbnail: "/images/thumbnails/cuboid-industrial-shed.webp",
    video: "/videos/cuboid-specialized-equipment-chamber.mp4",
    description: "Modular pre-engineered industrial shed and workshop bay. Fabricated with high-grade IS 2062 structural steel I-beams, corrugated profile sheet roofing, industrial daylight skylights, and reinforced concrete-anchor base plates. Ideal for assembly lines, equipment shelters, and machine shops.",
    specs: {
      structure: "Heavy structural steel columns and rafters (ISMB / ISMC) with angle iron roof trusses and anti-rust primer",
      walls: "Pre-coated galvanized corrugated steel wall cladding with bottom masonry anchor trim",
      roof: "0.5mm Bare Galvalume corrugated roofing sheets with 10% translucent polycarbonate daylight skylights",
      flooring: "Heavy-duty industrial floor anchor base plates designed for connection to RCC plinth",
      electrical: "High-bay industrial LED lights, 32A three-phase machinery power receptacles, copper earth busbar",
      doorsWindows: "Steel double-leaf hinged equipment entry doors (8ft x 8ft) and aluminum louvered high vents",
      insulation: "Optional 50mm glasswool roof under-deck insulation for workshop thermal regulation"
    },
    features: [
      "Clear-Span Interior for Machinery & Gantry",
      "Polycarbonate Natural Daylight Skylight Panels",
      "Wide Double-Leaf Equipment Access Doors",
      "High-Wind & Monsoon Resistant Truss Engineering",
      "Rapid On-Site Bolt-Together Assembly",
      "Pre-Engineered for Overhead Hoist / Crane Attachment"
    ]
  },
  {
    id: "CP-PEB-01",
    slug: "pre-engineered-building",
    name: "Pre-Engineered Building (PEB)",
    category: "Pre-Engineered Building",
    tagline: "Heavy-duty industrial PEB warehouse with rigid portal frames & insulated sandwich cladding",
    dimensions: "50' L × 25' W × 16' H",
    area: "1,250 sq.ft",
    priceStarting: 890000,
    isPopular: false,
    image: "/images/showcase/cuboid-peb-warehouse.jpg",
    thumbnail: "/images/thumbnails/cuboid-peb-warehouse.webp",
    video: "/videos/cuboid-specialized-equipment-chamber.mp4",
    description: "Turnkey Pre-Engineered Building (PEB) system designed for factories, logistics hubs, and material warehouses. Engineered with tapered built-up steel portal frames, cold-formed Z & C purlins, insulated sandwich wall cladding, and high-clearance loading dock portals.",
    specs: {
      structure: "Rigid frame built-up plate members conforming to ASTM / IS standards with high-strength anchor bolts",
      walls: "Insulated sandwich panels with 0.5mm Galvalume sheet and Class-B1 fire-rated core",
      roof: "Standing seam Galvalume roof system with 50mm thermal insulation and internal valley gutters",
      flooring: "Engineered foundation anchor bolt matrix ready for heavy industrial concrete slab",
      electrical: "High-bay LED luminaire array, industrial MCB/MCCB distribution panels, three-phase provisions",
      doorsWindows: "Motorized rolling shutter portals for trailer loading bays, anodized aluminum ribbon windows",
      insulation: "Continuous thermal envelope preventing condensation and heat ingress"
    },
    features: [
      "1,250 sq.ft Clear-Span Industrial Workspace",
      "Heavy Built-Up Rigid Steel Portal Frames",
      "Motorized Loading Bay Access Portals",
      "Standing Seam 100% Leak-Proof Roof System",
      "Low Operational Heating & Cooling Costs",
      "Turnkey Design, Fabrication & Erection Service"
    ]
  },
  {
    id: "CP-BLD-01",
    slug: "prefab-building",
    name: "Prefab Building Multi-Utility Suite",
    category: "Prefab Building",
    tagline: "Fast-erection multi-utility modular building for clinics, offices & testing laboratories",
    dimensions: "30' L × 10' W × 9' H",
    area: "300 sq.ft",
    priceStarting: 275000,
    isPopular: false,
    image: "/images/showcase/cuboid-prefab-building.jpg",
    thumbnail: "/images/thumbnails/cuboid-prefab-building.webp",
    video: "/videos/cuboid-two-storey-bunkhouse-sunset.mp4",
    description: "Versatile modular commercial building tailored for training centers, site clinics, diagnostic labs, and project head offices. Engineered for zero thermal leakage, easy interior modular division, hygienic antimicrobial surfaces, and rapid field expansion.",
    specs: {
      structure: "ISMC 100mm heavy channel base with tubular steel wall frames and welded corner lifting brackets",
      walls: "60mm PUF sandwich insulated panels with smooth anti-bacterial white GI inner skins",
      roof: "Self-draining insulated GI roof with acoustic dampening layer and integrated ceiling grid",
      flooring: "18mm marine ply with 2.0mm heavy-traffic vinyl sheet with sealed coved skirting",
      electrical: "Concealed wiring in PVC conduits, 6x 16A/6A points, 4x LED 2x2 panel lights, AC connection",
      doorsWindows: "2x Airtight insulated flush doors, 4x UPVC double-glazed sliding windows with safety wire mesh",
      insulation: "60mm PUF core with flame-retardant density 40kg/m³"
    },
    features: [
      "Smooth Washable Antibacterial Interior Surfaces",
      "Acoustically Dampened & Thermally Sealed",
      "Pre-Wired for Precision Instruments & Medical Equipment",
      "2x2 Recessed Office LED Grid Lighting",
      "Interlocking Modular Design for Multi-Unit Clusters",
      "Relocatable by Standard Heavy Flatbed Trailer"
    ]
  },
  {
    id: "CP-PFH-01",
    slug: "prefabricated-house",
    name: "Prefabricated House & Living Suite",
    category: "Prefabricated House",
    tagline: "Contemporary modular turnkey living house with wooden veranda, kitchen & modern bath",
    dimensions: "30' L × 10' W × 9' H",
    area: "300 sq.ft",
    priceStarting: 325000,
    isPopular: true,
    image: "/images/showcase/cuboid-villa-wooden-deck-veranda.jpg",
    thumbnail: "/images/thumbnails/cuboid-villa-wooden-deck-veranda.webp",
    video: "/videos/cuboid-villa-patio-tour.mp4",
    description: "Modern, sustainable, and aesthetically refined prefabricated house. Includes private master bedroom, open-plan living lounge with kitchenette conduits, attached bathroom, wood-finish exterior patio, and panoramic glass sliding patio doors. Perfect for eco-resorts, weekend farmhouses, and guest cottages.",
    specs: {
      structure: "Heavy-duty structural steel ISMC channel chassis with anti-termite and anti-rust epoxy coating",
      walls: "60mm PUF core sandwich panels with exterior wood-grain / corrugated architectural finish",
      roof: "Pitched insulated architectural sheet roof with heat-reflective coating and rainwater channels",
      flooring: "Waterproof marine ply overlaid with luxury timber-finish vinyl planks",
      electrical: "Concealed copper wiring with modular designer switches, LED downlights, fan & AC provisions",
      doorsWindows: "Large UPVC sliding glass doors opening to outdoor veranda, frosted bathroom louvers",
      insulation: "High-density thermal PUF insulation ensuring all-season indoor comfort"
    },
    features: [
      "Turnkey Living: Bedroom, Living Lounge & Bath",
      "Covered Exterior Wooden Deck Veranda",
      "Aesthetic Wood-Grain Exterior & Interior Accents",
      "Complete Internal Plumbing & Drainage Ports",
      "Delivered 100% Pre-Assembled to Your Land",
      "Eco-Friendly Sustainable Prefab Construction"
    ]
  },
  {
    id: "CP-PUF-01",
    slug: "puf-panel",
    name: "PUF Panel Insulated Modular Chamber",
    category: "PUF Panel",
    tagline: "High-density 40kg/m³ CFC-free insulated PUF panels with tongue-and-groove joint profile",
    dimensions: "20' L × 10' W × 8.5' H",
    area: "200 sq.ft",
    priceStarting: 165000,
    isPopular: false,
    image: "/images/showcase/cuboid-puf-panels.jpg",
    thumbnail: "/images/thumbnails/cuboid-puf-panels.webp",
    video: "/videos/cuboid-puf-panel-interior-walkthrough.mp4",
    description: "Engineered specifically for temperature-controlled cold rooms, clean rooms, telecom shelters, and server enclosures. Manufactured with high-density polyurethane foam injected between 0.5mm pre-coated GI steel sheets with airtight cam-lock tongue-and-groove interlocking joints.",
    specs: {
      structure: "Structural base channel frame with corner reinforcement brackets and thermal bridge isolation",
      walls: "50mm / 80mm / 100mm PUF sandwich panels with 0.5mm pre-coated galvanized iron (GI) skins",
      roof: "Overlapping interlocking PUF roof panels with continuous vapour barrier and drip edge",
      flooring: "Heavy-duty marine ply with aluminum chequered plate / heavy industrial vinyl overlay",
      electrical: "Flame-retardant electrical conduits, moisture-sealed LED battens, precision temperature controller cutouts",
      doorsWindows: "Hermetically sealed insulated cold-storage flush door with safety emergency release inside",
      insulation: "40-42 kg/m³ high-density CFC-free PUF core with 0.022 W/m.K thermal conductivity"
    },
    features: [
      "Tongue-and-Groove Interlocking Joint System",
      "Zero Thermal Bridging & Air Leakage",
      "Class-B1 Fire Retardant Core Formulation",
      "Cam-Lock Fast Assembly on Site",
      "Hermetically Sealed Insulated Heavy Doors",
      "Cold Storage, Server Rooms & Clean Bays"
    ]
  }
];

for (const media of Object.values(CATEGORY_MEDIA_MAP)) {
  media.image = withBase(media.image);
  media.thumbnail = withBase(media.thumbnail);
  media.video = withBase(media.video);
  if (media.gallery) media.gallery = media.gallery.map(withBase);
}

for (const product of PRODUCTS) {
  if (product.image) product.image = withBase(product.image);
  if (product.thumbnail) product.thumbnail = withBase(product.thumbnail);
  if (product.video) product.video = withBase(product.video);
  if (product.gallery) product.gallery = product.gallery.map(withBase);
}
