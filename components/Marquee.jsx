export default function Marquee({ items, speed = "normal", className = "" }) {
  const speedClass = speed === "slow" ? "animate-marquee-slow" : "animate-marquee";
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`inline-flex ${speedClass}`}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center mx-6 md:mx-10 text-sm md:text-base font-sans font-semibold uppercase tracking-[0.2em] text-fox-green/70"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold mr-6 md:mr-10 flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
