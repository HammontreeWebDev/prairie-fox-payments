import Image from "next/image";

/**
 * Prairie Fox emblem, the fox-in-circle brand mark.
 * Source artwork: public/brand/fox-emblem.png (560px, transparent).
 * Rendered through next/image so small placements don't download the full file.
 */
export default function FoxEmblem({
  className = "",
  size = 48,
  alt = "",
  priority = false,
}) {
  return (
    <Image
      src="/brand/fox-emblem.png"
      alt={alt}
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
