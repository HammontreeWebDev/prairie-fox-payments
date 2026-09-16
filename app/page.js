import Image from "next/image";
import Button from "@/components/Button";
import HeroBanner from "@/components/HeroBanner";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import SectionLabel from "@/components/SectionLabel";
import SpeechBubble from "@/components/SpeechBubble";
import Icon from "@/components/Icon";
import {
  siteConfig,
  problems,
  differentiators,
  industries,
  testimonials,
  moneySideBenefits,
} from "@/lib/site-data";

const philosophyItems = [
  "Trust before transaction",
  "Conversation before presentation",
  "Problems before products",
  "Relationships before rates",
  "People first",
  "Service second",
  "Profits third",
];

export default function HomePage() {
  return (
    <>
      <HeroBanner />

      {/* Philosophy marquee */}
      <section
        id="philosophy"
        className="py-5 bg-cream border-b border-sage/15 overflow-hidden scroll-mt-20"
      >
        <Marquee items={philosophyItems} speed="slow" />
      </section>

      {/* Money-side — asymmetric modular layout */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <Reveal className="lg:col-span-5 lg:pt-8">
              <SectionLabel>Money-side strategy</SectionLabel>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-fox-green leading-[1.08]">
                We help with the{" "}
                <span className="headline-accent">money side</span> of your
                business.
              </h2>
              <p className="mt-6 text-charcoal-light leading-relaxed font-body text-lg">
                Processing is where the relationship starts. Not where it ends.
              </p>
              <p className="mt-4 text-charcoal-light leading-relaxed font-body">
                From payment processing and POS technology to working capital,
                expense management, and financial automation—Prairie Fox
                connects business owners with solutions built around the way
                their business actually operates.
              </p>
              <p className="mt-4 font-script text-2xl text-gold">
                No product looking for a problem.
              </p>
              <div className="mt-8">
                <Button href="/funding" variant="secondary">
                  Explore Your Options
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-7">
              <div className="bg-white rounded-[2rem] border border-sage/25 p-8 md:p-10 shadow-sm">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold mb-6">
                  What we help you do
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  {moneySideBenefits.map((benefit) => (
                    <li
                      key={benefit.label}
                      className="flex items-center gap-4 py-2.5"
                    >
                      <span className="grid place-items-center w-10 h-10 flex-shrink-0 rounded-xl bg-fox-green/5 border border-sage/25 text-fox-green">
                        <Icon name={benefit.icon} className="w-[1.15rem] h-[1.15rem]" />
                      </span>
                      <span className="text-charcoal-light font-body text-sm md:text-base leading-snug">
                        {benefit.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Problems — numbered, alternating (Auxility-style) */}
      <section className="bg-white py-20 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cream/50 -skew-x-6 translate-x-1/4 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            label="Start here"
            title="Sound familiar?"
            subtitle="We start with the problem—not the product. If any of these hit home, we should probably talk."
          />

          <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-6">
            {problems.map((problem, i) => (
              <Reveal key={problem.question} delay={i * 0.05}>
                <div
                  className={`group flex gap-5 md:gap-6 p-6 md:p-8 rounded-[1.75rem] border transition-all duration-300 hover:shadow-md ${
                    i % 2 === 0
                      ? "bg-cream border-sage/20 hover:border-gold/40"
                      : "bg-fox-green/5 border-fox-green/10 hover:border-fox-green/25"
                  }`}
                >
                  <span className="font-sans text-3xl md:text-4xl font-bold text-gold/40 group-hover:text-gold transition-colors flex-shrink-0 leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-lg md:text-xl text-fox-green leading-snug mb-2">
                      {problem.question}
                    </p>
                    <p className="font-script text-xl text-charcoal-light">
                      {problem.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-14">
            <Button href="/contact" variant="primary" size="lg">
              Let&apos;s Look at the Numbers
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Differentiators — organic cards on dark */}
      <section className="relative py-20 md:py-32 bg-fox-green overflow-hidden grain">
        <div className="absolute inset-0 bg-gradient-to-b from-fox-green-mid to-fox-green-dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            label="Why us"
            title="Why business owners work with Prairie Fox"
            subtitle="We're a business owner's advocate first—and a payments company second."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="h-full rounded-[1.75rem] bg-cream/5 backdrop-blur-sm border border-cream/10 p-7 md:p-8 hover:bg-cream/10 hover:border-gold/20 transition-all duration-300">
                  <h3 className="font-display text-xl text-gold-light mb-3">
                    {item.title}
                  </h3>
                  <p className="text-cream/75 text-sm leading-relaxed font-body">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries — horizontal scroll on mobile, grid on desktop */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Who we help"
            title="Businesses we work with"
            subtitle="Priority industries where we have deep experience—and we're not limited to this list."
          />

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none -mx-4 px-4 md:mx-0 md:px-0">
            {industries.map((industry, i) => (
              <Reveal key={industry.slug} delay={i * 0.05}>
                <div className="flex-shrink-0 w-[85vw] sm:w-[320px] md:w-auto snap-center rounded-[1.75rem] bg-white border border-sage/25 p-7 hover:border-fox-green/25 transition-colors h-full">
                  <span className="font-sans text-xs font-bold text-gold uppercase tracking-wider">
                    {industry.title.split(" ")[0]}
                  </span>
                  <h3 className="font-display text-xl text-fox-green mt-2 mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-charcoal-light text-sm leading-relaxed font-body">
                    {industry.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-12">
            <Button href="/industries" variant="secondary">
              See All Industries
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Wes — editorial portrait layout */}
      <section className="py-20 md:py-32 bg-cream-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 order-2 lg:order-1">
              <SectionLabel>Meet the founder</SectionLabel>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-fox-green leading-[1.08]">
                If you work with Prairie Fox,{" "}
                <span className="font-script text-gold text-[1.1em]">
                  Wes is actually going to be involved.
                </span>
              </h2>
              <div className="mt-6 space-y-4 text-charcoal-light leading-relaxed font-body">
                <p>
                  {siteConfig.founder} founded Prairie Fox with a simple idea:
                  business owners deserve a real advocate on the money side—not
                  a call center and a rate sheet.
                </p>
                <p>
                  Fort Worth roots, nationwide capabilities. Consultative,
                  hands-on, and directly involved in merchant support.
                </p>
              </div>
              <p className="mt-6 font-script text-2xl text-fox-green/70">
                People first. Service second. Profits third.
              </p>
              <div className="mt-8">
                <Button href="/about" variant="primary">
                  Talk to Wes
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative max-w-lg mx-auto lg:ml-auto">
                <div className="absolute -inset-4 bg-sage/20 blob-sage" />
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl">
                  <Image
                    src="/images/wes-headshot.jpg"
                    alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 480px"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 md:-left-8 bg-fox-green text-cream rounded-2xl px-5 py-4 shadow-lg max-w-[220px]">
                  <p className="font-sans text-xs uppercase tracking-wider text-gold-light">
                    Direct access
                  </p>
                  <p className="font-display text-lg leading-tight mt-1">
                    Not a call center. A person.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials — speech bubbles */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Merchant stories"
            title="What business owners say"
            subtitle="Stories—not slogans. Better support, clearer statements, and problems that actually got solved."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-stretch">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <SpeechBubble
                  author={t.name}
                  role={t.business}
                  theme={t.theme}
                  dark={i === 1}
                >
                  {t.quote}
                </SpeechBubble>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
