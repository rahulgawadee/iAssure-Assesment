// ...existing code from src\app\page.js...
import Header from '@/components/Header';
import HeroSlider from '@/components/HeroSlider';
import TopCategories from '@/components/TopCategories';
import InfoBar from '@/components/InfoBar';
import ProductGrid from '@/components/ProductGrid';
import PromotionalBanners from '@/components/PromotionalBanners';
import DealCountdown from '@/components/DealCountdown';
import FurnitureCategories from '@/components/FurnitureCategories';
import BlogSection from '@/components/BlogSection';
import HomeFeatures from '@/components/HomeFeatures';
import Footer from '@/components/Footer';
import products from '@/utils/products.json';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSlider />
        <TopCategories />
        <InfoBar />
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>
          <ProductGrid products={products} />
        </section>
        <PromotionalBanners />
        <DealCountdown />
        <FurnitureCategories />
        <HomeFeatures />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}
