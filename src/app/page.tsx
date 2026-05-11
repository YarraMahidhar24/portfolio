import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import ParticleField from "@/components/ParticleField";
import ClickEffect from "@/components/ClickEffect";

function SectionDivider() {
  return <div className="section-divider" />;
}

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <ParticleField />
      <ScrollProgress />
      <ClickEffect />
      <Navbar />
      <Hero />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Contact />
      <SectionDivider />
      <Footer />
    </main>
  );
}
