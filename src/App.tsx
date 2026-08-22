import { Atmosphere } from "@/components/layout/Atmosphere";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { AboutContact } from "@/components/sections/AboutContact";

export default function App() {
  return (
    <>
      <Atmosphere />
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Expertise />
        <AboutContact />
      </main>
      <Footer />
    </>
  );
}
