import { motion } from "framer-motion";
import { Construction, X } from "lucide-react";
import Button from "../../common/Button";
import { navLinks } from "../../../data/data";

export default function MobileMenu({ setOpen, activeSection, goTo }) {
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-md"
      />

      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 280 }}
        className="absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col bg-secondary border-l border-white/10 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <span className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-secondary">
              <Construction className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-extrabold text-white">
              Build<span className="text-primary">Right</span>
            </span>
          </span>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-full text-slate-200 transition hover:bg-white/10 hover:text-primary"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="space-y-2">
            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-gradient-brand text-secondary font-bold"
                        : "text-slate-200 hover:bg-white/5 hover:text-primary"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive
                          ? "bg-secondary"
                          : "bg-primary group-hover:scale-150 transition"
                      }`}
                    />
                    {link.label}
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-white/10 p-5">
          <Button
            href="#contact"
            className="w-full justify-center"
            onClick={() => setOpen(false)}
          >
            Get a Free Quote
          </Button>
        </div>
      </motion.aside>
    </div>
  );
}
