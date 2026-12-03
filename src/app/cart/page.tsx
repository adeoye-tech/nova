
"use client";

import Link from "next/link";
import { useCart } from "@/components/shop/CartProvider";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartCount } = useCart();

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-[#F2EFE7] px-6 pb-24 pt-16 text-[#20251F] md:px-12">
        <p className="text-[10px] tracking-[0.25em] text-[#B94B37]">
          NOVA / YOUR SELECTION
        </p>

        <h1 className="font-editorial mt-5 text-7xl tracking-tight md:text-9xl">
          Your bag<span className="text-[#B94B37]">.</span>
        </h1>

        <div className="mt-16 border-y border-[#20251F]/20 py-20 text-center">
          <p className="text-4xl">✳</p>

          <h2 className="font-editorial mt-6 text-5xl md:text-6xl">
            Your bag is waiting.
          </h2>

          <p className="mt-5 text-sm text-[#20251F]/60">
            Discover pieces that make a statement.
          </p>

          <Link
            href="/shop"
            className="mt-8 inline-block bg-[#20251F] px-10 py-5 text-[10px] tracking-[0.2em] text-[#F2EFE7] transition-colors hover:bg-[#B94B37]"
          >
            EXPLORE THE COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F2EFE7] px-6 pb-24 pt-16 text-[#20251F] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#B94B37]">
        NOVA / YOUR SELECTION
      </p>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="font-editorial text-7xl tracking-tight md:text-9xl">
            Your bag<span className="text-[#B94B37]">.</span>
          </h1>
          <p className="mt-4 text-xs tracking-widest text-[#20251F]/50">
            {cartCount} ITEMS SELECTED
          </p>
        </div>

        <Link
          href="/shop"
          className="border-b border-[#20251F]/50 pb-2 text-[10px] tracking-widest"
        >
          CONTINUE SHOPPING ↗
        </Link>
      </div>

      <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_360px]">
        {/* Cart items */}
        <section>
          <div className="border-b border-[#20251F]/20 pb-4 text-[10px] tracking-[0.2em]">
            YOUR ITEMS
          </div>

          <div className="divide-y divide-[#20251F]/15">
            {items.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex gap-4 py-7 sm:gap-7"
              >
                <Link
                  href={`/shop/${product.slug}`}
                  className="h-32 w-28 shrink-0 overflow-hidden bg-[#E5E1D7] sm:h-44 sm:w-36"
                >
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs">
                      NOVA
                    </div>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[9px] tracking-[0.15em] text-[#B94B37]">
                      {product.category.name}
                    </p>

                    <Link href={`/shop/${product.slug}`}>
                      <h2 className="font-editorial mt-2 text-2xl sm:text-3xl">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="mt-2 text-xs">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center border border-[#20251F]/20">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        disabled={quantity <= 1}
                        onClick={() =>
                          updateQuantity(product.id, quantity - 1)
                        }
                        className="px-3 py-2 text-sm disabled:opacity-30"
                      >
                        −
                      </button>

                      <span className="min-w-8 text-center text-xs">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        disabled={quantity >= product.stock}
                        onClick={() =>
                          updateQuantity(product.id, quantity + 1)
                        }
                        className="px-3 py-2 text-sm disabled:opacity-30"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="text-[9px] tracking-widest text-[#B94B37] hover:underline"
                    >
                      REMOVE
                    </button>
                  </div>
                </div>

                <p className="hidden text-sm sm:block">
                  {formatPrice(product.price * quantity)}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Order summary */}
        <aside className="h-fit bg-[#E9E5DB] p-7 md:p-8">
          <p className="text-[10px] tracking-[0.2em]">
            ORDER SUMMARY
          </p>

          <div className="mt-8 flex justify-between text-sm">
            <span>Subtotal ({cartCount} items)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="mt-5 flex justify-between border-t border-[#20251F]/15 pt-5 text-sm">
            <span>Delivery</span>
            <span className="text-[#20251F]/50">Calculated at checkout</span>
          </div>

          <div className="mt-6 flex justify-between border-t border-[#20251F]/20 pt-6">
            <span className="text-xs font-semibold tracking-widest">
              TOTAL
            </span>
            <span className="font-editorial text-2xl">
              {formatPrice(subtotal)}
            </span>
          </div>

          <button
            type="button"
            disabled
            className="mt-8 w-full cursor-not-allowed bg-[#20251F]/40 px-6 py-5 text-[10px] tracking-[0.2em] text-[#F2EFE7]"
          >
            CHECKOUT — COMING SOON
          </button>

          <p className="mt-4 text-center text-[10px] leading-5 text-[#20251F]/50">
            Delivery charges will be calculated when checkout is available.
          </p>

          <Link
            href="/shop"
            className="mt-6 block text-center text-[10px] tracking-widest underline underline-offset-4"
          >
            DISCOVER MORE PIECES
          </Link>
        </aside>
      </div>
    </main>
  );
}
