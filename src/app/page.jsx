import Navbar from "../components/layout/Navbar";
import AIPlanner from "../components/sections/AIPlanner";
import Contact from "../components/sections/Contact";
import FAQ from "../components/sections/FAQ";
import FeaturedTheatres from "../components/sections/FeaturedThreater";
import Footer from "../components/sections/Footer";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080808] text-white">
      <Navbar />
      <Hero />
      <Services />
      <FeaturedTheatres/>
      <AIPlanner/>
      <FAQ/>
      <Contact/>
      <Footer/>
    </main>
  );
}