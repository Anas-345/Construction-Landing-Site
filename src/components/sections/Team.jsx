import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, RotateCw, Award, Briefcase, Sparkles } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Reveal from "../common/Reveal.jsx";
import { team } from "../../data/team.js";

export default function Team() {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => {
            const isFlipped = !!flippedCards[member.id];
            return (
              <Reveal key={member.id} direction="up" delay={i * 120}>
                {/* 3D Flip Card Container */}
                <div
                  className="group relative h-[380px] w-full cursor-pointer [perspective:1000px]"
                  onClick={() => toggleFlip(member.id)}
                >
                  <div
                    className={`relative h-full w-full rounded-3xl transition-transform duration-700 [transform-style:preserve-3d] shadow-xl ${
                      isFlipped ? "[transform:rotateY(180deg)]" : ""
                    }`}
                  >
                    {/* FRONT SIDE */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl border border-slate-200 bg-white p-6 [backface-visibility:hidden] dark:border-white/10 dark:bg-secondary-light flex flex-col justify-between items-center text-center">
                      <div className="w-full flex justify-between items-center text-xs font-semibold text-slate-400">
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-primary font-bold">
                          <Award className="h-3 w-3" /> {member.experience}
                        </span>
                        <span className="flex items-center gap-1 text-emerald-500 font-medium">
                          <CheckCircle className="h-3.5 w-3.5" /> Active
                        </span>
                      </div>

                      {/* Initials / Avatar Circle */}
                      <div className="relative mt-2 h-24 w-24">
                        <span className="grid h-full w-full place-items-center rounded-full bg-gradient-brand text-3xl font-black text-white shadow-xl shadow-primary/20 transition duration-300 group-hover:scale-105">
                          {member.initials}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold text-ink-dark dark:text-white">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                          {member.role}
                        </p>
                      </div>

                      <div className="w-full rounded-2xl bg-slate-50 p-3 text-xs text-slate-500 dark:bg-secondary/60 dark:text-slate-300">
                        <p className="font-semibold text-ink-dark dark:text-white flex items-center justify-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-primary" /> {member.specialty}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFlip(member.id);
                        }}
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gradient-brand px-4 py-1.5 text-xs font-bold text-white shadow-md transition hover:scale-105"
                      >
                        Flip for Bio <RotateCw className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* BACK SIDE */}
                    <div className="absolute inset-0 h-full w-full rounded-3xl border border-primary/30 bg-gradient-dark p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-between items-center text-center shadow-2xl">
                      <div className="w-full flex justify-between items-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" /> Executive Bio
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          {member.projectsCount}
                        </span>
                      </div>

                      <div className="my-auto px-1">
                        <h4 className="text-base font-extrabold text-white">
                          {member.name}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {member.bio}
                        </p>
                      </div>

                      {/* Social icons */}
                      <div className="flex justify-center gap-2">
                        {[
                          { Icon: Mail, label: "Email", href: "#contact" },
                          { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
                          { Icon: FaXTwitter, label: "Twitter", href: "https://x.com" },
                        ].map((s, idx) => (
                          <a
                            key={idx}
                            href={s.href}
                            target={s.href.startsWith("http") ? "_blank" : "_self"}
                            rel={s.href.startsWith("http") ? "noopener noreferrer" : ""}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={s.label}
                            className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gradient-brand hover:text-white"
                          >
                            <s.Icon className="h-4 w-4" />
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFlip(member.id);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                      >
                        Back to Profile <RotateCw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
