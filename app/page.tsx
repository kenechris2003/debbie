import Hero from "./components/Hero";
import About from "./components/About";
import Expertise from "./components/Expertise";
import Work from "./components/Work";
import Proof from "./components/Proof";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Expertise />
      <Work />
      <Proof />
      <Testimonials />
      <Contact />
    </main>
  );
}
