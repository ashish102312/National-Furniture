export const FALLBACK_CATEGORIES = [
  {
    _id: 'cat-1',
    name: 'Sofas & Seating',
    slug: 'sofas-seating',
    description: 'Architectural silhouettes upholstered in Belgian linen, bouclé, and full-grain Italian leather.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '24 Pieces',
  },
  {
    _id: 'cat-2',
    name: 'Living & Storage',
    slug: 'living-storage',
    description: 'Low-slung credenzas, cane-inlaid consoles, vitrines, and architectural media units.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '18 Pieces',
  },
  {
    _id: 'cat-3',
    name: 'Dining & Tables',
    slug: 'dining-tables',
    description: 'Sculptural solid-teak dining tables, travertine-top islands, and hand-shaped dining chairs.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '16 Pieces',
  },
  {
    _id: 'cat-4',
    name: 'Beds & Bedroom',
    slug: 'beds-bedroom',
    description: 'Serene platform beds, woven rattan headboards, bedside chests, and bespoke wardrobe joinery.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '14 Pieces',
  },
  {
    _id: 'cat-5',
    name: 'Study & Office',
    slug: 'study-office',
    description: 'Executive writing desks, library shelving systems, and ergonomic leather task seating.',
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '11 Pieces',
  },
  {
    _id: 'cat-6',
    name: 'Outdoor Living',
    slug: 'outdoor-living',
    description: 'Weather-seasoned Burma teak loungers, veranda daybeds, and woven rope dining sets.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    itemCountLabel: '9 Pieces',
  },
];

