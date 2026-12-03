# Neno Studio — website copy brief

**For:** the writer agent (Fable) who will replace every placeholder string on this site.
**From:** an interview with Steven, founder of Neno, December 2026.
**Status:** v1. Items marked **[Recommended]** are defaults the writer should use; Steven didn't decide them and can override them later.

---

## 1. The job

This site is a Next.js port of the "Vantra Studio" template. Every word on it is template filler about a fictional design studio in Amsterdam and Lisbon. That includes the team, clients, awards, stats, case studies, testimonials and journal articles. Replace all of it with copy for **Neno**, written to sell.

"Humanized copy that sells" means:
- It sounds like a sharp person talking to a business owner over coffee, not like a brochure or an AI.
- Every section earns the next scroll: it states a pain, a promise or a proof, then points somewhere.
- Specific beats clever. "Your site takes 6 seconds to load and your competitor's takes 1" beats "elevate your digital presence".

### Ground rules (non-negotiable)
1. **Never invent proof.** Don't make up client names, results, percentages, quotes, ratings, awards, project counts or years in business. Neno has no case studies or testimonials ready yet. Steven will supply them later.
2. **Sections with no real material get lorem ipsum** (Steven's instruction). Keep the structure, so the layout still works, but fill the text with lorem ipsum of roughly the same length. Never fill them with plausible-sounding fake claims. Section 7 marks which these are.
3. **"We", never "I".** Neno is one founder plus AI, but it presents as a team. Name no people, show no headshots and give no team size.
4. **English only** for now (British/international spelling is fine, but pick one and stay consistent).
5. **Keep the layout.** Match each string's length to the line and character budgets in section 7. Many headings break into fixed lines (the `lines` arrays). Keep the same number of lines and similar lengths per line.
6. Don't change component structure or styling. If a change needs code (e.g. renaming category slugs), list it in the hand-off note rather than doing it silently.

---

## 2. Who Neno is

- **One-liner (Steven's words):** "A digital marketing agency evolved for the era of AI."
- **What that means:** Neno does two things most local agencies can't:
  1. **Uses AI to do the agency work better and faster**: AI-assisted ads, video, copy, design and development.
  2. **Brings AI into the client's own business**: chatbots, AI agents, automations, and AI assistants for their staff.
- **Who's behind it:** AI professionals. Present as a team. No names.
- **Based in:** Cyprus. Steven hasn't given a city yet, so say "Cyprus".

### Positioning statement (for the writer, not for publishing verbatim)
> For established Cypriot businesses whose website and marketing were built for a world that no longer exists, Neno is the digital agency that grew up with AI. We build, market and automate with tomorrow's tools, so you ship faster and look like the brand that's ahead, not the one catching up. Unlike traditional local agencies, we use AI inside every part of the work, and we can put it to work inside your business too.

### Differentiation (from Steven)
Against **local Cypriot agencies** (the main competitor):
- **Faster delivery.** AI in the workflow means weeks become days. Don't state specific turnaround numbers; Steven hasn't committed to any.
- **Newer, future-ready technology.** Modern web stack, AI search (GEO), AI agents and automation. The others are still selling 2015 websites and boosted posts.
- **Trendy.** The work looks and feels current.
- **[Recommended] One partner for everything.** Site, marketing, creative and AI under one roof, so there are no handoffs between three suppliers. This follows from the four pillars, and the writer may use it.

---

## 3. Who we're selling to

**Ideal client:** established Cypriot SMEs, especially **hospitality, real estate, clinics and retail**. They have been in business for years and have revenue. Their website is outdated, their marketing is "the nephew posts on Facebook" or an agency that hasn't changed its playbook, and they have no AI in the business at all.

**Their pain (Steven):** "Their site and marketing methods are outdated." Write it out in their own words:
- "Our website looks old and nobody calls from it."
- "Our competitors suddenly look more modern than us."
- "Everyone's talking about AI and we don't know where to start."
- "We pay an agency every month and can't tell what we're getting."
- "We answer the same customer questions 50 times a day."
- "Ads used to work. Now they don't."

**What they want:** to look like the modern, leading business in their category, get more enquiries and bookings, and save staff time, without having to become tech experts.

**Their fears:** see section 5.

---

## 4. What we sell

There are four pillars. On the home page **services carousel**, use exactly four slides, one per pillar (the template happens to have four slides). In `src/data/services.ts` the 4th slide is currently a duplicate. Make all four unique, numbered 001 to 004.

| Pillar | Services | Angle for the copy |
|---|---|---|
| **Development** | Websites, Apps, Marketing Games, E-commerce | Fast, modern, built to convert and to be found by AI search. "Marketing games" is a distinctive offer: interactive branded games that people actually play and share. Feature it. |
| **Marketing** | SEO & GEO, Paid ads, Social media management, Email marketing, Content marketing | GEO (Generative Engine Optimisation, i.e. getting found in ChatGPT, Gemini, Perplexity and Google's AI answers) is the hook no local agency is selling. Lead with it. |
| **AI services** | Chatbots, AI agents, Automations, AI assistant for staff | Plain-English outcomes: answer customers 24/7, take bookings while you sleep, stop doing the same admin by hand. Avoid jargon. |
| **Creative** | Branding, Copywriting, Motion graphics & video, Design & print | AI-accelerated production with human taste on top. More concepts, faster, at quality. |

**Lead services [Recommended]:** Steven didn't pick his main earners. For the ideal client, lead with **Websites** and **AI chatbots/agents** as the entry offers ("new site plus an AI assistant on it"), with marketing as the ongoing relationship.

**Pricing:** not shown anywhere on the site. Where the template mentions money (the FAQ), answer with "every project is quoted after a free audit / call", never a number.

---

## 5. Objections and answers [Recommended]

Steven didn't pick these, so they are the writer's working set. Use them in the FAQ and weave them into section copy.

| Objection | Answer direction |
|---|---|
| "AI-made ads look cheap and fake." | AI does the heavy lifting, people do the taste. Everything is directed, edited and signed off by humans. You get more options, faster, at the same standard. |
| "AI will replace the human touch with our customers." | AI handles the repetitive 80% (the same questions, bookings, follow-ups), so your people have time for the conversations that matter. |
| "We already have someone doing our site/social." | Fine. Start with an audit and see what you're missing. Many clients keep their person and add us for AI and growth. |
| "This sounds expensive." | Faster delivery means fewer billable weeks. Every project is scoped and quoted up front, with no open-ended retainers you can't measure. (No prices.) |
| "It's too techy for us." | That's our job, not yours. Plain-English explanations, we set it up, we train your team. |
| "Who else have you worked with?" | Lorem ipsum for now. Real case studies are coming. Don't answer with invented names. |

---

## 6. Voice

**Readers should leave feeling:** impressed, excited, informed.
**Tone (Steven):** confident and direct, with a pinch of cheeky.

| Do | Don't |
|---|---|
| Short sentences. Punchy headings. One idea per line. | Corporate filler: "leverage", "synergy", "cutting-edge solutions", "elevate", "unlock", "seamless", "in today's fast-paced world". |
| Talk to one owner: "you", "your site", "your customers". | Talk about "businesses" in the abstract. |
| Concrete, everyday examples (a clinic's booking chatbot at 11pm, a hotel ranking in ChatGPT). | Vague AI hype ("revolutionise", "the future is here"). |
| A wink now and then: a little cheek against "old-school" agencies and dusty websites. | Insulting named competitors, or sarcasm aimed at the reader. |
| Confidence without claims we can't back. | Superlatives with no proof ("Cyprus's #1 agency"). |
| Explain AI terms the first time (GEO, AI agent) in half a sentence. | Em-dash-heavy, list-of-three-adjectives "AI voice". Read it aloud; if it sounds like ChatGPT, rewrite it. |

**Example register (to calibrate, not to publish):**
- ✅ "Your website still thinks it's 2016. Your customers noticed."
- ✅ "We build it faster because we don't do it the old way."
- ❌ "Neno leverages cutting-edge AI solutions to elevate your brand's digital presence."

---

## 7. Page-by-page spec

Budgets are approximate. Stay close to the template's current length, because the layout depends on it. **LOREM** means fill with lorem ipsum of the same shape (ground rule 2).

### 7.1 Global

| Location | Element | Spec |
|---|---|---|
| `src/data/site.ts` `menu` | Nav row labels and `meta` captions | Labels: Home / About / Work / Journal / Contact. Meta captions are 2–4 words each, e.g. Home "AI-era agency", Contact "Cyprus". About sub-links: keep only anchors for sections that remain real (philosophy, values); LOREM sections can keep their links. `about.meta` currently says "Since 2017"; replace it with something true (no founding year). |
| `site.ts` `menuCta` | Menu CTA button | The primary CTA (see 7.8). |
| `site.ts` `DEFAULT_NAV_TITLE`, `navTitles`, `navTitlesBySection`, `NOT_FOUND_NAV_TITLE` | Small line in the header bar | ≤ 25 characters, a bit of cheek. E.g. default "Built for the AI era". |
| `site.ts` `footerDescription` | Footer blurb | 1–2 sentences, ≤ 220 characters. Who we are, what we do, where. |
| `site.ts` `footerLocation` | Location | "Cyprus". |
| `src/components/layout/Footer.tsx` | Credit line "Vantra Studio" | "Neno Studio". |
| `src/data/pages.ts` | SEO `title` + `description` for every route | Title: "Page – Neno Studio". Description 140–160 characters, keyword-aware (digital marketing agency Cyprus, AI agency Cyprus, web design Cyprus, AI chatbots, GEO). Remove all fake numbers. Template-only routes (`/changelog`, `/licenses`, `/style-guide`) can stay as they are. |

### 7.2 Home (`src/app/(site)/page.tsx`, top to bottom)

1. **Hero** (`components/sections/home/Hero.tsx`)
   - H1: 3 short lines, ~6–12 characters each (template: "Make. / Every Idea. / Matter."). This is the biggest type on the site. It must carry the core promise: modern, AI-era, ahead of the competition. Write 3 options, ranked.
   - Status card label ("Studio status", ≤ 15 characters) + value (≤ 30 characters). Use it as a micro-CTA, e.g. "Free AI audit, book yours." It links to /contact-us.
2. **Statement** (`home/Statement.tsx`): 3 lines, ~35 characters each. What Neno does in one sentence: build, market, automate. Replaces "Vantra builds brand systems, digital products, and campaigns…".
   - Client logo marquee below it: **LOREM** (keep the logos; no copy).
3. **Featured work** (`page.tsx` header): heading 2 lines (template "Work / that lasts."), meta "(Featured)" + a 2–3 word caption. The case-study cards themselves are **LOREM** (see 7.4).
4. **Live projects, "In the studio right now"** (`shared/LiveSection.tsx`, `data/live.ts`): **LOREM** rows. The heading and meta can stay generic, or be rewritten honestly ("What we're building").
5. **Services** (`home/Services.tsx`, `data/services.ts`)
   - Heading 2 lines (template "What we / actually do."). Meta: "(Four practices)" + "One team".
   - 4 slides: label (1–2 words = pillar name) + text (≤ 70 characters, one sentence naming the outcome and hinting at the services).
6. **Studio reel** (`home/Culture.tsx`): label + 2-line heading (template "Nine years / of shipped work."). Don't mention a year count. Make it about the work or the speed, e.g. "Made fast. / Made to stand out." The island label "Studio reel" can stay.
7. **Testimonials** (`home/Testimonials.tsx`, `data/testimonials.ts`): **LOREM** quotes, names and roles. Also LOREM the score block (4.8/5, "120+ launches") and the meta "4.9 / 5". Write the section heading (2 lines) for real.
8. **FAQ** (`home/Faq.tsx`, `data/faq.ts`): heading 2 lines (template "Before / you brief us."). **5 Q&As**, answers ≤ 220 characters each. Recommended set:
   1. How does a project start? (Free audit / call → scoped quote → kickoff.)
   2. Is it really "AI-made"? Will it look cheap? (Objection answer.)
   3. What does it cost? (Quoted per project after the audit, with no surprise retainers. No numbers.)
   4. How fast is "fast"? (Faster than traditional agencies because AI runs through the workflow. No specific numbers.)
   5. We're not techy. Can we still use AI? (Yes, we set it up and train your team.)
9. **Journal teaser** (`page.tsx`): heading "Notes from the studio." can become something like "Notes from the AI era." The post cards follow 7.5.
10. **Closing CTA banner** (`shared/Careers.tsx`, shown on most pages): heading 2 lines (template "Build / what's next with us"), text ≤ 120 characters, buttons: primary CTA + "About Neno". The paragraph currently reads like a careers pitch. Make it a sales close.

### 7.3 About (`src/app/(site)/about-us/page.tsx`, `src/data/about.ts`)

| Section | Spec |
|---|---|
| Hero | Label + 2-line heading (template "Built to hold / together."). |
| Philosophy | Heading + 1–2 sentences (≤ 200 characters). Why an agency "evolved for the AI era" exists: the old agency model is slow and stuck, and we rebuilt it around AI. |
| Core values (4) | Title ≤ 30 characters + text 50–70 words each. Suggested themes: **Speed is a feature** (AI in every workflow) / **Tomorrow's tools, today** (we use what's next so you don't fall behind) / **AI does the heavy lifting, people do the taste** / **Plain English, real outcomes** (no jargon, measurable results). |
| Studio profile (PDF card) | **LOREM**, or a "coming soon" line. There is no PDF yet. |
| Team | **LOREM** (no names, per Steven). Recommend hiding this section later. |
| Snapshot / stats | **LOREM**. Heading and location can be real ("Cyprus"). |
| Awards | **LOREM**. |

### 7.4 Work (`work/page.tsx`, `data/work.ts`, `data/work-cases.ts`, `data/categories.ts`)

- Index heading (template "Work that / still holds up.") and label: real copy.
- **Categories:** the template has 6 (brand identity, digital product, content & motion, design systems, packaging, film & campaign). **[Recommended]** Map them to Neno's four pillars: Development, Marketing, AI, Creative. Renaming labels and headings is a copy change, but changing slugs and removing categories needs a code change. Put that in the hand-off note. Each category heading is one line in the "Work that…" pattern, e.g. "Work that answers back." for AI.
- **All 8 case studies** (client names, briefs, outcomes, metrics, quotes): **LOREM**, until Steven supplies real work. Keep the shape: brief ~45 words, 4 outcome rows each with label, a ≤ 100-character sentence and a short metric, and a quote. Use neutral LOREM client names (e.g. "Client name"), not invented brands.

### 7.5 Journal (`data/journal.ts`, `data/journal-articles.ts`, `data/journal-categories.ts`)

- **Categories [Recommended]:** AI for business / Marketing / Web / Studio, each with a one-line heading in the "Notes on…" pattern.
- **Articles:** Steven said LOREM for sections with nothing real. **[Recommended]** Keep the 4 articles as LOREM for now. Offer to draft real articles in a later pass; articles are where GEO/SEO wins come from. Suggested future titles: "What is GEO, and why your business needs to show up in ChatGPT" / "5 jobs an AI assistant can take off your staff this week" / "Why your 2018 website is costing you bookings" / "How we make ads with AI (and where humans still win)".

### 7.6 Contact (`contact-us/page.tsx`, `contact/ContactIntro.tsx`, `contact/EnquirySection.tsx`, `data/contact.ts`)

- Header label + 2-line heading (template "Tell us what / you are building."). Make it about their business, e.g. "Show us what / needs fixing."
- Enquiry heading (template "Let's build something.") + form labels: keep them simple. The message field label can prompt them, e.g. "What's not working right now?"
- Success and error messages: friendly, on-voice ("Got it. We'll be in touch within one working day." Don't promise a time Steven hasn't agreed to; "soon" is fine).
- **Phone / email:** Steven said "random for now". Use obvious placeholders: `+357 00 000 000`, `hello@neno.studio` (flag both in the hand-off). Fix the broken `tel:835:` href to `tel:+35700000000`.

### 7.7 Utility pages

- **404** (`error/NotFoundMain.tsx`, template "This one / got away."): cheeky, 2 lines, plus a link home.
- **401** (`contact/PasswordScreen.tsx`, template "This one / needs a key."): fine to keep the pattern with Neno wording.
- `/style-guide`, `/changelog`, `/licenses`: template documentation, leave them alone.

### 7.8 Calls to action [Recommended]

Steven didn't choose, so use this default:
- **Primary CTA: "Get your free AI audit"** (or the shorter "Free AI audit" in tight spots like the menu button). We review their website, marketing and where AI could save them time, then show them what we'd fix. It's low-risk for a hesitant SME owner and opens the sales conversation.
- **Secondary CTA:** "See what we do" (→ services) / "About Neno".
- All CTAs point to `/contact-us`. Use one primary CTA wording everywhere so it builds recognition.

---

## 8. Deliverable from the writer

1. Edit the strings in place in the files listed above (data files first, then the hardcoded component strings).
2. For the hero H1, home statement and primary CTA, put the chosen version on the site and list 2 alternates in the hand-off note.
3. A **hand-off note** listing: every LOREM section awaiting real material; every placeholder contact detail; any recommended code changes (categories, hiding empty sections); and any **[Recommended]** decision Steven should confirm.
4. Run `npm run build` (or the repo's lint/type check) to confirm nothing broke.

## 9. Open items for Steven (not blocking)

- Real case studies, client logos and testimonials (he'll supply them).
- Real phone, email, city and socials.
- Confirm the primary CTA (free AI audit) and the lead services (websites + AI chatbots).
- Whether to hide the LOREM-only sections (team, stats, awards, live projects) at launch instead of showing lorem ipsum publicly.
- Greek version later?
