<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Prairie Fox Payment Solutions: project rules

Marketing site for **Prairie Fox Payment Solutions** (Wes Renard, Fort Worth, TX).
Read this file first on every task, then read the guide(s) that match the work:

| Guide | Read it before you… |
| --- | --- |
| [`docs/DESIGN.md`](docs/DESIGN.md) | touch layout, styling, components, icons, imagery, or motion |
| [`docs/CONTENT.md`](docs/CONTENT.md) | add or edit any words a visitor can read, including metadata |
| [`docs/ENGINEERING.md`](docs/ENGINEERING.md) | add routes, data, forms, headers, dependencies, or scripts |

If a request conflicts with these rules, say so and ask before breaking one.
If you make a decision that future work should follow, record it in the right guide.

## Non-negotiables

Everything shipped must be all five of these:

1. **Highly organized code.** Content lives in `lib/site-data.js`, not in JSX.
   Reusable UI lives in `components/`. Match the idioms of the files around you.
   No dead code, unused exports, or leftover starter assets.
2. **Safe from browser attacks.** Respect the CSP and security headers in
   `next.config.mjs`. Never render untrusted HTML. Validate and escape all input
   on the server. Keep secrets server-only. Details are in `docs/ENGINEERING.md`.
3. **Highly searchable and SEO optimized.** Every page exports metadata through
   `pageMetadata()`, is in the sitemap, uses one `h1` and an ordered heading
   outline, and gives every meaningful image real alt text.
4. **Fast loading.** Pages stay statically prerendered. Use `next/image` with
   WebP and correct `sizes`, self-hosted fonts, and no new client JavaScript or
   dependencies unless the feature truly needs it.
5. **Above all, it must not look AI-generated.** If something feels like a
   default AI design pattern, stop. Research unique designs that people have
   actually built (see the sources in `docs/DESIGN.md`) and adapt those
   instead. The site must be completely cohesive and feel like it belongs to
   one business and one business only: Prairie Fox.

## Quick rules people rely on

- Each icon glyph appears **once** on the entire site (`components/Icon.jsx`).
- No em dashes (—) anywhere in visitor-facing copy.
- Use Wes's approved copy word for word where `docs/CONTENT.md` says so.
- Lending copy never says "guaranteed" or "approved" as a promise.
- Never use vendor program names ("Consumers Choice", "Rewards Pay") or Ramp.
- Primary button text is "Start a Conversation" unless a page specifies otherwise.
- Phone is 817-502-2573 and email is wes@prairiefoxpayments.com, always read
  from `siteConfig`, never typed into JSX.

## Before you say "done"

`npx eslint .` and `npm run build` must pass, every route must still be
`○ (Static)`, and visual changes must be checked at desktop (1440px) and
mobile (390px) widths. Full checklist: `docs/ENGINEERING.md`.
