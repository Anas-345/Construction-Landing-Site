import { scrollToHash } from "../../utils/scroll.js";

export const buttonStyles = {
  primary:
    "inline-flex items-center justify-center rounded-full bg-gradient-brand px-6 py-3 text-center font-semibold text-secondary shadow-[0_8px_20px_-6px_rgba(249,115,22,0.55)] transition duration-200 hover:-translate-y-0.5 hover:opacity-95 hover:shadow-[0_12px_26px_-6px_rgba(249,115,22,0.65)]",
  outline:
    "inline-flex items-center justify-center rounded-full border-2 border-primary px-6 py-3 text-center font-semibold text-primary transition duration-200 hover:bg-primary hover:text-secondary",
  "outline-light":
    "inline-flex items-center justify-center rounded-full border-2 border-white/70 px-6 py-3 text-center font-semibold text-white transition duration-200 hover:bg-white hover:text-secondary",
};

export default function Button({
  href,
  variant,
  className = "",
  children,
  onClick,
  ...rest
}) {
  const cls =
    `${buttonStyles[variant] || buttonStyles.primary} ${className}`.trim();

  function handleClick(e) {
    if (onClick) onClick(e);
    if (href && href.startsWith("#")) {
      e.preventDefault();
      scrollToHash(href);
    }
  }

  if (href) {
    return (
      <a href={href} className={cls} onClick={handleClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={cls} onClick={handleClick} {...rest}>
      {children}
    </button>
  );
}
