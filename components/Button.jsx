import Link from "next/link";

const variants = {
  primary:
    "bg-fox-green text-cream hover:bg-fox-green-dark border-2 border-fox-green",
  secondary:
    "bg-transparent text-fox-green border-2 border-fox-green hover:bg-fox-green hover:text-cream",
  gold: "bg-gold text-white hover:bg-gold-light border-2 border-gold glow-gold",
  cream:
    "bg-cream/10 text-cream border-2 border-cream/30 hover:bg-cream/20 backdrop-blur-sm",
  outlineLight:
    "bg-transparent text-cream border-2 border-cream/40 hover:bg-cream/10",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-base",
  lg: "px-8 sm:px-9 py-4 text-base md:text-lg",
};

const isNonRoute = (href) => /^(tel:|mailto:|https?:)/.test(href);

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 text-center font-sans font-bold uppercase tracking-wide rounded-full transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`;

  if (href && isNonRoute(href)) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
