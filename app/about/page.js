import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import SectionLabel from "@/components/SectionLabel";
import ProofReceipt from "@/components/ProofReceipt";
import { siteConfig, proofPoints, founderLetter } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Wes Renard",
  description:
    "Meet Wes Renard, owner and founder of Prairie Fox Payment Solutions: U.S. Marine Corps veteran, manufacturing leader, and Fort Worth business owner who has helped 100+ businesses with payments since 2023.",
  path: "/about",
});

const receiptItems = [
  ...proofPoints,
  { label: "Direct line", value: siteConfig.phone, href: siteConfig.phoneHref },
];

const isList = [
  "A relationship-driven consultant for business owners",
  "Solution agnostic. We find the right tool for the job.",
  "Hands-on with implementation and ongoing support",
  "Focused on operations, not just the terminal",
  "Transparent about pricing options",
];

const isNotList = [
  "A faceless credit-card processor or call center",
  "A high-pressure POS salesperson",
  "A 'lowest rates guaranteed' company",
  "A one-size-fits-all technology provider",
  "A company that disappears after signup",
];

function LetterParagraph({ paragraph, index }) {
  if (paragraph.values) {
    return (
      <div className="py-2">
        <p>{paragraph.lead}</p>
        <p className="mt-2 font-script text-3xl md:text-4xl text-gold leading-tight text-balance">
          {siteConfig.values}
        </p>
      </div>
    );
  }

  if (paragraph.pull) {
    return (
      <blockquote className="my-10! border-y border-sage/40 py-8 font-display text-2xl md:text-3xl text-fox-green leading-snug text-pretty">
        {paragraph.text}
      </blockquote>
    );
  }

  if (index === 0) {
    return (
      <p className="text-xl text-charcoal first-letter:float-left first-letter:mr-3 first-letter:mt-1.5 first-letter:font-display first-letter:text-[4.25rem] first-letter:leading-[0.8] first-letter:text-fox-green">
        {paragraph}
      </p>
    );
  }

  return <p>{paragraph}</p>;
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title={siteConfig.positioning}
        subtitle={`${siteConfig.name} was founded by ${siteConfig.founder} to give business owners a real person in their corner on the money side of the business.`}
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal>
                <div className="relative max-w-md mx-auto">
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl">
                    <Image
                      src="/images/wes-headshot.jpg"
                      alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 28rem, 420px"
                    />
                  </div>
                  <ProofReceipt
                    items={receiptItems}
                    className="relative -mt-24 ml-auto -mr-1 sm:-mr-8 rotate-2"
                  />
                </div>
              </Reveal>
            </aside>

            <Reveal delay={0.1} className="lg:col-span-7">
              <article className="max-w-2xl">
                <SectionLabel>The founder</SectionLabel>
                <h2 className="font-display text-4xl md:text-5xl text-fox-green leading-[1.05]">
                  {founderLetter.title}
                </h2>
                <p className="mt-3 font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  {founderLetter.role}
                </p>

                <div className="mt-10 space-y-5 font-body text-lg leading-relaxed text-charcoal-light text-pretty">
                  {founderLetter.paragraphs.map((paragraph, i) => (
                    <LetterParagraph
                      key={i}
                      paragraph={paragraph}
                      index={i}
                    />
                  ))}
                </div>

                <footer className="mt-10">
                  <p className="font-script text-5xl text-fox-green leading-none">
                    {founderLetter.signature}
                  </p>
                  <p className="mt-2 font-sans text-sm text-charcoal-light">
                    {founderLetter.signatureTitle}
                  </p>
                </footer>

                <div className="mt-10">
                  <Button href="/contact" variant="primary" size="lg">
                    Talk to Wes
                  </Button>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="h-full">
              <div className="rounded-[2rem] bg-white border border-sage/25 p-8 md:p-10 h-full">
                <h2 className="font-display text-2xl text-fox-green mb-6">
                  What Prairie Fox is
                </h2>
                <ul className="space-y-3 text-charcoal-light font-body">
                  {isList.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="rounded-[2rem] bg-fox-green text-cream p-8 md:p-10 h-full">
                <h2 className="font-display text-2xl text-gold-light mb-6">
                  What Prairie Fox is not
                </h2>
                <ul className="space-y-3 text-cream/80 font-body">
                  {isNotList.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full border border-gold-light flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
