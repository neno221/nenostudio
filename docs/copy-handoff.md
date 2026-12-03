# Neno Studio — copy hand-off note

Companion to `docs/copy-brief.md`. All template copy outside `/style-guide`, `/changelog` and `/licenses` has been replaced. Nothing here is committed; the changes sit in the working tree.

Spelling is British throughout (optimisation, recognised). Voice is "we", with no named people.

## 1. The three headline choices

### Hero H1 (`src/components/sections/home/Hero.tsx`)

| | Line 1 | Line 2 | Line 3 |
|---|---|---|---|
| **On the site** | Marketing. | Rebuilt for | the AI era. |
| Alternate A | Leave 2015. | To your | rivals. |
| Alternate B | Look ahead. | Sell more. | Work less. |

Why the chosen one: it says what Neno is and why it is different in six words, and it is the closest thing to Steven's own one-liner. Alternate A is the cheekiest and the most memorable, but it doesn't say what we do. Alternate B is all customer outcome and no AI.

Status card next to it: label "Free AI audit", value "See what we'd fix. Book yours."

### Home statement (`src/components/sections/home/Statement.tsx`)

- **On the site:** "Neno builds your website, runs your / marketing and puts AI to work in / your business. All under one roof."
- Alternate A: "We build the site, run the marketing / and put AI to work in your business. / Faster than the old way."
- Alternate B: "Your website, your marketing and / your AI, handled by one team that / grew up with the new tools."

### Primary CTA

- **On the site:** "Get your free AI audit" (closing banner, enquiry form button). The menu button uses the short form "Free AI audit". Every CTA points to `/contact-us`.
- Alternate A: "Book a free AI audit"
- Alternate B: "See what we'd fix"

Secondary button in the closing banner: "About Neno".

## 2. LOREM sections waiting for real material

Each of these keeps its layout and data shape but holds lorem ipsum or zeroed figures. None contains an invented claim.

| Section | Where | What is placeholder |
|---|---|---|
| Client logo marquee (home) | `home/Statement.tsx` | The five template logo SVGs are still shown. They are not Neno clients. |
| Featured work and work index cards | `data/work.ts` | Client names ("Client 01" to "Client 08"), year "0000". Cover images are template stock. |
| All 8 case studies | `data/work-cases.ts` | Title, discipline, brief, four outcome rows (labels, text, metrics "+00%", "00 wks", "00", "0 yrs"), quote, name and role. Section title is a neutral "What it changed." |
| Live projects (home, work pages) | `data/live.ts`, `shared/LiveSection.tsx` | Three rows and the meta line ("Lorem ipsum — 00 / 00"). The heading "What we're building now." is real. |
| Testimonials (home) | `data/testimonials.ts`, `home/Testimonials.tsx` | Three quotes with names and roles, the score block ("0.0 /5" and its text), and the header meta ("0.0 / 5"). The heading "Don't take our word for it." is real. |
| Studio profile card (about) | `data/about.ts` `profile` | Heading reads "Coming soon / Studio profile.", body text is lorem. There is no PDF behind the card. |
| Team (about) | `data/about.ts` `team` | Six lorem names and roles, caption and note. Photos are template stock headshots. |
| Snapshot / stats (about) | `data/about.ts` `snapshot` | Button label, "founded" line, the big number ("00") and four stats. The location line is real: "AI-era digital agency, Cyprus". |
| Awards (about) | `data/about.ts` `awards` | Six rows, the "( 00 )" count and the note. |
| Journal posts | `data/journal.ts`, `data/journal-articles.ts` | Four lorem titles and bodies (same block structure as before). The dates are the template's and are not real publication dates. Byline is "Neno Studio / The team". |
| SEO for the above | `data/pages.ts` | Titles and descriptions for `/work/*` and `/journal/*` are "Client 0X – Neno Studio" / lorem. Every other route has real SEO copy. |

## 3. Placeholder contact details

| Detail | Value on the site | Where |
|---|---|---|
| Phone | `+357 00 000 000` (href `tel:+35700000000`; the broken `tel:835:` href is fixed) | `data/contact.ts` |
| Email | `hello@neno.studio` | `data/contact.ts` |
| Location | "Cyprus", no city | footer, menu, snapshot, SEO |
| Socials | none shown; the template has no social links | |

The enquiry form posts to `/api/contact`. This pass did not check where that sends submissions.

