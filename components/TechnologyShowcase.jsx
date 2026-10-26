import Image from "next/image";
import Reveal from "./Reveal";

/**
 * Hardware and platform lineup. Each item is `{ name, image }` where `image`
 * is `{ src, alt, width, height }` or null. Without an image the tile shows
 * the platform name only, so the section reads as finished either way.
 */
export default function TechnologyShowcase({ items }) {
  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
      {items.map((item, i) => (
        <li key={item.name}>
          <Reveal delay={i * 0.04} className="h-full">
            <div className="h-full flex flex-col rounded-[1.5rem] border border-cream/10 bg-cream/5 overflow-hidden">
              {item.image && (
                <div className="relative aspect-[4/3] bg-cream">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-contain p-5"
                  />
                </div>
              )}
              <p
                className={`font-display text-cream leading-tight px-5 ${
                  item.image
                    ? "py-4 text-lg"
                    : "flex-1 grid place-items-center text-center py-10 md:py-12 text-xl md:text-2xl"
                }`}
              >
                {item.name}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
