import GradientTile from "./GradientTile";
import Button from "./Button";
import Container from "./Container";
import type { Trip } from "@/data/trips";

export default function TripDetail({
  trip,
  bookingType,
}: {
  trip: Trip;
  bookingType: "hike-fly" | "tandem";
}) {
  return (
    <>
      <GradientTile gradient={trip.gradient} className="h-64 w-full sm:h-80" label={trip.difficulty} />
      <Container className="grid gap-10 py-12 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-magenta">
              {trip.location}, {trip.country}
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
              {trip.title}
            </h1>
          </div>
          <p className="text-lg text-navy/70">{trip.summary}</p>
          <div>
            <h2 className="mb-3 font-display text-xl font-bold text-navy">Trip highlights</h2>
            <ul className="flex flex-col gap-2">
              {trip.highlights.map((item) => (
                <li key={item} className="flex gap-3 text-navy/80">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="flex h-fit flex-col gap-4 rounded-2xl border border-navy/10 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-navy/60">Price from</span>
            <span className="text-2xl font-bold text-magenta">{trip.price}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-navy/70">
            <span>Duration</span>
            <span className="font-semibold text-navy">{trip.duration}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-navy/70">
            <span>Level</span>
            <span className="font-semibold text-navy">{trip.difficulty}</span>
          </div>
          <Button
            href={`/booking?type=${bookingType}&slug=${trip.slug}`}
            variant="secondary"
            className="mt-2 w-full"
          >
            Book this trip
          </Button>
        </aside>
      </Container>
    </>
  );
}
