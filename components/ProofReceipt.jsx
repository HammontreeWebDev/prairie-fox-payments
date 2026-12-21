import { siteConfig } from "@/lib/site-data";

const LONG_VALUE = 18;

/**
 * Proof points printed as a thermal receipt: Prairie Fox's signature trust
 * element. Items are `{ label, value, href? }`; long values wrap onto their
 * own line instead of squeezing the dotted leader.
 */
export default function ProofReceipt({ items, className = "" }) {
  return (
    <div
      className={`w-full max-w-[18.5rem] drop-shadow-[0_18px_28px_rgba(12,40,36,0.18)] ${className}`}
    >
      <figure className="receipt-edge bg-[#fffdf7] px-6 pt-6 pb-9 font-mono text-[0.74rem] leading-relaxed text-charcoal">
        <figcaption className="text-center">
          <span className="block font-serif font-bold uppercase tracking-[0.2em] text-fox-green text-[0.85rem]">
            {siteConfig.shortName}
          </span>
          <span className="block uppercase tracking-[0.32em] text-[0.6rem] text-fox-green/80">
            Payment Solutions
          </span>
        </figcaption>

        <dl className="mt-4 border-y border-dashed border-charcoal/30 py-3 space-y-1.5 uppercase">
          {items.map((item) => {
            const value = item.href ? (
              <a
                href={item.href}
                className="underline decoration-dotted underline-offset-2 hover:text-fox-green"
              >
                {item.value}
              </a>
            ) : (
              item.value
            );

            return item.value.length > LONG_VALUE ? (
              <div key={item.label}>
                <dt className="text-charcoal-light">{item.label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ) : (
              <div key={item.label} className="flex items-baseline gap-2">
                <dt className="flex flex-1 items-baseline gap-2 text-charcoal-light after:min-w-4 after:flex-1 after:border-b after:border-dotted after:border-charcoal/40 after:content-['']">
                  {item.label}
                </dt>
                <dd className="font-semibold whitespace-nowrap">{value}</dd>
              </div>
            );
          })}
        </dl>

        <p className="mt-3 text-center uppercase tracking-[0.18em] text-[0.62rem] text-charcoal-light">
          Thank you for your business
        </p>
      </figure>
    </div>
  );
}
