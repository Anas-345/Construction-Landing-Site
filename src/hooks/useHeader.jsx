import { useEffect, useState } from "react";
import { scrollToHash } from "../../utils/scroll.js";
import { navLinks } from "../data/data.js";

export default function useHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const THEME_KEY = "buildright-theme";

  function handleScroll() {
    setScrolled(window.scrollY > 20);
  }

  function handleIntersect(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id);
      }
    });
  }
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    window.addEventListener("scroll", handleScroll);

    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

    const observer = new IntersectionObserver(handleIntersect, {
      threshold: 0.3,
      rootMargin: "-20% 0px -50% 0px",
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
  }

  function goTo(e, href) {
    e.preventDefault();
    setOpen(false);
    setActiveSection(href.replace("#", ""));
    scrollToHash(href);
  }

  return {
    goTo,
    toggleTheme,
    scrolled,
    activeSection,
    dark,
    open,
    setOpen,
  };
}
