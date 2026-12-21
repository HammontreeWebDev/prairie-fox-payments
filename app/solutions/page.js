import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import TechnologyShowcase from "@/components/TechnologyShowcase";
import Button from "@/components/Button";
import { solutionGroups, technologyPartners } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solutions",
  description:
    "Take payments, run the business, connect your software, and manage the money. Payment processing, POS, integrations, working capital, and financial tools chosen around how your business operates.",
  path: "/solutions",
});

const groupBackgrounds = ["bg-cream", "bg-white", "bg-cream", "bg-white"];
const technologyPreviews = technologyPartners
  .filter((item) => item.image)
  .slice(0, 3);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        label="Solutions"
        title="We don't start with a product. We start with the problem."
        subtitle="Payment processing, POS, integrations, and money-side tools, organized around what your business needs to get done."
      />

      {/* Needs index */}
      <section className="pt-14 md:pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-gold mb-5">
              What do you need to do?
            </p>
          </Reveal>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {solutionGroups.map((group, i) => (
              <li key={group.id}>
                <Reveal delay={i * 0.06} className="h-full">
                  <Link
                    href={`#${group.id}`}
                    className={`group flex h-full flex-col rounded-[1.75rem] border p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      i === 0
                        ? "bg-fox-green border-fox-green"
                        : "bg-white border-sage/25 hover:border-fox-green/30"
                    }`}
                  >
                    <span
                      className={`font-display text-2xl leading-tight ${i === 0 ? "text-cream" : "text-fox-green"}`}
                    >
                      {group.title}
                    </span>
                    <span
                      className={`mt-3 font-body text-sm leading-relaxed flex-1 ${i === 0 ? "text-cream/70" : "text-charcoal-light"}`}
                    >
                      {group.items.map((item) => item.title).join(" · ")}
                    </span>
                    <span
                      className={`mt-5 font-sans text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform ${i === 0 ? "text-gold-light" : "text-fox-green"}`}
                    >
                      Jump to section ↓
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.24} className="mt-3 md:mt-4">
            <Link
              href="#technology"
              className="group flex flex-col gap-5 rounded-[1.75rem] border border-dashed border-fox-green/35 p-6 transition-colors duration-300 hover:border-solid hover:border-fox-green/30 hover:bg-white md:flex-row md:items-center md:gap-7 md:px-7 md:py-5"
            >
              <span aria-hidden="true" className="flex shrink-0 gap-2">
                {technologyPreviews.map((item) => (
                  <span
                    key={item.name}
                    className="relative size-14 overflow-hidden rounded-xl border border-sage/25 bg-white"
                  >
                    <Image
                      src={item.image.src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-contain p-1.5 mix-blend-multiply"
                    />
                  </span>
                ))}
              </span>
              <span className="flex-1">
                <span className="block font-display text-2xl leading-tight text-fox-green">
                  Already shopping for hardware?
                </span>
                <span className="mt-1.5 block font-body text-sm leading-relaxed text-charcoal-light">
                  {technologyPartners.map((item) => item.name).join(" · ")}
                </span>
              </span>
              <span className="font-sans text-xs font-bold uppercase tracking-wider text-fox-green transition-transform group-hover:translate-x-1">
                See the technology ↓
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {solutionGroups.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          className={`scroll-mt-16 py-16 md:py-24 ${groupBackgrounds[gi % groupBackgrounds.length]}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <Reveal>
                    <span className="block w-12 h-px bg-gold mb-6" />
                    <h2 className="font-display text-4xl md:text-5xl text-fox-green leading-[1.05]">
                      {group.title}
                    </h2>
                    <p className="mt-5 font-body text-lg text-charcoal-light leading-relaxed text-pretty">
                      {group.intro}
                    </p>
                  </Reveal>
                </div>
              </div>

              <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                {group.items.map((item, i) => (
                  <li key={item.id} id={item.id} className="scroll-mt-28">
                    <Reveal delay={(i % 2) * 0.06} className="h-full">
                      <article className="flex h-full flex-col rounded-[1.75rem] bg-white border border-sage/25 p-6 md:p-7 shadow-[0_1px_0_rgba(12,75,69,0.04)]">
                        <span className="grid place-items-center w-12 h-12 rounded-2xl bg-fox-green text-gold-light">
                          <Icon name={item.icon} className="w-[1.35rem] h-[1.35rem]" />
                        </span>
                        <h3 className="mt-5 font-display text-xl md:text-[1.4rem] text-fox-green leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 font-body text-charcoal-light leading-relaxed">
                          {item.description}
                        </p>
                        {item.points && (
                          <ul className="mt-5 space-y-2 border-t border-sage/20 pt-5">
                            {item.points.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-3 font-body text-sm text-charcoal-light leading-snug"
                              >
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.href && (
                          <Link
                            href={item.href}
                            className="mt-auto pt-6 font-sans text-xs font-bold uppercase tracking-wider text-fox-green hover:text-gold transition-colors"
                          >
                            {item.linkLabel} →
                          </Link>
                        )}
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* Technology */}
      <section
        id="technology"
        className="relative py-16 md:py-24 bg-fox-green overflow-hidden grain scroll-mt-16"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-fox-green-mid to-fox-green-dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Technology"
            title="Platforms and hardware we work with"
            subtitle="We're solution agnostic. These are some of the systems we evaluate, set up, and support, depending on what fits your business."
            light
          />
          <TechnologyShowcase items={technologyPartners} />
          <Reveal className="mt-12 text-center">
            <Button href="/contact" variant="gold" size="lg">
              Start a Conversation
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
