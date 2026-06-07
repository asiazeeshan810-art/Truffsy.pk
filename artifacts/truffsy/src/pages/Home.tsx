import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhyChoose from "@/components/WhyChoose";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedProducts />
      <WhyChoose />
      <Gallery />
      <Reviews />
    </Layout>
  );
}
