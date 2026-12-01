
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
    <main className="min-h-screen bg-[#f2efe7] pt-28">
      <section className="px-6 py-16 text-[#20251f] md:px-12 md:py-24">
        <p className="text-[10px] tracking-[0.25em] text-[#b94b37]">
          THE NOVA STORE / DISCOVER
        </p>

        <h1 className="font-editorial mt-5 max-w-5xl text-7xl leading-[0.9] tracking-[-0.05em] md:text-[10rem]">
          Find your
          <br />
          next favourite<span className="text-[#b94b37]">.</span>
        </h1>

        <p className="mt-8 max-w-md text-sm leading-7 text-[#20251f]/60">
          Thoughtfully selected pieces for everyday expression.
          Explore the NOVA collection.
        </p>
      </section>

      <ShopBrowser products={products} categories={categories} />
    </main>
  );
}
