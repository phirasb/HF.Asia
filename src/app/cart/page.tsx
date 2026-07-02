"use client";

import Container from "@/components/Container";
import GradientTile from "@/components/GradientTile";
import Button from "@/components/Button";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Your cart is empty</h1>
        <p className="text-navy/70">Browse our gear and apparel to find your next setup.</p>
        <div className="flex gap-4">
          <Button href="/gear" variant="secondary">
            Shop Gear
          </Button>
          <Button href="/apparel" variant="ghost">
            Shop Apparel
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <h1 className="font-display text-3xl font-bold text-navy">Your Cart</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-2">
          {items.map((item) => (
            <div key={item.slug} className="flex gap-4 rounded-2xl border border-navy/10 p-4">
              <GradientTile gradient={item.gradient} className="h-24 w-24 shrink-0 rounded-xl" />
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-navy">{item.name}</h3>
                    <span className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                      {item.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="text-xs font-semibold text-navy/50 hover:text-magenta"
                  >
                    Remove
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.qty - 1)}
                      disabled={item.qty <= 1}
                      className="h-7 w-7 rounded-full border border-navy/15 text-sm font-semibold disabled:opacity-30"
                    >
                      &minus;
                    </button>
                    <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.qty + 1)}
                      disabled={item.qty >= item.maxQty}
                      className="h-7 w-7 rounded-full border border-navy/15 text-sm font-semibold disabled:opacity-30"
                    >
                      +
                    </button>
                    {item.maxQty === 1 && (
                      <span className="text-xs text-navy/40">One-of-a-kind item</span>
                    )}
                  </div>
                  <span className="font-semibold text-magenta">
                    {formatCurrency(item.price * item.qty)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="flex h-fit flex-col gap-4 rounded-2xl border border-navy/10 p-6 shadow-sm">
          <div className="flex items-center justify-between text-sm text-navy/70">
            <span>Subtotal</span>
            <span className="font-semibold text-navy">{formatCurrency(subtotal)}</span>
          </div>
          <p className="text-xs text-navy/50">Shipping and taxes calculated at checkout.</p>
          <Button href="/checkout" variant="secondary" className="w-full">
            Proceed to Checkout
          </Button>
        </aside>
      </div>
    </Container>
  );
}
