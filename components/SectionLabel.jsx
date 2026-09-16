export default function SectionLabel({ children, light = false, className = "" }) {
  return (
    <p
      className={`font-sans text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4 ${light ? "text-gold-light" : "text-gold"} ${className}`}
    >
      {children}
    </p>
  );
}