export const FALLBACK_PRODUCTS = [
  {
    "_id": "prod-1",
    "name": "Milano Houndstooth & Slate Atelier Sofa",
    "slug": "webster-48-pair-shoe-rack-in-sheesham-finish-8701322",
    "sku": "NFI-LIV-001",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Curved-arm Italian-style sofa with houndstooth bench seat and slate-grey frame.",
    "description": "An editorial centerpiece featuring a tailored houndstooth-weave bench cushion, curved upholstered arms, and layered jacquard throw pillows.",
    "price": 22999,
    "compareAtPrice": 33399,
    "currency": "INR",
    "images": [
      {
        "url": "/sofas/sofa-9.jpg",
        "alt": "Milano Houndstooth & Slate Atelier Sofa",
        "isPrimary": true
      },
      {
        "url": "/sofas/sofa-1.jpg",
        "alt": "Milano Houndstooth & Slate Atelier Sofa alternate view",
        "isPrimary": false
      }
    ],
    "materials": [
          "Houndstooth Jacquard",
          "Slate Linen",
          "Kiln-Dried Beech"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-2",
    "name": "Dyson Abstract Metal Coffee Table In Teak Finish",
    "slug": "dyson-abstract-metal-coffee-table-in-teak-finish-7518967-9420695",
    "sku": "NFI-LIV-002",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Dyson Abstract Metal Coffee Table In Teak Finish crafted in Metal.",
    "description": "Dyson Abstract Metal Coffee Table In Teak Finish — handcrafted by National Furniture & Interiors in Metal. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 6999,
    "compareAtPrice": 11999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Dyson Abstract Metal Coffee Table In Teak Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Metal"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-3",
    "name": "Quinn Rectangular Solid Wood Coffee Table In Danish Walnut Finish",
    "slug": "quinn-rectangular-solid-wood-coffee-table-in-danish-walnut-finish-8340209",
    "sku": "NFI-LIV-003",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Quinn Rectangular Solid Wood Coffee Table In Danish Walnut Finish crafted in Solid Wood.",
    "description": "Quinn Rectangular Solid Wood Coffee Table In Danish Walnut Finish — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 14999,
    "compareAtPrice": 19999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
        "alt": "Quinn Rectangular Solid Wood Coffee Table In Danish Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-4",
    "name": "Kevin Engineered Wood Study Table in Classic Walnut Finish",
    "slug": "kevin-engineered-wood-study-table-in-classic-walnut-finish-7519500-9420853",
    "sku": "NFI-STU-004",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Kevin Engineered Wood Study Table in Classic Walnut Finish crafted in Engineered Wood.",
    "description": "Kevin Engineered Wood Study Table in Classic Walnut Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 2999,
    "compareAtPrice": 5299,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
        "alt": "Kevin Engineered Wood Study Table in Classic Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-5",
    "name": "Fidora Solid Wood Study Table in Teak Finish",
    "slug": "fidora-study-table-finish-teak-8115735",
    "sku": "NFI-STU-005",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Fidora Solid Wood Study Table in Teak Finish crafted in Solid Wood.",
    "description": "Fidora Solid Wood Study Table in Teak Finish — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 18999,
    "compareAtPrice": 34899,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Fidora Solid Wood Study Table in Teak Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-6",
    "name": "Austen Compact Desk in Two Tone Finish",
    "slug": "austen-compact-desk-finish-two-tone-amber-walnut-and-mahogany-8425970",
    "sku": "NFI-STU-006",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Austen Compact Desk in Two Tone Finish crafted in Solid Wood.",
    "description": "Austen Compact Desk in Two Tone Finish — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 10999,
    "compareAtPrice": 17899,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1200&q=80",
        "alt": "Austen Compact Desk in Two Tone Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-7",
    "name": "Bradbury Desk Size Large In Amber Walnut Finish",
    "slug": "bradbury-desk-size-large-in-amber-walnut-metal-channel-8340148",
    "sku": "NFI-STU-007",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Bradbury Desk Size Large In Amber Walnut Finish crafted in Solid Wood.",
    "description": "Bradbury Desk Size Large In Amber Walnut Finish — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 23999,
    "compareAtPrice": 34999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
        "alt": "Bradbury Desk Size Large In Amber Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-8",
    "name": "Twain Engineered Wood Study Table in Cherry Melamine Finish",
    "slug": "twain-engineered-wood-study-table-in-cherry-melamine-finish-7519505",
    "sku": "NFI-STU-008",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Twain Engineered Wood Study Table in Cherry Melamine Finish crafted in Engineered Wood.",
    "description": "Twain Engineered Wood Study Table in Cherry Melamine Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 9999,
    "compareAtPrice": 15899,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Twain Engineered Wood Study Table in Cherry Melamine Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-9",
    "name": "Truman Study Table Creamy Crust in Danish Walnut Finish",
    "slug": "truman-study-table-creamy-crust-finish-danish-walnut-8425971",
    "sku": "NFI-STU-009",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Truman Study Table Creamy Crust in Danish Walnut Finish crafted in Solid Wood.",
    "description": "Truman Study Table Creamy Crust in Danish Walnut Finish — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 14999,
    "compareAtPrice": 25299,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1200&q=80",
        "alt": "Truman Study Table Creamy Crust in Danish Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-10",
    "name": "Graham Engineered Wood Study Table in Classic Walnut Finish",
    "slug": "graham-engineered-wood-study-table-in-classic-walnut-finish-7519489",
    "sku": "NFI-STU-010",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Graham Engineered Wood Study Table in Classic Walnut Finish crafted in Engineered Wood.",
    "description": "Graham Engineered Wood Study Table in Classic Walnut Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 7999,
    "compareAtPrice": 12799,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
        "alt": "Graham Engineered Wood Study Table in Classic Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-11",
    "name": "Bond Engineered Wood Study Table in Classic Walnut Finish",
    "slug": "bond-engineered-wood-study-table-in-classic-walnut-finish-7519517",
    "sku": "NFI-STU-011",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Bond Engineered Wood Study Table in Classic Walnut Finish crafted in Engineered Wood.",
    "description": "Bond Engineered Wood Study Table in Classic Walnut Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 6999,
    "compareAtPrice": 10999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Bond Engineered Wood Study Table in Classic Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-12",
    "name": "Bennis Engineered Wood 3 Door Wardrobe Without Mirror in Dark Walnut Finish",
    "slug": "bennis-engineered-wood-3-door-wardrobe-without-mirror-in-dark-walnut-finish-7519274",
    "sku": "NFI-BED-012",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Bennis Engineered Wood 3 Door Wardrobe Without Mirror in Dark Walnut Finish crafted in Engineered Wood.",
    "description": "Bennis Engineered Wood 3 Door Wardrobe Without Mirror in Dark Walnut Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 24999,
    "compareAtPrice": 38099,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        "alt": "Bennis Engineered Wood 3 Door Wardrobe Without Mirror in Dark Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-13",
    "name": "Loretta Sliding Door Wardrobe With Mirror in Sonoma Oak Finish",
    "slug": "loretta-sliding-door-wardrobe-with-mirror-8115744",
    "sku": "NFI-BED-013",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Loretta Sliding Door Wardrobe With Mirror in Sonoma Oak Finish crafted in Engineered Wood.",
    "description": "Loretta Sliding Door Wardrobe With Mirror in Sonoma Oak Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 59999,
    "compareAtPrice": 82699,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Loretta Sliding Door Wardrobe With Mirror in Sonoma Oak Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-14",
    "name": "Avalon Engineered Wood 2 Sliding Door Wardrobe in Chocolate Oak Finish",
    "slug": "avalon-engineered-wood-2-sliding-door-wardrobe-choco-oak-bellford-oak-sliver-grey-8115755",
    "sku": "NFI-BED-014",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Avalon Engineered Wood 2 Sliding Door Wardrobe in Chocolate Oak Finish crafted in Engineered Wood.",
    "description": "Avalon Engineered Wood 2 Sliding Door Wardrobe in Chocolate Oak Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 46999,
    "compareAtPrice": 72499,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        "alt": "Avalon Engineered Wood 2 Sliding Door Wardrobe in Chocolate Oak Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-15",
    "name": "Rio Engineered Wood Queen Size Bed With Hydraulic Storage (Moss Green Colour)",
    "slug": "rio-engineedred-wood-queen-size-hydraulic-storage-in-moss-green-9227341",
    "sku": "NFI-BED-015",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Rio Engineered Wood Queen Size Bed With Hydraulic Storage (Moss Green Colour) crafted in Particle Board.",
    "description": "Rio Engineered Wood Queen Size Bed With Hydraulic Storage (Moss Green Colour) — handcrafted by National Furniture & Interiors in Particle Board. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 39999,
    "compareAtPrice": 64999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        "alt": "Rio Engineered Wood Queen Size Bed With Hydraulic Storage (Moss Green Colour)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Particle Board"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-16",
    "name": "Sora Solid Wood Queen Size Bed Without Storage in Amber Walnut Finish",
    "slug": "sora-solid-wood-queen-size-non-storage-bed-in-amber-walnut-finish-9972200",
    "sku": "NFI-BED-016",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Sora Solid Wood Queen Size Bed Without Storage in Amber Walnut Finish crafted in Mango Wood.",
    "description": "Sora Solid Wood Queen Size Bed Without Storage in Amber Walnut Finish — handcrafted by National Furniture & Interiors in Mango Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 54999,
    "compareAtPrice": 89999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Sora Solid Wood Queen Size Bed Without Storage in Amber Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Mango Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-17",
    "name": "Amy Engineered Wood Queen Size Bed With Box Storage (Classic Walnut Finish, Brown Colour)",
    "slug": "amy-engineered-wood-queen-size-box-storage-bed-in-classic-walnut-finish-7520709-9420534",
    "sku": "NFI-BED-017",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Amy Engineered Wood Queen Size Bed With Box Storage (Classic Walnut Finish, Brown Colour) crafted in Particle Board.",
    "description": "Amy Engineered Wood Queen Size Bed With Box Storage (Classic Walnut Finish, Brown Colour) — handcrafted by National Furniture & Interiors in Particle Board. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 16999,
    "compareAtPrice": 30699,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        "alt": "Amy Engineered Wood Queen Size Bed With Box Storage (Classic Walnut Finish, Brown Colour)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Particle Board"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-18",
    "name": "Cambry Queen Size Box Storage Bed With Headboard Storage In Honey Finish",
    "slug": "cambry-queen-size-storage-box-storage-bed-with-headboard-storage-in-honey-finish-8315093",
    "sku": "NFI-BED-018",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Cambry Queen Size Box Storage Bed With Headboard Storage In Honey Finish crafted in Sheesham Wood.",
    "description": "Cambry Queen Size Box Storage Bed With Headboard Storage In Honey Finish — handcrafted by National Furniture & Interiors in Sheesham Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 54999,
    "compareAtPrice": 74999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        "alt": "Cambry Queen Size Box Storage Bed With Headboard Storage In Honey Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Sheesham Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-19",
    "name": "Emry Rectangular Statuario Ceramic 6 Seater Dining Table With 6 Clarke Dining Chairs (Finish : Danish Walnut, Chair Colour : Tan Leatherette)",
    "slug": "emry-rectangular-statuario-ceramic-6-seater-dining-table-with-clarke-dining-chair-9309315",
    "sku": "NFI-DIN-019",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Emry Rectangular Statuario Ceramic 6 Seater Dining Table With 6 Clarke Dining Chairs (Finish : Danish Walnut, Chair Colour : Tan Leatherette) crafted in Solid Wood.",
    "description": "Emry Rectangular Statuario Ceramic 6 Seater Dining Table With 6 Clarke Dining Chairs (Finish : Danish Walnut, Chair Colour : Tan Leatherette) — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 71996,
    "compareAtPrice": 124996,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        "alt": "Emry Rectangular Statuario Ceramic 6 Seater Dining Table With 6 Clarke Dining Chairs (Finish : Danish Walnut, Chair Colour : Tan Leatherette)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-20",
    "name": "Paloma 6 Seater Jupiter Spanish Ceramic Dining Table With 6 Beck Dining Chairs (Finish : Jupiter Spanish Ceramic, Chair Colour : Olive Leatherette)",
    "slug": "paloma-6-seater-jupiter-spanish-ceramic-dining-table-with-beck-dining-chairs-9507684",
    "sku": "NFI-DIN-020",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Paloma 6 Seater Jupiter Spanish Ceramic Dining Table With 6 Beck Dining Chairs (Finish : Jupiter Spanish Ceramic, Chair Colour : Olive Leatherette) crafted in Metal.",
    "description": "Paloma 6 Seater Jupiter Spanish Ceramic Dining Table With 6 Beck Dining Chairs (Finish : Jupiter Spanish Ceramic, Chair Colour : Olive Leatherette) — handcrafted by National Furniture & Interiors in Metal. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 174996,
    "compareAtPrice": 307996,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
        "alt": "Paloma 6 Seater Jupiter Spanish Ceramic Dining Table With 6 Beck Dining Chairs (Finish : Jupiter Spanish Ceramic, Chair Colour : Olive Leatherette)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Metal"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-21",
    "name": "Caribu 4 To 6 Extendable - Ingrid (Fabric) 6 Seater Dining Table Set (Colour- Dark Grey)",
    "slug": "caribu-4-to-6-extendable-ingrid-fabric-6-seater-dining-table-set-colour-dark-grey-9777508",
    "sku": "NFI-DIN-021",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Caribu 4 To 6 Extendable - Ingrid (Fabric) 6 Seater Dining Table Set (Colour- Dark Grey) crafted in Metal.",
    "description": "Caribu 4 To 6 Extendable - Ingrid (Fabric) 6 Seater Dining Table Set (Colour- Dark Grey) — handcrafted by National Furniture & Interiors in Metal. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 69996,
    "compareAtPrice": 106696,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80",
        "alt": "Caribu 4 To 6 Extendable - Ingrid (Fabric) 6 Seater Dining Table Set (Colour- Dark Grey)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Metal"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-22",
    "name": "Aeris Ceramic 4 To 6 Seater Extendable Dining Table With 4 Calix Dining Chairs (Finish : Rome Travertine, Chair Colour : Powder Blue)",
    "slug": "aeris-ceramic-4-to-6-seater-extendable-dining-table-with-calix-dining-chair-9644399",
    "sku": "NFI-DIN-022",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Aeris Ceramic 4 To 6 Seater Extendable Dining Table With 4 Calix Dining Chairs (Finish : Rome Travertine, Chair Colour : Powder Blue) crafted in Metal.",
    "description": "Aeris Ceramic 4 To 6 Seater Extendable Dining Table With 4 Calix Dining Chairs (Finish : Rome Travertine, Chair Colour : Powder Blue) — handcrafted by National Furniture & Interiors in Metal. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 119997,
    "compareAtPrice": 219997,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        "alt": "Aeris Ceramic 4 To 6 Seater Extendable Dining Table With 4 Calix Dining Chairs (Finish : Rome Travertine, Chair Colour : Powder Blue)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Metal"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-23",
    "name": "Aeris 4 To 6 Seater Extendable Dining Table With 4 Tulip Chairs (Finish : Black Jade, Chair Colour : Tan Colour)",
    "slug": "aeris-ceramic-4-to-6-seater-extendable-dining-table-with-tulip-dining-chair-9358798",
    "sku": "NFI-DIN-023",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Aeris 4 To 6 Seater Extendable Dining Table With 4 Tulip Chairs (Finish : Black Jade, Chair Colour : Tan Colour) crafted in Metal.",
    "description": "Aeris 4 To 6 Seater Extendable Dining Table With 4 Tulip Chairs (Finish : Black Jade, Chair Colour : Tan Colour) — handcrafted by National Furniture & Interiors in Metal. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 114995,
    "compareAtPrice": 213395,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
        "alt": "Aeris 4 To 6 Seater Extendable Dining Table With 4 Tulip Chairs (Finish : Black Jade, Chair Colour : Tan Colour)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Metal"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-24",
    "name": "Brighton Square 4 Seater Dining Table With 4 Fabio Dining Chairs (Finish : Amber Walnut, Chair Colour : Matty Yellow)",
    "slug": "brighton-square-4-seater-dining-table-with-fabio-dining-chair-set-8488920",
    "sku": "NFI-DIN-024",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Brighton Square 4 Seater Dining Table With 4 Fabio Dining Chairs (Finish : Amber Walnut, Chair Colour : Matty Yellow) crafted in Solid Wood.",
    "description": "Brighton Square 4 Seater Dining Table With 4 Fabio Dining Chairs (Finish : Amber Walnut, Chair Colour : Matty Yellow) — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 36997,
    "compareAtPrice": 60197,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80",
        "alt": "Brighton Square 4 Seater Dining Table With 4 Fabio Dining Chairs (Finish : Amber Walnut, Chair Colour : Matty Yellow)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-25",
    "name": "Diner 4 Seater Dining Table Set",
    "slug": "diner-4-seater-dining-table-set-9976631",
    "sku": "NFI-DIN-025",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Diner 4 Seater Dining Table Set crafted in Solid Wood.",
    "description": "Diner 4 Seater Dining Table Set — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 24997,
    "compareAtPrice": 46097,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        "alt": "Diner 4 Seater Dining Table Set",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-26",
    "name": "Ava 4 Seater Dining Table With 4 Chairs (Finish : Umber Walnut)",
    "slug": "ava-4-seater-dining-table-set-in-umber-walnut-finish-9278471",
    "sku": "NFI-DIN-026",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Ava 4 Seater Dining Table With 4 Chairs (Finish : Umber Walnut) crafted in Solid Wood.",
    "description": "Ava 4 Seater Dining Table With 4 Chairs (Finish : Umber Walnut) — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 16997,
    "compareAtPrice": 30597,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
        "alt": "Ava 4 Seater Dining Table With 4 Chairs (Finish : Umber Walnut)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-27",
    "name": "Diner 6 Seater Dining Table With 6 Dining Chairs (Finish : Golden Oak, Chair Colour : Oak)",
    "slug": "diner-6-seater-dining-table-set-finish-golden-oak-8729608",
    "sku": "NFI-DIN-027",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Diner 6 Seater Dining Table With 6 Dining Chairs (Finish : Golden Oak, Chair Colour : Oak) crafted in Solid Wood.",
    "description": "Diner 6 Seater Dining Table With 6 Dining Chairs (Finish : Golden Oak, Chair Colour : Oak) — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 29996,
    "compareAtPrice": 63296,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80",
        "alt": "Diner 6 Seater Dining Table With 6 Dining Chairs (Finish : Golden Oak, Chair Colour : Oak)",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-28",
    "name": "Dawson Fabric One Seater Manual Recliner in Coastal Blue Colour",
    "slug": "dawson-fabric-one-seater-manual-recliner-in-coastal-blue-colour-7520169-8720972",
    "sku": "NFI-SOF-028",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Dawson Fabric One Seater Manual Recliner in Coastal Blue Colour crafted in Fabric.",
    "description": "Dawson Fabric One Seater Manual Recliner in Coastal Blue Colour — handcrafted by National Furniture & Interiors in Fabric. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 22999,
    "compareAtPrice": 29299,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        "alt": "Dawson Fabric One Seater Manual Recliner in Coastal Blue Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Fabric"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-29",
    "name": "Maurice Leather Recliner in Yellow Colour",
    "slug": "maurice-leather-recliner-8294281",
    "sku": "NFI-SOF-029",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Maurice Leather Recliner in Yellow Colour crafted in Leather.",
    "description": "Maurice Leather Recliner in Yellow Colour — handcrafted by National Furniture & Interiors in Leather. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 49999,
    "compareAtPrice": 115399,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Maurice Leather Recliner in Yellow Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Leather"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-30",
    "name": "Leeroy Leather Three Seater Motorized Recliner in Hazelnut Tan Colour",
    "slug": "leeroy-leather-three-seater-motorized-recliner-in-hazelnut-tan-colour-9684734",
    "sku": "NFI-SOF-030",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Leeroy Leather Three Seater Motorized Recliner in Hazelnut Tan Colour crafted in Leather.",
    "description": "Leeroy Leather Three Seater Motorized Recliner in Hazelnut Tan Colour — handcrafted by National Furniture & Interiors in Leather. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 219999,
    "compareAtPrice": 399999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80",
        "alt": "Leeroy Leather Three Seater Motorized Recliner in Hazelnut Tan Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Leather"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-31",
    "name": "Colby 3 Seater Fabric Sofa In Saddle Tan Colour",
    "slug": "colby-3-seater-fabric-sofa-in-saddle-tan-8115819",
    "sku": "NFI-SOF-031",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Colby 3 Seater Fabric Sofa In Saddle Tan Colour crafted in Fabric.",
    "description": "Colby 3 Seater Fabric Sofa In Saddle Tan Colour — handcrafted by National Furniture & Interiors in Fabric. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 54999,
    "compareAtPrice": 124999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Colby 3 Seater Fabric Sofa In Saddle Tan Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Fabric"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-32",
    "name": "Verona Essential 3 Seater Fabric Sofa In Moss Green Colour",
    "slug": "verona-essential-3-seater-fabric-sofa-in-moss-green-9511733",
    "sku": "NFI-SOF-032",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Verona Essential 3 Seater Fabric Sofa In Moss Green Colour crafted in Fabric.",
    "description": "Verona Essential 3 Seater Fabric Sofa In Moss Green Colour — handcrafted by National Furniture & Interiors in Fabric. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 46999,
    "compareAtPrice": 78199,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        "alt": "Verona Essential 3 Seater Fabric Sofa In Moss Green Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Fabric"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-33",
    "name": "Luna 3 Seater Fabric Sofa in Slate Grey Colour",
    "slug": "luna-3-seater-fabric-sofa-in-slate-grey-colour-10142171",
    "sku": "NFI-SOF-033",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Luna 3 Seater Fabric Sofa in Slate Grey Colour crafted in Fabric.",
    "description": "Luna 3 Seater Fabric Sofa in Slate Grey Colour — handcrafted by National Furniture & Interiors in Fabric. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 19999,
    "compareAtPrice": 47999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Luna 3 Seater Fabric Sofa in Slate Grey Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Fabric"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-34",
    "name": "Waverly 3 Seater Leather Sofa in Apricot Colour",
    "slug": "waverly-3-seater-leather-sofa-in-apricot-9301484",
    "sku": "NFI-SOF-034",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Waverly 3 Seater Leather Sofa in Apricot Colour crafted in Leather.",
    "description": "Waverly 3 Seater Leather Sofa in Apricot Colour — handcrafted by National Furniture & Interiors in Leather. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 69999,
    "compareAtPrice": 124999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80",
        "alt": "Waverly 3 Seater Leather Sofa in Apricot Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Leather"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-35",
    "name": "Raynor 3 Seater Wooden Sofa in Macadamia Brown Colour",
    "slug": "raynor-3-seater-wooden-sofa-finish-amber-walnut-fabric-macadamia-brown-8115797",
    "sku": "NFI-SOF-035",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Raynor 3 Seater Wooden Sofa in Macadamia Brown Colour crafted in Solid Wood.",
    "description": "Raynor 3 Seater Wooden Sofa in Macadamia Brown Colour — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 33999,
    "compareAtPrice": 47999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Raynor 3 Seater Wooden Sofa in Macadamia Brown Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-36",
    "name": "Taran 3 Seater Wooden Sofa in Deep Olive Velvet Colour",
    "slug": "taran-teak-wood-sofa-deep-olive-velvet-8281294",
    "sku": "NFI-SOF-036",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Taran 3 Seater Wooden Sofa in Deep Olive Velvet Colour crafted in Solid Wood.",
    "description": "Taran 3 Seater Wooden Sofa in Deep Olive Velvet Colour — handcrafted by National Furniture & Interiors in Solid Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 64999,
    "compareAtPrice": 78760,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        "alt": "Taran 3 Seater Wooden Sofa in Deep Olive Velvet Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-37",
    "name": "Apollo Compact 3 Seater Fabric Sofa in Lapis Blue Colour",
    "slug": "apollo-compact-3-seater-fabric-sofa-9552548",
    "sku": "NFI-SOF-037",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Apollo Compact 3 Seater Fabric Sofa in Lapis Blue Colour crafted in Fabric.",
    "description": "Apollo Compact 3 Seater Fabric Sofa in Lapis Blue Colour — handcrafted by National Furniture & Interiors in Fabric. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 42999,
    "compareAtPrice": 75199,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Apollo Compact 3 Seater Fabric Sofa in Lapis Blue Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Fabric"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-38",
    "name": "Vetra 3 Seater Leather Sofa In Olive Colour",
    "slug": "vetra-3-seater-leather-sofa-in-olive-9227440",
    "sku": "NFI-SOF-038",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Vetra 3 Seater Leather Sofa In Olive Colour crafted in Leather.",
    "description": "Vetra 3 Seater Leather Sofa In Olive Colour — handcrafted by National Furniture & Interiors in Leather. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 89999,
    "compareAtPrice": 159999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=80",
        "alt": "Vetra 3 Seater Leather Sofa In Olive Colour",
        "isPrimary": true
      }
    ],
    "materials": [
      "Leather"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-39",
    "name": "Mid-Century Swivel Italian Leather Armchair",
    "slug": "mid-century-swivel-italian-leather-armchair",
    "sku": "NFI-STU-039",
    "category": {
      "name": "Study & Office",
      "slug": "study-office"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Mid-Century Swivel Italian Leather Armchair crafted in Italian Leather & Cast Aluminum.",
    "description": "Mid-Century Swivel Italian Leather Armchair — handcrafted by National Furniture & Interiors in Italian Leather & Cast Aluminum. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 52000,
    "compareAtPrice": 65000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=1200&q=80",
        "alt": "Mid-Century Swivel Italian Leather Armchair",
        "isPrimary": true
      }
    ],
    "materials": [
      "Italian Leather & Cast Aluminum"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-40",
    "name": "Bespoke 3-Door Solid Wood Wardrobe",
    "slug": "bespoke-3-door-solid-wood-wardrobe",
    "sku": "NFI-BED-040",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Bespoke 3-Door Solid Wood Wardrobe crafted in Teak Wood & Natural Rattan.",
    "description": "Bespoke 3-Door Solid Wood Wardrobe — handcrafted by National Furniture & Interiors in Teak Wood & Natural Rattan. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 165000,
    "compareAtPrice": 210000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Bespoke 3-Door Solid Wood Wardrobe",
        "isPrimary": true
      }
    ],
    "materials": [
      "Teak Wood & Natural Rattan"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-41",
    "name": "Handcrafted Teak Sideboard with Fluted Glass",
    "slug": "handcrafted-teak-sideboard-with-fluted-glass",
    "sku": "NFI-DIN-041",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Handcrafted Teak Sideboard with Fluted Glass crafted in Solid Teak & Fluted Glass.",
    "description": "Handcrafted Teak Sideboard with Fluted Glass — handcrafted by National Furniture & Interiors in Solid Teak & Fluted Glass. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 58000,
    "compareAtPrice": 70000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
        "alt": "Handcrafted Teak Sideboard with Fluted Glass",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Teak & Fluted Glass"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-42",
    "name": "Artisanal Solid Rosewood Bedstead",
    "slug": "artisanal-solid-rosewood-bedstead",
    "sku": "NFI-BED-042",
    "category": {
      "name": "Beds & Bedroom",
      "slug": "beds-bedroom"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Artisanal Solid Rosewood Bedstead crafted in Solid Rosewood & Cane Weave.",
    "description": "Artisanal Solid Rosewood Bedstead — handcrafted by National Furniture & Interiors in Solid Rosewood & Cane Weave. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 145000,
    "compareAtPrice": 180000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
        "alt": "Artisanal Solid Rosewood Bedstead",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Rosewood & Cane Weave"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": true
  },
  {
    "_id": "prod-43",
    "name": "Emerald Green Velvet Accent Armchair",
    "slug": "emerald-green-velvet-accent-armchair",
    "sku": "NFI-LIV-043",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Emerald Green Velvet Accent Armchair crafted in Velvet & Brushed Brass.",
    "description": "Emerald Green Velvet Accent Armchair — handcrafted by National Furniture & Interiors in Velvet & Brushed Brass. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 38000,
    "compareAtPrice": 48000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
        "alt": "Emerald Green Velvet Accent Armchair",
        "isPrimary": true
      }
    ],
    "materials": [
      "Velvet & Brushed Brass"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-44",
    "name": "Scandinavian White Oak Credenza",
    "slug": "scandinavian-white-oak-credenza",
    "sku": "NFI-LIV-044",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Scandinavian White Oak Credenza crafted in White Oak Wood.",
    "description": "Scandinavian White Oak Credenza — handcrafted by National Furniture & Interiors in White Oak Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 62000,
    "compareAtPrice": 75000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Scandinavian White Oak Credenza",
        "isPrimary": true
      }
    ],
    "materials": [
      "White Oak Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": true
  },
  {
    "_id": "prod-45",
    "name": "Maharaja Hand-Carved Velvet Sofa",
    "slug": "maharaja-hand-carved-velvet-sofa",
    "sku": "NFI-SOF-045",
    "category": {
      "name": "Sofas & Seating",
      "slug": "sofas-seating"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Maharaja Hand-Carved Velvet Sofa crafted in Royal Velvet & Rosewood Frame.",
    "description": "Maharaja Hand-Carved Velvet Sofa — handcrafted by National Furniture & Interiors in Royal Velvet & Rosewood Frame. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 120000,
    "compareAtPrice": 145000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Maharaja Hand-Carved Velvet Sofa",
        "isPrimary": true
      }
    ],
    "materials": [
      "Royal Velvet & Rosewood Frame"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-46",
    "name": "Royal Teak 8-Seater Dining Table",
    "slug": "royal-teak-8-seater-dining-table",
    "sku": "NFI-DIN-046",
    "category": {
      "name": "Dining & Tables",
      "slug": "dining-tables"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Royal Teak 8-Seater Dining Table crafted in Solid Teak Wood.",
    "description": "Royal Teak 8-Seater Dining Table — handcrafted by National Furniture & Interiors in Solid Teak Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 85000,
    "compareAtPrice": 105000,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
        "alt": "Royal Teak 8-Seater Dining Table",
        "isPrimary": true
      }
    ],
    "materials": [
      "Solid Teak Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "in-stock",
    "featured": false
  },
  {
    "_id": "prod-47",
    "name": "Bennis 25 Pair Shoe Rack in Dark Walnut Finish",
    "slug": "bennis-25-pair-shoe-rack-in-dark-walnut-finish-7519250",
    "sku": "NFI-LIV-047",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Bennis 25 Pair Shoe Rack in Dark Walnut Finish crafted in Engineered Wood.",
    "description": "Bennis 25 Pair Shoe Rack in Dark Walnut Finish — handcrafted by National Furniture & Interiors in Engineered Wood. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 11999,
    "compareAtPrice": 17799,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1200&q=80",
        "alt": "Bennis 25 Pair Shoe Rack in Dark Walnut Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Engineered Wood"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  },
  {
    "_id": "prod-48",
    "name": "Paloma Square Marble Coffee Table in Jupiter Spanish Ceramic Finish",
    "slug": "paloma-square-jupiter-spanish-ceramic-coffee-table-9332715",
    "sku": "NFI-LIV-048",
    "category": {
      "name": "Living & Storage",
      "slug": "living-storage"
    },
    "collection": "Bespoke Atelier Collection",
    "shortDescription": "Paloma Square Marble Coffee Table in Jupiter Spanish Ceramic Finish crafted in Glass.",
    "description": "Paloma Square Marble Coffee Table in Jupiter Spanish Ceramic Finish — handcrafted by National Furniture & Interiors in Glass. Engineered for enduring comfort, architectural proportion, and everyday elegance.",
    "price": 44999,
    "compareAtPrice": 99999,
    "currency": "INR",
    "images": [
      {
        "url": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
        "alt": "Paloma Square Marble Coffee Table in Jupiter Spanish Ceramic Finish",
        "isPrimary": true
      }
    ],
    "materials": [
      "Glass"
    ],
    "dimensions": "Custom & Standard Sizes Available",
    "finishOptions": [
      "Natural Teak",
      "Danish Walnut",
      "Golden Oak"
    ],
    "stockStatus": "made-to-order",
    "featured": false
  }
];

