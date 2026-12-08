import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import CategorySection from "@/components/CategorySection";
import Craftsmanship from "@/components/Craftsmanship";
import BrandStory from "@/components/BrandStory";
import Newsletter from "@/components/Newsletter";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center py-16 px-6">
      {/* Hero Section */}
      <section id="hero" className="relative z-10 h-[90vh] w-full overflow-hidden mb-20">
        <Hero />
      </section>

      {/* Featured Collection */}
      <FeaturedCollection />

      {/* Category Section */}
      <CategorySection />

      {/* Craftsmanship Section */}
      <Craftsmanship />

      {/* Brand Story */}
      <BrandStory />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer is in layout */}
    </main>
  );
}