import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import TripCard from "@/components/TripCard";
import Button from "@/components/Button";
import { tandemTours } from "@/data/trips";

export const metadata: Metadata = {
  title: "Tandem Paragliding",
  description: "Fly tandem with a certified pilot — no experience necessary.",
};

const faqs = [
  {
    q: "Do I need any experience?",
    a: "No. Tandem flights require zero paragliding experience — you fly alongside a certified tandem pilot who handles launch, flying, and landing.",
  },
  {
    q: "Is there a weight or age limit?",
    a: "Most flights suit passengers between 15–95 kg and ages 8+. Let us know your details when booking and we'll confirm.",
  },
  {
    q: "What should I wear?",
    a: "Closed-toe shoes and layered clothing — it's noticeably cooler at altitude and at launch sites.",
  },
  {
    q: "What if the weather is bad?",
    a: "Pilot safety calls are final. We'll reschedule your flight at no extra cost if conditions aren't suitable.",
  },
];

export default function TandemPage() {
  return (
    <>
      <section className="bg-cream py-16">
        <Container>
          <SectionHeading
            eyebrow="Tandem Flights"
            title="Your first flight, made simple"
            description="Strap in with a certified tandem pilot and experience free flight with zero training required — perfect for first-timers, couples, and families."
          />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tandemTours.map((trip) => (
              <TripCard key={trip.slug} trip={trip} basePath="/tandem" />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <SectionHeading eyebrow="FAQ" title="Good to know before you book" />
          <div className="flex flex-col gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-navy/10 bg-white p-5">
                <h3 className="font-display font-bold text-navy">{faq.q}</h3>
                <p className="mt-1 text-sm text-navy/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-4 rounded-3xl sunset-gradient p-12 text-center text-white">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">Ready to book your flight?</h2>
          <Button href="/contact" variant="primary" className="bg-white text-navy hover:bg-white/90">
            Book Now
          </Button>
        </Container>
      </section>
    </>
  );
}
