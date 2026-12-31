export const BRAND = {
  name: 'SSG Blind Kraft',
  legalName: 'SSG Blind Kraft Private Limited',
  parentGroup: 'SSG Furnishings Group',
  parentUrl: 'https://ssgfurnishings.com/',
  orderUrl: 'https://order.ssgblindkraft.com/',
  phoneDisplay: '+91 97240 40908',
  phoneHref: 'tel:+919724040908',
  whatsappNumber: '919724040908',
  whatsappUrl:
    'https://wa.me/919724040908?text=Hello%20SSG%20Blind%20Kraft%2C%20I%20would%20like%20to%20enquire%20about%20custom%20window%20blinds.',
  email: 'ssgblindkraft@gmail.com',
  emailHref: 'mailto:ssgblindkraft@gmail.com',
  foundedYear: '2015',
  tagline: 'Premium Window Blinds Crafted With Precision, Designed For Modern Living Since 2015',
  ahmedabadAddress:
    '73/74 Near Thakor Vas, Koteshwar Gam, Motera, Gandhinagar, Gujarat 380005',
  mapsUrl: 'https://maps.app.goo.gl/eXExTUnw1AGrAiNE6',
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_modern_living_blinds_1798624996821.jpg';

export type CollectionFilter = 'all' | 'light-filtering' | 'blackout' | 'automated';

export interface ProductVariant {
  name: string;
  finish: string;
  bestFor: string;
}

export interface BlindCollection {
  id: string;
  name: string;
  categoryLabel: string;
  filters: CollectionFilter[];
  image?: string;
  imageAlt: string;
  shortDescription: string;
  fullDescription: string;
  lightControl: string;
  controlOptions: string;
  mountingOptions: string;
  maxWidthNote: string;
  idealFor: string;
  warranty: string;
  catalogSeries: string[];
  variants: ProductVariant[];
  highlights: string[];
  featuredWide?: boolean;
}

export const BLIND_COLLECTIONS: BlindCollection[] = [
  {
    id: 'zebra',
    name: 'Zebra Blinds',
    categoryLabel: 'Sheer, Dim-Out, Blackout & FR',
    filters: ['all', 'light-filtering', 'blackout', 'automated'],
    image: '/src/assets/images/collection_zebra_blinds_1798624997233.jpg',
    imageAlt: 'Dual-layer Zebra window blinds in oat and alabaster tones inside a sunlit living room',
    shortDescription:
      'Dual-layer alternating bands spanning daylight sheer, full blackout, and FR (Fire-Resistant) series.',
    fullDescription:
      'Engineered with precision-aligned horizontal bands, our Zebra blinds let you tune natural light and privacy effortlessly without lifting the blind completely. Available across daylight sheer, textured dim-out, full blackout, and Xera FR (Fire-Resistant) commercial-grade series.',
    lightControl: 'Sheer, Dim-Out & Full Blackout (FR Available)',
    controlOptions: 'Manual Chain or Motorized',
    mountingOptions: 'Inside Recess, Wall Face, or Ceiling Pelmet',
    maxWidthNote: 'Custom seamless spans up to 240 cm wide',
    idealFor: 'Living rooms, bedrooms, offices & commercial interiors',
    warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
    catalogSeries: [
      'Zebra Classic Series',
      'Volume 4',
      'Xera Collection (Blackout & FR)',
      'Third Wave Jacquard',
    ],
    variants: [
      {
        name: 'Zebra Classic & Volume 4',
        finish: 'Daylight filtering & textured matte dual-layer weaves',
        bestFor: 'Bright lounges & everyday apartments',
      },
      {
        name: 'Blackout Dual-Layer Series',
        finish: 'High-density room-darkening bands for deep privacy',
        bestFor: 'Master bedrooms & west-facing windows',
      },
      {
        name: 'Xera FR (Fire-Resistant) Series',
        finish: 'Flame-retardant blackout & dim-out engineered fabrics',
        bestFor: 'Offices, hotels & safety-compliant spaces',
      },
      {
        name: 'Third Wave Jacquard',
        finish: 'Designer woven patterns with refined tactile depth',
        bestFor: 'Feature living windows & executive cabins',
      },
    ],
    highlights: [
      'Available in both blackout and FR (Fire-Resistant) certified fabric options',
      'Powder-coated aluminum fascia cassette included',
      'Anti-static, dust-resistant woven layers with aligned bottom bar',
    ],
    featuredWide: true,
  },
  {
    id: 'roller',
    name: 'Roller Blinds',
    categoryLabel: 'Minimalist Sun & Blackout',
    filters: ['all', 'blackout', 'light-filtering', 'automated'],
    image: '/src/assets/images/collection_roller_blinds_1798624999487.jpg',
    imageAlt: 'Minimalist matte warm-grey blackout Roller blinds mounted inside a master bedroom pelmet',
    shortDescription:
      'Clean single-panel architectural shades tailored in sunscreen, dim-out, and full blackout finishes.',
    fullDescription:
      'Built around heavy-duty anodized roller tubes and smooth spring-assisted clutches, our Roller blinds sit crisp and flush inside window recesses or ceiling pelmets—ideal for bedrooms, studios, and glare-free workspaces.',
    lightControl: 'Sheer Sunscreen to 100% Blackout',
    controlOptions: 'Manual Chain or Motorized',
    mountingOptions: 'Inside Recess, Wall Face, or Concealed Pelmet',
    maxWidthNote: 'Heavy-duty tubes built for tall glass facades',
    idealFor: 'Bedrooms, home offices, commercial glass facades',
    warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
    catalogSeries: [
      'Roller Basic Collection',
      'Souvenir Roller 2.0',
      'Souvenir Roller 3.0',
      'Souvenir Roller 4.0',
    ],
    variants: [
      {
        name: 'Roller Basic Dim-Out',
        finish: 'Balanced glare reduction in neutral solids',
        bestFor: 'Study rooms & home offices',
      },
      {
        name: 'Souvenir Roller 2.0 / 3.0',
        finish: 'Textured weaves & UV sunscreen (3%–5% openness)',
        bestFor: 'Living rooms & glass cabins',
      },
      {
        name: 'Souvenir Roller 4.0 Blackout',
        finish: 'Thermal-backed total light blockage',
        bestFor: 'Master bedrooms & media rooms',
      },
    ],
    highlights: [
      'Flame-retardant and UV-blocking options available',
      'Concealed bottom rail for taut, crease-free hang',
      'Silent tubular motor upgrade compatible with smart hubs',
    ],
    featuredWide: true,
  },
  {
    id: 'wooden-venetian',
    name: 'Wooden Venetian Blinds',
    categoryLabel: 'Natural Timber & Faux Wood',
    filters: ['all', 'light-filtering', 'blackout'],
    image: '/src/assets/images/collection_wooden_venetian_1798624999528.jpg',
    imageAlt: 'Natural walnut Wooden Venetian blinds with 50mm horizontal slats in a sunlit study',
    shortDescription:
      '50mm seasoned hardwood and moisture-resistant faux wood slats with tactile ladder tapes.',
    fullDescription:
      'Bring warmth and architectural rhythm to studies, lounges, and boardrooms. Precision tilt control lets you direct sunlight upward toward the ceiling or seal slats tight for rich, tailored privacy.',
    lightControl: 'Precision Slat Tilt Control',
    controlOptions: 'Manual Cord, Wand, or Motorized Tilt',
    mountingOptions: 'Inside Frame or Outside Face with Timber Valance',
    maxWidthNote: 'Engineered 35mm & 50mm slat profiles',
    idealFor: 'Studies, executive offices, warm residences',
    warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
    catalogSeries: [
      'Faux Wood Venetian',
      'Natural Basswood 50mm',
      'Designer Ladder Tape',
    ],
    variants: [
      {
        name: 'Faux Wood (Moisture-Resistant)',
        finish: 'Durable UV-resistant wood-grain composite slats',
        bestFor: 'Kitchens, humid climates & bathrooms',
      },
      {
        name: 'Natural Basswood 50mm',
        finish: 'Kiln-dried hardwood in walnut, teak & oak stains',
        bestFor: 'Studies, lounges & boardrooms',
      },
      {
        name: 'Designer Tape Edition',
        finish: 'Finished with woven cotton herringbone ladder tapes',
        bestFor: 'Boutique residential interiors',
      },
    ],
    highlights: [
      'Kiln-dried slats resist warping in Indian climates',
      'Color-matched timber valance with clean mitered returns',
      'Wide selection of walnut, teak, oak, and alabaster finishes',
    ],
  },
  {
    id: 'roman',
    name: 'Roman Blinds',
    categoryLabel: 'Soft Tailored Linen Folds',
    filters: ['all', 'light-filtering', 'blackout'],
    image: '/src/assets/images/collection_roman_blinds_1798625000288.jpg',
    imageAlt: 'Textured ivory linen Roman blinds folded into crisp horizontal pleats above a dining window',
    shortDescription:
      'Tailored fabric panels folded into crisp horizontal pleats for dining rooms and tranquil bedrooms.',
    fullDescription:
      'Crafted in-house with concealed dowel rods and smooth headrails, our Roman blinds combine soft furnishing texture with a compact, architectural silhouette ideal for refined residential spaces.',
    lightControl: 'Soft Diffused or Lined Blackout',
    controlOptions: 'Manual Chain or Motorized',
    mountingOptions: 'Inside Recess or Wall Mounted Above Frame',
    maxWidthNote: 'Consistent even pleat geometry at every drop',
    idealFor: 'Dining areas, bedrooms, boutique lounges',
    warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
    catalogSeries: [
      'Sheer & Linen Weave',
      'Standard Lined Roman',
      'Blackout Lined Roman',
    ],
    variants: [
      {
        name: 'Sheer & Linen Weave',
        finish: 'Unlined airy natural-look daylight weave',
        bestFor: 'Dining spaces & sunlit breakfast nooks',
      },
      {
        name: 'Standard Lined Roman',
        finish: 'Tailored backing for privacy and structured folds',
        bestFor: 'Guest bedrooms & sitting rooms',
      },
      {
        name: 'Blackout Lined Roman',
        finish: 'Dense thermal lining for restful sleep',
        bestFor: 'Primary bedrooms & nurseries',
      },
    ],
    highlights: [
      'Removable fabric panel design for straightforward maintenance',
      'Uniform, architectural pleat spacing at every drop height',
      'Curated palette of alabaster, stone, oat, and muted sage',
    ],
  },
  {
    id: 'shangri-la',
    name: 'Shangri-La Horizon Blinds',
    categoryLabel: 'Signature Sheer-Layered Shades',
    filters: ['all', 'light-filtering', 'automated'],
    image: '/src/assets/images/collection_shangrila_motorized_1798624999746.jpg',
    imageAlt: 'Motorized Shangri-La horizon shades with floating fabric vanes across a panoramic lounge window',
    shortDescription:
      'Floating fabric vanes suspended between dual voile sheers for luminous, horizon-soft daylight.',
    fullDescription:
      'Our flagship architectural blind pairs delicate twin sheer layers with soft tilting fabric vanes—delivering uninterrupted daytime elegance with refined glare filtering and effortless evening privacy.',
    lightControl: 'Luminous Diffusion to Private Dim-Out',
    controlOptions: 'Manual Chain or Motorized',
    mountingOptions: 'Concealed Ceiling Slot or Flush Wall Fascia',
    maxWidthNote: 'Ideal for wide panoramic glazing & tall drops',
    idealFor: 'Panoramic lounges, villas, luxury penthouses',
    warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
    catalogSeries: [
      'Sheer Horizon Collection',
      'Room-Darkening Horizon',
    ],
    variants: [
      {
        name: 'Sheer Horizon Series',
        finish: 'Soft light-diffusing floating vanes between dual sheers',
        bestFor: 'Panoramic living spaces & penthouses',
      },
      {
        name: 'Room-Darkening Horizon',
        finish: 'High-density privacy vanes with soft ambient seal',
        bestFor: 'Luxury suites & sunlit bedrooms',
      },
    ],
    highlights: [
      'Filters harsh UV glare while vanes remain open to the view',
      'Whisper-quiet motorized tilt and lift presets',
      'Frameless floating aesthetic without visible cords',
    ],
  },
];

export const HONEYCOMB_COLLECTION: BlindCollection = {
  id: 'honeycomb',
  name: 'Honeycomb Cellular Blinds',
  categoryLabel: 'Thermal & Acoustic Insulation',
  filters: ['all', 'blackout', 'light-filtering', 'automated'],
  imageAlt: 'Architectural cross-section of Honeycomb cellular blinds illustrating trapped insulating air pockets',
  shortDescription:
    'Pleated hexagonal air pockets that trap heat outdoors in summer and reduce indoor cooling load.',
  fullDescription:
    'Engineered specifically for energy-conscious Indian architecture, Honeycomb cellular blinds create a still-air thermal barrier against hot west-facing glass. Choose light-filtering cells for bright studios or foil-lined blackout cells for maximum heat rejection and sound softening.',
  lightControl: 'Translucent or Foil-Lined Blackout',
  controlOptions: 'Top-Down/Bottom-Up, Cordless, or Motorized',
  mountingOptions: 'Tight Inside-Frame Recess or Skylight Fit',
  maxWidthNote: 'Compact stack height keeps glass completely clear',
  idealFor: 'West-facing windows, glass balconies, AC bedrooms',
  warranty: '1-Year Blind Warranty · 5-Year Motor Replacement Warranty',
  catalogSeries: [
    'Cellular Light-Filtering',
    'Foil-Lined Blackout',
    'Top-Down / Bottom-Up',
  ],
  variants: [
    {
      name: 'Single Cell Light-Filtering',
      finish: 'Crisp hexagonal fabric pockets for soft daylight',
      bestFor: 'Studios, living areas & workrooms',
    },
    {
      name: 'Single Cell Foil-Lined Blackout',
      finish: 'Inner aluminum lining blocks heat & exterior light',
      bestFor: 'West-facing AC bedrooms',
    },
    {
      name: 'Top-Down / Bottom-Up',
      finish: 'Independent top and bottom rail positioning',
      bestFor: 'Privacy at eye level with daylight from above',
    },
  ],
  highlights: [
    'Helps reduce solar heat gain on sun-exposed windows',
    'Ultra-compact stack height preserves full glass view',
    'Child-safe cordless and smart-motor options',
  ],
};

export interface AdditionalOffering {
  name: string;
  category: string;
  description: string;
  specHighlight: string;
}

export const ADDITIONAL_OFFERINGS: AdditionalOffering[] = [
  {
    name: 'Motorized & Smart Blinds',
    category: 'Automation Systems',
    description:
      'Battery-operated and hardwired tubular motors engineered across Roller, Zebra, Roman, Wooden, Honeycomb, and Shangri-La blinds with remote, app, Alexa, and Google Home control.',
    specHighlight: 'Rechargeable or hardwired drive options',
  },
  {
    name: 'Commercial & Office Blinds',
    category: 'Workspace Shading',
    description:
      'Anti-glare UV sunscreen roller and vertical shading systems built for corporate offices, conference rooms, glass facades, and institutional workspaces.',
    specHighlight: 'Flame-retardant & glare-control fabrics',
  },
  {
    name: 'Vertical & Custom Finish Blinds',
    category: 'Specialized Solutions',
    description:
      'Precision-aligned vertical vane blinds and custom-toned finishes suited for wide patio doors, reception zones, and architectural interiors.',
    specHighlight: '180° vane rotation for full light control',
  },
];

export const ALL_COLLECTIONS: BlindCollection[] = [...BLIND_COLLECTIONS, HONEYCOMB_COLLECTION];

export const PROOF_METRICS = [
  { value: '1,400+', label: 'Clients Served', detail: 'Homes, studios & offices' },
  { value: '350+', label: 'Projects Delivered', detail: 'Across India since 2015' },
  { value: '1 Yr / 5 Yr', label: 'Clear Warranty Cover', detail: '1-yr blind · 5-yr motor replace' },
  { value: '4.9 / 5', label: 'Customer Rating', detail: '194+ Google & directory reviews' },
] as const;

export const CRAFT_PILLARS = [
  {
    index: '01',
    title: 'Direct In-House Manufacturing',
    description:
      'Every blind is cut, tension-tested, and finished in our group manufacturing facility—maintaining tight tolerances and reliable fabric quality end to end.',
  },
  {
    index: '02',
    title: 'Precision Site Measurement',
    description:
      'In-home catalog presentation and laser measurement across major metro zones including Ahmedabad, Gandhinagar, and Delhi-NCR, plus guided video sizing pan-India.',
  },
  {
    index: '03',
    title: 'Tailored Fabric & Hardware Guidance',
    description:
      'Our specialists match fabric openness, slat dimensions, pelmet finishes, and manual or motorized tracks to your exact room orientation and sunlight exposure.',
  },
  {
    index: '04',
    title: 'Clear Warranty & Lifelong Service Support',
    description:
      'Every blind comes with a 1-year warranty against manufacturing defects, followed by dependable paid service & repair support anytime you need it. Motorized units include a 5-year motor replacement warranty (nominal site-visit charges apply after Year 1).',
  },
] as const;

export const CERTIFICATIONS = [
  { name: 'ISO 9001:2015', scope: 'Quality Management System' },
  { name: 'ISO 50001:2018', scope: 'Energy Management System' },
  { name: 'MSME ZED Gold', scope: 'Zero Defect, Zero Effect Manufacturing' },
  { name: 'BIFMA Compliant', scope: 'Institutional Durability Standards' },
  { name: 'GREENGUARD Compliant', scope: 'Low Chemical Emission Fabrics' },
  { name: 'AIOTA Certified', scope: 'Ergonomic Operation Standards' },
] as const;

export const TRADE_SHOWS = [
  'Heimtextil Frankfurt',
  'R+T Stuttgart',
  'Bharat Tex',
  'UP International Trade Show',
];

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  city: string;
  product: string;
  rating: number;
  date: string;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'r1',
    name: 'Rajesh Patel',
    role: 'Homeowner',
    city: 'Ahmedabad',
    product: 'Zebra & Blackout Roller Blinds',
    rating: 5,
    date: 'October 2026',
    quote:
      'The team brought full fabric catalogs home, took exact measurements for all seven windows, and finished installation in a single afternoon. Heat in our west-facing living room dropped noticeably, and the finish looks clean from day one.',
  },
  {
    id: 'r2',
    name: 'Ananya Mehta',
    role: 'Interior Architect',
    city: 'Gandhinagar',
    product: 'Shangri-La Horizon & Wooden Venetian',
    rating: 5,
    date: 'September 2026',
    quote:
      'For residential projects, consistent fabric alignment and clean pelmet detailing matter most. SSG Blind Kraft delivered our custom walnut slats and sheer horizon blinds right on schedule with dependable warranty and after-sales support.',
  },
  {
    id: 'r3',
    name: 'Vikram Deshmukh',
    role: 'Operations Head',
    city: 'Noida',
    product: 'Motorized Roller Blinds',
    rating: 5,
    date: 'August 2026',
    quote:
      'We outfitted our conference rooms and glass cabins with sunscreen rollers on quiet motors. Measurements were accurate to the millimetre, timelines were honoured, and post-installation responsiveness has been dependable.',
  },
  {
    id: 'r4',
    name: 'Meera Shah',
    role: 'Homeowner',
    city: 'Vadodara',
    product: 'Linen Roman Blinds',
    rating: 5,
    date: 'July 2026',
    quote:
      'Our dining area needed something softer than regular rollers with a neat window fit. The ivory linen Roman blinds fold evenly every time and let in warm morning light while keeping evening privacy intact.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are you a manufacturer or a reseller?',
    answer:
      'SSG Blind Kraft operates as part of the SSG Furnishings Group, which manufactures custom window blinds in-house since 2015. Direct manufacturing ensures consistent hardware quality, fabric authenticity, and dedicated after-sales service.',
  },
  {
    question: 'What types of window blinds do you manufacture?',
    answer:
      'We specialize exclusively in custom-made window blinds—including Zebra (Light-Filtering, Blackout & FR Fire-Resistant), Roller, Wooden Venetian, Faux Wood, Roman, Honeycomb Cellular, Shangri-La Horizon, Vertical, and Motorized Smart Blinds for both residential and commercial spaces.',
  },
  {
    question: 'How can I get product details or place an order?',
    answer:
      'Browse the specifications on this page and connect with our team on WhatsApp or via the consultation form for tailored fabric recommendations. Customers who already have measurements ready can proceed via the Order Online button.',
  },
  {
    question: 'Do you provide measurement and installation services?',
    answer:
      'Yes. We offer site visits, laser measurements, and professional installation in Ahmedabad, Gandhinagar, and surrounding regions. For other Indian cities, we ship precision custom-made blinds safely via courier with installation guides and video support.',
  },
  {
    question: 'Are motorized blinds compatible with Alexa, Google Home, or apps?',
    answer:
      'Yes. Our tubular motor upgrades support handheld multi-channel remotes, wall switches, mobile apps, and smart-home voice routines with Alexa and Google Assistant. Rechargeable battery motors are also available for completed homes without concealed wiring.',
  },
  {
    question: 'How does your warranty and after-sales service work?',
    answer:
      'We provide a 1-year warranty on blinds and manual mechanisms against manufacturing defects. After the first year, our team continues to support you with reliable repair and servicing whenever required (rather than free full-unit replacement). For motorized blinds, drive motors carry a 5-year replacement warranty—nominal site-visit charges apply after the first year.',
  },
];

