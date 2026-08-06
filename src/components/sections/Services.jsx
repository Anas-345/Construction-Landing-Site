import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import SpotlightCard from "../common/SpotlightCard.jsx";
import { services } from "../../data/services.js";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-gray-100/80 py-16 sm:py-20 lg:py-28 dark:bg-secondary-light/60 relative"
    >
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="What We Do"
            title="Comprehensive Construction Services"
            subtitle="Full-spectrum building solutions tailored from initial ground breaking to turnkey completion."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.id} direction="up" delay={(i % 3) * 100}>
              <SpotlightCard
                data-cursor="Service"
                className="group relative h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:border-white/10 dark:bg-secondary"
              >
                <motion.span
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-brand text-secondary shadow-lg shadow-primary/20 transition-transform duration-300"
                >
                  <service.icon
                    className="h-7 w-7"
                    strokeWidth={2}
                    aria-hidden
                  />
                </motion.span>

                <h3 className="relative mt-6 text-xl font-extrabold text-ink-dark dark:text-white">
                  {service.title}
                </h3>

                <p className="relative mt-3 text-sm leading-relaxed text-ink dark:text-slate-300">
                  {service.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-primary" />{" "}
                    Licensed Professional Engineers
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-3.5 w-3.5 text-primary" /> Premium
                    Sustainable Materials
                  </li>
                </ul>

                <a
                  href="#contact"
                  className="relative mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary transition-all duration-300 group-hover:gap-3"
                >
                  Request Consultation <ArrowRight className="h-4 w-4" />
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
