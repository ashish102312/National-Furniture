export const DEFAULT_CATEGORIES = [
  {
    name: 'Sofas & Seating',
    slug: 'sofas-seating',
    description:
      'Architectural silhouettes upholstered in Belgian linen, bouclé, and full-grain Italian leather over seasoned teak frames.',
    image:
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '24 Pieces',
    active: true,
    sortOrder: 1,
  },
  {
    name: 'Living & Storage',
    slug: 'living-storage',
    description:
      'Low-slung credenzas, cane-inlaid consoles, vitrines, and architectural media units crafted with brass hardware.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '18 Pieces',
    active: true,
    sortOrder: 2,
  },
  {
    name: 'Dining & Tables',
    slug: 'dining-tables',
    description:
      'Sculptural solid-teak dining tables, travertine-top islands, and hand-shaped dining chairs built for gatherings.',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '16 Pieces',
    active: true,
    sortOrder: 3,
  },
  {
    name: 'Beds & Bedroom',
    slug: 'beds-bedroom',
    description:
      'Serene platform beds, woven rattan headboards, bedside chests, and bespoke walk-in wardrobe joinery.',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '14 Pieces',
    active: true,
    sortOrder: 4,
  },
  {
    name: 'Study & Office',
    slug: 'study-office',
    description:
      'Executive writing desks, library shelving systems, and ergonomic leather task seating for private studies.',
    image:
      'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '11 Pieces',
    active: true,
    sortOrder: 5,
  },
  {
    name: 'Outdoor Living',
    slug: 'outdoor-living',
    description:
      'Weather-seasoned Burma teak loungers, veranda daybeds, and woven rope dining sets for courtyards and terraces.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '9 Pieces',
    active: true,
    sortOrder: 6,
  },
];

