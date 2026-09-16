import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, differentiators } from "@/lib/site-data";

export const metadata = {
  title: "About",
  description:
    "Prairie Fox Payment Solutions—founded by Wes Renard in Fort Worth, Texas. A relationship-driven payment and financial solutions consultant for business owners nationwide.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title={siteConfig.tagline}
        subtitle="A business advisor that happens to have sophisticated payment capabilities—not a fintech company pretending to be personal."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                label="Our story"
                title="Built for business owners who deserve better."
                align="left"
                className="mb-6 max-w-none"
              />
              <div className="space-y-4 text-charcoal-light leading-relaxed font-body text-lg">
                <p>
                  Prairie Fox was built on a simple belief: business owners
                  deserve better than a faceless processor and a generic support
                  queue. They deserve someone who understands their business,
                  advocates for them, and helps them make smarter decisions
                  about the money side of operations.
                </p>
                <p>
                  Based in {siteConfig.location} with nationwide capabilities,
                  we serve independently owned businesses that want a real
                  relationship—not a quick sale and a disappearing act.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-xl">
                <Image
                  src="/images/wes-headshot.jpg"
                  alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <p className="font-script text-4xl md:text-5xl text-gold mb-6">
              People first. Service second. Profits third.
            </p>
            <p className="text-charcoal-light font-body text-lg leading-relaxed mb-4">
              Prairie Fox is a business owner&apos;s advocate first and a
              payments company second.
            </p>
            <p className="font-display text-xl text-fox-green italic">
              Maybe we can help. Maybe we can&apos;t. Let&apos;s find out.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="rounded-[2rem] bg-white border border-sage/25 p-8 md:p-10 h-full">
                <h3 className="font-display text-2xl text-fox-green mb-6">
                  What Prairie Fox is
                </h3>
                <ul className="space-y-3 text-charcoal-light font-body">
                  {[
                    "A relationship-driven consultant for business owners",
                    "Solution-agnostic—we find the right tool",
                    "Hands-on with implementation and ongoing support",
                    "Focused on operations—not just the terminal",
                    "Transparent about pricing options",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-gold font-bold">+</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-[2rem] bg-fox-green text-cream p-8 md:p-10 h-full">
                <h3 className="font-display text-2xl text-gold-light mb-6">
                  What Prairie Fox is not
                </h3>
                <ul className="space-y-3 text-cream/80 font-body">
                  {[
                    "A faceless credit-card processor or call center",
                    "A high-pressure POS salesperson",
                    "A 'lowest rates guaranteed' company",
                    "A one-size-fits-all technology provider",
                    "A company that disappears after signup",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-gold-light">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              label="The founder"
              title={`About ${siteConfig.founder}`}
              subtitle="If you work with Prairie Fox, Wes is actually going to be involved."
              className="mb-8"
            />
            <div className="space-y-4 text-charcoal-light font-body text-lg leading-relaxed">
              <p>
                {siteConfig.founder} built this company because he saw too many
                business owners stuck with payment providers that treated them
                like account numbers.
              </p>
              <p>
                Clients have direct access to him—that&apos;s by design. Fort
                Worth roots, nationwide capabilities, long-term relationship
                focus.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Talk to Wes
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading label="How we work" title="Our approach" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="rounded-[1.75rem] bg-cream-dark border border-sage/20 p-7 h-full hover:border-gold/30 transition-colors">
                  <h3 className="font-display text-lg text-fox-green mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal-light text-sm font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
