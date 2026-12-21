# Design guide

Prairie Fox should feel like a trusted local business owner built it: warm,
plain-spoken, a little bit Texas, and precise about money. Every page should
look like it could only belong to Prairie Fox. When in doubt, ask: "Would a
generic AI site builder have produced this?" If yes, redesign it.

## Palette

Defined once in `app/globals.css` (`:root` and `@theme`). Use the Tailwind
tokens, never raw hex values in JSX. The only exception is `ProofReceipt`'s
paper color.

| Token | Hex | Use |
| --- | --- | --- |
| `fox-green` | `#0c4b45` | Headings, primary buttons, dark panels |
| `fox-green-dark` | `#062925` | Deepest backgrounds (hero, footer, showcase) |
| `fox-green-mid` | `#0f5c54` | Hover and secondary dark surfaces |
| `gold` / `gold-light` | `#b8956b` / `#d4b896` | Labels, accents, list markers, script lines |
| `sage` / `sage-light` / `sage-muted` | `#8fa89a` … | Borders, blobs, quiet fills |
| `cream` / `cream-dark` | `#faf7f2` / `#f0ebe3` | Page and alternating section backgrounds |
| `charcoal` / `charcoal-light` | `#2d3436` / `#5c6670` | Body text and secondary text |

Never add gradients-as-decoration, neon, purple/blue tech palettes, or
glassmorphism. Sections alternate between `cream`, `cream-dark`, `white`, and
`fox-green-dark`. Don't put two sections with the same background next to
each other.

## Type

All fonts are self-hosted through `next/font` in `app/layout.js`.

| Class | Font | Role |
| --- | --- | --- |
| `font-display` | Fraunces | Headlines, large numbers, pull quotes |
| `font-sans` | DM Sans | UI: buttons, nav, eyebrow labels, captions |
| `font-body` | Source Sans 3 | Paragraphs and lists |
| `font-script` | Caveat | One human accent per section at most (values line, signature, "And more…") |
| `font-serif` | Libre Baskerville 700 | The wordmark only (logo and receipt header) |
| `font-mono` | System monospace | The receipt only |

- Eyebrow labels use `SectionLabel`: DM Sans, bold, uppercase, `tracking-[0.2em]`, gold.
- Headlines use sentence case and `text-balance`. Paragraphs use `text-pretty`
  and should stay around 65 characters wide (`max-w-2xl`).
- Exception: "Business Financial & Expense Tools" is a proper name and stays
  title case.

## Layout and shape

- Container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`. Long reading uses `max-w-6xl` or narrower.
- Section rhythm: `py-16 md:py-24` (home sections use `py-20 md:py-28`).
- Cards and panels: `rounded-[2rem]`; inner chips `rounded-2xl`.
- Prefer asymmetric 12-column splits (5/7, 4/8, 6/6) over rows of identical cards.
- Anchored sections get `scroll-mt-16` or more so the sticky header doesn't cover them.

## Signature motifs (use these, invent more like them)

These are what make the site Prairie Fox's and nobody else's. Reuse them where
they fit the content. Don't reuse them as filler.

| Motif | Where | Component / class |
| --- | --- | --- |
| Curved hero banner with fox emblem | Home | `HeroBanner`, `components/brand/*` |
| Speech bubbles voicing owner frustrations | Home "Sound familiar?" | `SpeechBubble`, `.speech-bubble*` |
| Thermal receipt with dotted leaders and a torn edge | Home About Wes, About | `ProofReceipt`, `.receipt-edge` |
| Letter with drop cap and handwritten signature | About | `app/about/page.js` |
| Ruled ledger list | Funding options | `app/funding/page.js` |
| White product tiles with a floor shadow on dark green | Solutions | `TechnologyShowcase` |
| Sage blob behind portraits | Home, About | `.blob-sage` |
| Dashed-border jump row with product thumbnails (secondary in-page destination) | Solutions index → `#technology` | `app/solutions/page.js` |
| Gold dots and dashed rules as markers | Throughout | Tailwind utilities |

## Icons

- lucide-react, registered once in `components/Icon.jsx` and rendered with `<Icon name="…" />`.
- **Each glyph appears once on the whole site.** Before you use an icon,
  search the codebase for its name. If it's already used, pick another glyph.
  Remove a glyph from the registry when its last use goes away.
- Icons are decorative (`aria-hidden`). The text next to them carries the meaning.
- Ordered lists only get numbers when the order matters (for example "Sound
  familiar?" 01–08 and process steps). Everything else uses icons, dots, or no marker.

## Imagery

- Only real photos: Wes, his business, and real products. No stock photos of
  handshakes and no AI-generated images.
- Product shots go in `public/images/technology/`. Make them with sharp:
  flatten on white, trim, fit inside 1000px, WebP at quality 82. Register them
  in `technologyPartners` in `lib/site-data.js` with real width, height, and alt text.
- Always use `next/image` with an accurate `sizes`. Use `priority` only for
  above-the-fold images.

## Motion

- Use `Reveal` (framer-motion) for a small fade-and-rise on entry. `MotionProvider`
  respects reduced-motion settings, so content must never depend on animation to be visible.
- Don't use parallax, auto-advancing carousels, marquees, counters that tick up,
  "scroll to explore" cues, or bouncing chevrons.

## AI patterns to avoid

If a design leans on any of these, research a human-made alternative first.

- Centered hero with a pill badge, gradient headline, and two buttons side by side
- Rows of three identical cards with an icon in a circle, a title, and a blurb
- Stat strips ("100+ | 98% | 24/7") in huge numbers. Present proof in a
  Prairie Fox way instead (see the receipt).
- Bento grids that exist only to look modern
- Gradient text, glowing orbs, glass panels, grain-over-gradient backgrounds
- Logo marquees and fake "trusted by" rows
- Emoji or sparkle icons, and checkmark lists for everything
- Generic "How it works: 1, 2, 3" sections where the order doesn't matter
- Invented testimonials, ratings, or case studies

## Where to look for human-made references

[Awwwards](https://www.awwwards.com), [Godly](https://godly.website),
[Siteinspire](https://www.siteinspire.com), [Land-book](https://land-book.com),
[One Page Love](https://onepagelove.com), and [Fonts In Use](https://fontsinuse.com).
Also look at real-world print: receipts, ledgers, feed-store signage, hunting
and outdoor catalogs, and letters on letterhead. Adapt an idea so it fits
Prairie Fox's palette and voice. Never copy a site wholesale.

## Accessibility

- Text contrast must meet WCAG AA. On dark green, use `cream`, `cream/75`+, or `gold-light`.
- Keep the visible focus styles, the skip link, and tap targets of at least 44px.
- One `h1` per page, and don't skip heading levels.