export const DEFAULT_PRODUCTS = [
  {
    name: 'Indiranagar Modular Linen Sofa',
    slug: 'indiranagar-modular-linen-sofa',
    sku: 'NFI-SOF-001',
    categorySlug: 'sofas-seating',
    collection: 'Bengaluru Courtyard Living',
    shortDescription:
      'Deep-seated four-piece modular lounge in Belgian flax linen over a kiln-dried teak plinth.',
    description:
      'Proportioned for generous living rooms, the Indiranagar Modular Sofa pairs mortise-and-tenon seasoned teak framing with removable Belgian flax-linen slipcovers and feather-wrapped high-resilience cushions. Configurable in L-shape, U-shape, or linear layouts.',
    price: 245000,
    compareAtPrice: 275000,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Indiranagar Modular Linen Sofa in warm ivory living room',
        isPrimary: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
        alt: 'Close-up upholstery texture and solid teak base',
        isPrimary: false,
      },
    ],
    materials: ['Kiln-Dried Teak', 'Belgian Flax Linen', 'High-Resilience Feather Core'],
    dimensions: '310 cm (W) × 104 cm (D) × 78 cm (H)',
    finishOptions: ['Warm Oat Linen / Natural Teak', 'Stone Bouclé / Smoked Teak', 'Raw Umber / Dark Walnut'],
    stockStatus: 'made-to-order',
    leadTime: '4–6 weeks bespoke crafting',
    featured: true,
    active: true,
    sortOrder: 1,
  },
  {
    name: 'Nizamabad Saddle Leather Armchair',
    slug: 'nizamabad-saddle-leather-armchair',
    sku: 'NFI-SOF-002',
    categorySlug: 'sofas-seating',
    collection: 'Deccan Atelier Editions',
    shortDescription:
      'Hand-stitched full-grain Italian saddle leather slung across sculpted solid teak armrests.',
    description:
      'An heirloom lounge chair inspired by mid-century Deccan verandahs. Hand-turned teak rails meet vegetable-tanned full-grain Italian leather that develops a rich amber patina over decades of everyday living.',
    price: 98000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Nizamabad Saddle Leather Armchair angled profile',
        isPrimary: true,
      },
    ],
    materials: ['Full-Grain Italian Leather', 'Seasoned Nilambur Teak', 'Brushed Brass Rivets'],
    dimensions: '76 cm (W) × 84 cm (D) × 79 cm (H)',
    finishOptions: ['Cognac Saddle / Natural Teak', 'Espresso Hide / Dark Teak'],
    stockStatus: 'in-stock',
    leadTime: '2–3 weeks dispatch',
    featured: true,
    active: true,
    sortOrder: 2,
  },
  {
    name: 'Malabar Cane & Teak Credenza',
    slug: 'malabar-cane-teak-credenza',
    sku: 'NFI-LIV-003',
    categorySlug: 'living-storage',
    collection: 'The Malabar Heritage Edit',
    shortDescription:
      'Architectural sideboard featuring hand-woven rattan shutters and solid brass pulls.',
    description:
      'Built using interlocking dovetail and mortise-and-tenon joinery, the Malabar Credenza balances airy woven cane panels with deeply grained solid teak frames and soft-close concealed hardware.',
    price: 138000,
    compareAtPrice: 154000,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Malabar Cane and Teak Credenza in sunlit corridor',
        isPrimary: true,
      },
    ],
    materials: ['Kiln-Dried Teak', 'Hand-Woven Natural Cane', 'Sand-Cast Brass Hardware'],
    dimensions: '195 cm (W) × 48 cm (D) × 76 cm (H)',
    finishOptions: ['Honey Teak / Natural Cane', 'Smoked Teak / Bleached Cane'],
    stockStatus: 'made-to-order',
    leadTime: '4 weeks bespoke crafting',
    featured: true,
    active: true,
    sortOrder: 3,
  },
  {
    name: 'Hampi Monolith Dining Table',
    slug: 'hampi-monolith-dining-table',
    sku: 'NFI-DIN-004',
    categorySlug: 'dining-tables',
    collection: 'Deccan Atelier Editions',
    shortDescription:
      'Eight-seater solid teak slab dining table anchored by chamfered architectural pillar legs.',
    description:
      'Carved from book-matched 45mm solid teak planks regulated to 8–10% moisture, the Hampi Dining Table celebrates unbroken grain lines and architectural stillness. Custom lengths available up to 12 seats.',
    price: 185000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80',
        alt: 'Hampi Monolith Dining Table in minimalist dining room',
        isPrimary: true,
      },
    ],
    materials: ['Book-Matched Solid Teak', 'Matte Rubio Monocoat Oil'],
    dimensions: '240 cm (L) × 105 cm (W) × 75 cm (H)',
    finishOptions: ['Raw Matte Teak', 'Warm Amber Oil', 'Ebonized Ash'],
    stockStatus: 'made-to-order',
    leadTime: '5 weeks bespoke crafting',
    featured: true,
    active: true,
    sortOrder: 4,
  },
  {
    name: 'Coorg Canopy Platform Bed',
    slug: 'coorg-canopy-platform-bed',
    sku: 'NFI-BED-005',
    categorySlug: 'beds-bedroom',
    collection: 'The Malabar Heritage Edit',
    shortDescription:
      'Low-profile king bed with softly upholstered linen headboard and floating teak perimeter.',
    description:
      'Designed as an uncluttered sanctuary, the Coorg Platform Bed integrates recessed under-frame support with gently angled bouclé cushions and solid timber joinery that remains silent for generations.',
    price: 164000,
    compareAtPrice: 182000,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1200&q=80',
        alt: 'Coorg Canopy Platform Bed in calm ivory suite',
        isPrimary: true,
      },
    ],
    materials: ['Kiln-Dried Teak', 'Heavyweight Cotton-Linen', 'Solid Timber Slats'],
    dimensions: '215 cm (L) × 198 cm (W) × 105 cm (H)',
    finishOptions: ['Natural Teak / Chalk Linen', 'Walnut Stain / Oat Bouclé'],
    stockStatus: 'made-to-order',
    leadTime: '4–5 weeks bespoke crafting',
    featured: true,
    active: true,
    sortOrder: 5,
  },
  {
    name: 'Jubilee Executive Writing Desk',
    slug: 'jubilee-executive-writing-desk',
    sku: 'NFI-STU-006',
    categorySlug: 'study-office',
    collection: 'Deccan Atelier Editions',
    shortDescription:
      'Refined study desk with saddle-leather inlay blotter, concealed cable channel, and brass legs.',
    description:
      'Crafted for quiet focus in residential libraries and executive suites. Features three hand-fitted drawers lined in suede, concealed power routing, and an inset Italian leather writing pad.',
    price: 129000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80',
        alt: 'Jubilee Executive Writing Desk in warm wood study',
        isPrimary: true,
      },
    ],
    materials: ['American White Oak & Teak', 'Italian Leather Inlay', 'Antique Brass'],
    dimensions: '175 cm (W) × 80 cm (D) × 75 cm (H)',
    finishOptions: ['Smoked Oak / Espresso Leather', 'Natural Teak / Tan Leather'],
    stockStatus: 'limited',
    leadTime: '3–4 weeks dispatch',
    featured: true,
    active: true,
    sortOrder: 6,
  },
  {
    name: 'Kovalam Veranda Teak Daybed',
    slug: 'kovalam-veranda-teak-daybed',
    sku: 'NFI-OUT-007',
    categorySlug: 'outdoor-living',
    collection: 'Bengaluru Courtyard Living',
    shortDescription:
      'All-weather Burma-grade teak daybed with quick-dry Sunbrella canvas bolsters.',
    description:
      'Engineered for covered pergolas, pool decks, and sunlit courtyards. Slatted teak ventilation meets UV-resistant outdoor fabric that resists monsoon humidity.',
    price: 142000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        alt: 'Kovalam Veranda Teak Daybed in architectural courtyard',
        isPrimary: true,
      },
    ],
    materials: ['Weather-Grade Teak', 'Solution-Dyed Outdoor Canvas', 'Marine Stainless Fasteners'],
    dimensions: '205 cm (W) × 95 cm (D) × 72 cm (H)',
    finishOptions: ['Weathered Silver Teak / Ivory', 'Oiled Teak / Warm Taupe'],
    stockStatus: 'made-to-order',
    leadTime: '4 weeks bespoke crafting',
    featured: false,
    active: true,
    sortOrder: 7,
  },
  {
    name: 'Lavelle Curved Bouclé Lounge Sofa',
    slug: 'lavelle-curved-boucle-sofa',
    sku: 'NFI-SOF-008',
    categorySlug: 'sofas-seating',
    collection: 'Bengaluru Courtyard Living',
    shortDescription:
      'Gently sweeping three-seater conversational sofa in tactile European ivory bouclé.',
    description:
      'Soft architectural curves encourage effortless conversation in formal drawing rooms. Supported by a recessed solid walnut-stained teak plinth.',
    price: 218000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80',
        alt: 'Lavelle Curved Bouclé Lounge Sofa',
        isPrimary: true,
      },
    ],
    materials: ['European Wool-Blend Bouclé', 'Kiln-Dried Teak Frame'],
    dimensions: '255 cm (W) × 98 cm (D) × 76 cm (H)',
    finishOptions: ['Alabaster Bouclé', 'Warm Sandstone Bouclé'],
    stockStatus: 'made-to-order',
    leadTime: '5 weeks bespoke crafting',
    featured: false,
    active: true,
    sortOrder: 8,
  },
  {
    name: 'Travertine & Teak Plinth Coffee Table',
    slug: 'travertine-teak-plinth-coffee-table',
    sku: 'NFI-LIV-009',
    categorySlug: 'living-storage',
    collection: 'Deccan Atelier Editions',
    shortDescription:
      'Honed Roman travertine top set into a bevelled solid teak shadow-gap frame.',
    description:
      'Raw stone meets warm timber craftsmanship. Each travertine slab is sealed for daily hospitality while preserving natural mineral veining.',
    price: 84000,
    compareAtPrice: 92000,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Travertine and Teak Plinth Coffee Table',
        isPrimary: true,
      },
    ],
    materials: ['Honed Travertine Stone', 'Solid Seasoned Teak'],
    dimensions: '140 cm (L) × 85 cm (W) × 34 cm (H)',
    finishOptions: ['Ivory Travertine / Natural Teak', 'Silver Travertine / Dark Teak'],
    stockStatus: 'in-stock',
    leadTime: '10–14 days dispatch',
    featured: false,
    active: true,
    sortOrder: 9,
  },
  {
    name: 'Chettinad Sculpted Dining Chair (Set of 2)',
    slug: 'chettinad-sculpted-dining-chair',
    sku: 'NFI-DIN-010',
    categorySlug: 'dining-tables',
    collection: 'The Malabar Heritage Edit',
    shortDescription:
      'Steam-bent teak backrest with hand-upholstered linen seat cushion.',
    description:
      'Ergonomically contoured to support hours of unhurried dining. Traditional wedged tenons ensure zero wobble over decades.',
    price: 54000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80',
        alt: 'Chettinad Sculpted Dining Chair pair',
        isPrimary: true,
      },
    ],
    materials: ['Steam-Bent Solid Teak', 'Belgian Linen Seat Pad'],
    dimensions: '54 cm (W) × 56 cm (D) × 81 cm (H)',
    finishOptions: ['Natural Teak / Warm Oat', 'Smoked Teak / Charcoal Linen'],
    stockStatus: 'in-stock',
    leadTime: '2 weeks dispatch',
    featured: false,
    active: true,
    sortOrder: 10,
  },
  {
    name: 'Banjara Architectural Bookcase',
    slug: 'banjara-architectural-bookcase',
    sku: 'NFI-STU-011',
    categorySlug: 'study-office',
    collection: 'Deccan Atelier Editions',
    shortDescription:
      'Open-grid vertical shelving system in white oak and blackened brass dividers.',
    description:
      'Functions equally well anchored against a study wall or as a light-filtering room divider in open-plan residences.',
    price: null,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1200&q=80',
        alt: 'Banjara Architectural Bookcase custom shelving',
        isPrimary: true,
      },
    ],
    materials: ['American White Oak', 'Blackened Brass Stays'],
    dimensions: 'Custom modular bays (Standard 210 × 40 × 225 cm)',
    finishOptions: ['Natural White Oak', 'Smoked Teak'],
    stockStatus: 'made-to-order',
    leadTime: '5–6 weeks custom sizing',
    featured: false,
    active: true,
    sortOrder: 11,
  },
  {
    name: 'Mysore Fluted Nightstand Pair',
    slug: 'mysore-fluted-nightstand-pair',
    sku: 'NFI-BED-012',
    categorySlug: 'beds-bedroom',
    collection: 'The Malabar Heritage Edit',
    shortDescription:
      'Curved tambour-fluted solid teak bedside tables with honed marble inset tops.',
    description:
      'Compact architectural storage beside low platform beds, finished with hand-rubbed natural oils and solid brass pulls.',
    price: 76000,
    compareAtPrice: null,
    currency: 'INR',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
        alt: 'Mysore Fluted Nightstand in warm bedroom setting',
        isPrimary: true,
      },
    ],
    materials: ['Fluted Solid Teak', 'Honed Banswara Marble', 'Brushed Brass'],
    dimensions: '55 cm (W) × 44 cm (D) × 52 cm (H)',
    finishOptions: ['Honey Teak / White Marble', 'Walnut Teak / Travertine'],
    stockStatus: 'in-stock',
    leadTime: '2 weeks dispatch',
    featured: false,
    active: true,
    sortOrder: 12,
  },
];

