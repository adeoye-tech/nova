import Link from "next/link";
import type { Product } from "@/types/product";
import WishlistButton from "@/components/shop/WishlistButton";

type ProductCollectionProps = {
  products: Product[];
  showViewAll?: boolean;
};

export default function ProductCollection({
  products,
  showViewAll = false,
}: ProductCollectionProps) {
  return (
    <section
      id="collection"
      className="bg-[#20251f] px-6 py-20 text-[#f2efe7] md:px-12 md:py-28"
    >
      <div className="mb-12">
        <p className="text-[10px] tracking-[0.2em] text-[#d8e76a]">
          CURATED FOR YOU / 001
        </p>

        <h2 className="font-editorial mt-3 text-6xl tracking-[-0.04em] md:text-8xl">
          The NOVA edit<span className="text-[#d8e76a]">.</span>
        </h2>
      </div>

      {products.length === 0 ? (
        <p className="py-16 text-center text-sm text-white/60">
          Our collection is being prepared. Check back soon.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <article key={product.id} className="group min-w-0">
              <div className="relative">
                <Link href={`/shop/${product.slug}`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#343b32]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs tracking-widest text-white/40">
                        NOVA
                      </div>
                    )}

                    {product.featured && (
                      <span className="absolute left-2 top-2 bg-[#d8e76a] px-2 py-1 text-[8px] font-bold tracking-wider text-[#20251f] md:left-3 md:top-3">
                        FEATURED
                      </span>
                    )}
                  </div>
                </Link>

                <WishlistButton product={product} />
              </div>

              <Link href={`/shop/${product.slug}`}>
                <div className="flex flex-col gap-2 pt-4">
                  <p className="text-[8px] tracking-[0.15em] text-white/50 md:text-[9px]">
                    {product.category.name}
                  </p>

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-editorial text-xl md:text-2xl">
                      {product.name}
                    </h3>

                    <span className="pt-1 text-[10px]">
                      {new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                        maximumFractionDigits: 0,
                      }).format(product.price)}
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {showViewAll && (
        <div className="mt-16 flex justify-center">
          <Link
            href="/shop"
            className="border border-[#d8e76a] px-9 py-4 text-[10px] font-semibold tracking-[0.2em] text-[#d8e76a] transition-colors duration-300 hover:bg-[#d8e76a] hover:text-[#20251f]"
          >
            VIEW ALL PRODUCTS 
          </Link>
        </div>
      )}
    </section>
  );
}