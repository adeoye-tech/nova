
import { db } from "@/prisma/db";
import ShopBrowser from "@/components/shop/ShopBrowser";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    db.orm.public.Product
      .include("category")
      .where({ status: "ACTIVE" })
      .all(),

    db.orm.public.Category.all(),
  ]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f2efe7] pt-20 md:pt-28">
      <section className="px-5 py-14 text-[#20251f] sm:px-6 sm:py-16 md:px-12 md:py-24">
        <p className="text-[10px] tracking-[0.25em] text-[#b94b37]">
          THE NOVA STORE / DISCOVER
        </p>

        <h1 className="font-editorial mt-5 max-w-5xl text-5xl leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-[10rem] md:leading-[0.9]">
          Find your
          <br />
          next favourite<span className="text-[#b94b37]">.</span>
        </h1>

        <p className="mt-6 max-w-md text-sm leading-7 text-[#20251f]/60 md:mt-8">
          Thoughtfully selected pieces for everyday expression.
          Explore the NOVA collection.
        </p>
      </section>

      <ShopBrowser products={products} categories={categories} />
    </main>
  );
}