export const DEFAULT_COLLECTIONS = [
  {
    title: 'The Malabar Heritage Edit',
    slug: 'malabar-heritage-edit',
    subtitle: 'Woven Cane, Hand-Rubbed Teak & Quiet Coastal Proportions',
    season: 'Heritage Series',
    summary:
      'Drawing from southern courtyard mansions, this capsule pairs breathable natural rattan with deeply seasoned Nilambur teak.',
    body:
      'Conceived for warm Indian light and cross-ventilated rooms, The Malabar Heritage Edit translates classical verandah craftsmanship into crisp contemporary lines. Every joint is cut using traditional mortise-and-tenon tolerances and sealed with breathable plant oils.',
    coverImage:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
    highlights: ['Hand-woven rattan cane panels', '8–10% kiln-dried teak frames', 'Sand-cast antique brass accents'],
    published: true,
    sortOrder: 1,
  },
  {
    title: 'Bengaluru Courtyard Living',
    slug: 'bengaluru-courtyard-living',
    subtitle: 'Indoor-Outdoor Continuity for Garden Residences & Villas',
    season: 'Architectural Edit',
    summary:
      'Generous modular seating, stone plinths, and veranda daybeds designed around greenery and filtered daylight.',
    body:
      'Modern Bengaluru villas blur the boundary between drawing room and garden. This collection blends breathable Belgian linens, solution-dyed terrace textiles, and low-slung timber silhouettes so living spaces feel grounded and expansive.',
    coverImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    highlights: ['Modular deep-seat upholstery', 'Weather-resilient veranda teak', 'Custom corner & atrium sizing'],
    published: true,
    sortOrder: 2,
  },
  {
    title: 'Deccan Atelier Editions',
    slug: 'deccan-atelier-editions',
    subtitle: 'Monolithic Dining Slabs, Saddle Leather & Study Joinery',
    season: 'Signature Collection',
    summary:
      'Statement solid-wood monoliths, travertine surfaces, and full-grain Italian saddle leather crafted in small batches.',
    body:
      'Built for anchoring formal dining rooms and private libraries, Deccan Atelier Editions showcases thick book-matched timber slabs, honed stone inlays, and vegetable-tanned hides engineered to age gracefully over decades.',
    coverImage:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80',
    highlights: ['45mm book-matched teak slabs', 'Full-grain Italian aniline hides', 'Bespoke architectural dimensions'],
    published: true,
    sortOrder: 3,
  },
];

