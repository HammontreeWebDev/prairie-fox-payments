import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { industries } from "@/lib/site-data";

export const metadata = {
  title: "Industries",
  description:
    "Payment processing and POS solutions for restaurants, retail, automotive, farm and ranch, home services, medical practices, and more.",
};

// Varied block widths give the grid rhythm; indexes 0 and 3 run double-wide so
// the seven cards resolve into three even rows on desktop.
const wideIndexes = [0, 3];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        label="Industries"
        title="Every business takes payments a little differently."
        subtitle="We've built deep experience across these industries—and if yours isn't listed, that doesn't mean we can't help."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 sm:auto-rows-fr">
            {industries.map((industry, i) => {
              const isWide = wideIndexes.includes(i);
              const isDark = i === 0;

              return (
                <Reveal
                  key={industry.slug}
                  delay={i * 0.05}
                  className={isWide ? "sm:col-span-2" : ""}
                >
                  <article
                    id={industry.slug}
                    className={`group relative isolate flex h-full flex-col overflow-hidden scroll-mt-28 rounded-[2rem] border p-8 md:p-9 transition-all duration-300 ${
                      isDark
                        ? "bg-fox-green border-fox-green hover:border-gold/45"
                        : "bg-white border-sage/25 hover:border-fox-green/30 hover:shadow-md"
                    }`}
                  >
                    <span
                      className={`pointer-events-none absolute -right-16 -bottom-20 -z-10 w-56 h-56 blur-2xl transition-transform duration-700 group-hover:scale-110 ${
                        isDark ? "bg-gold/15 blob-gold" : "bg-sage/15 blob-sage"
                      }`}
                    />

                    <span
                      className={`grid place-items-center w-12 h-12 flex-shrink-0 rounded-2xl border ${
                        isDark
                          ? "bg-cream/10 border-cream/15 text-gold-light"
                          : "bg-fox-green/5 border-sage/25 text-fox-green"
                      }`}
                    >
                      <Icon name={industry.icon} className="w-[1.35rem] h-[1.35rem]" />
                    </span>

                    <div
                      className={
                        isWide
                          ? "mt-6 md:mt-7 md:flex md:items-start md:gap-10"
                          : "mt-6 md:mt-7"
                      }
                    >
                      <h2
                        className={`font-display leading-tight ${
                          isWide
                            ? "text-2xl md:text-3xl md:w-2/5 md:flex-shrink-0"
                            : "text-xl md:text-2xl"
                        } ${isDark ? "text-cream" : "text-fox-green"}`}
                      >
                        {industry.title}
                      </h2>
                      <p
                        className={`font-body leading-relaxed ${
                          isWide ? "mt-4 md:mt-0 md:flex-1 text-lg" : "mt-3"
                        } ${isDark ? "text-cream/75" : "text-charcoal-light"}`}
                      >
                        {industry.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="rounded-[2rem] bg-fox-green/5 border border-fox-green/15 p-8 md:p-10 text-center mt-12">
              <h3 className="font-display text-2xl text-fox-green mb-3">
                Don&apos;t see your industry?
              </h3>
              <p className="text-charcoal-light font-body max-w-xl mx-auto mb-6">
                If you accept payments and want someone who helps you figure this
                stuff out, we should talk.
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
