import Header from "./components/Header";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SectionHeading from "./components/SectionHeading";
import CategoryCard from "./components/CategoryCard";
import ProductCard from "./components/ProductCard";
import OfferBanner from "./components/OfferBanner";
import FeatureCard from "./components/FeatureCard";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import LoginStatus from "./components/LoginStatus";
import StockStatus from "./components/StockStatus";
import Result from "./components/Result";
import DiscountStatus from "./components/DiscountStatus";
import ButtonStatus from "./components/ButtonStatus";
import AgeStatus from "./components/AgeStatus";

function App() {
  return (
    <div className="font-sans">
      {/* 1. Announcement Header */}
      <Header />

      {/* 2. Navigation Bar */}
      <Navbar />

      {/* 3. Hero Banner */}
      <HeroSection />

      {/* 4. Shop By Category */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Shop by category"
          subtitle="Start with the pieces you reach for every day."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CategoryCard
            title="Women"
            image="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"
            count={240}
            isNew={true}
          />
          <CategoryCard
            title="Men"
            image="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80"
            count={180}
            isNew={false}
          />
          <CategoryCard
            title="Accessories"
            image="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"
            count={95}
            isNew={true}
          />
        </div>
      </section>

      {/* 5. Trending Products */}
      <section id="trending" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <SectionHeading
          title="Trending right now"
          subtitle="What other shoppers are adding to their carts this week."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard
            title="Wool Blend Overcoat"
            image="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=700&q=80"
            category="Women / Outerwear"
            price={5999}
            discountPrice={4499}
            isBestSeller={true}
            isAvailable={true}
          />
          <ProductCard
            title="Heavyweight Hoodie"
            image="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=700&q=80"
            category="Men / Sweatshirts"
            price={2299}
            discountPrice={0}
            isBestSeller={false}
            isAvailable={true}
          />
          <ProductCard
            title="Classic White Tee"
            image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
            category="Men / Basics"
            price={999}
            discountPrice={749}
            isBestSeller={true}
            isAvailable={false}
          />
          <ProductCard
            title="Street Runner Sneakers"
            image="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
            category="Unisex / Footwear"
            price={3499}
            discountPrice={0}
            isBestSeller={false}
            isAvailable={false}
          />
        </div>
      </section>

 

      {/* 7. Why Choose Us / Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          title="Why shop with STYLEHUB"
          subtitle="Small promises we keep on every order."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon="🚚"
            title="Free shipping"
            description="Free delivery on every order above ₹1,999, across India."
          />
          <FeatureCard
            icon="↩️"
            title="30-day returns"
            description="Wrong size or changed your mind? Send it back, no questions."
          />
          <FeatureCard
            icon="🔒"
            title="Secure payments"
            description="UPI, cards and cash on delivery, all protected end to end."
          />
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <Newsletter />
      {/* 9. Footer */}
      <Footer />
    </div>
  );
}

export default App;
