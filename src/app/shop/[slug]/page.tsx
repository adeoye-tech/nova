
import { notFound } from "next/navigation";
import { db } from "@/prisma/db";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await db.orm.public.Product
    .include("category")
    .whereUnique({ slug })
    .first();

  if (!product || product.status !== "ACTIVE") {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 pb-24 pt-32 text-[#20251f] md:px-12">
      <p className="text-[10px] tracking-[0.2em] text-[#b94b37]">
        NOVA / {product.category.name.toUpperCase()}
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-2">
        <div className="aspect-[4/5] overflow-hidden bg-[#e4dfd3]">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-editorial text-5xl">
              NOVA.
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-widest text-[#b94b37]">
            {product.category.name}
          </p>

          <h1 className="font-editorial mt-5 text-6xl leading-tight md:text-8xl">
            {product.name}
          </h1>

          <p className="mt-6 text-2xl">
            {new Intl.NumberFormat("en-NG", {
              style: "currency",
              currency: "NGN",
              maximumFractionDigits: 0,
            }).format(product.price)}
          </p>

          <p className="mt-8 max-w-lg text-sm leading-8 text-[#20251f]/70">
            {product.description || "Discover this piece from the NOVA collection."}
          </p>

          <p className="mt-8 text-xs tracking-widest">
            {product.stock > 0
              ? `${product.stock} AVAILABLE`
              : "OUT OF STOCK"}
          </p>

          <button
            type="button"
            disabled={product.stock < 1}
            className="mt-8 w-full bg-[#20251f] px-8 py-5 text-xs tracking-[0.2em] text-[#f2efe7] transition-colors hover:bg-[#b94b37] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {product.stock > 0 ? "ADD TO BAG" : "SOLD OUT"}
          </button>
        </div>
      </div>
    </main>
  );
}
