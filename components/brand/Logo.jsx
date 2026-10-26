import Link from "next/link";
import FoxEmblem from "./FoxEmblem";
import LogoWordmark from "./LogoWordmark";
import { siteConfig } from "@/lib/site-data";

/**
 * Combined Prairie Fox logo: emblem + wordmark, transparent background.
 * layout: stacked (default brand lockup) | inline (header/nav)
 *
 * The visual lockup is hidden from assistive tech and replaced with one clean
 * name, so screen readers say "Prairie Fox Payment Solutions" instead of the
 * split, uppercase wordmark pieces.
 */
export default function Logo({
  layout = "stacked",
  variant = "dark",
  size = "md",
  emblemSize,
  href,
  showWordmark = true,
  className = "",
  wordmarkAlign,
  priority = false,
}) {
  const emblemSizes = { sm: 36, md: 52, lg: 120, xl: 160 };
  const resolvedEmblemSize = emblemSize ?? emblemSizes[size] ?? 52;

  const lockup =
    layout === "inline" ? (
      <span
        className={`flex items-center gap-2.5 sm:gap-3 ${className}`}
        aria-hidden="true"
      >
        <FoxEmblem
          size={resolvedEmblemSize}
          priority={priority}
          className="flex-shrink-0"
        />
        {showWordmark && (
          <LogoWordmark
            variant={variant}
            size={size}
            align={wordmarkAlign || "left"}
            className="min-w-0"
          />
        )}
      </span>
    ) : (
      <span
        className={`flex flex-col items-center ${className}`}
        aria-hidden="true"
      >
        <FoxEmblem
          size={resolvedEmblemSize}
          priority={priority}
          className="flex-shrink-0"
        />
        {showWordmark && (
          <LogoWordmark
            variant={variant}
            size={size}
            align={wordmarkAlign || "center"}
            className="mt-3 sm:mt-4"
          />
        )}
      </span>
    );

  if (href) {
    return (
      <Link
        href={href}
        className="group inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
      >
        {lockup}
        <span className="sr-only">{siteConfig.name}</span>
      </Link>
    );
  }

  return (
    <span role="img" aria-label={siteConfig.name} className="inline-flex">
      {lockup}
    </span>
  );
}
