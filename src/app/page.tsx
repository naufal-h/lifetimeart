import Hero from "@/components/Hero";
import ImageList from "@/components/ImageList";
import Intro from "@/components/Intro";
import Navbar from "@/components/NavBar";
import Services from "@/components/Services";
import { StatsGrid } from "@/components/StatsGrid";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center bg-white overflow-x-hidden">
        <Navbar />
        <Hero />
        <Intro />
        <ImageList />

        <StatsGrid
          className="items-start"
          items={[
            {
              value: 8,
              title: "Years experience",
              description:
                "Improving homes with expert craftsmanship for years",
            },
            {
              value: 26,
              title: "Projects completed",
              description:
                "Over 250 successful projects delivered with quality and care",
            },
            {
              value: 30,
              title: "Skilled Tradespeople",
              description: "Our team of 30 experts ensures top-quality results",
            },
            {
              value: "100%",
              title: "Client satisfaction",
              description:
                "All of our clients are satisfied with our work and service",
            },
          ]}
        />

        <Services />
      </div>
    </>
  );
}
