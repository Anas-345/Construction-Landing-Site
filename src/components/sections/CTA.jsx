import { motion } from "framer-motion";
import { PhoneCall, ArrowRight, Sparkles } from "lucide-react";
import Container from "../common/Container.jsx";
import Button from "../common/Button.jsx";
import Reveal from "../common/Reveal.jsx";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-brand text-secondary py-16 sm:py-20 lg:py-28"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/20"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-175 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/15"
      />

      <Container className="relative z-10 text-center">
        <Reveal direction="zoom">
          <motion.span
            whileHover={{ scale: 1.1, rotate: 12 }}
            className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-secondary text-primary shadow-2xl shadow-secondary/40 ring-4 ring-white/20"
          >
            <PhoneCall className="h-9 w-9 animate-pulse" />
          </motion.span>

          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-4 py-1 text-xs font-black uppercase tracking-wider text-secondary">
            <Sparkles className="h-3.5 w-3.5" /> Fast Consultation
          </span>

          <h2 className="mt-4 text-3xl font-black text-secondary sm:text-4xl lg:text-5xl tracking-tight max-w-2xl mx-auto">
            Ready to Start Your Next Milestone Project?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base font-medium text-secondary/90 leading-relaxed">
            Get a free, no-obligation quote and architectural estimate within 24
            hours. Our senior estimators will walk you through costs, permits,
            and timelines.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 items-center">
            <Button href="#contact" variant="outline-light" data-cursor="Quote">
              Request Free Consultation{" "}
              <ArrowRight className="ml-2 inline h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
