
import Link from "next/link";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#F2EFE7] px-6 pb-24 pt-36 text-[#20251F] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#B94B37]">
        NOVA / YOUR SELECTION
      </p>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-editorial text-7xl tracking-tight md:text-9xl">
          Your bag<span className="text-[#B94B37]">.</span>
        </h1>

        <Link
          href="/shop"
          className="border-b border-[#20251F]/50 pb-2 text-[10px] tracking-widest"
        >
          CONTINUE SHOPPING ↗
        </Link>
      </div>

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

