import { Construction } from "lucide-react";
import Container from "../common/Container.jsx";
import { contacts, quickLinks, socials } from "../../data/data.js";

export default function Footer() {
  return (
    <footer className="bg-gradient-dark text-slate-300">
      <Container className="grid gap-10 py-16 sm:py-20 lg:py-24 md:grid-cols-3">
        <div>
          <a href="#home" className="group flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand text-white transition group-hover:rotate-6">
              <Construction className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold text-white">
              Build<span className="text-primary">Right</span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed">
            Delivering quality residential and commercial construction for over
            two decades. Built on trust, craftsmanship, and on-time delivery.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-slate-200 transition hover:bg-gradient-brand hover:text-white"
              >
                <s.Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:justify-self-center">
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-primary">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            {contacts.map((c, i) => (
              <li key={i} className="flex items-start gap-3">
                <c.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} BuildRight Construction. All rights
            reserved.
          </p>
          <p>
            Built with <span className="text-primary">React</span> &{" "}
            <span className="text-primary">Tailwind CSS</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
