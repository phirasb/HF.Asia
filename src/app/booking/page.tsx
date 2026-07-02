import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import BookingForm, { type BookableOption } from "@/components/BookingForm";
import { hikeAndFlyTrips, tandemTours } from "@/data/trips";
import { courses } from "@/data/courses";

export const metadata: Metadata = {
  title: "Book Now",
  description: "Request a booking for a tandem flight, hike & fly trip, or paragliding course.",
};

function buildOptions(): BookableOption[] {
  return [
    ...hikeAndFlyTrips.map((t) => ({
      type: "hike-fly" as const,
      slug: t.slug,
      title: t.title,
      meta: `${t.location}, ${t.country} · ${t.duration}`,
      price: t.price,
    })),
    ...tandemTours.map((t) => ({
      type: "tandem" as const,
      slug: t.slug,
      title: t.title,
      meta: `${t.location}, ${t.country} · ${t.duration}`,
      price: t.price,
    })),
    ...courses.map((c) => ({
      type: "course" as const,
      slug: c.slug,
      title: c.title,
      meta: `${c.level} · ${c.duration}`,
      price: c.price,
    })),
  ];
}

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; slug?: string }>;
}) {
  const { type, slug } = await searchParams;
  const options = buildOptions();
  const preselected = options.find((o) => o.type === type && o.slug === slug) ?? null;

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Booking"
          title="Request a booking"
          description="Tell us your dates and group size — our team will confirm availability and next steps before any payment is taken."
        />
        <div className="mt-10">
          <BookingForm options={options} preselected={preselected} />
        </div>
      </Container>
    </section>
  );
}
