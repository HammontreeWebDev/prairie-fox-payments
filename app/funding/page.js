import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import {
  fundingUses,
  financialTools,
  fundingDisclosure,
} from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Funding",
  description:
    "Working capital, merchant cash advances, and business financial and expense tools for qualifying businesses through third-party partners. Subject to eligibility and approval.",
  path: "/funding",
});

const mcaSteps = [
  {
    title: "We talk it through",
    body: "What the money is for, how your sales look, and whether funding makes sense at all. Sometimes the honest answer is that it doesn't.",
  },
  {
    title: "A partner reviews it",
    body: "If it's a fit, a third-party funding provider reviews your business and sales history. If approved, they present an offer.",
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
        title="Working capital and financial tools, when it makes sense."
        subtitle="For qualifying businesses, Prairie Fox can help you explore funding and money-side tools through financial partners. No aggressive pitch. No pressure to borrow."
      />

      {/* Working capital */}
      <section id="working-capital" className="py-16 md:py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                label="Working capital"
                title="What is a merchant cash advance?"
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

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="h-full rounded-[2rem] bg-white border border-sage/25 p-7 md:p-9">
                <h3 className="font-display text-2xl text-fox-green">
                  Situations where working capital can help
                </h3>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  {fundingUses.map((use, i) => (
                    <li
                      key={use}
                      className="flex items-center gap-3 text-charcoal-light font-body"
                    >
                      <span className="font-sans text-xs font-bold text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* How it works */}
          <Reveal>
            <h3 className="mt-16 md:mt-20 font-display text-2xl md:text-3xl text-fox-green">
              How it works with Prairie Fox
            </h3>
          </Reveal>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {mcaSteps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-[1.75rem] bg-cream-dark border border-sage/20 p-6 md:p-7">
                    <p className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold">
                      Step {i + 1}
                    </p>
                    <p className="mt-2 font-display text-xl text-fox-green">
                      {step.title}
                    </p>
                    <p className="mt-2 font-body text-charcoal-light leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* Not the lender + disclosure */}
          <Reveal>
            <div className="mt-8 rounded-[2rem] bg-fox-green text-cream p-7 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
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
      <section
        id="financial-tools"
        className="py-16 md:py-24 bg-white scroll-mt-16"
      >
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
                    <div className="h-full flex items-center gap-3 rounded-2xl bg-cream border border-sage/20 px-5 py-4 font-body text-charcoal">
                      <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                      {tool}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <Reveal className="mt-14 text-center">
            <Button href="/contact" variant="primary" size="lg">
              Start a Conversation
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
