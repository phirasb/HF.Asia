"use client";

import { createContext, ReactNode, useContext, useMemo, useSyncExternalStore } from "react";

export type CartItem = {
  slug: string;
  name: string;
  price: number;
  category: string;
  gradient: string;
  maxQty: number;
  qty: number;
};

type AddInput = Omit<CartItem, "qty">;

const STORAGE_KEY = "hfa-cart";
const listeners = new Set<() => void>();

function loadFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

let cartItems: CartItem[] = loadFromStorage();

function persist() {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return cartItems;
}

function getServerSnapshot(): CartItem[] {
  return [];
}

function addItemToStore(input: AddInput, qty = 1) {
  const existing = cartItems.find((i) => i.slug === input.slug);
  cartItems = existing
    ? cartItems.map((i) =>
        i.slug === input.slug ? { ...i, qty: Math.min(i.qty + qty, i.maxQty) } : i
      )
    : [...cartItems, { ...input, qty: Math.min(qty, input.maxQty) }];
  persist();
  emit();
}

function removeItemFromStore(slug: string) {
  cartItems = cartItems.filter((i) => i.slug !== slug);
  persist();
  emit();
}

function updateQtyInStore(slug: string, qty: number) {
  cartItems = cartItems.map((i) =>
    i.slug === slug ? { ...i, qty: Math.max(1, Math.min(qty, i.maxQty)) } : i
  );
  persist();
  emit();
}

function clearStore() {
  cartItems = [];
  persist();
  emit();
}

type CartContextValue = {
  items: CartItem[];
  addItem: (input: AddInput, qty?: number) => void;
  removeItem: (slug: string) => void;
  updateQty: (slug: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const { count, subtotal } = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc.count += item.qty;
          acc.subtotal += item.qty * item.price;
          return acc;
        },
        { count: 0, subtotal: 0 }
      ),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addItem: addItemToStore,
      removeItem: removeItemFromStore,
      updateQty: updateQtyInStore,
      clear: clearStore,
      count,
      subtotal,
    }),
    [items, count, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
