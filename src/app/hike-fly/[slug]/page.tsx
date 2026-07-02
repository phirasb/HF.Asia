import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TripDetail from "@/components/TripDetail";
import { hikeAndFlyTrips } from "@/data/trips";

export function generateStaticParams() {
  return hikeAndFlyTrips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = hikeAndFlyTrips.find((t) => t.slug === slug);
  return { title: trip ? trip.title : "Hike & Fly Trip" };
}

export default async function HikeFlyTripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = hikeAndFlyTrips.find((t) => t.slug === slug);
  if (!trip) notFound();
  return <TripDetail trip={trip} bookingType="hike-fly" />;
}
