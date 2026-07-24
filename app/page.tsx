import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import HorizonDivider from "@/components/HorizonDivider";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <HorizonDivider fill="cloud" />
      <About />
      <HorizonDivider fill="soft" />
      <Skills />
      <HorizonDivider fill="cloud" />
      <Projects />
      <HorizonDivider fill="soft" />
      <Experience />
      <HorizonDivider fill="cloud" />
      <Education />
      <HorizonDivider fill="pale" />
      <Contact />
      <HorizonDivider fill="ink" />
      <Footer />
    </main>
  );
}
