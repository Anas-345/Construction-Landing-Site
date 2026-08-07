import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowUpRight, Calendar, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import ProjectModal from "../common/ProjectModal.jsx";
import { projects } from "../../data/projects.js";

const categories = ["All", "Residential", "Commercial", "Industrial"];

function getPerView(width) {
  if (width < 640) return 1;
  if (width < 1024) return 2;
  return 3;
}

function usePerView() {
  const [perView, setPerView] = useState(() => getPerView(window.innerWidth));

  useEffect(() => {
    const update = () => setPerView(getPerView(window.innerWidth));
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return perView;
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const perView = usePerView();

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [perView, filteredProjects.length]);

  const hasOverflow = filteredProjects.length > perView;

  const maxIndex = Math.max(0, filteredProjects.length - perView);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - perView < 0 ? maxIndex : prev - perView));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + perView > maxIndex ? 0 : prev + perView
    );
  };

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
                  className={`relative rounded-full px-5 py-2 text-xs cursor-pointer font-bold transition duration-300 ${
                    isActive
                      ? "text-white font-extrabold"
                      : "text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-white bg-slate-200/80 dark:bg-white/5 border border-slate-300/80 dark:border-white/10"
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

        <div className="relative px-2 sm:px-4">
          {hasOverflow && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous projects"
                className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full bg-white text-ink-dark shadow-2xl border border-slate-200 transition hover:bg-gradient-brand cursor-pointer dark:bg-secondary dark:text-white dark:border-white/10"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next projects"
                className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-20 grid h-12 w-12 place-items-center rounded-full bg-white text-ink-dark shadow-2xl border border-slate-200 transition hover:bg-gradient-brand cursor-pointer dark:bg-secondary dark:text-white dark:border-white/10"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="overflow-hidden py-4">
            <motion.div
              className="flex transition-transform duration-500 ease-out gap-6"
              animate={
                hasOverflow
                  ? { x: `-${currentIndex * (100 / perView)}%` }
                  : { x: "0%" }
              }
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] shrink-0"
                >
                  <article
                    onClick={() => setActiveProject(project)}
                    className="group relative cursor-pointer overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:bg-secondary-light dark:ring-white/10 h-full flex flex-col justify-between"
                  >
                    <div className="relative overflow-hidden aspect-4/3">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent opacity-60 transition duration-300 group-hover:opacity-80" />

                      <span className="absolute left-4 top-4 rounded-full bg-gradient-brand px-3.5 py-1 text-xs font-extrabold text-white shadow-md">
                        {project.category}
                      </span>

                      <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        <Calendar className="h-3 w-3 text-primary" />{" "}
                        {project.year}
                      </span>

                      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-300 group-hover:opacity-100">
                        <span className="flex items-center gap-2 rounded-full bg-gradient-brand px-4 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md">
                          <Eye className="h-4 w-4" /> Quick View
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-extrabold text-ink-dark transition duration-300 group-hover:text-primary dark:text-white">
                          {project.title}
                        </h3>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-primary transition duration-300 group-hover:rotate-45 group-hover:bg-gradient-brand group-hover:text-white shadow-md dark:bg-white/10">
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </div>

                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-primary" />{" "}
                        {project.location}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </motion.div>
          </div>

          {hasOverflow && (
            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: Math.ceil(filteredProjects.length / perView) }).map(
                (_, page) => {
                  const pageIndex = page * perView;
                  const isActive = currentIndex === pageIndex;
                  return (
                    <button
                      key={page}
                      type="button"
                      aria-label={`Go to page ${page + 1}`}
                      aria-current={isActive}
                      onClick={() => setCurrentIndex(pageIndex)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-gradient-brand shadow-md shadow-primary/30"
                          : "w-2.5 bg-slate-300 hover:bg-primary dark:bg-white/20"
                      }`}
                    />
                  );
                }
              )}
            </div>
          )}
        </div>
      </Container>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
