"use client";

import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { GearCategory, Product } from "@/data/gear";

export default function GearShop({
  products,
  categories,
}: {
  products: Product[];
  categories: GearCategory[];
}) {
  const [active, setActive] = useState<GearCategory | "All">("All");

  const filtered = useMemo(
    () => (active === "All" ? products : products.filter((p) => p.category === active)),
    [active, products]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              active === cat
                ? "sunset-gradient text-white"
                : "border border-navy/15 text-navy/70 hover:border-navy/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-navy/60">No items in this category yet.</p>
        )}
      </div>
    </div>
  );
}
