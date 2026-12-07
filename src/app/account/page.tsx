
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth, signOut } from "@/auth";
import { db } from "@/prisma/db";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const orders = await db.orm.public.Order
    .where({ userId: Number(session.user.id) })
    .all();

  const userName = session.user.name || "NOVA Customer";

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 py-16 text-[#20251f] md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 border-b border-[#20251f]/20 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#b94b37]">
              NOVA / MY ACCOUNT
            </p>

            <h1 className="mt-4 font-editorial text-5xl md:text-7xl">
              Welcome, {userName}.
            </h1>

            <p className="mt-3 text-sm text-[#20251f]/60">
              Manage your account and keep track of your orders.
            </p>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="border border-[#20251f]/30 px-6 py-3 text-xs uppercase tracking-widest transition hover:bg-[#20251f] hover:text-[#f2efe7]"
            >
              Sign out
            </button>
          </form>
        </div>

        <section className="grid gap-6 py-12 md:grid-cols-2">
          <div className="border border-[#20251f]/15 p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#b94b37]">
              Personal details
            </p>

            <h2 className="mt-5 font-editorial text-3xl">
              Your information
            </h2>

            <div className="mt-7 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#20251f]/50">
                  Full name
                </p>
                <p className="mt-2 text-sm">{userName}</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#20251f]/50">
                  Email address
                </p>
                <p className="mt-2 text-sm">
                  {session.user.email || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#20251f]/50">
                  Account type
                </p>
                <p className="mt-2 text-sm">
                  {session.user.role || "CUSTOMER"}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[#20251f]/15 p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-[#b94b37]">
              Your NOVA activity
            </p>

            <h2 className="mt-5 font-editorial text-3xl">
              Your account
            </h2>

            <div className="mt-7">
              <p className="text-5xl font-editorial">
                {orders.length.toString().padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm text-[#20251f]/60">
                Total orders
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/cart"
                className="bg-[#20251f] px-5 nova-dark-button py-3 text-xs uppercase tracking-widest text-[#f2efe7] transition hover:bg-[#b94b37]"
              >
                Shopping bag
              </Link>

              <Link
                href="/wishlist"
                className="border border-[#20251f]/30 px-5 py-3 text-xs uppercase tracking-widest transition hover:bg-[#d8e76a]"
              >
                Wishlist
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-[#20251f]/20 pt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#b94b37]">
                Order history
              </p>

              <h2 className="mt-3 font-editorial text-4xl">
                Your orders.
              </h2>
            </div>

            <Link
              href="/shop"
              className="hidden text-xs uppercase tracking-widest underline underline-offset-4 sm:block"
            >
              Continue shopping
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="mt-8 border border-[#20251f]/15 px-6 py-16 text-center">
              <h3 className="font-editorial text-3xl">
                Nothing here just yet.
              </h3>

              <p className="mt-3 text-sm text-[#20251f]/60">
                Your orders will appear here when you make your first purchase.
              </p>

              <Link
                href="/shop"
                className="mt-7 inline-block nova-dark-button bg-[#20251f] px-7 py-4 text-xs uppercase tracking-widest text-[#f2efe7] transition hover:bg-[#b94b37]"
              >
                Explore the collection
              </Link>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-4 border border-[#20251f]/15 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#20251f]/50">
                      Order number
                    </p>
                    <p className="mt-2 font-medium">
                      {order.orderNumber}
                    </p>
                    <p className="mt-2 text-xs text-[#20251f]/60">
                      {new Date(order.createdAt).toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#20251f]/50">
                      Total
                    </p>
                    <p className="mt-2 font-medium">
                      ₦{order.total.toLocaleString("en-NG")}
                    </p>
                  </div>

                  <span className="w-fit bg-[#d8e76a] px-4 py-2 text-xs uppercase tracking-widest">
                    {order.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
