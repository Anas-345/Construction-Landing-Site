import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToHash } from "../../utils/scroll.js";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const currentScroll = window.scrollY;
      const progress = (currentScroll / totalHeight) * 100;
      setScrollProgress(progress);
      setShowTopBtn(currentScroll > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    scrollToHash("#home");
  };

  const circumference = 2 * Math.PI * 18; // radius = 18
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <>
      {/* Top Page Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-gradient-brand transition-all duration-150 ease-out shadow-[0_0_10px_#f97316]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Back to Top Button */}
      <div
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          showTopBtn ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-90 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="group relative grid h-12 w-12 place-items-center rounded-full bg-secondary text-primary shadow-2xl ring-1 ring-white/10 transition duration-300 hover:scale-110"
        >
          {/* Circular Progress Ring */}
          <svg className="absolute inset-0 h-12 w-12 -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="18"
              className="stroke-white/10"
              strokeWidth="3"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="18"
              className="stroke-primary transition-all duration-150"
              strokeWidth="3"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>

          <ArrowUp className="h-5 w-5 transition duration-300 group-hover:-translate-y-1" />
        </button>
      </div>
    </>
  );
}
