import Hero from "./components/Hero";
import Expertise from "./components/Expertise";
import Work from "./components/Work";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <Expertise />
      <Work />
      <Testimonials />
      <Contact />
    </main>
  );
}
