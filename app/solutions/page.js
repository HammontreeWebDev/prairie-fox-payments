import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { solutionsDetail } from "@/lib/site-data";

export const metadata = {
  title: "Solutions",
  description:
    "Payment processing, POS systems, mobile payments, e-commerce, recurring billing, ACH, integrations, working capital, and financial tools—selected around how your business actually operates.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="We don't start with a product. We start with the problem."
        subtitle="Payment processing, POS, integrations, and money-side tools—evaluated around how your business actually runs."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-sage/20">
            {solutionsDetail.map((solution, i) => (
              <Reveal key={solution.id} delay={i * 0.03}>
                <article
                  id={solution.id}
                  className={`scroll-mt-28 py-14 md:py-16 ${i === 0 ? "pt-0 md:pt-0" : ""}`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
                    <header className="lg:col-span-4">
                      <span className="grid place-items-center w-14 h-14 rounded-2xl bg-fox-green text-gold-light shadow-sm">
                        <Icon name={solution.icon} className="w-6 h-6" />
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl text-fox-green mt-6 leading-tight">
                        {solution.title}
                      </h2>
                      <span className="block w-10 h-px bg-gold/50 mt-6" />
                    </header>

                    <div className="lg:col-span-8">
                      <p className="text-charcoal-light leading-relaxed font-body text-lg">
                        {solution.description}
                      </p>
                      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {solution.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 rounded-2xl bg-white border border-sage/20 px-5 py-4 text-sm text-charcoal-light font-body leading-snug hover:border-gold/40 transition-colors duration-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-1.5" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      {solution.href && (
                        <div className="mt-8">
                          <Button
                            href={solution.href}
                            variant="secondary"
                            size="sm"
                          >
                            Learn More
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
