import Link from "next/link";
import FoxEmblem from "./FoxEmblem";
import LogoWordmark from "./LogoWordmark";

/**
 * Combined Prairie Fox logo — emblem + wordmark, transparent background.
 * layout: stacked (default brand lockup) | inline (header/nav)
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
}) {
  const emblemSizes = { sm: 36, md: 52, lg: 120, xl: 160 };
  const resolvedEmblemSize = emblemSize ?? emblemSizes[size] ?? 52;

  const content =
    layout === "inline" ? (
      <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>
        <FoxEmblem size={resolvedEmblemSize} className="flex-shrink-0" />
        {showWordmark && (
          <LogoWordmark
            variant={variant}
            size={size}
            align={wordmarkAlign || "left"}
            className="min-w-0"
          />
        )}
      </div>
    ) : (
      <div className={`flex flex-col items-center ${className}`}>
        <FoxEmblem size={resolvedEmblemSize} className="flex-shrink-0" />
        {showWordmark && (
          <LogoWordmark
            variant={variant}
            size={size}
            align={wordmarkAlign || "center"}
            className="mt-3 sm:mt-4"
          />
        )}
      </div>
    );

  if (href) {
    return (
      <Link href={href} className="group inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg">
        {content}
      </Link>
    );
  }

  return content;
}
