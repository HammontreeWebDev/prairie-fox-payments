# Engineering guide

Next.js 16 App Router (Turbopack), React 19, Tailwind CSS v4, and plain
JavaScript. This Next version differs from older training data, so check
`node_modules/next/dist/docs/` before using an API.

## Structure

```
app/                     Routes. Each page.js exports `metadata` via pageMetadata()
  layout.js              Fonts, global metadata, Organization JSON-LD, header/footer
  contact/actions.js     Contact-form Server Action (validation, honeypot, rate limit)
  sitemap.js robots.js   SEO routes. Add every new public page to sitemap.js
  opengraph-image.js     Generated share image (twitter-image.js re-exports it)
components/              Reusable UI, one component per file (PascalCase .jsx)
  brand/                 Logo, wordmark, fox emblem
lib/
  site-data.js           ALL site content and contact details (single source of truth)
  seo.js                 pageMetadata() and shared Open Graph defaults
  leads.js               Lead delivery: Resend email and/or webhook
  rate-limit.js          In-memory fixed-window limiter
public/images/           Optimized, self-hosted images (technology/ = product shots)
docs/                    These guides
```

Conventions:

- Server Components by default. Add `"use client"` only for real interactivity
  (`Header`, `HeroBanner`, `ContactForm`, `Reveal`, `MotionProvider`).
- Imports use the `@/` alias.
- Tailwind v4 syntax: important is a trailing `!` (`max-w-none!`), and theme
  tokens live in `@theme` in `globals.css`.
- Don't hardcode content in JSX. Add it to `site-data.js` with a short comment
  if its shape isn't obvious.

## Security

- **Headers** (`next.config.mjs`, all routes): CSP, HSTS, `nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and
  `poweredByHeader: false`.
- **CSP** is the docs' "without nonces" policy, so pages stay static. Everything
  is self-hosted. A new third-party script, font, image host, iframe, or API
  needs its origin added to the right directive. Don't widen `default-src`.
- **Never** use `dangerouslySetInnerHTML` with anything but our own
  `JSON.stringify` JSON-LD. React escapes everything else.
- **Contact form** (`app/contact/actions.js`):
  - Server-side validation with length caps.
  - A hidden `company_site` honeypot (bots get a fake success).
  - A per-IP rate limit of 5 per 10 minutes.
  - Server Actions also enforce same-origin checks.
- **Lead email:** every user value is HTML-escaped, the subject is stripped of
  line breaks (header injection), and `reply_to` is the visitor's address.
- **Secrets** live only in environment variables read on the server (see
  `.env.example`). Never prefix them with `NEXT_PUBLIC_`, log them, or return
  them to the client. `.env*` is git-ignored except `.env.example`.
- **Honest UI:** the form shows success only when a delivery channel accepted
  the lead, and on error it keeps what the visitor typed.

### Lead delivery setup

Email goes through the official `resend` Node.js SDK (server-only, so it
adds nothing to the browser bundle), **not SMTP**. That way no mailbox
password is ever stored. The API key can only send mail, only from the
verified domain, and can be revoked on its own. Don't replace it with SMTP
credentials.

SDK rules (from Resend's guide):
- Import `Resend` from `resend`.
- Construct it inside the send function. The constructor throws if the key
  is missing, and that must not break the module.
- `await` the send and check the `{ data, error }` result. Use try/catch only
  for network failures.
- Parameters are camelCase (`replyTo`).
- `onboarding@resend.dev` is for local testing only. To test without
  bothering Wes, send to `delivered@resend.dev`, never to fake addresses.

Failed sends log `error.name: error.message` (for example "domain is not
verified") on the server. Keys are never logged.

| Variable | Current value | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Secret (Vercel "Sensitive") | Resend key with **Sending access** restricted to the sender domain |
| `LEAD_EMAIL_FROM` | `Prairie Fox Website <kaileb@hammontreefullstacksolutions.com>` | Sender on a Resend-verified domain |
| `LEAD_EMAIL_TO` | `wes@prairiefoxpayments.com` | Recipient. Defaults to `siteConfig.email` |
| `LEAD_WEBHOOK_URL` | Unset until the CRM exists | Optional JSON POST target. Runs alongside email |

- Leads are sent from Hammontree Full-Stack Solutions' verified domain until
  prairiefoxpayments.com is verified in Resend. Then only `LEAD_EMAIL_FROM`
  changes (for example `website@prairiefoxpayments.com`). No code changes.
- `lib/leads.js` and `lib/rate-limit.js` import `server-only`, so importing
  them from a client component fails the build.
- Vercel overwrites `x-forwarded-for` with the real client IP, so the rate
  limit can't be dodged by spoofing that header. It is per instance, though.
- If neither channel is configured, the form shows its error state. That's by design.

## SEO checklist (every page)

- `export const metadata = pageMetadata({ title, description, path })`. This
  sets the canonical URL, Open Graph, and Twitter tags (including the image).
- The route is listed in `app/sitemap.js`.
- Exactly one `h1` (from `PageHero`/`HeroBanner`), with `h2` and `h3` in order.
- Use semantic elements: `section`, `article`, `figure`/`figcaption`, `blockquote`, `dl`.
- Meaningful images have descriptive `alt`. Decorative ones use `alt=""` or `aria-hidden`.
- Business facts belong in the Organization JSON-LD in `app/layout.js`
  (`FinancialService`, founder, `foundingDate`, `areaServed`, contact points).
  Keep it in sync with `siteConfig`.
- Internal links use `next/link` and descriptive text (no "click here").

## Performance

- Every route must build as `○ (Static)`. Don't call `headers()`/`cookies()` or
  uncached fetches in pages. Request-time work belongs in Server Actions or
  route handlers.
- Images: `next/image`, WebP sources, real `width`/`height` or `fill` with
  accurate `sizes`, and `priority` only above the fold.
- Fonts: `next/font/google` (self-hosted at build). Don't add weight arrays or
  new families without a design reason.
- JavaScript: keep client components small. Add no new dependencies without
  a clear need. A server-only official SDK (like `resend`) is acceptable when
  the vendor's guide requires it. Client-side dependencies need a strong reason.
- CSS-only effects (masks, transforms) are preferred over JavaScript animation.
- Delete unused assets, components, and icon registrations.

## Verification before "done"

1. `npx eslint .` reports no errors.
2. `npm run build` succeeds, and every route shows `○ (Static)`.
3. Sweep the copy: no `—`, no vendor program names, no "Ramp", and no
   "guaranteed"/"approved" used as a promise. Check that each icon is still unique:
   ```bash
   rg -n "—|Consumers Choice|Rewards Pay|Ramp" app components lib
   rg -o 'name="[A-Za-z]+"|icon: "[A-Za-z]+"' app components lib | sort | uniq -d
   ```
4. Visual check at 1440px and 390px wide (Playwright screenshots or a
   browser), including reduced motion, with no console errors (especially CSP
   violations).
5. Anything touching the form: test the success path (a delivery channel set),
   the error path (none set), validation messages, and the honeypot.
6. Record any new rule in the relevant `docs/` guide.
