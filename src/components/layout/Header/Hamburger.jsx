import { Menu, Moon, Sun } from "lucide-react";

export default function Hamburger({ toggleTheme, dark, open, setOpen }) {
  return (
    <div className="flex items-center gap-2 lg:hidden">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        className="grid h-10 w-10 place-items-center rounded-full text-slate-200 transition hover:bg-white/10 hover:text-primary"
      >
        {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white focus:outline-none"
      >
        <Menu className="h-6 w-6" />
      </button>
    </div>
  );
}
