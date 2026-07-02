export type Trip = {
  slug: string;
  title: string;
  location: string;
  country: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  price: string;
  summary: string;
  highlights: string[];
  gradient: string;
};

export const hikeAndFlyTrips: Trip[] = [
  {
    slug: "doi-inthanon-summit-soar",
    title: "Doi Inthanon Summit Soar",
    location: "Chiang Mai",
    country: "Thailand",
    duration: "3 days",
    difficulty: "Intermediate",
    price: "$450",
    summary:
      "Hike Thailand's highest peak at dawn and ride the ridge lift down through pine forest and terraced farmland.",
    highlights: [
      "Summit hike on Doi Inthanon (2,565 m)",
      "Ridge soaring with mountain thermals",
      "Small groups, max 6 pilots",
      "Rated P3+ / XC experience recommended",
    ],
    gradient: "from-purple to-magenta",
  },
  {
    slug: "kalaw-shan-hills-traverse",
    title: "Kalaw Shan Hills Traverse",
    location: "Kalaw",
    country: "Myanmar",
    duration: "5 days",
    difficulty: "Advanced",
    price: "$890",
    summary:
      "A point-to-point hike & fly traverse across the Shan plateau, camping under the stars between flights.",
    highlights: [
      "4 launch points across the plateau",
      "Wild camping with full support crew",
      "Vol-biv style, ultralight gear provided",
      "Rated P4 / confirmed XC pilots only",
    ],
    gradient: "from-magenta to-orange",
  },
  {
    slug: "sapa-valley-hike-fly",
    title: "Sapa Valley Hike & Fly",
    location: "Sapa",
    country: "Vietnam",
    duration: "4 days",
    difficulty: "Intermediate",
    price: "$620",
    summary:
      "Trek through Hmong rice terraces and launch above the Muong Hoa valley with views to Fansipan.",
    highlights: [
      "Terraced valley and cloud-forest hikes",
      "Homestay with a local Hmong family",
      "Guided top-to-bottom flights",
      "Rated P3 minimum",
    ],
    gradient: "from-orange to-gold",
  },
  {
    slug: "bali-crater-rim-flight",
    title: "Bali Crater Rim Flight",
    location: "Kintamani",
    country: "Indonesia",
    duration: "2 days",
    difficulty: "Beginner",
    price: "$320",
    summary:
      "A gentle hike up the rim of Mount Batur followed by an easy soaring flight over Lake Batur.",
    highlights: [
      "Sunrise hike to the crater rim",
      "Coached hike & fly for newer P2/P3 pilots",
      "Lake and volcano views on descent",
      "Great intro to hike & fly flying",
    ],
    gradient: "from-purple to-orange",
  },
];

export const tandemTours: Trip[] = [
  {
    slug: "chiang-mai-mountain-tandem",
    title: "Chiang Mai Mountain Tandem",
    location: "Mae On",
    country: "Thailand",
    duration: "Half day",
    difficulty: "Beginner",
    price: "$120",
    summary:
      "No experience needed — soar above the northern Thai hills with a certified tandem pilot.",
    highlights: [
      "15–25 minute flight",
      "Photo & video package available",
      "Hotel pickup in Chiang Mai city",
      "Suitable for ages 8+",
    ],
    gradient: "from-purple to-magenta",
  },
  {
    slug: "sunset-tandem-flight",
    title: "Sunset Tandem Flight",
    location: "Mae On",
    country: "Thailand",
    duration: "2 hours",
    difficulty: "Beginner",
    price: "$150",
    summary:
      "Launch as the sun drops behind the ridgeline for the golden-hour flight this brand is named for.",
    highlights: [
      "Golden hour launch window",
      "Longer flight time, weather permitting",
      "Includes GoPro footage",
      "Small-group departures",
    ],
    gradient: "from-magenta to-gold",
  },
  {
    slug: "bali-batur-tandem",
    title: "Bali Batur Tandem",
    location: "Kintamani",
    country: "Indonesia",
    duration: "Half day",
    difficulty: "Beginner",
    price: "$140",
    summary:
      "Fly tandem over Lake Batur and the volcanic caldera with a full support crew on launch and landing.",
    highlights: [
      "Lake and volcano panorama",
      "Transfer from Ubud included",
      "Professional photos included",
      "Suitable for ages 10+",
    ],
    gradient: "from-orange to-gold",
  },
];
