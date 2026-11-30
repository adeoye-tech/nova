
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ProductCollection from "@/components/home/ProductCollection";
import BrandStory from "@/components/home/BrandStory";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <IntroSection />
      <ProductCollection />
      <BrandStory />
      <Footer />
    </main>
  );
}
