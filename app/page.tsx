import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroCarousel from "@/components/home/HeroCarousel";
import CatalogCTA from "@/components/home/CatalogCTA";
import InstagramInvite from "@/components/home/InstagramInvite";
import NewProducts from "@/components/home/NewProducts";
import Brands from "@/components/home/Brands";
import CategoriesNav from "@/components/layout/CategoriesNav";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import TopBar from "@/components/layout/TopBar";
import GoogleReviews from "@/components/common/GoogleReviews";
import Reveal from "@/components/common/Reveal";
import WelcomeModal from "@/components/common/WelcomeModal";
import AvisoCatalogo from "@/components/common/AvisoCatalogo";

export const revalidate = 300;

export default function Home() {
  return (
    <>
      <WelcomeModal />
      <TopBar />
      <Header />
      <CategoriesNav />
      <main>
        <CatalogCTA />
        <HeroCarousel />
        <Reveal>
          <CategoryGrid />
        </Reveal>
        <div className="mx-auto max-w-7xl px-3 sm:px-5">
          <AvisoCatalogo />
        </div>
        <Reveal delay={100}>
          <FeaturedProducts />
        </Reveal>
        <Reveal delay={100}>
          <NewProducts />
        </Reveal>
        <Reveal delay={100}>
          <InstagramInvite />
        </Reveal>
        <Reveal delay={100}>
          <Brands />
        </Reveal>
      </main>
      <GoogleReviews />
      <Footer />
    </>
  );
}
