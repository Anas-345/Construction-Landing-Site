import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight, Calendar, Eye } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import ProjectModal from "../common/ProjectModal.jsx";
import { projects } from "../../data/projects.js";

const categories = ["All", "Residential", "Commercial", "Industrial"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-28 relative">
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Featured Engineering Projects"
            subtitle="Explore our award-winning residential, commercial, and industrial developments."
          />
        </Reveal>

        <Reveal direction="up" delay={100}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-5 py-2 text-xs font-bold transition duration-300 ${
                    isActive
                      ? "text-secondary font-extrabold"
                      : "text-slate-400 hover:text-white bg-white/5 border border-white/10"
                  }`}
                >
                  <span className="relative z-10">{cat}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 25,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-brand shadow-lg"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <article
                  onClick={() => setActiveProject(project)}
                  data-cursor="View"
                  className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:bg-secondary-light dark:ring-white/10"
                >
                  <div className="relative overflow-hidden aspect-4/3">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent opacity-60 transition duration-300 group-hover:opacity-80" />

                    <span className="absolute left-4 top-4 rounded-full bg-gradient-brand px-3.5 py-1 text-xs font-extrabold text-secondary shadow-md">
                      {project.category}
                    </span>

                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      <Calendar className="h-3 w-3 text-primary" />{" "}
                      {project.year}
                    </span>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                      <span className="flex items-center gap-2 rounded-full bg-primary/90 px-4 py-2 text-xs font-bold text-secondary shadow-xl backdrop-blur-md">
                        <Eye className="h-4 w-4" /> Quick View
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-extrabold text-ink-dark transition duration-300 group-hover:text-primary dark:text-white">
                        {project.title}
                      </h3>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-primary transition duration-300 group-hover:rotate-45 group-hover:bg-gradient-brand group-hover:text-secondary shadow-md">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>

                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-primary" />{" "}
                      {project.location}
                    </p>
                  </div>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
