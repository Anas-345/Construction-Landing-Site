import { motion, AnimatePresence } from "framer-motion";
import { Construction, Sun, Moon, ArrowRight } from "lucide-react";
import Button from "../../common/Button.jsx";
import useHeader from "../../../hooks/useHeader.jsx";
import Hamburger from "./Hamburger.jsx";
import MobileMenu from "./MobileMenu.jsx";
import { navLinks } from "../../../data/data.js";

export default function Navbar() {
  const { goTo, toggleTheme, scrolled, activeSection, dark, open, setOpen } =
    useHeader();

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-secondary/90 shadow-xl backdrop-blur-md py-3"
            : "border-b border-transparent bg-secondary/70 backdrop-blur-sm py-4"
        }`}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="group flex items-center gap-2.5"
            onClick={(e) => goTo(e, "#home")}
          >
            <motion.span
              whileHover={{ rotate: 12, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-brand text-secondary shadow-lg shadow-primary/20"
            >
              <Construction className="h-5 w-5" strokeWidth={2.4} />
            </motion.span>
            <span className="text-xl font-extrabold text-white tracking-tight">
              Build<span className="text-gradient">Right</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className={`relative z-10 px-3.5 py-1.5 text-xs font-semibold tracking-wide transition duration-200 ${
                      isActive
                        ? "text-secondary font-bold"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-brand shadow-md"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-10 w-10 place-items-center rounded-full text-slate-200 transition hover:bg-white/10 hover:text-primary"
            >
              {dark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </motion.button>
            <Button href="#contact" data-cursor="Quote">
              Get a Quote <ArrowRight className="ml-1 h-3.5 w-3.5 inline" />
            </Button>
          </div>
          <Hamburger
            toggleTheme={toggleTheme}
            dark={dark}
            open={open}
            setOpen={setOpen}
          />
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <MobileMenu
            setOpen={setOpen}
            activeSection={activeSection}
            goTo={goTo}
          />
        )}
      </AnimatePresence>
    </>
  );
}
