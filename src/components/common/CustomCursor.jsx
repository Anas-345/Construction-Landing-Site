import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = null;

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      if (labelRef.current) {
        labelRef.current.style.left = `${ringX}px`;
        labelRef.current.style.top = `${ringY}px`;
      }
      raf = null;
      if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
        raf = requestAnimationFrame(loop);
      }
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
      if (raf === null) raf = requestAnimationFrame(loop);
    };

    const onOver = (e) => {
      const interactive = e.target.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor]"
      );

      if (interactive) {
        ringRef.current?.classList.add("is-active");
        const customText = interactive.getAttribute("data-cursor");
        if (customText) {
          setCursorText(customText);
          ringRef.current?.classList.add("is-labeled");
        } else {
          setCursorText("");
          ringRef.current?.classList.remove("is-labeled");
        }
      } else {
        ringRef.current?.classList.remove("is-active", "is-labeled");
        setCursorText("");
      }
    };

    const onMouseDown = () => {
      ringRef.current?.classList.add("is-clicked");
    };
    const onMouseUp = () => {
      ringRef.current?.classList.remove("is-clicked");
    };

    const onLeave = () => {
      ringRef.current?.classList.add("is-hidden");
      dotRef.current?.classList.add("is-hidden");
    };
    const onEnter = () => {
      ringRef.current?.classList.remove("is-hidden");
      dotRef.current?.classList.remove("is-hidden");
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} aria-hidden className="custom-cursor-ring flex items-center justify-center">
        {cursorText && (
          <span
            ref={labelRef}
            className="pointer-events-none text-[10px] font-bold uppercase tracking-wider text-secondary transition-opacity duration-200"
          >
            {cursorText}
          </span>
        )}
      </div>
      <div ref={dotRef} aria-hidden className="custom-cursor-dot" />
    </>
  );
}
