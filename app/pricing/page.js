import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { pricingOptions } from "@/lib/site-data";

export const metadata = {
  title: "Pricing Options",
  description:
    "Traditional processing, compliant surcharge programs, and dual pricing—explained clearly so you can choose what fits your business.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title="There's no single best pricing model."
        subtitle="The right approach depends on how your business operates, how customers pay, and what you're trying to accomplish."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Your options"
            title="Three ways to think about processing costs"
            subtitle="We're not a 'lowest rates guaranteed' company. We help you understand what you're actually paying—and whether there's a better structure."
            align="left"
            className="max-w-none mb-12"
          />

          <div className="space-y-6">
            {pricingOptions.map((option, i) => (
              <Reveal key={option.title} delay={i * 0.08}>
                <article className="rounded-[2rem] bg-white border border-sage/25 p-8 md:p-10 hover:shadow-md transition-shadow">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-gold">
                    Option {i + 1}
                  </span>
                  <h2 className="font-display text-2xl md:text-3xl text-fox-green mt-2 mb-4">
                    {option.title}
                  </h2>
                  <p className="text-charcoal-light leading-relaxed font-body mb-6">
                    {option.description}
                  </p>
                  <div className="rounded-2xl bg-cream border border-sage/20 p-5">
                    <p className="font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-1">
                      Best for
                    </p>
                    <p className="text-charcoal-light font-body text-sm">
                      {option.bestFor}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-16 rounded-[2rem] bg-fox-green text-cream p-8 md:p-10">
              <h3 className="font-display text-2xl mb-6">What we won&apos;t do</h3>
              <ul className="space-y-3 font-body text-cream/80">
                {[
                  "Quote you a rate without understanding your business",
                  "Push surcharge or dual pricing when traditional processing is the better fit",
                  "Hide fees in fine print or bury costs in your statement",
                  "Guarantee the lowest rate in town—we guarantee honest evaluation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-gold-light">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="text-center mt-12">
            <Button href="/contact" variant="primary" size="lg">
              Let&apos;s Look at the Numbers
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
