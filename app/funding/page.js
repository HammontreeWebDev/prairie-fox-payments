import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTABand from "@/components/CTABand";
import {
  siteConfig,
  fundingIntro,
  fundingOptions,
  fundingPartnerLine,
  financialTools,
  fundingDisclosure,
} from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Funding",
  description:
    "Merchant cash advances, working capital term loans, SBA loans, business purpose HELOCs, and more through trusted lending partners. Funding is provided by third-party partners and is subject to approval.",
  path: "/funding",
});

const mcaSteps = [
  {
    title: "We talk it through",
    body: "What the money is for, how your sales look, and whether funding makes sense at all. Sometimes the honest answer is that it doesn't.",
  },
  {
    title: "A partner reviews it",
    body: "If it's a fit, a third-party lending partner reviews your business and sales history and, if you qualify, presents an offer.",
  },
  {
    title: "You decide",
    body: "Look at the amount, total cost, and how repayment works. Take it or walk away. There's no pressure from us either way.",
  },
];

export default function FundingPage() {
  return (
    <>
      <PageHero
        label="Funding"
        title="The right capital for your next move."
        subtitle={fundingIntro}
      />

      {/* Funding options */}
      <section id="funding-options" className="py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                label="Through our partners"
                title="Funding options available"
                subtitle="Every business needs capital for different reasons. We'll help you compare the options and find the one that fits your situation."
                align="left"
                className="max-w-none! mb-0!"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <ul className="border-t-2 border-fox-green">
                {fundingOptions.map((option) => (
                  <li
                    key={option}
                    className="flex items-center justify-between gap-6 border-b border-sage/30 py-5"
                  >
                    <span className="font-display text-2xl md:text-[1.75rem] text-fox-green leading-tight">
                      {option}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-gold"
                    />
                  </li>
                ))}
                <li className="pt-5 font-script text-2xl md:text-3xl text-gold">
                  And more, tailored to your business
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Merchant cash advance */}
      <section
        id="merchant-cash-advance"
        className="py-16 md:py-24 bg-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                label="A closer look"
                title="How a merchant cash advance works"
                align="left"
                className="max-w-none! mb-6!"
              />
              <div className="space-y-4 font-body text-charcoal-light text-lg leading-relaxed text-pretty">
                <p>
                  A merchant cash advance gives your business a lump sum of
                  working capital now, in exchange for a portion of your future
                  sales.
                </p>
                <p>
                  Instead of a traditional loan payment, repayment is usually
                  tied to your sales and collected automatically until the
                  agreed amount is paid back. Providers typically look at your
                  sales history and card volume, not just your credit.
                </p>
                <p>
                  It can be a fast way to get capital, but it isn&apos;t
                  cheap, and it isn&apos;t right for every business. Our job is
                  to help you understand the real cost and decide if it fits.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Reveal>
                <h3 className="font-display text-2xl text-fox-green">
                  How it works with Prairie Fox
                </h3>
              </Reveal>
              <ol className="mt-6 space-y-3">
                {mcaSteps.map((step, i) => (
                  <li key={step.title}>
                    <Reveal delay={i * 0.08}>
                      <div className="grid grid-cols-[auto_1fr] gap-x-5 rounded-[1.5rem] bg-cream border border-sage/20 p-6">
                        <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold pt-1.5">
                          Step {i + 1}
                        </span>
                        <div>
                          <p className="font-display text-xl text-fox-green">
                            {step.title}
                          </p>
                          <p className="mt-1.5 font-body text-charcoal-light leading-relaxed">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Not the lender + disclosure */}
          <Reveal>
            <div className="mt-12 rounded-[2rem] bg-fox-green text-cream p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
              <div className="md:col-span-5">
                <h3 className="font-display text-2xl md:text-3xl leading-tight">
                  Prairie Fox is not the lender.
                </h3>
                <p className="mt-3 font-body text-cream/75 leading-relaxed">
                  We help you understand what may be available and connect you
                  with an appropriate partner. The funding decision, the offer,
                  and the terms all come from the provider.
                </p>
              </div>
              <div className="md:col-span-7 rounded-2xl bg-cream/5 border border-cream/10 p-5 md:p-6">
                <p className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-light">
                  Funding disclosure
                </p>
                <p className="mt-2 font-body text-sm text-cream/80 leading-relaxed">
                  {fundingDisclosure}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Business financial & expense tools */}
      <section id="financial-tools" className="py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                label="Financial tools"
                title="Business Financial & Expense Tools"
                subtitle="Tools that help you control spending, pay bills, and see where the money goes. We help you evaluate partner platforms and pick what fits how you already work."
                align="left"
                className="max-w-none! mb-0!"
              />
            </Reveal>
            <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {financialTools.map((tool, i) => (
                <li key={tool}>
                  <Reveal delay={(i % 2) * 0.05} className="h-full">
                    <div className="h-full flex items-center gap-3 rounded-2xl bg-white border border-sage/20 px-5 py-4 font-body text-charcoal">
                      <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                      {tool}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTABand
        className="pt-0!"
        title="Not sure which option is right for you?"
        body="Let's talk through your goals and find the best fit."
        primaryLabel="Book a Call"
        secondaryLabel={`Call ${siteConfig.phone}`}
        secondaryHref={siteConfig.phoneHref}
      />

      <p className="pb-14 -mt-6 md:-mt-10 px-4 text-center font-body text-sm text-charcoal-light">
        {fundingPartnerLine}
      </p>
    </>
  );
}
