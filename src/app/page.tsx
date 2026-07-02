import Image from "next/image";
import Container from "@/components/Container";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import TripCard from "@/components/TripCard";
import CourseCard from "@/components/CourseCard";
import PostCard from "@/components/PostCard";
import { hikeAndFlyTrips, tandemTours } from "@/data/trips";
import { courses } from "@/data/courses";
import { posts } from "@/data/blog";

const pillars = [
  {
    href: "/hike-fly",
    title: "Hike & Fly",
    description: "Multi-day mountain trips combining trekking and vol-biv flying across Asia.",
    gradient: "from-purple to-magenta",
  },
  {
    href: "/tandem",
    title: "Tandem Flights",
    description: "No experience needed — fly with a certified tandem pilot on your first day.",
    gradient: "from-magenta to-orange",
  },
  {
    href: "/course",
    title: "Courses",
    description: "P1 to SIV — structured pilot training with IPPI-certified instructors.",
    gradient: "from-orange to-gold",
  },
  {
    href: "/gear",
    title: "Gear & Apparel",
    description: "New and pre-loved wings, harnesses, accessories, and branded apparel.",
    gradient: "from-purple to-orange",
  },
];

const stats = [
  { value: "12+", label: "Years flying in Asia" },
  { value: "3,000+", label: "Tandem flights flown" },
  { value: "500+", label: "Pilots certified" },
  { value: "6", label: "Countries covered" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="sunset-gradient absolute inset-x-0 top-0 -z-10 h-full opacity-10" />
        <Container className="flex flex-col items-center gap-10 py-20 text-center lg:flex-row lg:text-left">
          <div className="flex flex-1 flex-col items-center gap-6 lg:items-start">
            <span className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-magenta shadow-sm">
              Thailand &middot; Myanmar &middot; Vietnam &middot; Indonesia
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">
              Hike the mountain.
              <br />
              <span className="sunset-text-gradient">Fly the sunset.</span>
            </h1>
            <p className="max-w-lg text-lg text-navy/70">
              Tandem paragliding, hike &amp; fly expeditions, pilot courses, and quality gear —
              your complete paragliding platform across Asia.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button href="/tandem" variant="secondary">
                Book a Tandem Flight
              </Button>
              <Button href="/hike-fly" variant="ghost">
                Explore Hike &amp; Fly Trips
              </Button>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-white p-6 shadow-xl sm:h-96 sm:w-96">
              <Image
                src="/images/logo.jpg"
                alt="Hike & Fly Asia paraglider logo"
                width={360}
                height={360}
                className="h-full w-full rounded-full object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading
            eyebrow="What we do"
            title="Everything you need to fly in Asia"
            description="From your very first tandem flight to advanced hike & fly expeditions and gear to keep you flying."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <a
                key={pillar.href}
                href={pillar.href}
                className="group flex flex-col gap-4 rounded-2xl border border-navy/10 p-6 transition-shadow hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${pillar.gradient} text-white`}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                    <circle cx="12" cy="12" r="10" opacity="0.001" />
                    <path d="M3 13c2.5-4 6.5-7 9-7s6.5 3 9 7c-3-1.5-6.5-2.3-9-2.3S6 11.5 3 13z" />
                  </svg>
                </div>
                <h3 className="font-display text-lg font-bold text-navy group-hover:text-magenta">
                  {pillar.title}
                </h3>
                <p className="text-sm text-navy/70">{pillar.description}</p>
                <span className="text-sm font-semibold text-orange">Learn more &rarr;</span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white">
        <Container className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-display text-3xl font-extrabold sunset-text-gradient sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm text-white/70">{stat.label}</span>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured trips"
              title="Hike & Fly expeditions"
              description="Multi-day mountain adventures pairing trekking with cross-country flying."
            />
            <Button href="/hike-fly" variant="ghost">
              View all trips
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hikeAndFlyTrips.slice(0, 4).map((trip) => (
              <TripCard key={trip.slug} trip={trip} basePath="/hike-fly" />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="First time flying?"
              title="Tandem flights"
              description="Fly with a certified pilot — no experience or training required."
            />
            <Button href="/tandem" variant="ghost">
              View all tandem tours
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tandemTours.map((trip) => (
              <TripCard key={trip.slug} trip={trip} basePath="/tandem" />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Become a pilot"
              title="Paragliding courses"
              description="Structured, IPPI-certified training from your first flight to advanced safety."
            />
            <Button href="/course" variant="ghost">
              View all courses
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="From the blog"
              title="Stories, guides & tips"
              description="Site guides, gear advice, and course insights from our team."
            />
            <Button href="/blog" variant="ghost">
              View all posts
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-6 rounded-3xl sunset-gradient p-12 text-center text-white">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to fly with us?</h2>
          <p className="max-w-xl text-white/90">
            Whether it&apos;s your first tandem flight or your next hike &amp; fly expedition, our
            team in Chiang Mai is ready to help you plan it.
          </p>
          <Button href="/contact" variant="primary" className="bg-white text-navy hover:bg-white/90">
            Get in Touch
          </Button>
        </Container>
      </section>
    </>
  );
}
