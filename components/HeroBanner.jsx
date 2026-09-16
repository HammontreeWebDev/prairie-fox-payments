"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import Logo from "@/components/brand/Logo";
import SectionLabel from "@/components/SectionLabel";
import { siteConfig } from "@/lib/site-data";

const quickPaths = [
  { label: "Let's look at the numbers", href: "/pricing" },
  { label: "See if we can help", href: "/contact" },
  { label: "Talk to Wes", href: "/about" },
];

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export default function HeroBanner() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden grain bg-fox-green min-h-[min(92vh,880px)] flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-br from-fox-green via-fox-green-mid to-fox-green-dark" />
      <div className="absolute top-0 right-0 w-[min(90vw,520px)] h-[min(90vw,520px)] bg-sage/10 blob-sage blur-3xl -translate-y-1/3 translate-x-1/4 animate-float pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/10 blob-gold blur-3xl translate-y-1/3 -translate-x-1/4 animate-float-delayed pointer-events-none" />

      <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 md:pt-32 pb-12 md:pb-16 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <motion.div
            className="lg:col-span-7 order-2 lg:order-1"
            variants={prefersReducedMotion ? undefined : container}
            initial={prefersReducedMotion ? false : "hidden"}
            animate={prefersReducedMotion ? false : "visible"}
          >
            <motion.div variants={item}>
              <SectionLabel light className="mb-5">
                {siteConfig.tagline}
              </SectionLabel>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-cream leading-[1.04] text-[clamp(2.25rem,5.5vw,4.5rem)]"
            >
              Payments shouldn&apos;t be
              <br />
              the hardest part of
              <br />
              <span className="font-script text-gold-light font-semibold text-[1.08em]">
                running your business.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-base md:text-lg text-cream/80 font-body leading-relaxed max-w-xl"
            >
              We help business owners take payments, improve technology, reduce
              unnecessary costs, and get support that actually shows up—
              <span className="text-cream font-medium">
                {" "}
                not just lower rates.
              </span>
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <Button href="/contact" variant="gold" size="lg">
                Let&apos;s See If We Can Help
              </Button>
              <Button href="/solutions" variant="outlineLight" size="lg">
                Explore Solutions
              </Button>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-2.5">
              {quickPaths.map((path) => (
                <Link
                  key={path.href}
                  href={path.href}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cream/20 bg-cream/5 text-cream/80 font-sans text-xs font-semibold uppercase tracking-wide hover:bg-cream/15 hover:border-gold/40 hover:text-cream transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/70 group-hover:bg-gold group-hover:scale-125 transition-all" />
                  {path.label}
                </Link>
              ))}
            </motion.div>

            <motion.p
              variants={item}
              className="mt-8 font-sans text-xs uppercase tracking-[0.22em] text-cream/45"
            >
              {siteConfig.location} · {siteConfig.serviceArea}
            </motion.p>
          </motion.div>

          <motion.div
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/about"
              className="group relative block focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-3xl"
              aria-label="Meet Wes Renard and learn about Prairie Fox"
            >
              <div className="absolute inset-0 bg-sage/15 blob-sage scale-110 blur-md group-hover:bg-gold/10 transition-colors duration-500" />
              <div className="relative animate-float group-hover:[animation-play-state:paused] group-hover:scale-[1.02] transition-transform duration-300">
                <Logo
                  layout="stacked"
                  variant="light"
                  size="lg"
                  emblemSize={148}
                  className="drop-shadow-2xl pointer-events-none"
                />
              </div>
              <p className="relative mt-5 text-center lg:text-right font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-light/80 group-hover:text-gold-light transition-colors">
                Meet the person behind the company →
              </p>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 h-10 md:h-14 bg-cream section-wave -mb-px" />
    </section>
  );
}
