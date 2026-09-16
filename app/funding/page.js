import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { fundingUses } from "@/lib/site-data";

export const metadata = {
  title: "Funding & Financial Solutions",
  description:
    "Working capital, merchant funding, and expense management tools for qualifying businesses. Consultative approach—subject to eligibility and approval.",
};

export default function FundingPage() {
  return (
    <>
      <PageHero
        label="Funding & financial"
        title="Processing is where the relationship starts. Not where it ends."
        subtitle="Working capital, expense management, and complementary money-side tools—for qualifying merchants, when it makes sense."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="Working capital"
              title="Business funding when it makes sense"
              subtitle="For qualifying merchants, Prairie Fox can help explore funding options through financial partners."
              align="left"
              className="max-w-none mb-8"
            />
            <p className="text-charcoal-light font-body leading-relaxed mb-4">
              We&apos;re not a lender, and we&apos;re not going to pitch you
              funding you don&apos;t need. Our role is to help you understand
              what may be available and connect you with an appropriate
              solution.
            </p>
            <p className="text-sm text-charcoal-light/70 italic font-body mb-10">
              All funding options are subject to eligibility and approval.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[2rem] bg-white border border-sage/25 p-8 md:p-10 mb-12">
              <h3 className="font-display text-xl text-fox-green mb-6">
                Common uses for business funding
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          <Reveal delay={0.15}>
            <div className="rounded-[2rem] bg-cream-dark border border-sage/20 p-8 md:p-10">
              <h3 className="font-display text-xl text-fox-green mb-3">
                How we approach funding
              </h3>
              <p className="text-charcoal-light font-body leading-relaxed">
                Need capital for inventory, equipment, or growth? Let&apos;s look
                at the options. No aggressive lending pitch. No pressure to
                borrow. Just an honest conversation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="expense-management" className="py-16 md:py-24 bg-white scroll-mt-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="Expense tools"
              title="Expense management & financial tools"
              subtitle="Part of a broader money-side strategy—not a product pitch."
              align="left"
              className="max-w-none mb-8"
            />
            <p className="text-charcoal-light font-body leading-relaxed mb-8">
              Through partnerships—including our relationship with{" "}
              <strong className="text-fox-green font-semibold">Ramp</strong>
              —Prairie Fox can help businesses explore tools for expense
              management, spending controls, and financial visibility.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                "Expense management",
                "Corporate spending controls",
                "Financial visibility",
                "Cash-flow management",
                "Operational efficiency",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-charcoal-light font-body rounded-2xl bg-cream px-5 py-3"
                >
                  <span className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-fox-green/5 border border-fox-green/10 p-6">
              <p className="text-charcoal-light text-sm font-body leading-relaxed">
                Ramp is part of Prairie Fox&apos;s broader ecosystem—not the
                centerpiece of our brand. We don&apos;t start with a product. We
                start with the problem.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-12 text-center">
            <Button href="/contact" variant="primary" size="lg">
              Explore Your Options
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
