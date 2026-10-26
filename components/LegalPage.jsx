import PageHero from "./PageHero";

export default function LegalPage({ label, title, updated, intro, children }) {
  return (
    <>
      <PageHero label={label} title={title} subtitle={intro} compact />

      <section className="py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold mb-10">
            Last updated {updated}
          </p>
          <article className="legal-prose">{children}</article>
        </div>
      </section>
    </>
  );
}
