
import Link from "next/link";
import { db } from "@/prisma/db";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await db.orm.public.Category.all();

  return (
    <main className="min-h-screen bg-[#f2efe7] px-6 pb-24 pt-36 text-[#20251f] md:px-12">
      <p className="text-[10px] tracking-[0.25em] text-[#b94b37]">
        EXPLORE NOVA / COLLECTIONS
      </p>

      <h1 className="font-editorial mt-6 text-7xl tracking-tight md:text-9xl">
        Find your style<span className="text-[#b94b37]">.</span>
      </h1>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group flex min-h-64 flex-col justify-between border border-[#20251f]/20 p-7 transition-colors hover:bg-[#20251f] hover:text-[#f2efe7]"
          >
            <span className="text-[10px] tracking-widest">
              NOVA COLLECTION
            </span>

            <div>
              <h2 className="font-editorial text-5xl">
                {category.name}
              </h2>
              <p className="mt-3 text-xs opacity-60">
                {category.description || "Explore the collection."}
              </p>
              <p className="mt-8 text-xs tracking-widest">
                EXPLORE COLLECTION ↗
              </p>
            </div>
          </Link>
        ))}
      </div>

      {categories.length === 0 && (
        <p className="mt-16 text-sm text-[#20251f]/60">
          Collections will appear here soon.
        </p>
      )}
    </main>
  );
}
