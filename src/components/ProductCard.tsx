import GradientTile from "./GradientTile";
import type { Product } from "@/data/gear";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <GradientTile gradient={product.gradient} className="h-40 w-full" label={product.category} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-base font-bold text-navy">{product.name}</h3>
        {product.condition && (
          <span className="text-xs font-semibold text-orange">{product.condition}</span>
        )}
        <p className="flex-1 text-sm text-navy/70">{product.summary}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-magenta">{product.price}</span>
          <span className="rounded-full border border-navy/15 px-3 py-1 text-xs font-semibold text-navy">
            Enquire
          </span>
        </div>
      </div>
    </div>
  );
}
