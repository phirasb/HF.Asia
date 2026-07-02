import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/gear";

export const metadata: Metadata = {
  title: "Apparel",
  description: "Hike & Fly Asia branded apparel — tees, jackets, caps, and buffs.",
};

export default function ApparelPage() {
  const apparel = products.filter((p) => p.category === "Apparel");

  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Apparel"
          title="Wear the sunset"
          description="Everyday apparel featuring the Hike & Fly Asia sunset mark — built for launch mornings and everything after."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {apparel.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
