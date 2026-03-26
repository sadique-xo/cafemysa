import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import VisitUs from "@/components/VisitUs";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Menu />
        <SectionDivider />
        <Gallery />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <VisitUs />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
