
"use client";

import { useState } from "react";
import { useCart } from "@/components/shop/CartProvider";
import type { Product } from "@/types/product";

export default function AddToCartButton({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={product.stock < 1}
      className="mt-8 w-full bg-[#20251f] px-8 py-5 text-xs tracking-[0.2em] text-[#f2efe7] transition-colors hover:bg-[#b94b37] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {product.stock < 1
        ? "SOLD OUT"
        : added
          ? "ADDED TO BAG ✓"
          : "ADD TO BAG"}
    </button>
  );
}