export const DEFAULT_ARTICLES = [
  {
    title: 'Why 8–10% Kiln-Dried Moisture Defines Lifetime Teak',
    slug: 'kiln-dried-moisture-defines-lifetime-teak',
    category: 'Materials & Craft',
    author: 'Raghavendra Rao, Master Joiner',
    readTime: '5 min read',
    summary:
      'How controlled kiln seasoning prevents warping across humid coastal monsoons and dry Deccan summers.',
    body:
      'Timber is a living material long after it leaves the forest. When solid teak is rushed into production at high moisture content, seasonal swings between Bengaluru rains and summer heat cause joints to loosen and panels to cup.\n\nAt the National Furniture & Interiors atelier, every plank undergoes slow solar and steam kiln seasoning until its core equilibrium settles between 8% and 10%. Only after resting and acclimation do our master joiners plane and cut the final tenons.\n\nThis patience is invisible on delivery day—but it is the sole reason an heirloom dining table stays dead-flat thirty years later.',
    coverImage:
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1400&q=80',
    published: true,
    sortOrder: 1,
  },
  {
    title: 'Interlocking Mortise & Tenon: Joinery Without Compromises',
    slug: 'interlocking-mortise-and-tenon-joinery',
    category: 'Atelier Notes',
    author: 'Meera Deshmukh, Lead Interior Architect',
    readTime: '4 min read',
    summary:
      'Inside the mechanical beauty of wood-to-wood joinery that outlasts nails, staples, and metal brackets.',
    body:
      'Fasteners fatigue; timber interlocks. When metal screws are driven into end-grain under daily seating loads, micro-movements widen the bore over time until chairs creak and wobble.\n\nBy contrast, a precision-milled wedged mortise-and-tenon joint distributes shear and racking forces across wide glue-bonded cheek surfaces. Our craftsmen dry-fit every sofa rail and dining apron before finishing, ensuring structural integrity without visible hardware.',
    coverImage:
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1400&q=80',
    published: true,
    sortOrder: 2,
  },
  {
    title: 'Planning Turnkey Residence Interiors Around Natural Light',
    slug: 'planning-turnkey-interiors-natural-light',
    category: 'Architecture',
    author: 'Ananya Krishnan, Principal Designer',
    readTime: '6 min read',
    summary:
      'From spatial circulation audits to 3D lighting studies—how bespoke architecture calms contemporary Indian homes.',
    body:
      'True luxury in a residence rarely comes from ornament; it comes from proportion, quiet circulation, and how afternoon light moves across lime-washed walls and oiled teak.\n\nDuring our Consultation & Site Audit phase, we map sun orientation, structural beams, and sightlines before drawing a single cabinet. Photorealistic 3D views then let homeowners experience material warmth and furniture scale well before workshop fabrication begins.',
    coverImage:
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=80',
    published: true,
    sortOrder: 3,
  },
  {
    title: 'Caring for Full-Grain Italian Leather in Warm Climates',
    slug: 'caring-for-full-grain-leather-warm-climates',
    category: 'Care & Patina',
    author: 'NFI Patron Care Studio',
    readTime: '4 min read',
    summary:
      'Why aniline and semi-aniline hides breathe better than corrected leathers and how to nourish their patina.',
    body:
      'Synthetic-coated split leathers trap heat and eventually peel under tropical humidity. Full-grain Italian hides retain their natural pore structure, allowing air circulation and growing softer with every season.\n\nKeep leather seating away from harsh direct afternoon glare, dust weekly with a dry cotton cloth, and condition twice a year with a neutral beeswax balm.',
    coverImage:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1400&q=80',
    published: true,
    sortOrder: 4,
  },
];
