import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function SectionHeading({
  title,
  subtitle,
  label,
  align = "center",
  light = false,
  className = "",
}) {
  const alignClass =
    align === "center"
      ? "text-center mx-auto"
      : align === "left"
        ? "text-left"
        : "text-right ml-auto";

  return (
    <Reveal className={`max-w-3xl mb-14 md:mb-16 ${alignClass} ${className}`}>
      {label && <SectionLabel light={light}>{label}</SectionLabel>}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-display leading-[1.1] text-balance ${light ? "text-cream" : "text-fox-green"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed font-body ${light ? "text-cream/75" : "text-charcoal-light"}`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
