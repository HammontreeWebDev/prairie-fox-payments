import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { navLinks, legalLinks, siteConfig } from "@/lib/site-data";
import Button from "./Button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-fox-green-dark text-cream mt-auto relative overflow-hidden grain">
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage/5 blob-sage blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-5">
            <Logo
              layout="stacked"
              variant="light"
              size="md"
              emblemSize={88}
              className="items-start"
              wordmarkAlign="left"
            />
            <p className="font-script text-xl text-gold-light mt-4 mb-2">
              {siteConfig.tagline}
            </p>
            <p className="text-cream/60 text-sm leading-relaxed max-w-sm font-body">
              {siteConfig.location} · {siteConfig.serviceArea}
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="gold" size="sm">
                Let&apos;s Talk
              </Button>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer navigation">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-5">
              Navigate
            </h2>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/65 hover:text-cream text-sm font-body transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-light mb-5">
              Reach Wes
            </h2>
            <ul className="space-y-3 text-sm font-body">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="text-cream/80 hover:text-cream transition-colors text-base font-semibold"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-cream/65 hover:text-cream transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <p className="mt-8 font-script text-xl text-cream/50">
              {siteConfig.values}
            </p>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1.5 text-cream/40 text-xs font-sans">
            <p>
              © {currentYear} {siteConfig.name}
            </p>
            <p>
              Built by{" "}
              <a
                href={siteConfig.builtBy.url}
                target="_blank"
                rel="noopener"
                className="text-cream/60 underline decoration-cream/25 underline-offset-2 hover:text-cream hover:decoration-gold transition-colors"
              >
                {siteConfig.builtBy.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-cream/50 hover:text-cream text-xs font-sans transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
