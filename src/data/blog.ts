export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  tag: string;
  excerpt: string;
  gradient: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "5-best-hike-and-fly-sites-in-southeast-asia",
    title: "5 Best Hike & Fly Sites in Southeast Asia",
    date: "2026-05-12",
    author: "Hike & Fly Asia Team",
    tag: "Hike & Fly",
    excerpt:
      "From Chiang Mai's pine ridges to the Shan plateau, here are the region's best multi-day hike & fly objectives.",
    gradient: "from-purple to-magenta",
    content: [
      "Southeast Asia is quietly becoming one of the best regions in the world for hike & fly flying, thanks to consistent thermals, welcoming launches, and a long dry season.",
      "1. Doi Inthanon, Thailand — Thailand's highest peak offers a genuine alpine feel with reliable ridge lift down to the valley floor.",
      "2. The Shan Plateau, Myanmar — a multi-day traverse across rolling hills with several launch options and dramatic vol-biv camping.",
      "3. Sapa Valley, Vietnam — terraced rice paddies and cloud forest make for one of the most photogenic flying valleys anywhere.",
      "4. Kintamani, Bali — an easy volcano-rim hike with forgiving thermic conditions, great for pilots stepping into hike & fly for the first time.",
      "5. Bukit Peninsula, Bali — a coastal counterpoint to the mountain sites, with dynamic ridge soaring right above the ocean.",
    ],
  },
  {
    slug: "what-to-expect-on-your-first-tandem-flight",
    title: "What to Expect on Your First Tandem Flight",
    date: "2026-04-02",
    author: "Hike & Fly Asia Team",
    tag: "Tandem",
    excerpt:
      "No experience necessary — here's exactly what happens from check-in to landing on a tandem paragliding flight.",
    gradient: "from-magenta to-orange",
    content: [
      "A tandem flight is the easiest way to experience free flight, and most first-timers are surprised by how calm it feels once airborne.",
      "You'll start with a short briefing on the harness, launch run, and landing position, followed by a gentle uphill or winch-assisted launch with your pilot.",
      "Once airborne, the flight is smooth — most of the noise and effort is on the ground, not in the air. Expect 15–45 minutes depending on conditions and package.",
      "Landings are a simple few-step jog into a soft grass field. Cameras and GoPro footage are available on most packages if you want to relive it.",
    ],
  },
  {
    slug: "choosing-your-first-hike-and-fly-wing",
    title: "Choosing Your First Hike & Fly Wing",
    date: "2026-03-18",
    author: "Hike & Fly Asia Team",
    tag: "Gear",
    excerpt:
      "Weight, certification, and packing volume — a practical guide to buying your first lightweight wing.",
    gradient: "from-orange to-gold",
    content: [
      "Your first hike & fly wing is a balance of three things: certification (stick with EN-A or EN-B), pack weight, and your current flying hours.",
      "Don't chase the lightest wing on the market as your first purchase — a slightly heavier EN-B with forgiving handling will make you a better, safer pilot faster.",
      "Check total system weight (wing + harness + reserve), not just wing weight alone, when comparing options for long hiking days.",
      "Buying pre-loved is a great way to get into hike & fly gear — ask for line-check and porosity test records before buying.",
    ],
  },
  {
    slug: "p2-to-p3-what-changes",
    title: "P2 to P3: What Actually Changes",
    date: "2026-02-09",
    author: "Hike & Fly Asia Team",
    tag: "Courses",
    excerpt:
      "The jump from P2 to P3 is less about new tricks and more about airtime, judgment, and active flying.",
    gradient: "from-purple to-orange",
    content: [
      "Most new pilots expect P3 training to be about new maneuvers, but it's really about racking up airtime and building weather judgment.",
      "Active piloting — constantly feeling and adjusting for pitch and roll — becomes second nature during this stage.",
      "Thermalling technique, basic cross-country routing, and landing accuracy round out the P3 syllabus at Hike & Fly Asia.",
      "By the end of a P3 course, most pilots are ready to fly independently at established sites within their experience level.",
    ],
  },
];
