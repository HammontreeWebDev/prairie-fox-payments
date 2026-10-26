/**
 * Prairie Fox wordmark. Typography matched to the official logo:
 * Libre Baskerville serif, all caps, fox-green with rule line.
 */
export default function LogoWordmark({
  variant = "dark",
  size = "md",
  className = "",
  align = "center",
}) {
  const isLight = variant === "light";
  const color = isLight ? "text-cream" : "text-fox-green";
  const ruleColor = isLight ? "bg-cream/60" : "bg-fox-green";

  const primarySize =
    size === "sm"
      ? "text-[0.65rem] sm:text-xs tracking-[0.18em]"
      : size === "lg"
        ? "text-xl sm:text-2xl md:text-[1.65rem] tracking-[0.12em]"
        : "text-sm sm:text-base md:text-lg tracking-[0.14em]";

  const secondarySize =
    size === "sm"
      ? "text-[0.45rem] sm:text-[0.55rem] tracking-[0.28em]"
      : size === "lg"
        ? "text-[0.55rem] sm:text-xs md:text-sm tracking-[0.32em]"
        : "text-[0.5rem] sm:text-[0.6rem] md:text-xs tracking-[0.3em]";

  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
        ? "items-end text-right"
        : "items-center text-center";

  const ruleAlign =
    align === "left" ? "self-start" : align === "right" ? "self-end" : "self-center";

  return (
    <span className={`flex flex-col ${alignClass} ${className}`}>
      <span
        className={`font-serif font-bold uppercase leading-none ${primarySize} ${color}`}
      >
        Prairie Fox
      </span>
      <span
        className={`font-serif font-bold uppercase leading-tight mt-1 ${secondarySize} ${color}`}
      >
        Payment Solutions
      </span>
      <span
        className={`block h-px mt-2 ${ruleColor} ${ruleAlign} ${size === "sm" ? "w-full" : size === "lg" ? "w-full max-w-[280px]" : "w-full max-w-[200px]"}`}
        aria-hidden="true"
      />
    </span>
  );
}
