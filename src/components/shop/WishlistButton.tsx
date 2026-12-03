"use client";

import type { Product } from "@/types/product";
import { useWishlist } from "@/components/shop/WishlistProvider";

export default function WishlistButton({
  product,
}: {
  product: Product;
}) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const saved = isWishlisted(product.id);

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
      onClick={() => toggleWishlist(product)}
      className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
        saved
          ? "bg-[#d8e76a] text-[#20251f]"
          : "bg-[#f2efe7] text-[#20251f] hover:bg-[#d8e76a]"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-5 w-5"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      </svg>
    </button>
  );
}