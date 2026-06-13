import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import DiscountBanner from "@/components/DiscountBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <DiscountBanner />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