## 4. Recommended code changes (not done, copy pass only)

1. **Work categories.** The template has six category slugs and Neno has four pillars. So that no filter label repeats, the six are relabelled: Development (`digital-product`), Marketing (`film-campaign`), AI services (`design-systems`), Branding (`brand-identity`), Video & motion (`content-motion`), Design & print (`packaging`). The last three are the Creative pillar split up. The URLs still carry the old slugs (for example `/categories/design-systems` shows "AI services"). Recommended: rename to `development`, `marketing`, `ai`, `creative`, drop two, and update `CategorySlug`, `work.ts`, `pages.ts` and the generated motion data.
2. **Journal categories.** Same situation. Labels are now AI for business (`brand-systems`), Marketing (`practice`), Web (`interface`), Studio (`studio`). Rename the slugs to match.
3. **Slugs that still carry template names.** `/journal/inside-a-vantra-studio-week` and the other three journal slugs, plus the work slugs (`aurel`, `fold`, `halcyon-films`, `kin`, `luma`, `meridian`, `northwind`, `sable`). These are invented brand names in public URLs. They also appear in `src/data/types.ts` and `src/motion/data/*.generated.ts`.
4. **Hide or noindex the LOREM pages at launch.** Team, snapshot, awards, live projects, testimonials, the logo marquee, case studies and journal posts all show lorem publicly. At minimum, `noindex` the `/work/*` and `/journal/*` pages and remove the About sub-links in `site.ts` for hidden sections.
5. **Headshots.** The brief says no headshots. Stock faces still appear in the team grid, the testimonial avatars and score block, the case study quotes and the journal author rail (now labelled "Neno Studio"). Swap the journal portrait for the logo and hide the rest with their sections.
6. **Logo.** The header and footer logo (`public/assets/images/image-6e15e8d9.svg`) is the template's "V" mark. The social share images (`ogImage` in `pages.ts`) are also the template's, and the favicon was not checked.
7. **Remaining "Vantra" strings**, all outside site copy: `package.json` (name and description), `package-lock.json`, `README.md`, a comment in `src/app/globals.css`, and the three template-doc routes in `pages.ts` (`/changelog`, `/licenses`, `/style-guide`) with their data, left alone as briefed. The footer still links to those template pages and to "Custom 404" / "Custom 401"; consider removing those links before launch.
8. **Studio reel.** The home video and its "01:24" time stamp are the template's. The heading above it ("Made fast. / Made to stand out.") is real.

Two small copy fixes worth knowing about: the 401 page button now reads "Unlock" (the template had "Unlcok"), and the journal filter's first pill reads "All notes" (it read "All work").

## 5. Decisions for Steven to confirm

- **Primary CTA:** "Get your free AI audit". This promises a free review of the website, the marketing and where AI could save time. Confirm you want to offer that.
- **Lead services:** the copy leads with websites and AI chatbots or agents, with marketing as the ongoing relationship.
- **"One partner for everything"** is used as a selling point (statement, footer, philosophy).
- **FAQ promises.** The answers say: every project is quoted after the free audit, the scope and price are fixed before work starts, there are no open-ended retainers, you get a realistic timeline with the quote "and we stick to it", and we set up the AI and train the client's team. No prices or turnaround numbers are given. Check you are happy to stand behind each one.
- **Form success message** says "We'll be back to you soon." with no time promise.
- **Objections used:** AI looks cheap, cost, speed, "we're not techy". The "we already have someone" and "who else have you worked with" objections are not in the FAQ, which is capped at five.
- **Category mapping** in section 4, items 1 and 2.
- **Whether to hide LOREM-only sections** at launch instead of showing lorem ipsum.
- **Real details still needed:** phone, email, city, socials, logo, case studies, client logos, testimonials, team decision.
- **Journal.** The four posts are lorem. Suggested first real articles (good for GEO and SEO): "What is GEO, and why your business needs to show up in ChatGPT", "5 jobs an AI assistant can take off your staff this week", "Why your 2018 website is costing you bookings", "How we make ads with AI (and where humans still win)". These can be drafted in a later pass.
- **Greek version** later?

## 6. Checks run

- `npm run typecheck`: passed.
- `npm run lint`: passed, no warnings.
- `npm run build`: passed, all routes prerendered.
- Not checked: the pages were not viewed in a browser, so line breaks and wrapping at each screen size are unverified. Strings were kept within the brief's length budgets.
