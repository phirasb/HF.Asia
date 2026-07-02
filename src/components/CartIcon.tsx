"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartIcon({ onClick }: { onClick?: () => void }) {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      onClick={onClick}
      aria-label="View cart"
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-navy transition-colors hover:border-navy/40"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <path
          d="M3 4h2l2.4 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
      </svg>
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-magenta text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
