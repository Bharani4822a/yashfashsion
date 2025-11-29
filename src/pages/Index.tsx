import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { CategorySection } from "@/components/CategorySection";
import { ProductGrid } from "@/components/ProductGrid";
import { PromoBanner } from "@/components/PromoBanner";
import { BrandSection } from "@/components/BrandSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroBanner />
        <CategorySection />
        <ProductGrid />
        <PromoBanner />
        <BrandSection />
        <FeaturesSection />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
