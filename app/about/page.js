import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Prairie Fox Payment Solutions was founded by Wes Renard, a U.S. Marine Corps veteran and small-business owner with Fort Worth, Texas roots. Hands-on payment consulting with personal involvement.",
  path: "/about",
});

const facts = [
  { icon: "MapPin", title: "Fort Worth roots", body: "Based in Fort Worth, Texas" },
  { icon: "Medal", title: "Marine Corps veteran", body: "Served in the U.S. Marine Corps" },
  { icon: "Store", title: "Small-business owner", body: "Knows the owner's side of the counter" },
  { icon: "Handshake", title: "Hands-on support", body: "In-person installs where practical" },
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-md mx-auto rounded-[2rem] overflow-hidden shadow-xl">
                <Image
                  src="/images/wes-headshot.jpg"
                  alt={`${siteConfig.founder}, founder of ${siteConfig.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeading
                label="The founder"
                title={`Meet ${siteConfig.founder}`}
                align="left"
                className="max-w-none! mb-6!"
              />
              <div className="space-y-4 text-charcoal-light leading-relaxed font-body text-lg text-pretty">
                <p>
                  Wes has Fort Worth roots, served in the U.S. Marine Corps,
                  and owns a small business himself. He knows what it&apos;s
                  like to sign the checks, deal with a problem at the register,
                  and try to make sense of a processing statement.
                </p>
                <p>
                  He built Prairie Fox because he saw too many business owners
                  stuck with payment providers that treated them like account
                  numbers.
                </p>
                <p>
                  Wes consults with every client personally and stays involved
                  after the sale. Where it&apos;s practical, he handles installs
                  and support in person. If you work with Prairie Fox, Wes is
                  actually going to be involved.
                </p>
              </div>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {facts.map((fact) => (
                  <li
                    key={fact.title}
                    className="flex items-start gap-4 rounded-2xl bg-white border border-sage/25 p-4"
                  >
                    <span className="grid place-items-center w-10 h-10 rounded-xl bg-fox-green text-gold-light flex-shrink-0">
                      <Icon name={fact.icon} className="w-[1.15rem] h-[1.15rem]" />
                    </span>
                    <span>
                      <span className="block font-display text-lg text-fox-green leading-tight">
                        {fact.title}
                      </span>
                      <span className="block mt-0.5 font-body text-sm text-charcoal-light">
                        {fact.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Button href="/contact" variant="primary" size="lg">
                  Talk to Wes
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Reveal>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-fox-green/70 mb-5">
              Our values
            </p>
            <p className="font-script text-4xl md:text-5xl text-gold text-balance">
              {siteConfig.values}
            </p>
            <p className="mt-5 text-charcoal-light font-body text-lg leading-relaxed">
              That&apos;s the order we make decisions in.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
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
