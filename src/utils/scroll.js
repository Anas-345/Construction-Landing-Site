// Custom ultra-smooth scroll animator with dynamic distance-based duration
// and quintic ease-in-out easing for a luxurious glide effect.

const NAV_OFFSET = 88; // sticky navbar height + breathing room
let activeRaf = null;

function easeInOutQuint(t) {
  return t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

/**
 * Smoothly scrolls to a target `#hash` element.
 * Dynamically computes duration based on scroll distance so long distance moves
 * glide smoothly instead of jumping fast.
 */
export function scrollToHash(hash, customDuration) {
  if (!hash || !hash.startsWith("#")) return;

  const target = document.querySelector(hash);
  if (!target) return;

  // Cancel any ongoing scroll animation
  if (activeRaf) {
    cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }

  const startY = window.scrollY;
  const targetY = Math.max(0, target.getBoundingClientRect().top + startY - NAV_OFFSET);
  const diff = targetY - startY;
  const distance = Math.abs(diff);

  if (distance < 4) {
    window.scrollTo(0, targetY);
    return;
  }

  // Calculate dynamic duration: short scroll (~1200ms), long scroll (~1800ms - 2400ms)
  const duration =
    customDuration || Math.min(Math.max(1200, Math.pow(distance, 0.42) * 55), 2400);

  const start = performance.now();

  // Cancel animation if user manually scrolls with wheel or touch
  const cancelOnUserScroll = () => {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = null;
    }
    cleanupListeners();
  };

  const cleanupListeners = () => {
    window.removeEventListener("wheel", cancelOnUserScroll);
    window.removeEventListener("touchmove", cancelOnUserScroll);
  };

  window.addEventListener("wheel", cancelOnUserScroll, { passive: true, once: true });
  window.addEventListener("touchmove", cancelOnUserScroll, { passive: true, once: true });

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutQuint(progress);

    window.scrollTo(0, startY + diff * easedProgress);

    if (progress < 1) {
      activeRaf = requestAnimationFrame(step);
    } else {
      activeRaf = null;
      cleanupListeners();
    }
  };

  activeRaf = requestAnimationFrame(step);
}
