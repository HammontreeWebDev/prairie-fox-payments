import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import {
  pricingModels,
  pricingPromises,
  pricingDisclaimer,
  siteConfig,
} from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Three ways to save on card processing: Traditional, Cash Discount / Dual Pricing, and Compliant Surcharge. No contracts, next-day funding, and white-glove concierge service.",
  path: "/pricing",
});

const wontDo = [
  "Quote you a rate without understanding your business",
  "Push Compliant Surcharge or Cash Discount / Dual Pricing when Traditional is the better fit",
  "Hide fees in fine print or bury costs in your statement",
  "Promise the lowest rate in town. We promise an honest evaluation.",
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title="There's no single best pricing model."
        subtitle="The right approach depends on how your business operates, how customers pay, and what you're trying to accomplish."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Your options"
            title="Three ways to save"
            subtitle="We're not a 'lowest rates guaranteed' company. We help you understand what you're actually paying, and whether there's a better structure."
            align="left"
          />

          <ul className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {pricingModels.map((model, i) => (
              <li key={model.id} id={model.id} className="scroll-mt-28">
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-[2rem] bg-white border border-sage/25 p-7 md:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid place-items-center w-12 h-12 rounded-2xl bg-fox-green text-gold-light">
                        <Icon name={model.icon} className="w-[1.35rem] h-[1.35rem]" />
                      </span>
                      <span className="rounded-full bg-gold/15 px-3 py-1 font-sans text-[0.7rem] font-bold uppercase tracking-wider text-fox-green">
                        {model.whoPays}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-2xl md:text-[1.75rem] text-fox-green leading-tight lg:min-h-[2lh]">
                      {model.title}
                    </h2>
                    <p className="mt-4 flex items-baseline gap-3 border-y border-dashed border-sage/40 py-3">
                      <span className="font-display text-4xl text-gold leading-none whitespace-nowrap">
                        {model.savings}
                      </span>
                      <span className="font-sans text-[0.7rem] font-bold uppercase tracking-wider text-charcoal-light">
                        Average savings
                      </span>
                    </p>
                    <p className="mt-3 font-body text-charcoal-light leading-relaxed">
                      {model.description}
                    </p>

                    <dl className="mt-6 divide-y divide-sage/20 border-y border-sage/20">
                      <div className="py-4">
                        <dt className="font-sans text-[0.7rem] font-bold uppercase tracking-wider text-gold">
                          Your customer
                        </dt>
                        <dd className="mt-1 font-body text-sm text-charcoal leading-relaxed">
                          {model.customer}
                        </dd>
                      </div>
                      <div className="py-4">
                        <dt className="font-sans text-[0.7rem] font-bold uppercase tracking-wider text-gold">
                          Your business
                        </dt>
                        <dd className="mt-1 font-body text-sm text-charcoal leading-relaxed">
                          {model.merchant}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-auto pt-6">
                      <div className="rounded-2xl bg-cream border border-sage/20 p-5">
                        <p className="font-sans text-xs font-bold uppercase tracking-wider text-fox-green mb-1">
                          Best for
                        </p>
                        <p className="text-charcoal-light font-body text-sm leading-relaxed">
                          {model.bestFor}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal>
            <section
              aria-labelledby="every-program"
              className="mt-8 rounded-[2rem] bg-fox-green text-cream p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <h2
                id="every-program"
                className="lg:col-span-3 font-display text-2xl md:text-3xl leading-tight text-balance"
              >
                Every program includes
              </h2>
              <ul className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-cream/15">
                {pricingPromises.map((promise) => (
                  <li key={promise.title} className="md:px-7 first:md:pl-0">
                    <p className="font-display text-xl text-gold-light">
                      {promise.title}
                    </p>
                    <p className="mt-2 font-body text-cream/75 leading-relaxed">
                      {promise.body}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <aside
              aria-label="Pricing program disclaimer"
              className="mt-8 rounded-2xl border border-gold/30 bg-gold/5 px-6 py-5 md:px-8"
            >
              <p className="font-body text-sm text-charcoal-light leading-relaxed">
                <strong className="font-sans text-xs font-bold uppercase tracking-wider text-fox-green mr-2">
                  Please note
                </strong>
                {pricingDisclaimer}
              </p>
            </aside>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-16 rounded-[2rem] bg-white border border-sage/25 p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
              <h3 className="md:col-span-4 font-display text-3xl text-fox-green leading-tight">
                What we won&apos;t do
              </h3>
              <ul className="md:col-span-8 space-y-3 font-body text-charcoal-light">
                {wontDo.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        className="pt-0!"
        title="Not sure which pricing model you have now?"
        body="Send us a statement and we'll show you."
        primaryLabel="Send Us a Statement"
        secondaryLabel={`Call ${siteConfig.phone}`}
        secondaryHref={siteConfig.phoneHref}
      />
    </>
  );
}
