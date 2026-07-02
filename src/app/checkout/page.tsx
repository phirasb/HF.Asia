"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { useCart } from "@/context/CartContext";
import { formatCurrency } from "@/lib/currency";

function generateOrderId() {
  return `HFA-${Math.floor(100000 + Math.random() * 900000)}`;
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [orderId, setOrderId] = useState<string | null>(null);
  const shipping = items.length > 0 ? 15 : 0;
  const total = subtotal + shipping;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setOrderId(generateOrderId());
    clear();
  }

  if (orderId) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Thank you for your order!</h1>
        <p className="max-w-md text-navy/70">
          Your order reference is <span className="font-semibold text-magenta">{orderId}</span>.
          Our team will email you shortly to confirm payment and shipping — no charge has been
          made yet.
        </p>
        <Link href="/gear" className="text-sm font-semibold text-magenta">
          Continue shopping &rarr;
        </Link>
      </Container>
    );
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

          <p className="text-xs text-navy/50">
            No online payment is processed yet — placing an order sends a request to our team, who
            will follow up to arrange payment and shipping.
          </p>

          <button
            type="submit"
            className="sunset-gradient mt-2 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
          >
            Place Order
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
