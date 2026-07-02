export type GearCategory = "New Gear" | "Pre-Loved" | "Accessories" | "Apparel";

export type Product = {
  slug: string;
  name: string;
  category: GearCategory;
  price: string;
  condition?: string;
  summary: string;
  gradient: string;
};

export const products: Product[] = [
  {
    slug: "skywalk-cure-2",
    name: "Skywalk Cure 2 (EN-B)",
    category: "New Gear",
    price: "$3,450",
    summary: "Lightweight EN-B wing built for hike & fly and long mountain days.",
    gradient: "from-purple to-magenta",
  },
  {
    slug: "advance-pi-3",
    name: "Advance Pi 3 Harness",
    category: "New Gear",
    price: "$1,150",
    summary: "Ultralight pod harness with integrated airbag protection.",
    gradient: "from-magenta to-orange",
  },
  {
    slug: "ozone-rescue-angel",
    name: "Ozone Angel Reserve",
    category: "New Gear",
    price: "$690",
    summary: "Fast-opening round reserve, packed and ready to fly.",
    gradient: "from-orange to-gold",
  },
  {
    slug: "used-gin-atlas-2",
    name: "Gin Atlas 2 (Used, size M)",
    category: "Pre-Loved",
    price: "$1,200",
    condition: "Good — 90 hours",
    summary: "Well-maintained hike & fly wing, full-service history available.",
    gradient: "from-purple to-orange",
  },
  {
    slug: "used-advance-lightness3",
    name: "Advance Lightness 3 (Used, size S)",
    category: "Pre-Loved",
    price: "$1,050",
    condition: "Very good — 60 hours",
    summary: "Popular ultralight EN-B, freshly line-checked and porosity tested.",
    gradient: "from-magenta to-gold",
  },
  {
    slug: "used-supair-strike",
    name: "Supair Strike Harness (Used)",
    category: "Pre-Loved",
    price: "$450",
    condition: "Good — light wear",
    summary: "Lightweight reversible harness, ideal first hike & fly setup.",
    gradient: "from-purple to-magenta",
  },
  {
    slug: "flymaster-live-sd",
    name: "Flymaster LIVE SD Vario",
    category: "Accessories",
    price: "$540",
    summary: "GPS vario with live tracking, airspace warnings, and SD logging.",
    gradient: "from-orange to-gold",
  },
  {
    slug: "hike-fly-pack",
    name: "48L Hike & Fly Backpack",
    category: "Accessories",
    price: "$220",
    summary: "Purpose-built pack for wing, harness, and multi-day hike essentials.",
    gradient: "from-magenta to-orange",
  },
  {
    slug: "carabiner-set",
    name: "Titanium Carabiner Set",
    category: "Accessories",
    price: "$65",
    summary: "Lightweight certified carabiners, sold as a matched pair.",
    gradient: "from-purple to-orange",
  },
  {
    slug: "helmet-icaro",
    name: "Icaro Nerve Helmet",
    category: "Accessories",
    price: "$180",
    summary: "Full-face free-flight helmet with excellent ventilation.",
    gradient: "from-purple to-magenta",
  },
  {
    slug: "sunset-tee",
    name: "Sunset Arc Tee",
    category: "Apparel",
    price: "$28",
    summary: "Soft cotton tee printed with the Hike & Fly Asia sunset mark.",
    gradient: "from-magenta to-gold",
  },
  {
    slug: "windbreaker-jacket",
    name: "Ridge Windbreaker Jacket",
    category: "Apparel",
    price: "$68",
    summary: "Packable windbreaker for launch mornings and high-altitude hikes.",
    gradient: "from-purple to-orange",
  },
  {
    slug: "trucker-cap",
    name: "Hike & Fly Trucker Cap",
    category: "Apparel",
    price: "$22",
    summary: "Breathable mesh-back cap embroidered with the paraglider logo.",
    gradient: "from-orange to-gold",
  },
  {
    slug: "buff-headwear",
    name: "Thermal Sunset Buff",
    category: "Apparel",
    price: "$18",
    summary: "Multi-use neck gaiter in the signature sunset gradient.",
    gradient: "from-magenta to-purple",
  },
];

export const gearCategories: GearCategory[] = ["New Gear", "Pre-Loved", "Accessories"];
