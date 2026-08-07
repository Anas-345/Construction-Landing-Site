import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { MapPin, Phone, Mail, Clock, Target, Wallet, Trophy, ShieldCheck, FileCheck, Layers, Hammer, Key, Award, Users } from "lucide-react";

export const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const contacts = [
  { icon: MapPin, text: "123 Foundation Ave, Austin, TX 78701" },
  { icon: Phone, text: "+1 (555) 012-3456" },
  { icon: Mail, text: "hello@buildright.com" },
  { icon: Clock, text: "Mon – Sat: 8:00 AM – 6:00 PM" },
];

export const socials = [
  { Icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { Icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
  { Icon: FaXTwitter, label: "Twitter / X", href: "https://x.com" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Stats", href: "#stats" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const values = [
  { icon: Target, title: "On Time", text: "Schedules are strictly respected with transparent timeline updates." },
  { icon: Wallet, title: "On Budget", text: "Fixed transparent pricing with zero surprise extra costs." },
  { icon: Trophy, title: "Quality First", text: "Engineered materials and master certified craftsmanship." },
  { icon: ShieldCheck, title: "Safety Focused", text: "OSHA-certified crews with rigorous site safety standards." },
];

export const processSteps = [
  {
    step: "01",
    title: "Consultation & Scope",
    icon: FileCheck,
    desc: "We discuss your vision, budget, site constraints, and structural needs to build an airtight plan.",
  },
  {
    step: "02",
    title: "Design & Permits",
    icon: Layers,
    desc: "3D architectural modeling, engineering calculations, and securing all municipal building permits.",
  },
  {
    step: "03",
    title: "Precision Construction",
    icon: Hammer,
    desc: "Foundation, framing, utility installation, and craftsmanship with daily site management.",
  },
  {
    step: "04",
    title: "Handover & Warranty",
    icon: Key,
    desc: "Final walkthrough inspection, white-glove cleaning, and handing over your key with a 10-year warranty.",
  },
];

export const stats = [
  { icon: Award, value: "25+", label: "Years in Business", detail: "Established legacy since 2002" },
  { icon: Hammer, value: "480+", label: "Projects Completed", detail: "Residential & commercial" },
  { icon: Clock, value: "98%", label: "On-Time Delivery", detail: "Strict milestone tracking" },
  { icon: Users, value: "120", label: "Master Craftsmen", detail: "Certified in-house trade crew" },
];

export const contactInfo = [
  { icon: MapPin, lines: ["123 Foundation Ave, Suite 400", "Austin, TX 78701"] },
  { icon: Phone, lines: ["+1 (555) 012-3456", "Direct Desk: +1 (555) 019-8822"] },
  { icon: Mail, lines: ["hello@buildright.com", "bids@buildright.com"] },
  { icon: Clock, lines: ["Mon – Sat: 8:00 AM – 6:00 PM", "Sunday: Closed"] },
];