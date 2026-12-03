
import { notFound } from "next/navigation";
import { db } from "@/prisma/db";
import AddToCartButton from "@/components/shop/AddToCartButton";
import WishlistButton from "@/components/shop/WishlistButton";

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

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 pb-24 pt-32 text-[#20251f] md:px-12">
      <p className="text-[10px] tracking-[0.2em] text-[#b94b37]">
        NOVA / {product.category.name.toUpperCase()} / PRODUCT DETAILS
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-20">
        {/* Product image */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e5da]">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <span className="font-editorial text-7xl tracking-[-0.08em]">
                NOVA<span className="text-[#b94b37]">.</span>
              </span>
              <span className="mt-3 text-[9px] tracking-[0.3em] text-[#20251f]/40">
                FASHION WORLD
              </span>
            </div>
          )}

          <WishlistButton product={product} />

          {product.featured && (
            <span className="absolute left-5 top-5 bg-[#d8e76a] px-4 py-2 text-[9px] font-bold tracking-[0.15em] text-[#20251f]">
              FEATURED PIECE
            </span>
          )}
        </div>

        {/* Product information */}
        <div className="flex flex-col justify-center py-6">
          <p className="text-[10px] tracking-[0.25em] text-[#b94b37]">
            {product.category.name.toUpperCase()}
          </p>

          <h1 className="font-editorial mt-5 text-6xl leading-[0.95] tracking-[-0.04em] md:text-8xl">
            {product.name}
            <span className="text-[#b94b37]">.</span>
          </h1>

          <p className="mt-8 text-2xl font-medium">
            {formattedPrice}
          </p>

          {product.compareAtPrice &&
            product.compareAtPrice > product.price && (
              <p className="mt-2 text-sm text-[#20251f]/40 line-through">
                {new Intl.NumberFormat("en-NG", {
                  style: "currency",
                  currency: "NGN",
                  maximumFractionDigits: 0,
                }).format(product.compareAtPrice)}
              </p>
            )}

          <div className="my-8 h-px bg-[#20251f]/15" />

          <p className="max-w-lg text-sm leading-8 text-[#20251f]/70">
            {product.description ||
              "Discover this considered piece from the NOVA collection. Designed to complement your everyday expression."}
          </p>

          <div className="mt-10 flex items-center justify-between border-y border-[#20251f]/15 py-5">
            <span className="text-[10px] tracking-[0.2em]">
              AVAILABILITY
            </span>

            <span
              className={`text-[10px] tracking-[0.15em] ${
                product.stock > 0
                  ? "text-[#20251f]"
                  : "text-[#b94b37]"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} AVAILABLE`
                : "OUT OF STOCK"}
            </span>
          </div>

          <AddToCartButton product={product} />

          <p className="mt-5 text-center text-[9px] tracking-[0.15em] text-[#20251f]/45">
            CONSIDERED DESIGN. EVERYDAY EXPRESSION.
          </p>
        </div>
      </div>
    </main>
  );
}
