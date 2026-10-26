import Reveal from "./Reveal";
import Button from "./Button";

/**
 * Contained call-to-action panel. Kept inside the page width (not a full-bleed
 * band) so it reads as the end of the page's story rather than a second footer.
 */
export default function CTABand({
  eyebrow,
  title,
  body,
  primaryLabel,
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  className = "",
}) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-fox-green grain px-7 py-10 sm:px-10 md:px-14 md:py-14">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fox-green-mid via-fox-green to-fox-green-dark" />
            <div className="absolute -right-24 -top-24 -z-10 w-80 h-80 bg-gold/15 blob-gold blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                {eyebrow && (
                  <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-gold-light mb-4">
                    {eyebrow}
                  </p>
                )}
                <h2 className="font-display text-cream text-3xl md:text-4xl leading-[1.1] text-balance">
                  {title}
                </h2>
                {body && (
                  <p className="mt-4 text-cream/75 font-body text-base md:text-lg leading-relaxed max-w-xl">
                    {body}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:max-w-xs lg:w-full lg:ml-auto">
                <Button
                  href={primaryHref}
                  variant="gold"
                  size="lg"
                  className="whitespace-nowrap"
                >
                  {primaryLabel}
                </Button>
                {secondaryLabel && secondaryHref && (
                  <Button
                    href={secondaryHref}
                    variant="outlineLight"
                    size="lg"
                    className="whitespace-nowrap"
                  >
                    {secondaryLabel}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