export interface NewsClipping {
  id: string;
  title: string;
  source: string;
  date: string;
  image: string;
  summary: string;
  portrait?: boolean;
}

export const NEWS_ITEMS: NewsClipping[] = [
  {
    id: 'ind-aus-odi',
    title: 'SSG Furnishing Wishes Team India — IND vs AUS ODI',
    source: 'Amar Ujala · My City',
    date: 'September 2023',
    image: '/assets/news/news-ind-aus.png',
    summary:
      'National stadium ground branding feature showcasing SSG Furnishing Solutions Limited and Xera during the India vs Australia ODI series.',
    portrait: true,
  },
  {
    id: 'mp-conclave',
    title: '₹750 Crore Technical Textile Proposal at Regional Industry Conclave',
    source: 'Rajkaj Haribhoomi',
    date: 'August 2024',
    image: '/assets/news/news-mp-summit.png',
    summary:
      'Regional Industry Conclave coverage highlighting SSG’s proposed ₹750 crore expansion in technical textiles during one-on-one discussions with industry leaders.',
    portrait: true,
  },
  {
    id: 'nse-public-announcement',
    title: 'Public Announcement — SSG Furnishing Solutions Limited',
    source: 'Dainik Jagran · Noida',
    date: 'September 2025',
    image: '/assets/news/news-ipo.png',
    summary:
      'Official public announcement published in Dainik Jagran covering SSG Furnishing Solutions Limited’s corporate milestone on NSE Emerge.',
    portrait: true,
  },
  {
    id: 'pm-vision-2047',
    title: 'Featured Broadcast: India’s Leading Window Blinds Manufacturer',
    source: 'Aaj Tak Broadcast Feature',
    date: 'Independence Day Edition',
    image: '/assets/news/news-pm-vision.png',
    summary:
      'Television brand showcase highlighting SSG Window Blinds alongside national development coverage for Vision 2047.',
  },
  {
    id: 'up-mou-75-companies',
    title: '75 Companies Sign MoUs for YEIDA & Noida Industrial Growth',
    source: 'Amar Ujala · Noida-Greater Noida',
    date: 'March 2023',
    image: '/assets/news/news-mou.png',
    summary:
      'Regional press coverage spotlighting major investment agreements signed in Noida and Yamuna Expressway industrial corridors.',
  },
  {
    id: 'noida-610-cr-investment',
    title: '₹610 Crore Investment Plan for SSG Furnishing Solutions in Noida',
    source: 'UP Global Investors Summit Feature',
    date: 'February 2023',
    image: '/assets/news/news-noida-invest.png',
    summary:
      'Feature article profiling Founder & Managing Director Chandra Bhushan Mishra and SSG’s domestic manufacturing roadmap in Uttar Pradesh.',
  },
];