export const FALLBACK_COLLECTIONS = [
  {
    _id: 'col-1',
    title: 'The Malabar Heritage Edit',
    slug: 'malabar-heritage-edit',
    subtitle: 'Woven Cane, Hand-Rubbed Teak & Quiet Coastal Proportions',
    season: 'Heritage Series',
    summary: 'Drawing from southern courtyard mansions, this capsule pairs breathable natural rattan with deeply seasoned Nilambur teak.',
    coverImage: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80',
    highlights: ['Hand-woven rattan cane panels', '8–10% kiln-dried teak frames', 'Sand-cast antique brass accents'],
  },
  {
    _id: 'col-2',
    title: 'Bengaluru Courtyard Living',
    slug: 'bengaluru-courtyard-living',
    subtitle: 'Indoor-Outdoor Continuity for Garden Residences & Villas',
    season: 'Architectural Edit',
    summary: 'Generous modular seating, stone plinths, and veranda daybeds designed around greenery and filtered daylight.',
    coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80',
    highlights: ['Modular deep-seat upholstery', 'Weather-resilient veranda teak', 'Custom corner & atrium sizing'],
  },
  {
    _id: 'col-3',
    title: 'Deccan Atelier Editions',
    slug: 'deccan-atelier-editions',
    subtitle: 'Monolithic Dining Slabs, Saddle Leather & Study Joinery',
    season: 'Signature Collection',
    summary: 'Statement solid-wood monoliths, travertine surfaces, and full-grain Italian saddle leather crafted in small batches.',
    coverImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=80',
    highlights: ['45mm book-matched teak slabs', 'Full-grain Italian aniline hides', 'Bespoke architectural dimensions'],
  },
];

