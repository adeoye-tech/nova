
import { Suspense } from "react";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ProductCollection from "@/components/home/ProductCollection";
import BrandStory from "@/components/home/BrandStory";

import { db } from "@/prisma/db";

export const dynamic = "force-dynamic";

async function ProductsFromDatabase() {
  const products = await db.orm.public.Product
    .include("category")
    .where({ status: "ACTIVE" })
    .all();

  return <ProductCollection products={products} />;
}

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <IntroSection />

      <Suspense
        fallback={
          <section className="bg-[#20251f] px-6 py-20 text-[#f2efe7] md:px-12 md:py-28">
            <p className="text-sm text-[#d8e76a]">
              LOADING THE NOVA EDIT...
            </p>
          </section>
        }
      >
        <ProductsFromDatabase />
      </Suspense>

      <BrandStory />
      <Footer />
    </main>
  );
}
