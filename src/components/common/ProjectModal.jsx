import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/10 bg-secondary/95 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close project modal"
              className="absolute right-6 top-6 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gradient-brand hover:text-secondary"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-lg">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-4/3 w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-gradient-brand px-3.5 py-1 text-xs font-bold text-secondary">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-sm text-primary">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {project.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" /> Delivered {project.year}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.description ||
                      "This flagship project showcases our dedication to structural integrity, eco-friendly architectural design, and meticulous craftsmanship from breaking ground to final inspection."}
                  </p>

                  <div className="mt-6 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Project Highlights
                    </h4>
                    <ul className="grid gap-2 sm:grid-cols-2 text-xs font-medium text-slate-200">
                      {[
                        { content: "LEED Certified Materials" },
                        { content: "Zero Injury Safety Record" },
                        { content: "100% Custom Interior" },
                        { content: "On-Schedule Completion" },
                      ].map((c) => (
                        <li className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />{" "}
                          {c.content}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-primary" /> 10-Year
                    Structural Warranty
                  </div>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="rounded-xl bg-gradient-brand px-5 py-2.5 text-xs font-bold text-secondary transition hover:scale-105"
                  >
                    Inquire Similar Project
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
