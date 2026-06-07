import AnnouncementBanner from "@/components/AnnouncementBanner";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedProducts from "@/components/FeaturedProducts";
import Menu from "@/components/Menu";
import WhyChoose from "@/components/WhyChoose";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--t-orange)" }}>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBanner />
        <Navbar />
      </div>
      <Hero />
      <About />
      <FeaturedProducts />
      <Menu />
      <WhyChoose />
      <Gallery />
      <Reviews />
      <Contact />
      <Footer />
      <Cart />
    </div>
  );
}
