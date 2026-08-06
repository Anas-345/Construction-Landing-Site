import { useEffect, useRef, useState } from "react";

export default function CountUp({ value, duration = 2, className = "" }) {
  const [count, setCount] = useState("0");
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  const numericMatch = String(value).match(/(\d+)/);
  const targetNum = numericMatch ? parseInt(numericMatch[0], 10) : 0;
  const prefix =
    String(value).split(numericMatch ? numericMatch[0] : "")[0] || "";
  const suffix =
    String(value).split(numericMatch ? numericMatch[0] : "")[1] || "";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            let startTime = null;

            const animate = (timestamp) => {
              if (!startTime) startTime = timestamp;
              const progress = Math.min(
                (timestamp - startTime) / (duration * 1000),
                1,
              );
              const easeOut = 1 - Math.pow(1 - progress, 3);
              const currentVal = Math.floor(easeOut * targetNum);
              setCount(currentVal.toString());

              if (progress < 1) {
                requestAnimationFrame(animate);
              } else {
                setCount(targetNum.toString());
              }
            };

            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetNum, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
