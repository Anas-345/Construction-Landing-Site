import { useEffect } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import CustomCursor from "./components/common/CustomCursor.jsx";
import ScrollProgress from "./components/common/ScrollProgress.jsx";
import Hero from "./components/sections/Hero.jsx";
import About from "./components/sections/About.jsx";
import Services from "./components/sections/Services.jsx";
import Projects from "./components/sections/Projects.jsx";
import Stats from "./components/sections/Stats.jsx";
import Testimonials from "./components/sections/Testimonials.jsx";
import Team from "./components/sections/Team.jsx";
import CTA from "./components/sections/CTA.jsx";
import Contact from "./components/sections/Contact.jsx";
import { scrollToHash } from "./utils/scroll.js";

export default function App() {
  // Global handler: every in-page hash link scrolls slowly with the custom
  // animator. Anchors already handled by components (Navbar/Button) call
  // preventDefault first, so they're skipped here to avoid double-scrolling.
  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented) return;
      const anchor = e.target.closest?.("a[href^='#']");
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (hash && hash.length > 1) {
        e.preventDefault();
        scrollToHash(hash);
      }
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Stats />
        <Testimonials />
        <Team />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

