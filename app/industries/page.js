import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import { primaryIndustries, secondaryIndustries } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries",
  description:
    "Firearms POS with electronic 4473s and bound book integration, FFL-friendly payment processing, restaurant POS, and payments for service businesses, plus retail, automotive, farm and ranch, and medical practices.",
  path: "/industries",
});

const panelThemes = [
  {
    panel: "bg-fox-green border-fox-green",
    title: "text-cream",
    body: "text-cream/75",
    eyebrow: "text-gold-light",
    tile: "bg-gold text-fox-green-dark",
    chip: "bg-cream/10 text-cream/85",
    card: "bg-cream/5 border-cream/10",
    cardTitle: "text-gold-light",
    cardBody: "text-cream/70",
    button: "gold",
  },
  {
    panel: "bg-white border-sage/25",
    title: "text-fox-green",
    body: "text-charcoal-light",
    eyebrow: "text-gold",
    tile: "bg-fox-green text-gold-light",
    chip: "bg-cream border border-sage/25 text-fox-green/80",
    card: "bg-cream/70 border-sage/20",
    cardTitle: "text-fox-green",
    cardBody: "text-charcoal-light",
    button: "primary",
  },
  {
    panel: "bg-cream-dark border-sage/25",
    title: "text-fox-green",
    body: "text-charcoal-light",
    eyebrow: "text-gold",
    tile: "bg-fox-green text-gold-light",
    chip: "bg-white border border-sage/25 text-fox-green/80",
    card: "bg-white border-sage/20",
    cardTitle: "text-fox-green",
    cardBody: "text-charcoal-light",
    button: "primary",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Every business takes payments a little differently."
        subtitle="We go deepest in three industries. If yours isn't one of them, that doesn't mean we can't help."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-8">
          {primaryIndustries.map((industry, i) => {
            const t = panelThemes[i % panelThemes.length];
            const flip = i % 2 === 1;

            return (
              <Reveal key={industry.slug}>
                <article
                  id={industry.slug}
                  className={`relative isolate overflow-hidden scroll-mt-24 rounded-[2.25rem] border p-7 sm:p-10 lg:p-14 ${t.panel}`}
                >
                  {i === 0 && (
                    <div className="absolute -right-32 -top-32 -z-10 w-[28rem] h-[28rem] bg-gold/10 blob-gold blur-3xl" />
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                    <header
                      className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}
                    >
                      <span
                        className={`grid place-items-center w-16 h-16 rounded-2xl shadow-sm ${t.tile}`}
                      >
                        <Icon name={industry.icon} className="w-7 h-7" />
                      </span>
                      <p
                        className={`mt-7 font-sans text-xs font-bold uppercase tracking-[0.22em] ${t.eyebrow}`}
                      >
                        Primary industry
                      </p>
                      <h2
                        className={`mt-3 font-display text-[2.1rem] sm:text-4xl md:text-5xl leading-[1.05] text-balance ${t.title}`}
                      >
                        {industry.title}
                      </h2>
                      <p
                        className={`mt-5 font-body text-base md:text-lg leading-relaxed text-pretty ${t.body}`}
                      >
                        {industry.description}
                      </p>
                      <ul
                        className="mt-6 flex flex-wrap gap-2"
                        aria-label={`${industry.title} businesses we serve`}
                      >
                        {industry.who.map((who) => (
                          <li
                            key={who}
                            className={`rounded-full px-3.5 py-1.5 font-sans text-[0.7rem] font-semibold uppercase tracking-wide ${t.chip}`}
                          >
                            {who}
                          </li>
                        ))}
                      </ul>
                      {industry.closing && (
                        <p
                          className={`mt-8 font-display text-xl leading-snug text-pretty ${t.title}`}
                        >
                          {industry.closing}
                        </p>
                      )}
                      <div className={industry.closing ? "mt-5" : "mt-8"}>
                        <Button href="/contact" variant={t.button}>
                          Start a Conversation
                        </Button>
                      </div>
                    </header>

                    <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
                      <p
                        className={`font-sans text-xs font-bold uppercase tracking-[0.22em] mb-5 ${t.eyebrow}`}
                      >
                        {industry.painPointsLabel ?? "Where we help"}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {industry.painPoints.map((point) => (
                          <li
                            key={point.title}
                            className={`rounded-2xl border p-5 sm:last:odd:col-span-2 ${t.card}`}
                          >
                            <p
                              className={`font-display text-lg leading-snug ${t.cardTitle}`}
                            >
                              {point.title}
                            </p>
                            <p
                              className={`mt-1.5 font-body text-sm leading-relaxed ${t.cardBody}`}
                            >
                              {point.body}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section
        id="more-industries"
        className="py-16 md:py-24 bg-white scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Also serving"
            title="Other industries we work with"
            subtitle="Smaller verticals where the same approach applies: understand the business first, then find the right fit."
            align="left"
            className="max-w-2xl!"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 md:gap-5">
            {secondaryIndustries.map((industry, i) => (
              <Reveal
                key={industry.slug}
                delay={i * 0.05}
                className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}
              >
                <article
                  id={industry.slug}
                  className="h-full scroll-mt-24 rounded-[1.75rem] border border-sage/25 bg-cream/60 p-7 md:p-8"
                >
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-white border border-sage/25 text-fox-green">
                    <Icon name={industry.icon} className="w-5 h-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl md:text-2xl text-fox-green">
                    {industry.title}
                  </h3>
                  <p className="mt-2 font-body text-charcoal-light leading-relaxed">
                    {industry.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="rounded-[2rem] bg-fox-green/5 border border-fox-green/15 p-8 md:p-10 text-center mt-12">
              <h3 className="font-display text-2xl text-fox-green mb-3">
                Don&apos;t see your industry?
              </h3>
              <p className="text-charcoal-light font-body max-w-xl mx-auto mb-6">
                If you accept payments and want someone who helps you figure
                this stuff out, we should talk.
              </p>
              <Button href="/contact" variant="primary">
                Let&apos;s Talk
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
