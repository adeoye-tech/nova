
import { notFound } from "next/navigation";
import { db } from "@/prisma/db";
import ProductCollection from "@/components/home/ProductCollection";

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = await db.orm.public.Category
    .whereUnique({ slug })
    .first();

  if (!category) notFound();

  const products = await db.orm.public.Product
    .include("category")
    .where({
      categoryId: category.id,
      status: "ACTIVE",
    })
    .all();

  return (
    <main className="min-h-screen bg-[#f2efe7] pt-32">
      <section className="px-6 py-16 text-[#20251f] md:px-12">
        <p className="text-[10px] tracking-widest text-[#b94b37]">
          NOVA / COLLECTION
        </p>
        <h1 className="font-editorial mt-5 text-7xl md:text-9xl">
          {category.name}<span className="text-[#b94b37]">.</span>
        </h1>
        <p className="mt-5 max-w-lg text-sm leading-7 opacity-60">
          {category.description}
        </p>
      </section>

      <ProductCollection products={products} />
    </main>
  );
}
