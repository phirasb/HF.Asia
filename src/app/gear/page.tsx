import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import GearShop from "@/components/GearShop";
import { products, gearCategories } from "@/data/gear";

export const metadata: Metadata = {
  title: "Paragliding Gear",
  description: "New and pre-loved paragliding wings, harnesses, and accessories.",
};

export default function GearPage() {
  const gearOnly = products.filter((p) => p.category !== "Apparel");

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Gear"
          title="New gear, pre-loved wings & accessories"
          description="Every wing and harness is inspected before listing. Pre-loved gear includes condition notes and service history — ask us for full documentation."
        />
        <div className="mt-10">
          <GearShop products={gearOnly} categories={gearCategories} />
        </div>
      </Container>
    </section>
  );
}
