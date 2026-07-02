export type Course = {
  slug: string;
  title: string;
  level: string;
  duration: string;
  price: string;
  summary: string;
  curriculum: string[];
  gradient: string;
};

export const courses: Course[] = [
  {
    slug: "p1-p2-beginner",
    title: "P1/P2 Beginner Course",
    level: "Beginner",
    duration: "7 days",
    price: "$980",
    summary:
      "Your first steps into free flight — from ground handling to your first solo mountain flights.",
    curriculum: [
      "Ground handling & kite control",
      "Low, high, and slope launches",
      "Basic flight theory & weather reading",
      "5+ supervised solo flights",
      "IPPI card P2 certification",
    ],
    gradient: "from-purple to-magenta",
  },
  {
    slug: "p3-progression",
    title: "P3 Progression Course",
    level: "Intermediate",
    duration: "5 days",
    price: "$780",
    summary:
      "Build airtime, active flying skills, and cross-country basics under close radio coaching.",
    curriculum: [
      "Active piloting & pitch control",
      "Thermalling technique",
      "Basic cross-country planning",
      "Landing accuracy training",
      "IPPI card P3 certification",
    ],
    gradient: "from-magenta to-orange",
  },
  {
    slug: "siv-safety-clinic",
    title: "SIV Safety Clinic",
    level: "All levels",
    duration: "3 days",
    price: "$450",
    summary:
      "Over-water maneuvers training to recognize and recover from collapses, spins, and stalls with confidence.",
    curriculum: [
      "Asymmetric & symmetric collapses",
      "Spiral dives & spins",
      "B-line and big-ear descents",
      "Rescue deployment practice",
      "Video debrief after every flight",
    ],
    gradient: "from-orange to-gold",
  },
  {
    slug: "hike-and-fly-conversion",
    title: "Hike & Fly Conversion Course",
    level: "Intermediate+",
    duration: "4 days",
    price: "$620",
    summary:
      "Convert to lightweight gear and vol-biv technique — launch selection, packing, and mountain judgment.",
    curriculum: [
      "Lightweight wing & harness handling",
      "Alpine launch and landing selection",
      "Packing systems & gear weight strategy",
      "Mountain weather and go/no-go decisions",
    ],
    gradient: "from-purple to-orange",
  },
];
