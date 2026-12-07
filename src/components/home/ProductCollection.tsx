
import Link from "next/link";
import type { Product } from "@/types/product";
import WishlistButton from "@/components/shop/WishlistButton";

type ProductCollectionProps = {
  products: Product[];
  showViewAll?: boolean;
  layout?: "home" | "shop";
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

export default function ProductCollection({
  products,
  showViewAll = false,
  layout = "home",
}: ProductCollectionProps) {
  const isShop = layout === "shop";

  return (
    <section
      id="collection"
      className={`w-full min-w-0 max-w-full overflow-x-clip bg-[#20251f] text-[#f2efe7] ${
        isShop
          ? "px-4 py-10 sm:px-6 md:px-12 md:py-20"
          : "px-4 py-14 sm:px-6 sm:py-20 md:px-12 md:py-28"
      }`}
    >
      {!isShop && (
        <div className="mb-10 md:mb-12">
          <p className="text-[10px] tracking-[0.2em] text-[#d8e76a]">
            CURATED FOR YOU / 001
          </p>
          <h2 className="font-editorial mt-3 text-4xl leading-tight tracking-[-0.04em] sm:text-5xl md:text-8xl">
            The NOVA edit<span className="text-[#d8e76a]">.</span>
          </h2>
        </div>
      )}

      {products.length === 0 ? (
        <p className="py-16 text-center text-sm text-white/60">
          Our collection is being prepared. Check back soon.
        </p>
      ) : (
        <div
          className={`grid w-full min-w-0 ${
            isShop
              ? "grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4"
              : "grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-4 md:gap-6"
          }`}
        >
          {products.map((product) => (
            <article key={product.id} className="group w-full min-w-0">
              <div className="relative w-full min-w-0">
                <Link href={`/shop/${product.slug}`} className="block w-full">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#343b32]">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs tracking-widest text-white/40">
                        NOVA
                      </div>
                    )}

                    {product.featured && (
                      <span className="absolute left-2 top-2 bg-[#d8e76a] px-2 py-1 text-[7px] font-bold tracking-wider text-[#20251f] sm:text-[8px]">
                        FEATURED
                      </span>
                    )}
                  </div>
                </Link>
                <WishlistButton product={product} />
              </div>

              <Link href={`/shop/${product.slug}`} className="block min-w-0">
                <div className="flex min-w-0 flex-col gap-2 pt-3 sm:pt-4">
                  <p className="text-[9px] tracking-[0.15em] text-white/50">
                    {product.category.name}
                  </p>
                  <h3 className="break-words font-editorial text-xl leading-tight sm:text-2xl">
                    {product.name}
                  </h3>
                  <span className="text-xs">{formatPrice(product.price)}</span>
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
            className="border border-[#d8e76a] px-9 py-4 text-center text-[10px] font-semibold tracking-[0.2em] text-[#d8e76a] transition-colors duration-300 hover:bg-[#d8e76a] hover:text-[#20251f]"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      )}
    </section>
  );
}
