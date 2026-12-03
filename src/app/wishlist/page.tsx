"use client";

import Link from "next/link";
import { useWishlist } from "@/components/shop/WishlistProvider";
import WishlistButton from "@/components/shop/WishlistButton";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

export default function WishlistPage() {
  const { items } = useWishlist();

  return (
    <main className="min-h-screen bg-[#F2EFE7] px-6 pb-24 pt-16 text-[#20251F] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#B94B37]">
        NOVA / YOUR SAVED PIECES
      </p>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="font-editorial text-7xl tracking-tight md:text-9xl">
            Wishlist<span className="text-[#B94B37]">.</span>
          </h1>

          <p className="mt-4 text-xs tracking-widest text-[#20251F]/50">
            {items.length} SAVED {items.length === 1 ? "PIECE" : "PIECES"}
          </p>
        </div>

        <Link
          href="/shop"
          className="border-b border-[#20251F]/50 pb-2 text-[10px] tracking-widest"
        >
          CONTINUE SHOPPING ↗
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-16 border-y border-[#20251F]/20 py-24 text-center">
          <p className="text-4xl">♡</p>

          <h2 className="font-editorial mt-6 text-5xl md:text-6xl">
            Nothing saved. Yet.
          </h2>

          <p className="mt-5 text-sm text-[#20251F]/60">
            Keep the pieces you love close. Save them here for later.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-block bg-[#20251F] px-10 py-5 text-[10px] tracking-[0.2em] text-[#F2EFE7] transition-colors hover:bg-[#B94B37]"
          >
            EXPLORE THE COLLECTION
          </Link>
        </div>
      ) : (
        <div className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-7 lg:grid-cols-4">
          {items.map((product) => (
            <article key={product.id} className="group min-w-0">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E5E1D7]">
                <Link href={`/shop/${product.slug}`}>
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs tracking-widest">
                      NOVA
                    </div>
                  )}
                </Link>

                <WishlistButton product={product} />
              </div>

              <Link href={`/shop/${product.slug}`}>
                <p className="mt-4 text-[9px] tracking-widest text-[#20251F]/50">
                  {product.category.name}
                </p>

                <div className="mt-2 flex items-start justify-between gap-2">
                  <h2 className="font-editorial text-xl md:text-2xl">
                    {product.name}
                  </h2>

                  <span className="pt-1 text-[10px]">
                    {formatPrice(product.price)}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}