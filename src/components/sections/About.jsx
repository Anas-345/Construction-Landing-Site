import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import SpotlightCard from "../common/SpotlightCard.jsx";
import { processSteps, values } from "../../data/data.js";

export default function About() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 relative">
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="About Us"
            title="Building Trust, One Project at a Time"
            subtitle="For over two decades, BuildRight Construction has turned ambitious architectural blueprints into physical landmarks."
          />
        </Reveal>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal direction="right" delay={100}>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Our Philosophy
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-ink-dark sm:text-3xl dark:text-white leading-snug">
              A Partner You Can Count On From{" "}
              <span className="text-gradient">Foundation to Finish</span>
            </h3>
            <p className="mt-4 leading-relaxed text-ink dark:text-slate-300">
              Founded in 2002, BuildRight has grown into one of the region's
              most reputable construction companies. We fuse time-tested
              engineering practices with modern sustainable techniques to
              deliver spaces engineered for generations.
            </p>
            <p className="mt-4 leading-relaxed text-ink dark:text-slate-300">
              Our in-house team of architects, structural engineers, and master
              builders collaborate seamlessly across all phases—ensuring one
              accountable partner from initial sketch to final key handover.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} direction="up" delay={i * 100}>
                <SpotlightCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-secondary-light">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-secondary shadow-md transition duration-300">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h4 className="mt-4 font-bold text-ink-dark dark:text-white">
                    {v.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink dark:text-slate-300">
                    {v.text}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-3xl border border-white/10 bg-gradient-dark p-8 sm:p-10 text-white shadow-2xl">
          <Reveal direction="up">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                How We Work
              </span>
              <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                Our 4-Step Construction Journey
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Click a phase to explore how we bring your construction project
                to life.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {processSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStep(idx)}
                  className={`group relative flex flex-col items-center rounded-2xl p-4 transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-brand text-secondary shadow-xl font-bold scale-105"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-xs font-black tracking-wider uppercase opacity-80">
                    {step.step}
                  </span>
                  <step.icon className="mt-2 h-6 w-6" />
                  <span className="mt-2 text-xs font-bold text-center leading-snug">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-white/5 p-6 backdrop-blur-md border border-white/10 min-h-30 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="flex items-start gap-4"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-brand text-secondary font-black">
                  {processSteps[activeStep].step}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">
                    {processSteps[activeStep].title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {processSteps[activeStep].desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
