"use client";

/**
 * ADDED: HARNESS stand-ins, NOT from the docs. The Components and surfaces pages use app pieces
 * they never define (`Product`, `ProductRow`, `Cart`, a `ProductCard` for the `bind` example,
 * `Airport`, `Arrow`). Each is the smallest thing that lets the published snippet run; every use
 * site imports it from here, so doc code and harness code are told apart by the import.
 */

import { useState } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Trail Runner", price: 120 },
  { id: "p2", name: "City Sneaker", price: 85 },
  { id: "p3", name: "Track Spike", price: 140 },
];

/** `ProductRow`, the fallback of the Surfaces page's target. */
export function ProductRow({ products }: { products: Product[] }) {
  return (
    <div data-testid="product-row-fallback" className="grid grid-cols-3 gap-3">
      {products.map((p) => (
        <div key={p.id} className="rounded-lg border border-slate-200 p-3 text-sm">
          <p className="font-medium">{p.name}</p>
          <p className="text-slate-500">${p.price}</p>
          <p className="text-xs text-slate-400">(the app&apos;s own row: fallback)</p>
        </div>
      ))}
    </div>
  );
}

/** `Cart`, used by State and actions. */
export interface Cart {
  items: { productId: string; quantity: number }[];
  addItem: (productId: string, quantity: number) => void;
}

export function useCart(): Cart {
  const [items, setItems] = useState<Cart["items"]>([]);
  return {
    items,
    addItem: (productId, quantity) =>
      setItems((prev) => {
        const hit = prev.find((i) => i.productId === productId);
        return hit
          ? prev.map((i) => (i.productId === productId ? { ...i, quantity: i.quantity + quantity } : i))
          : [...prev, { productId, quantity }];
      }),
  };
}

/** Shows the cart, so a click on a generated "Add to cart" button can be seen. */
export function CartReadout({ cart }: { cart: Cart }) {
  return (
    <pre data-testid="cart-readout" className="whitespace-pre-wrap rounded bg-slate-50 p-2 text-xs text-slate-600">
      cart: {JSON.stringify(cart.items)}
    </pre>
  );
}

/** `Airport` and `Arrow`, the renderers of the From A2UI page's catalog. */
export function Airport({ code, city }: { code: string; city: string }) {
  return (
    <div className="inline-block rounded border px-3 py-2 text-center">
      <p className="text-lg font-bold">{code}</p>
      <p className="text-xs text-slate-500">{city}</p>
    </div>
  );
}

export function Arrow() {
  return <span className="px-2 text-xl">→</span>;
}
