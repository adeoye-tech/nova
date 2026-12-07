
"use client";

import { useMemo, useState } from "react";
import ProductCollection from "@/components/home/ProductCollection";
import type { Product } from "@/types/product";

type Category = {
  id: number;
  name: string;
  slug: string;
};

export default function ShopBrowser({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "all" || product.category.slug === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);

  return (
    <section className="bg-[#20251f] text-[#f2efe7]">
      <div className="grid gap-4 px-6 pb-8 md:grid-cols-3 md:px-12">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search the collection..."
          className="border-b border-white/30 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-white/40 focus:border-[#d8e76a]"
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="border-b border-white/30 bg-[#20251f] px-2 py-4 text-sm outline-none"
        >
          <option value="all">All collections</option>
          {categories.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="border-b border-white/30 bg-[#20251f] px-2 py-4 text-sm outline-none"
        >
          <option value="newest">Default order</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>

      <p className="px-6 pb-6 text-[10px] tracking-widest text-white/50 md:px-12">
        {filteredProducts.length} PRODUCTS FOUND
      </p>

      {filteredProducts.length > 0 ? (
       <ProductCollection products={filteredProducts} layout="shop" />
      ) : (
        <div className="px-6 py-20 text-center">
          <h2 className="font-editorial text-5xl">No pieces found.</h2>
          <p className="mt-4 text-sm text-white/50">
            Try another search or collection.
          </p>
        </div>
      )}
    </section>
  );
}
