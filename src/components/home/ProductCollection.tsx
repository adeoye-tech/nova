
import type { Product } from "@/types/product";

type ProductCollectionProps = {
  products: Product[];
};

export default function ProductCollection({
  products,
}: ProductCollectionProps) {
  return (
    <section
      id="collection"
      className="bg-[#20251f] px-6 py-20 text-[#f2efe7] md:px-12 md:py-28"
    >
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-[#d8e76a]">
            CURATED FOR YOU / 001
          </p>

          <h2 className="font-editorial mt-3 text-6xl tracking-[-0.04em] md:text-8xl">
            The NOVA edit<span className="text-[#d8e76a]">.</span>
          </h2>
        </div>

        <a
          href="#collection"
          className="hidden border-b border-white/50 pb-2 text-[10px] tracking-[0.15em] sm:block"
        >
          VIEW ALL PRODUCTS ↗
        </a>
      </div>

      <div
        id="categories"
        className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6"
      >
        {products.map((product) => (
          <article key={product.id} className="product-card group min-w-0">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#343b32]">
              {product.imageUrl && (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              )}

              {product.featured && (
                <span className="absolute left-2 top-2 bg-[#d8e76a] px-2 py-1 text-[8px] font-bold tracking-wider text-[#20251f] md:left-3 md:top-3">
                  FEATURED
                </span>
              )}

              <button
                type="button"
                aria-label={`Add ${product.name} to wishlist`}
                title="Wishlist coming soon"
                className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#f2efe7] text-lg text-[#20251f] transition-transform group-hover:scale-110"
              >
                +
              </button>
            </div>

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
          </article>
        ))}
      </div>
    </section>
  );
}
