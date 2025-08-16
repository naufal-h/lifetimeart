import Hero from "@/components/Hero";
import Navbar from "@/components/NavBar";

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center bg-white">
        <Navbar />
        <Hero />
      </div>
    </>
  );
}
