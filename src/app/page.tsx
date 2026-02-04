import Hero from "@/components/sections/Hero";
import AboutHighlight from "@/components/sections/AboutHighlight";
import ServicesOverview from "@/components/sections/ServicesOverview";
import ProductShowcase from "@/components/sections/ProductShowcase";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutHighlight />
      <ServicesOverview />
      <ProductShowcase />
      <Testimonials />
      <CTA />
    </>
  );
}
