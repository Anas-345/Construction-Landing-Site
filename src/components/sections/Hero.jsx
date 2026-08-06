import { motion } from "framer-motion";
import { HardHat, ArrowRight, ShieldCheck, Clock, CheckCircle2, Sparkles } from "lucide-react";
import Container from "../common/Container.jsx";
import Button from "../common/Button.jsx";
import Reveal from "../common/Reveal.jsx";
import TiltCard from "../common/TiltCard.jsx";
import ParticleBackground from "../common/ParticleBackground.jsx";

const heroImg =
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80";

const badges = [
  { icon: ShieldCheck, title: "Licensed & Insured", sub: "Certified general contractors" },
  { icon: Clock, title: "On-Time Delivery", sub: "98% track record on schedule" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero text-white min-h-[90vh] flex items-center">
      {/* Particle Canvas Overlay */}
      <ParticleBackground />

      <Container className="relative z-10 py-16 sm:py-20 lg:py-28 grid items-center gap-12 lg:grid-cols-2">
        {/* Left Copy */}
        <Reveal direction="up" duration={0.7}>
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-white/10 px-4 py-1.5 text-xs font-semibold text-primary backdrop-blur-md shadow-lg shadow-primary/10"
          >
            <HardHat className="h-4 w-4 animate-bounce" />
            <span>Trusted Builders Since 2002</span>
            <span className="flex h-2 w-2 rounded-full bg-primary animate-ping" />
          </motion.span>

          <h1 className="mt-6 text-4xl font-black leading-[1.1] sm:text-5xl lg:text-6xl tracking-tight">
            We Build Spaces You'll{" "}
            <span className="text-gradient drop-shadow-sm">Love to Live & Work In</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            From custom luxury residences to commercial landmarks, BuildRight delivers
            unmatched quality construction on time and on budget. Let's build your vision together.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <Button href="#contact" data-cursor="Build">
              Start Your Project <ArrowRight className="ml-2 inline h-4 w-4" />
            </Button>
            <Button href="#projects" variant="outline-light" data-cursor="View">
              View Our Work
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-2">
            {badges.map((b, idx) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.15 }}
                whileHover={{ y: -4, borderColor: "rgba(249, 115, 22, 0.4)" }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-brand text-secondary shadow-md">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{b.title}</p>
                  <p className="text-xs text-slate-300">{b.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>

        {/* Right Image with 3D Tilt & Floating Stat Cards */}
        <Reveal direction="zoom" delay={200} className="relative">
          <TiltCard tiltMaxAngle={8} className="rounded-3xl">
            <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20 group">
              <img
                src={heroImg}
                alt="Modern luxury construction site"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* Badge overlay on image */}
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/20">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Premium Quality Guarantee
              </div>
            </div>
          </TiltCard>

          {/* Floating stat card 1 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 -bottom-6 hidden rounded-2xl border border-white/20 bg-gradient-brand px-6 py-4 text-secondary shadow-2xl sm:block"
          >
            <p className="text-3xl font-black leading-none">25+</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider">Years of Excellence</p>
          </motion.div>

          {/* Floating stat card 2 */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 top-8 flex items-center gap-3 rounded-2xl border border-white/20 bg-secondary/90 px-4 py-3 text-white shadow-2xl backdrop-blur-xl"
          >
            <CheckCircle2 className="h-7 w-7 text-primary" />
            <div>
              <p className="text-sm font-bold leading-none">480+ Projects</p>
              <p className="mt-1 text-xs text-slate-300">Delivered with perfection</p>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </section>
  );
}
