
import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F2EFE7] px-6 py-20 text-[#20251F]">
      <div className="w-full max-w-2xl text-center">
        <p className="text-[10px] tracking-[0.3em] text-[#B94B37]">
          NOVA / ORDER CONFIRMATION
        </p>

        <div className="mx-auto mt-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#20251F]/20">
          <span className="font-editorial text-3xl">N.</span>
        </div>

        <h1 className="mt-8 font-editorial text-6xl tracking-tight md:text-8xl">
          Thank you<span className="text-[#B94B37]">.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#20251F]/65">
          Your next NOVA moment is almost here. Your order confirmation,
          delivery information and purchase details will appear on this
          page once checkout is fully connected.
        </p>

        <div className="mt-12 border-y border-[#20251F]/20 py-8">
          <p className="text-[10px] tracking-[0.2em] text-[#B94B37]">
            WHAT COMES NEXT
          </p>

          <p className="mt-4 font-editorial text-2xl">
            Your order details will live here.
          </p>

          <p className="mt-3 text-xs leading-6 text-[#20251F]/55">
            Order number, payment status and delivery updates will be
            available here after a successful purchase.
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/shop"
            className="nova-dark-button px-8 py-5 text-[10px] tracking-[0.2em]"
          >
            CONTINUE SHOPPING
          </Link>

          <Link
            href="/account"
            className="border border-[#20251F]/30 px-8 py-5 text-[10px] tracking-[0.2em] transition hover:bg-[#D8E76A]"
          >
            MY ACCOUNT
          </Link>
        </div>
      </div>
    </main>
  );
}
