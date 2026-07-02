"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const shipping = items.length > 0 ? 15 : 0;
  const total = subtotal + shipping;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          address: form.get("address"),
          city: form.get("city"),
          country: form.get("country"),
          subtotal,
          shipping,
          total,
          items: items.map((item) => ({
            slug: item.slug,
            name: item.name,
            category: item.category,
            price: item.price,
            qty: item.qty,
          })),
        }),
      });

      if (!res.ok) throw new Error("Could not place your order. Please try again.");

      const data = (await res.json()) as { orderNumber: string; redirectUrl: string };
      clear();
      window.location.href = data.redirectUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Your cart is empty</h1>
        <Link href="/gear" className="text-sm font-semibold text-magenta">
          Shop gear &rarr;
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <h1 className="font-display text-3xl font-bold text-navy">Checkout</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-sm font-semibold text-navy">
                Full name
              </label>
              <input
                id="name"
                name="name"
                required
                className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-semibold text-navy">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="address" className="text-sm font-semibold text-navy">
              Shipping address
            </label>
            <input
              id="address"
              name="address"
              required
              className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="city" className="text-sm font-semibold text-navy">
                City
              </label>
              <input
                id="city"
                name="city"
                required
                className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="country" className="text-sm font-semibold text-navy">
                Country
              </label>
              <input
                id="country"
                name="country"
                required
                className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone" className="text-sm font-semibold text-navy">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="rounded-xl border border-navy/15 px-4 py-2.5 text-sm outline-none focus:border-magenta"
              />
            </div>
          </div>

          {error && <p className="text-sm font-semibold text-red-600">{error}</p>}

          <p className="text-xs text-navy/50">
            Orders are recorded immediately. If online payment is enabled you&apos;ll be taken to
            our secure payment page next; otherwise our team will follow up to arrange payment and
            shipping.
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="sunset-gradient mt-2 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? "Placing order…" : "Place Order"}
          </button>
        </form>

        <aside className="flex h-fit flex-col gap-3 rounded-2xl border border-navy/10 p-6 shadow-sm">
          <h3 className="font-display font-bold text-navy">Order summary</h3>
          <div className="flex flex-col gap-2 border-b border-navy/10 pb-3">
            {items.map((item) => (
              <div key={item.slug} className="flex justify-between text-sm text-navy/80">
                <span>
                  {item.name} &times; {item.qty}
                </span>
                <span className="font-semibold text-navy">
                  {formatCurrency(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-navy/70">
            <span>Subtotal</span>
            <span className="font-semibold text-navy">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-navy/70">
            <span>Shipping</span>
            <span className="font-semibold text-navy">{formatCurrency(shipping)}</span>
          </div>
          <div className="flex justify-between border-t border-navy/10 pt-3 text-base">
            <span className="font-semibold text-navy">Total</span>
            <span className="font-bold text-magenta">{formatCurrency(total)}</span>
          </div>
        </aside>
      </div>
    </Container>
  );
}
