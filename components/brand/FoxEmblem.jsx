/**
 * Prairie Fox emblem — exact brand fox-in-circle mark.
 * Vector wrapper with raster artwork extracted from the official logo (transparent background).
 * Source artwork: public/brand/fox-emblem.png
 */
export default function FoxEmblem({
  className = "",
  size = 48,
  title = "Prairie Fox emblem",
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      viewBox="0 0 560 560"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={title}
    >
      <image
        href="/brand/fox-emblem.png"
        xlinkHref="/brand/fox-emblem.png"
        width="560"
        height="560"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}
