import Link from "next/link";
import GradientTile from "./GradientTile";
import type { Trip } from "@/data/trips";

export default function TripCard({ trip, basePath }: { trip: Trip; basePath: string }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <GradientTile gradient={trip.gradient} className="h-44 w-full" label={trip.difficulty} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-navy/50">
          <span>
            {trip.location}, {trip.country}
          </span>
          <span>{trip.duration}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-navy">{trip.title}</h3>
        <p className="flex-1 text-sm text-navy/70">{trip.summary}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-magenta">{trip.price}</span>
          <Link
            href={`${basePath}/${trip.slug}`}
            className="text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4 group-hover:text-magenta"
          >
            View trip
          </Link>
        </div>
      </div>
    </div>
  );
}
