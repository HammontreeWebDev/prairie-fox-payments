import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import HeroBanner from "@/components/HeroBanner";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import Icon from "@/components/Icon";
import CTABand from "@/components/CTABand";
import ProofReceipt from "@/components/ProofReceipt";
import {
  siteConfig,
  proofPoints,
  founderLetter,
  problems,
  differentiators,
  primaryIndustries,
  secondaryIndustries,
  moneySideBenefits,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <HeroBanner />

      {/* Sound familiar? */}
      <section className="bg-cream py-20 md:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/60 -skew-x-6 translate-x-1/4 hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionHeading
            label="Start here"
            title="Sound familiar?"
            subtitle={`${siteConfig.philosophy} If any of these hit home, we should probably talk.`}
          />

          <div className="space-y-4 md:space-y-0 md:grid md:grid-cols-2 md:gap-6">
            {problems.map((problem, i) => (
              <Reveal key={problem.question} delay={i * 0.05}>
                <div
                  className={`group flex gap-5 md:gap-6 p-6 md:p-8 rounded-[1.75rem] border transition-all duration-300 hover:shadow-md ${
                    i % 2 === 0
                      ? "bg-white border-sage/20 hover:border-gold/40"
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

      {/* Why Prairie Fox */}
      <section className="relative py-20 md:py-28 bg-fox-green overflow-hidden grain">
        <div className="absolute inset-0 bg-gradient-to-b from-fox-green-mid to-fox-green-dark" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            label="Why Prairie Fox"
            title="Why business owners work with Prairie Fox"
            subtitle={siteConfig.positioning}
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

      {/* Solutions */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <Reveal className="lg:col-span-5 lg:pt-8">
              <SectionLabel>Solutions</SectionLabel>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-fox-green leading-[1.08] text-balance">
                We help with the{" "}
                <span className="headline-accent">money side</span> of your
                business.
              </h2>
              <p className="mt-6 text-charcoal-light leading-relaxed font-body text-lg">
                Payment processing and POS technology, plus working capital,
                expense management, and financial automation. Every solution
                is chosen around the way your business actually operates.
              </p>
              <div className="mt-8">
                <Button href="/solutions" variant="secondary">
                  Explore Solutions
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-7">
              <div className="bg-white rounded-[2rem] border border-sage/25 p-7 md:p-10 shadow-sm">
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

      {/* Industries */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Who we help"
            title="Built for the businesses we know best"
            subtitle="Three industries where we go deepest, and plenty of others we're glad to help."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {primaryIndustries.map((industry, i) => {
              const isDark = i === 0;
              return (
                <Reveal key={industry.slug} delay={i * 0.08} className="h-full">
                  <Link
                    href={`/industries#${industry.slug}`}
                    className={`group flex h-full flex-col rounded-[2rem] border p-7 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      isDark
                        ? "bg-fox-green border-fox-green text-cream"
                        : "bg-cream border-sage/25 hover:border-fox-green/30"
                    }`}
                  >
                    <h3
                      className={`font-display text-2xl md:text-[1.7rem] leading-tight ${isDark ? "text-cream" : "text-fox-green"}`}
                    >
                      {industry.title}
                    </h3>
                    <p
                      className={`mt-3 font-body leading-relaxed flex-1 ${isDark ? "text-cream/75" : "text-charcoal-light"}`}
                    >
                      {industry.summary}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {industry.who.map((who) => (
                        <li
                          key={who}
                          className={`rounded-full px-3 py-1 font-sans text-[0.7rem] font-semibold uppercase tracking-wide ${
                            isDark
                              ? "bg-cream/10 text-cream/80"
                              : "bg-white border border-sage/25 text-fox-green/80"
                          }`}
                        >
                          {who}
                        </li>
                      ))}
                    </ul>
                    <span
                      className={`mt-7 font-sans text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform ${isDark ? "text-gold-light" : "text-fox-green"}`}
                    >
                      See how we help →
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6 rounded-[1.75rem] border border-sage/25 bg-cream/60 px-6 py-5 md:px-8">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold flex-shrink-0">
              Also serving
            </p>
            <ul className="flex flex-wrap gap-2">
              {secondaryIndustries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries#${industry.slug}`}
                    className="inline-flex rounded-full border border-sage/30 bg-white px-4 py-2 font-body text-sm text-charcoal-light hover:border-fox-green/40 hover:text-fox-green transition-colors"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* About Wes */}
      <section className="py-20 md:py-28 bg-cream-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <SectionLabel>Meet the founder</SectionLabel>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-fox-green leading-[1.08] text-balance">
                If you work with Prairie Fox,{" "}
                <span className="font-script text-gold text-[1.1em]">
                  Wes is actually going to be involved.
                </span>
              </h2>
              <blockquote className="mt-7 border-l-2 border-gold pl-5">
                <p className="font-display text-xl md:text-2xl text-fox-green leading-snug text-pretty">
                  &ldquo;I&apos;ve worn a few different hats in my life:{" "}
                  {founderLetter.hats.join(". ")}.&rdquo;
                </p>
              </blockquote>
              <p className="mt-6 text-charcoal-light leading-relaxed font-body">
                {siteConfig.founder} started Prairie Fox because business
                owners deserve something better than an 800 number, confusing
                statements, and a sales rep who disappears the moment the
                paperwork is signed. He consults personally, installs in
                person where practical, and stays involved long after setup.
              </p>
              <div className="mt-8">
                <Button href="/about" variant="primary">
                  Read Wes&apos;s story
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative max-w-md lg:max-w-lg mx-auto lg:ml-auto">
                <div className="absolute -inset-4 bg-sage/20 blob-sage" />
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl">
                  <Image
                    src="/images/wes-headshot.jpg"
                    alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 28rem, 32rem"
                  />
                </div>
                <ProofReceipt
                  items={proofPoints.slice(0, 4)}
                  className="relative -mt-24 ml-auto mr-2 max-w-[16.5rem] -rotate-2 sm:absolute sm:mt-0 sm:mr-0 sm:-bottom-12 sm:-left-8 md:-left-14"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/*
        Testimonials: render <Testimonials items={testimonials} /> here
        (import from "@/components/Testimonials" and `testimonials` from
        "@/lib/site-data") once real, approved merchant quotes exist.
        The component renders nothing while the list is empty.
      */}

      <CTABand
        title="Let's talk about how your business takes payments."
        body="Tell us what's working and what isn't. Wes will get back to you personally."
        primaryLabel="Start a Conversation"
        secondaryLabel={`Call ${siteConfig.phone}`}
        secondaryHref={siteConfig.phoneHref}
      />
    </>
  );
}
