"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, primaryIndustries, siteConfig } from "@/lib/site-data";
import Logo from "@/components/brand/Logo";
import Icon from "@/components/Icon";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  const isHome = pathname === "/";
  const onHero = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerBg = onHero
    ? "bg-transparent border-b border-cream/10"
    : "bg-cream/95 backdrop-blur-md shadow-sm border-b border-sage/20";

  const linkBase = onHero
    ? "text-cream/85 hover:text-cream"
    : "text-charcoal hover:text-fox-green";

  const linkActive = onHero
    ? "text-cream font-semibold bg-cream/10"
    : "text-fox-green font-semibold bg-fox-green/5";

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem] gap-3">
          <Logo
            href="/"
            layout="inline"
            variant={onHero ? "light" : "dark"}
            size="sm"
            emblemSize={38}
            priority
            className="flex-shrink-0 min-w-0"
          />

          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const linkClass = `inline-flex items-center gap-1 px-2.5 py-2 font-sans text-[0.8125rem] font-medium transition-all duration-200 rounded-full whitespace-nowrap ${linkBase} ${active ? linkActive : ""}`;

              if (link.href !== "/industries") {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={linkClass}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div key={link.href} className="relative group">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={linkClass}
                  >
                    {link.label}
                    <Icon
                      name="ChevronDown"
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                      strokeWidth={2}
                    />
                  </Link>
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200">
                    <div className="w-[22rem] rounded-2xl bg-cream border border-sage/25 shadow-xl p-2">
                      <p className="px-4 pt-3 pb-2 font-sans text-[0.65rem] font-bold uppercase tracking-[0.2em] text-gold">
                        Primary industries
                      </p>
                      {primaryIndustries.map((industry) => (
                        <Link
                          key={industry.slug}
                          href={`/industries#${industry.slug}`}
                          className="block rounded-xl px-4 py-3 hover:bg-fox-green/5 transition-colors"
                        >
                          <span className="block font-display text-base text-fox-green">
                            {industry.title}
                          </span>
                          <span className="block mt-0.5 font-body text-xs text-charcoal-light">
                            {industry.who
                              .slice(0, 3)
                              .map((who, i) =>
                                i === 0 || /^[A-Z]{2}/.test(who)
                                  ? who
                                  : who[0].toLowerCase() + who.slice(1),
                              )
                              .join(", ")}
                            , and more
                          </span>
                        </Link>
                      ))}
                      <Link
                        href="/industries"
                        className="block mt-1 rounded-xl px-4 py-3 border-t border-sage/20 font-sans text-xs font-bold uppercase tracking-wider text-fox-green hover:bg-fox-green/5 transition-colors"
                      >
                        All industries →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <a
              href={siteConfig.phoneHref}
              className={`hidden xl:inline-flex px-3 py-2 font-sans text-[0.8125rem] font-semibold rounded-full transition-colors ${linkBase}`}
            >
              {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              className={`hidden lg:inline-flex items-center px-5 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-wide transition-colors ${
                onHero
                  ? "bg-gold text-white hover:bg-gold-light"
                  : "bg-fox-green text-cream hover:bg-fox-green-dark"
              }`}
            >
              Let&apos;s Talk
            </Link>

            <a
              href={siteConfig.phoneHref}
              className={`lg:hidden grid place-items-center w-11 h-11 rounded-full transition-colors ${
                onHero
                  ? "text-cream bg-cream/10 hover:bg-cream/20"
                  : "text-fox-green bg-fox-green/5 hover:bg-fox-green/10"
              }`}
              aria-label={`Call ${siteConfig.shortName} at ${siteConfig.phone}`}
            >
              <Icon name="Phone" className="w-5 h-5" />
            </a>
            <button
              type="button"
              className={`lg:hidden grid place-items-center w-11 h-11 rounded-full ${onHero ? "text-cream" : "text-fox-green"}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="lg:hidden border-t border-sage/20 bg-cream/98 backdrop-blur-md px-4 pt-4 pb-6 max-h-[calc(100dvh-4rem)] overflow-y-auto"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block font-sans font-medium py-3 px-4 rounded-2xl transition-colors ${
                      active
                        ? "bg-fox-green/10 text-fox-green font-semibold"
                        : "text-charcoal hover:bg-sage-muted/40"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.href === "/industries" && (
                    <ul className="ml-4 pl-4 border-l border-sage/30 mb-1">
                      {primaryIndustries.map((industry) => (
                        <li key={industry.slug}>
                          <Link
                            href={`/industries#${industry.slug}`}
                            onClick={() => setMenuOpen(false)}
                            className="block py-2.5 px-3 rounded-xl font-body text-sm text-charcoal-light hover:bg-sage-muted/40"
                          >
                            {industry.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="max-w-lg mx-auto mt-5 pt-5 border-t border-sage/20 grid grid-cols-2 gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center rounded-full border-2 border-fox-green px-4 py-3 font-sans text-sm font-bold text-fox-green"
            >
              Call {siteConfig.phone}
            </a>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-fox-green px-4 py-3 font-sans text-sm font-bold text-cream"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
