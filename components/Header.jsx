"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site-data";
import Logo from "@/components/brand/Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onHero = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const headerBg = onHero
    ? "bg-transparent border-b border-cream/10"
    : "bg-cream/95 backdrop-blur-md shadow-sm border-b border-sage/20";

  const linkBase = onHero
    ? "text-cream/85 hover:text-cream"
    : "text-charcoal hover:text-fox-green";

  const linkActive = onHero
    ? "text-cream font-semibold bg-cream/10"
    : "text-fox-green font-semibold bg-fox-green/5";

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
            className="flex-shrink-0 min-w-0"
          />

          <nav
            className="hidden xl:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-2.5 py-2 font-sans text-[0.8125rem] font-medium transition-all duration-200 rounded-full whitespace-nowrap ${linkBase} ${isActive ? linkActive : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className={`xl:hidden p-2 rounded-full flex-shrink-0 ${onHero ? "text-cream" : "text-fox-green"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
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

      {menuOpen && (
        <nav
          className="xl:hidden border-t border-sage/20 bg-cream/98 backdrop-blur-md px-4 py-6"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-sans font-medium py-3 px-4 rounded-2xl transition-colors ${
                    isActive
                      ? "bg-fox-green/10 text-fox-green font-semibold"
                      : "text-charcoal hover:bg-sage-muted/40"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
