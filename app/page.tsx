import AnnouncementBar from "./components/AnnouncementBar";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import FeaturedCollection from "./components/FeaturedCollection";
import EditorialBanner from "./components/EditorialBanner";
import CategoryGrid from "./components/CategoryGrid";
import BestSellers from "./components/BestSellers";
import BrandValues from "./components/BrandValues";
import SocialGrid from "./components/SocialGrid";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navigation />
      <main>
        <HeroSection />
        <FeaturedCollection />
        <EditorialBanner />
        <CategoryGrid />
        <BestSellers />
        <BrandValues />
        <SocialGrid />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
