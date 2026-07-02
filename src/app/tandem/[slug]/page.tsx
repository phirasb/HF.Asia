import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TripDetail from "@/components/TripDetail";
import { tandemTours } from "@/data/trips";

export function generateStaticParams() {
  return tandemTours.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = tandemTours.find((t) => t.slug === slug);
  return { title: trip ? trip.title : "Tandem Flight" };
}

export default async function TandemTripPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = tandemTours.find((t) => t.slug === slug);
  if (!trip) notFound();
  return <TripDetail trip={trip} bookingType="tandem" />;
}
