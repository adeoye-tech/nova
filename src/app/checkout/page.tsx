
"use client";

import Link from "next/link";
import { useCart } from "@/components/shop/CartProvider";

export default function CheckoutPage() {
  const { items } = useCart();

  const subtotal = items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 py-16 text-[#20251f] md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <Link
            href="/cart"
            className="text-xs uppercase tracking-widest text-[#20251f]/60 hover:text-[#b94b37]"
          >
            ← Back to bag
          </Link>

          <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#b94b37]">
            NOVA / CHECKOUT
          </p>

          <h1 className="mt-4 font-editorial text-5xl md:text-7xl">
            Almost yours.
          </h1>

          <p className="mt-4 text-sm text-[#20251f]/60">
            Complete your details to prepare your order.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="border border-[#20251f]/15 px-6 py-20 text-center">
            <h2 className="font-editorial text-3xl">
              Your bag is empty.
            </h2>

            <Link
              href="/shop"
              className="mt-7 inline-block bg-[#20251f] px-7 py-4 text-xs uppercase tracking-widest text-[#f2efe7]"
            >
              Explore the collection
            </Link>
          </div>
        ) : (
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
            <section>
              <form className="space-y-12">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#b94b37]">
                    01 / Contact
                  </p>

                  <h2 className="mt-3 font-editorial text-3xl">
                    Your details
                  </h2>

                  <div className="mt-7 grid gap-6 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Full name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Enter your full name"
                        className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Phone number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+234"
                        className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#b94b37]">
                    02 / Delivery
                  </p>

                  <h2 className="mt-3 font-editorial text-3xl">
                    Where should we send it?
                  </h2>

                  <div className="mt-7 space-y-6">
                    <div>
                      <label className="mb-2 block text-xs uppercase tracking-widest">
                        Delivery address
                      </label>
                      <input
                        type="text"
                        name="address"
                        required
                        placeholder="Street address"
                        className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                      />
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-widest">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          required
                          placeholder="Your city"
                          className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-xs uppercase tracking-widest">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          required
                          placeholder="Your state"
                          className="w-full border-b border-[#20251f]/30 bg-transparent py-4 text-sm outline-none focus:border-[#b94b37]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed bg-[#20251f]/50 px-8 py-5 text-xs uppercase tracking-[0.2em] text-[#f2efe7]"
                >
                  Payment integration coming soon
                </button>

                <p className="text-center text-xs text-[#20251f]/50">
                  Your order will not be placed until payment is connected.
                </p>
              </form>
            </section>

            <aside className="h-fit bg-[#20251f] p-7 text-[#f2efe7] md:p-9">
              <p className="text-xs uppercase tracking-[0.25em] text-[#d8e76a]">
                Your selection
              </p>

              <h2 className="mt-3 font-editorial text-3xl">
                Order summary
              </h2>

              <div className="mt-8 space-y-6">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 border-b border-[#f2efe7]/15 pb-6"
                  >
                    <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#f2efe7]/10">
                      {item.product.imageUrl && (
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="font-editorial text-xl">
                          {item.product.name}
                        </h3>

                        <p className="mt-1 text-xs text-[#f2efe7]/50">
                          {item.product.category.name}
                        </p>
                      </div>

                      <p className="text-xs">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm">
                      ₦{(
                        item.product.price * item.quantity
                      ).toLocaleString("en-NG")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#f2efe7]/60">Subtotal</span>
                  <span>₦{subtotal.toLocaleString("en-NG")}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#f2efe7]/60">Delivery</span>
                  <span className="text-xs">Calculated later</span>
                </div>

                <div className="flex justify-between border-t border-[#f2efe7]/20 pt-5 text-lg">
                  <span>Total</span>
                  <span className="font-editorial text-2xl">
                    ₦{subtotal.toLocaleString("en-NG")}+
                  </span>
                </div>
              </div>

              <p className="mt-6 text-xs leading-6 text-[#f2efe7]/50">
                Delivery charges will be confirmed before payment.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
