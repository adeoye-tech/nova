
import Link from "next/link";

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-[#F2EFE7] px-6 pb-24 pt-36 text-[#20251F] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#B94B37]">
        NOVA / SAVED PIECES
      </p>

      <h1 className="font-editorial mt-5 text-7xl md:text-9xl">
        Your wishlist<span className="text-[#B94B37]">.</span>
      </h1>

      <div className="mt-16 border-y border-[#20251F]/20 py-20 text-center">
        <h2 className="font-editorial text-5xl">
          Keep what you love close.
        </h2>

        <p className="mt-5 text-sm text-[#20251F]/60">
          Your favourite pieces will live here.
        </p>

        <Link
          href="/shop"
          className="mt-8 inline-block bg-[#20251F] px-10 py-5 text-[10px] tracking-widest text-[#F2EFE7] hover:bg-[#B94B37]"
        >
          DISCOVER NOVA
        </Link>
      </div>
    </main>
  );
}
