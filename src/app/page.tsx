import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Navbar from "@/components/NavBar";
import { StatsGrid } from "@/components/StatsGrid";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center bg-white">
        <Navbar />
        <Hero />
        <Intro />
        <div className="flex items-center gap-8">
          {[
            "/ticker-image/variant1.jpg",
            "/ticker-image/variant2.jpg",
            "/ticker-image/variant3.jpg",
            "/ticker-image/variant4.jpg",
            "/ticker-image/variant5.png",
          ].map((src, i) => (
            <div
              key={i}
              className="w-[400px] h-[500px] shrink-0 overflow-hidden"
            >
              <img
                src={src}
                alt={`image-${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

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
      </div>
    </>
  );
}
