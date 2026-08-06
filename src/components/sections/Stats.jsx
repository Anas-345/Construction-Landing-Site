import Container from "../common/Container.jsx";
import Reveal from "../common/Reveal.jsx";
import CountUp from "../common/CountUp.jsx";
import SpotlightCard from "../common/SpotlightCard.jsx";
import { stats } from "../../data/data.js";

export default function Stats() {
  return (
    <section
      id="stats"
      className="relative overflow-hidden bg-gradient-dark text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <Container className="relative z-10">
        <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} direction="up" delay={i * 100}>
              <SpotlightCard className="group flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-6 py-8 shadow-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-primary shadow-inner transition duration-300 group-hover:rotate-6 group-hover:bg-gradient-brand group-hover:text-secondary">
                  <stat.icon className="h-8 w-8" />
                </span>

                <div className="mt-6 text-gradient text-4xl font-black sm:text-5xl tracking-tight">
                  <CountUp value={stat.value} duration={2.2} />
                </div>

                <span className="mt-2 text-sm font-bold uppercase tracking-wider text-white">
                  {stat.label}
                </span>

                <span className="mt-1 text-xs text-slate-400 font-medium">
                  {stat.detail}
                </span>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
