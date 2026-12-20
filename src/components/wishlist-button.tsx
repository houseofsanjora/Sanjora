"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/catalog";

export function WishlistButton({ product }: { product: Product }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("sanjora-wishlist") || "[]") as Product[];
    setSaved(list.some((item) => item.slug === product.slug));
  }, [product.slug]);

  function toggle() {
    const list = JSON.parse(localStorage.getItem("sanjora-wishlist") || "[]") as Product[];
    const next = saved
      ? list.filter((item) => item.slug !== product.slug)
      : [...list, product];

    localStorage.setItem("sanjora-wishlist", JSON.stringify(next));
    setSaved(!saved);
    window.dispatchEvent(new Event("sanjora-wishlist-change"));
  }

  return (
    <button
      type="button"
      className={"wish-button " + (saved ? "is-saved" : "")}
      aria-label={saved ? "Remove " + product.name + " from wishlist" : "Add " + product.name + " to wishlist"}
      aria-pressed={saved}
      onClick={toggle}
    >
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
