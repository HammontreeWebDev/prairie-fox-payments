import Image from "next/image";
import Reveal from "./Reveal";

/**
 * Hardware lineup for dark sections. Items with an `image` get a product
 * "counter" tile; the rest are listed by name, so missing photos never leave
 * an empty tile. The first two pictured items get the wide tiles.
 */
export default function TechnologyShowcase({ items }) {
  const pictured = items.filter((item) => item.image);
  const named = items.filter((item) => !item.image);

  return (
    <div>
      <ul className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
        {pictured.map((item, i) => {
          const featured = i < 2;
          return (
            <li
              key={item.name}
              className={
                featured
                  ? `md:col-span-3 ${i === 0 ? "col-span-2" : ""}`
                  : "md:col-span-2"
              }
            >
              <Reveal delay={i * 0.05} className="h-full">
                <figure className="group h-full flex flex-col overflow-hidden rounded-[1.75rem] bg-white">
                  <div
                    className={`relative ${
                      i === 0
                        ? "aspect-[16/10]"
                        : featured
                          ? "aspect-[4/3] md:aspect-[16/10]"
                          : "aspect-[4/3]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-[12%] right-[12%] bottom-[8%] h-6 rounded-[50%] bg-fox-green-dark/15 blur-xl"
                    />
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes={
                        featured
                          ? "(max-width: 768px) 100vw, 600px"
                          : "(max-width: 768px) 50vw, 400px"
                      }
                      className="object-contain p-5 sm:p-7 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 border-t border-sage/20 px-5 py-4">
                    <span className="font-display text-lg md:text-xl text-fox-green leading-tight">
                      {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-gold"
                    />
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>

      {named.length > 0 && (
        <Reveal className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-gold-light shrink-0">
            Also available
          </p>
          <ul className="flex flex-wrap gap-2">
            {named.map((item) => (
              <li
                key={item.name}
                className="rounded-full border border-cream/20 px-4 py-2 font-display text-cream text-base"
              >
                {item.name}
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </div>
  );
}
