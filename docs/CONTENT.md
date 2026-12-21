# Content guide

All visitor-facing copy lives in `lib/site-data.js` (page-specific one-offs may
sit at the top of a page file). Contact details are always read from
`siteConfig`. Never type the phone number, email, or brand lines into JSX.

## Voice

Wes talking to a fellow business owner across the counter: plain English,
honest, warm, a little dry humor, and no hype. Say what a thing does and who
it's for. Admitting when something *isn't* a fit is part of the brand.

Avoid AI-sounding copy: "unlock", "elevate", "seamless", "empower",
"cutting-edge", "in today's fast-paced world", "it's not just X, it's Y",
stacks of three adjectives, and rhetorical-question openers. (Wes's approved
copy below is exempt. Don't "fix" his words.)

## Hard rules

- **No em dashes (—)** anywhere visitors can read them, including metadata and
  alt text. Use a period, comma, colon, or parentheses. En dashes are fine in
  number ranges (01–08).
- **Brand lines each have one job.** Don't repurpose them:

  | Line | Role | Where it appears |
  | --- | --- | --- |
  | Payment Processing with a Purpose. | Brand promise (`tagline`) | Home hero, footer, default title, OG image |
  | A business owner's advocate first. A payments company second. | Positioning | Home "Why Prairie Fox", About hero |
  | People first. Service second. Profits third. | Values | About letter, footer |
  | Problems before products. | Sales philosophy | Home "Sound familiar?" |

- "Maybe we can, maybe we can't. Let's find out." appears **once**, on Contact.
- Primary CTA text is **"Start a Conversation"**. The Funding page uses Wes's
  **"Book a Call"** (it links to `/contact` until a scheduling link exists).
- Industries: three primary (Firearms / FFL / Outdoor, Restaurants,
  Service-Based Businesses) and the rest secondary.
- Solutions are grouped by need: Take Payments, Run the Business, Connect the
  Business, Manage the Money.
- Testimonials and success stories must be real, with written permission.
  Quotes stay word for word, with only obvious spacing typos fixed. Don't name
  the client's business until they approve it (use a description like
  "Restaurant client"). Testimonials appear on the home page after About Wes.
  One quote gets the featured layout, and two or more become a grid.

## Approved copy (word for word, change only with Wes's sign-off)

| Copy | Location |
| --- | --- |
| Wes's bio "Meet Wes Renard" | `founderLetter` |
| Firearms & FFL intro, nine capability blocks, closing line | `primaryIndustries[0]` |
| Funding heading, intro, options list, partner line | `fundingIntro`, `fundingOptions`, `fundingPartnerLine` |
| Compliant surcharge description sentence | `pricingModels` (`compliant-surcharge`) |
| Funding disclosure | `fundingDisclosure` |

## Pricing (compliance-sensitive)

- Use these three model names only: **Traditional**, **Cash Discount / Dual
  Pricing**, and **Compliant Surcharge**.
- **Never** use processor program names ("Consumers Choice", "Rewards Pay",
  etc.) or processor branding from partner sheets.
- Figures come from Wes's "3 Ways to Save" sheet: average savings of 30% /
  90% / 50% to 70%; card prices 3.5% to 4% above cash; surcharge up to 3% on
  credit only, with the merchant paying about 1% to 1.5% on debit. Dual pricing
  means the business pays zero processing fees.
- Always present savings as **average** savings, and keep `pricingDisclaimer`
  on the page.
- Promises on every program: no contracts, next-day funding, white-glove concierge service.
- Debit cards are never surcharged. Dual pricing and surcharging are separate programs.

## Funding (compliance-sensitive)

- Prairie Fox is **not the lender**. Say so wherever funding is pitched.
- Never promise an outcome. Don't use "guaranteed", "approved", "pre-approved",
  "instant approval", or "no credit check" as claims. "Subject to approval" in
  the disclosure is fine. Write "if you qualify" instead of "if approved".
- A merchant cash advance is not a loan. Don't call it one.
- Every funding mention ends with, or sits near: "Funding is provided by
  third-party partners and is subject to approval."
- Ramp is not mentioned anywhere. Call the category "Business Financial & Expense Tools".

## Facts we can state

| Fact | Source field |
| --- | --- |
| In payments since 2023 | `siteConfig.foundingYear` |
| 100+ businesses served | `siteConfig.businessesServed` |
| U.S. Marine Corps veteran | Wes |
| Based in Fort Worth, TX. Serving businesses nationwide | `siteConfig` |
| Member, Success Champions Networking (Coffee is for Closers chapter) | `siteConfig.membership` |

Don't invent certifications, awards, ratings, review counts, or client logos.
Wes has none to claim yet, and Prairie Fox doesn't have a Google Business
Profile yet.

## SEO copy

- Every page has a unique title (via `pageMetadata`) and a 140–170 character
  description that states what the page offers and who it serves.
- Work real search phrases into copy naturally (for example "electronic 4473",
  "FFL payment processing", "dual pricing", "merchant cash advance"). Never
  keyword-stuff.
- Alt text describes what's in the image ("Oracle Micros touchscreen
  restaurant POS terminal"), not "image of".

## Legal pages

`/privacy` and `/terms` describe what the site actually does. If you change
how data is collected or sent (form delivery, analytics, cookies, embeds),
update the Privacy Policy and its "Last updated" date in the same change. Both
pages still need an attorney's review.
