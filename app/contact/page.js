import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import { siteConfig } from "@/lib/site-data";

export const metadata = {
  title: "Contact",
  description:
    "Start a conversation with Prairie Fox Payment Solutions. Simple form—no giant lead-generation questionnaire.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Let's talk."
        subtitle="No pressure. No pitch deck. Tell us about your business and what you'd like to improve. Wes will get back to you personally."
      />

      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-3">
              <ContactForm />
            </Reveal>

            <Reveal delay={0.15} className="lg:col-span-2">
              <SectionLabel>Other ways to reach us</SectionLabel>
              <h2 className="font-display text-3xl text-fox-green mb-8 leading-tight">
                Prefer to call or email?
              </h2>

              <div className="space-y-8">
                <div className="rounded-2xl bg-white border border-sage/25 p-6">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider text-gold mb-2">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-fox-green font-body hover:text-gold transition-colors text-lg"
                  >
                    {siteConfig.email}
                  </a>
                </div>

                <div className="rounded-2xl bg-white border border-sage/25 p-6">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider text-gold mb-2">
                    Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\D/g, "")}`}
                    className="text-fox-green font-body hover:text-gold transition-colors text-lg"
                  >
                    {siteConfig.phone}
                  </a>
                </div>

                <div className="rounded-2xl bg-white border border-sage/25 p-6">
                  <p className="font-sans text-xs font-bold uppercase tracking-wider text-gold mb-2">
                    Location
                  </p>
                  <p className="text-charcoal-light font-body">
                    {siteConfig.location}
                    <br />
                    {siteConfig.serviceArea}
                  </p>
                </div>

                <div className="rounded-[1.75rem] bg-fox-green/5 border border-fox-green/10 p-7">
                  <p className="font-script text-2xl text-fox-green/80 leading-snug">
                    &ldquo;I&apos;d be comfortable calling this guy.&rdquo;
                  </p>
                  <p className="text-charcoal-light/70 text-sm font-body mt-4">
                    That&apos;s the goal. Start a conversation—we&apos;ll
                    figure out together if there&apos;s something worth
                    improving.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