export const FALLBACK_ARTICLES = [
  {
    _id: 'art-1',
    title: 'Why 8–10% Kiln-Dried Moisture Defines Lifetime Teak',
    slug: 'kiln-dried-moisture-defines-lifetime-teak',
    category: 'Materials & Craft',
    author: 'Raghavendra Rao, Master Joiner',
    readTime: '5 min read',
    summary: 'How controlled kiln seasoning prevents warping across humid coastal monsoons and dry Deccan summers.',
    body: 'Timber is a living material long after it leaves the forest. At the National Furniture & Interiors atelier, every plank undergoes slow solar and steam kiln seasoning until its core equilibrium settles between 8% and 10%.',
    coverImage: 'https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1400&q=80',
  },
  {
    _id: 'art-2',
    title: 'Interlocking Mortise & Tenon: Joinery Without Compromises',
    slug: 'interlocking-mortise-and-tenon-joinery',
    category: 'Atelier Notes',
    author: 'Meera Deshmukh, Lead Interior Architect',
    readTime: '4 min read',
    summary: 'Inside the mechanical beauty of wood-to-wood joinery that outlasts nails, staples, and metal brackets.',
    body: 'A precision-milled wedged mortise-and-tenon joint distributes shear and racking forces across wide glue-bonded cheek surfaces.',
    coverImage: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1400&q=80',
  },
];
