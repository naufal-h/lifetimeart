import Footer from "@/components/layouts/Footer";
import About from "@/components/sections/About";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import OurWork from "@/components/sections/OurWork";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-32 items-center bg-white overflow-x-hidden">
        <Hero />

        <About />

        <Services />

        <OurWork />

        <Testimonials />

        <FAQ />

        <Footer />
      </div>
    </>
  );
}
