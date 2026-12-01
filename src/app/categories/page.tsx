
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/prisma/db";
export const dynamic = "force-dynamic";
export default async function CategoriesPage() {
  await connection();

  const categories = await db.orm.public.Category.all();

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 pb-24 pt-36 text-[#20251f] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#b94b37]">
        THE NOVA STORE / COLLECTIONS
      </p>

      <h1 className="font-editorial mt-5 text-7xl leading-[0.9] tracking-[-0.05em] md:text-[10rem]">
        Explore
        <br />
        our world<span className="text-[#b94b37]">.</span>
      </h1>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.length > 0 ? (
          categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group border-t border-[#20251f]/20 py-8"
            >
              <p className="text-[9px] tracking-[0.2em] text-[#b94b37]">
                NOVA COLLECTION
              </p>

              <h2 className="font-editorial mt-4 text-4xl transition-colors group-hover:text-[#b94b37] md:text-5xl">
                {category.name}
              </h2>

              <span className="mt-8 inline-block text-xs tracking-widest">
                EXPLORE COLLECTION ↗
              </span>
            </Link>
          ))
        ) : (
          <p className="py-12 text-sm text-[#20251f]/60">
            Our collections are being prepared. Check back soon.
          </p>
        )}
      </div>
    </main>
  );
}
