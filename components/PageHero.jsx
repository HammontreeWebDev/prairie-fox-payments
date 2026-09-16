import Reveal from "./Reveal";
import SectionLabel from "./SectionLabel";

export default function PageHero({ label, title, subtitle, children }) {
  return (
    <section className="relative bg-fox-green overflow-hidden grain">
      <div className="absolute inset-0 bg-gradient-to-br from-fox-green via-fox-green-mid to-fox-green-dark" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage/10 blob-sage blur-3xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/10 blob-gold blur-3xl translate-y-1/2 -translate-x-1/4" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <Reveal>
          {label && <SectionLabel light>{label}</SectionLabel>}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display text-cream leading-[1.05] max-w-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg md:text-xl text-cream/75 leading-relaxed max-w-2xl font-body">
              {subtitle}
            </p>
          )}
          {children}
        </Reveal>
      </div>

      <div className="relative z-10 h-8 bg-cream section-wave -mb-1" />
    </section>
  );
}
