"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { parsePrice } from "@/lib/currency";
import type { Product } from "@/data/gear";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const maxQty = product.category === "Pre-Loved" ? 1 : 10;

  function handleAdd() {
    addItem({
      slug: product.slug,
      name: product.name,
      price: parsePrice(product.price),
      category: product.category,
      gradient: product.gradient,
      maxQty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
        added
          ? "bg-navy text-white"
          : "border border-navy/15 text-navy hover:border-navy/40"
      }`}
    >
      {added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}
