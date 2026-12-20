"use client";

import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/catalog";

export function AddToCart({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  function addItem() {
    const old = JSON.parse(localStorage.getItem("sanjora-cart") || "[]");
    const found = old.find((item: { slug: string }) => item.slug === product.slug);

    if (found) found.quantity += 1;
    else old.push({ ...product, quantity: 1 });

    localStorage.setItem("sanjora-cart", JSON.stringify(old));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      type="button"
      className={"button button-dark add-cart" + (added ? " is-added" : "")}
      onClick={addItem}
      aria-live="polite"
    >
      {added ? <><Check size={17} /> Added to bag</> : <>Add to bag <ShoppingBag size={17} /></>}
    </button>
  );
}
