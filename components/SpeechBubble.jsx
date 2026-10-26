import Image from "next/image";

export default function SpeechBubble({
  children,
  author,
  role,
  theme,
  logo,
  dark = false,
  className = "",
}) {
  return (
    <figure
      className={`speech-bubble p-7 md:p-9 flex flex-col h-full ${
        dark
          ? "speech-bubble-dark bg-fox-green-dark text-cream border border-cream/10"
          : "bg-white text-charcoal border border-sage/25 shadow-sm"
      } ${className}`}
    >
      {theme && (
        <span
          className={`inline-block self-start text-xs font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-5 ${
            dark ? "bg-gold/20 text-gold-light" : "bg-sage-muted/60 text-fox-green"
          }`}
        >
          {theme}
        </span>
      )}
      <blockquote
        className={`text-base md:text-lg leading-relaxed flex-1 font-body ${dark ? "text-cream/90" : "text-charcoal-light"}`}
      >
        <p>&ldquo;{children}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 pt-5 border-t border-current/10 flex items-center gap-4">
        {logo && (
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width ?? 96}
            height={logo.height ?? 40}
            className="h-10 w-auto object-contain"
          />
        )}
        <span>
          <span
            className={`block font-sans font-bold ${dark ? "text-cream" : "text-fox-green"}`}
          >
            {author}
          </span>
          <span
            className={`block text-sm mt-0.5 ${dark ? "text-cream/60" : "text-charcoal-light"}`}
          >
            {role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
