import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import { testimonials } from "../../data/testimonials.js";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;

  const go = useCallback(
    (dir) => {
      setDirection(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => go(1), 6000);
    return () => clearInterval(timer);
  }, [paused, go]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section
      id="testimonials"
      className="bg-gray-100/70 py-16 sm:py-20 lg:py-28 dark:bg-secondary relative overflow-hidden"
    >
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Say"
            subtitle="Read verified reviews from homeowners, commercial developers, and partners."
          />
        </Reveal>

        <Reveal direction="zoom" delay={100}>
          <div
            className="relative mx-auto max-w-4xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            data-cursor="Drag"
          >
            <span className="pointer-events-none absolute -top-7 left-1/2 z-20 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-2xl bg-gradient-brand text-secondary shadow-xl shadow-primary/30">
              <Quote className="h-7 w-7" />
            </span>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-secondary-light min-h-80 flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.figure
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = Math.abs(offset.x) * velocity.x;
                    if (swipe < -100) go(1);
                    else if (swipe > 100) go(-1);
                  }}
                  className="w-full text-center cursor-grab active:cursor-grabbing"
                >
                  <div className="flex justify-center gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: s * 0.05 + 0.1 }}
                      >
                        <Star className="h-5 w-5 fill-current drop-shadow-sm" />
                      </motion.span>
                    ))}
                  </div>

                  <blockquote className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-dark sm:text-xl dark:text-white">
                    "{testimonials[index].quote}"
                  </blockquote>

                  <figcaption className="mt-8 flex items-center justify-center gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-brand text-sm font-black text-secondary shadow-md">
                      {testimonials[index].initials}
                    </span>
                    <div className="text-left">
                      <p className="font-extrabold text-ink-dark dark:text-white">
                        {testimonials[index].name}
                      </p>
                      <p className="text-xs font-semibold text-primary">
                        {testimonials[index].role}
                      </p>
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(-1)}
              className="absolute -left-5 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-dark shadow-2xl ring-1 ring-slate-200 transition hover:bg-gradient-brand hover:text-secondary dark:bg-secondary dark:text-white dark:ring-white/10 max-sm:hidden"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(1)}
              className="absolute -right-5 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-dark shadow-2xl ring-1 ring-slate-200 transition hover:bg-gradient-brand hover:text-secondary dark:bg-secondary dark:text-white dark:ring-white/10 max-sm:hidden"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="mt-8 flex justify-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-gradient-brand shadow-md shadow-primary/30"
                      : "w-2.5 bg-slate-300 hover:bg-primary dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
