import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import TiltCard from "../common/TiltCard.jsx";
import { team } from "../../data/team.js";

export default function Team() {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-28 relative">
      <Container>
        <Reveal direction="up">
          <SectionHeading
            eyebrow="Meet the Team"
            title="Leadership & Engineering Minds"
            subtitle="Experienced industry veterans committed to architectural safety, innovation, and client satisfaction."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <Reveal key={member.id} direction="up" delay={i * 100}>
              <TiltCard tiltMaxAngle={8} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-6 text-center shadow-xl ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:bg-secondary-light dark:ring-white/10">
                  <div className="relative mx-auto h-24 w-24">
                    <span className="grid h-full w-full place-items-center rounded-full bg-gradient-brand text-3xl font-black text-secondary shadow-xl transition duration-300 group-hover:scale-105">
                      {member.initials}
                    </span>
                    <span
                      title="Available for projects"
                      className="absolute bottom-0 right-0 grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-emerald-500 text-white shadow-md dark:border-secondary-light"
                    >
                      <CheckCircle className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-ink-dark dark:text-white">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-primary">
                    {member.role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-300">
                    {member.bio}
                  </p>

                  <div className="mt-6 flex justify-center gap-2">
                    {[
                      { Icon: Mail, label: "Email", href: "#contact" },
                      {
                        Icon: FaLinkedinIn,
                        label: "LinkedIn",
                        href: "#contact",
                      },
                      { Icon: FaXTwitter, label: "Twitter", href: "#contact" },
                    ].map((s, idx) => (
                      <motion.a
                        key={idx}
                        whileHover={{ scale: 1.15, rotate: 6 }}
                        whileTap={{ scale: 0.9 }}
                        href={s.href}
                        aria-label={s.label}
                        className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-ink-dark transition hover:bg-gradient-brand hover:text-secondary dark:bg-secondary dark:text-white"
                      >
                        <s.Icon className="h-4 w-4" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
