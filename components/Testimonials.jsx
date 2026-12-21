import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpeechBubble from "./SpeechBubble";

/**
 * Merchant testimonial section. Renders nothing until `items` has entries,
 * so it can stay wired into a page while no approved quotes exist. A single
 * quote gets a featured layout; two or more become a grid.
 * Item shape is documented on `testimonials` in lib/site-data.js.
 */
export default function Testimonials({ items, label, title, subtitle }) {
  if (!items?.length) return null;

  if (items.length === 1) {
    const [t] = items;
    return (
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                label={label}
                title={title}
                subtitle={subtitle}
                align="left"
                className="max-w-none! mb-0!"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 pb-3">
              <SpeechBubble
                author={t.name}
                role={t.business}
                theme={t.theme}
                logo={t.logo}
                dark
                large
              >
                {t.quote}
              </SpeechBubble>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading label={label} title={title} subtitle={subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch">
          {items.map((t, i) => (
            <Reveal key={`${t.name}-${t.business}`} delay={i * 0.1}>
              <SpeechBubble
                author={t.name}
                role={t.business}
                theme={t.theme}
                logo={t.logo}
                dark={i % 3 === 1}
              >
                {t.quote}
              </SpeechBubble>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
