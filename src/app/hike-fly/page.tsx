import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import TripCard from "@/components/TripCard";
import Button from "@/components/Button";
import { hikeAndFlyTrips } from "@/data/trips";

export const metadata: Metadata = {
  title: "Hike & Fly Trips",
  description:
    "Multi-day hike & fly expeditions across Thailand, Myanmar, Vietnam, and Indonesia.",
};

export default function HikeFlyPage() {
  return (
    <>
      <section className="bg-cream py-16">
        <Container className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Hike & Fly"
            title="Trek the mountain, fly the descent"
            description="Our hike & fly trips pair guided mountain trekking with cross-country flying, from easy two-day intros to multi-day vol-biv traverses. All trips include a certified guide, safety briefing, and support vehicle."
          />
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-navy/70">
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">P2+ minimum for most trips</span>
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">Small groups, max 6 pilots</span>
            <span className="rounded-full bg-white px-4 py-2 shadow-sm">Lightweight gear rental available</span>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hikeAndFlyTrips.map((trip) => (
              <TripCard key={trip.slug} trip={trip} basePath="/hike-fly" />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20">
        <Container className="flex flex-col items-center gap-4 rounded-3xl bg-navy p-12 text-center text-white">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Not sure which trip fits you?</h2>
          <p className="max-w-xl text-white/80">
            Tell us your experience level and travel dates and we&apos;ll recommend the right hike &amp; fly trip for you.
          </p>
          <Button href="/contact" variant="secondary">
            Ask us a question
          </Button>
        </Container>
      </section>
    </>
  );
}
