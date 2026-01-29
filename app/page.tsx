import About from "@/components/About";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import LineHero from "@/components/LineHero";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <LineHero />
      <Process />
      <About />
      <Testimonials />
      <Contact />
      <Faq />
    </>
  );
}
