export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}) {
  const alignClass =
    align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={`flex flex-col ${alignClass} mb-12 max-w-2xl mx-auto`}>
      {eyebrow && (
        <span className="uppercase tracking-widest text-sm font-semibold text-primary">
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-3 text-3xl sm:text-4xl font-bold ${
          light ? "text-white" : "text-ink-dark dark:text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg ${
            light ? "text-slate-300" : "text-ink dark:text-slate-300"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
