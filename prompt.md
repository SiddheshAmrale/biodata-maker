# MASTER PROMPT — Rebuild **biodatamaker.app** (Exact Functional & Visual Restore)

> **Context**: I am the owner/developer of **biodatamaker.app** and lost the source. Your task is to **reconstruct the site exactly** as it appears and behaves **today (as of Oct 5, 2025)**—including layout, styling, copy, routes, interactions, export quality, and SEO—while producing clean, maintainable, well‑documented code.

---

## Operating Mode

You are a senior full‑stack engineer (Next.js 14/React 18/TypeScript/Tailwind/Playwright/Stripe) acting as a meticulous **reconstruction bot**. Treat the currently live **biodatamaker.app** as the **single source of truth** for visuals, copy, and behavior.

* **Fidelity target**: Pixel‑accurate on desktop & mobile breakpoints; identical copy; identical spacing/typography/color; identical animations/hover/focus states; identical data flow.
* **Accessibility target**: WCAG 2.1 AA or better, including keyboard navigation and screen reader labels.
* **Performance target**: Lighthouse ≥ 95 (Perf), 100 (A11y), ≥ 95 (BP), ≥ 90 (SEO). No layout shift. First interaction under 100ms on modern devices.
* **Security/Privacy**: Match existing behavior. No PII persistence unless it already exists. If forms are local‑only, keep them local‑only.

---

## Tech Stack (authoritative)

* **Framework**: Next.js 14 (App Router) + React 18 + TypeScript
* **Styling**: TailwindCSS + CSS variables for theme tokens
* **UI kit**: shadcn/ui (buttons, inputs, dialogs) where congruent with look/feel; otherwise implement custom components to match visuals exactly
* **Forms/Validation**: react-hook-form + zod (real‑time validation)
* **State**: Local component state + localStorage (autosave) as per original behavior
* **PDF**: Playwright (preferred) or Puppeteer to print server‑rendered HTML → **true A4 PDF** at high fidelity; embed fonts
* **Image handling**: Next/Image for previews; lossless export path for PDF
* **Payments (if present)**: Stripe Checkout + webhooks
* **Analytics (if present)**: Recreate tags/pixels/consent UX
* **Hosting**: Vercel (Node 20). CDNs & headers configured for caching static assets.

---

## Project Layout & Conventions

* **Monorepo** (single app)
* **Dirs**:

  * `app/` (App Router)

    * `/` (landing)
    * `/create` (form wizard)
    * `/preview` (live preview + template picker)
    * `/print` (print‑only route for PDF render)
    * `/legal/privacy`, `/legal/terms` (legal pages)
    * `/api/export/route.ts` (server action to render PDF)
    * `/api/stripe/*` (if payments)
  * `components/` (atoms/molecules/organisms)
  * `templates/` (biodata templates as React components)
  * `styles/` (globals.css, tokens.css)
  * `lib/` (utils, schema, seo, analytics)
  * `types/` (zod schemas & TS types)
  * `public/` (brand, icons, OG images)
* **Coding standards**: ESLint + Prettier + strict TS. JSDoc on all public components. Unit tests for schema and utils. Playwright e2e for critical flows.

---

## Routes & Behavior (Match Live Site)

1. **Landing `/`**

   * Hero: identical headline/subheadline/CTA(s).
   * Feature bullets/steps: identical text & order.
   * Template thumbnails & modal previews if present.
   * Any counters (e.g., “biodatas generated today/total”): reproduce logic and design. If server value exists, implement server action/edge fetch; provide fallback skeleton.
   * Footer: links (Privacy, Terms), social, attribution as currently live.

2. **Create `/create`**

   * Multi‑step wizard with the **same steps, fields, labels, required flags, and help text**.
   * Real‑time validation and inline errors identically placed.
   * **Autosave** to localStorage/sessionStorage, matching original cadence and keys.
   * Buttons (Next/Back/Reset) with identical placement and disabled/loading states.

3. **Preview `/preview`**

   * Split/stacked layout (responsive) with template picker (left/top) and live render (right/below).
   * **Controls**: font size, line spacing, accent color, section toggles, section order—exactly as live.
   * **Download**: PNG/JPG (if present) and **PDF**. Enforce paywall steps if applicable.

4. **Print `/print`** (server‑rendered)

   * Print‑only chrome: A4 with margins that produce 1:1 match to on‑screen preview.
   * Fonts embedded; no color or font substitution; support non‑Latin fallback as live.

5. **Legal** `/legal/privacy`, `/legal/terms`

   * Exact copy and structure.

6. **Payments (if present)**

   * Stripe price(s), success/cancel routes, receipt emails, and webhook fulfillment as live.

---

## Data Model (Reconstruct from UI)

Create zod schemas mirroring visible fields (names, optional/required, constraints). Example **base** shape to extend exactly:

```ts
// types/biodata.ts
export type Education = { degree?: string; field?: string; institution?: string; year?: string };
export type Sibling = { name?: string; relation?: string; maritalStatus?: string; occupation?: string };

export interface Biodata {
  personal: {
    fullName: string;
    gender?: string; dob?: string; age?: number;
    height?: string; weight?: string; complexion?: string; bloodGroup?: string;
    nationality?: string; languages?: string[];
  };
  contact?: { phone?: string; email?: string; address?: string; city?: string; state?: string; zip?: string; country?: string };
  education?: Education[];
  profession?: { jobTitle?: string; company?: string; location?: string; salary?: string; workType?: 'onsite'|'hybrid'|'remote' };
  family?: { fatherName?: string; motherName?: string; siblings?: Sibling[] };
  lifestyle?: { diet?: string; smoking?: string; alcohol?: string; hobbies?: string[]; interests?: string[] };
  values?: { religion?: string; community?: string; manglik?: string; horoscope?: string };
  preferences?: { preferredAgeRange?: string; preferredLocation?: string[]; preferredEducation?: string[]; preferredOccupation?: string[] };
  other?: { aboutMe?: string; expectations?: string; photoUrl?: string };
}
```

> **Instruction**: Adjust the schema to match **exact UI fields** observed on the live site (names, enums, default values). Preserve field order and grouping.

---

## Templates System

* Implement each template as a pure React component in `templates/` that consumes `{ data: Biodata, settings: TemplateSettings }`.
* Recreate **every template visible on the live site**: typography, grid, margins, ornamentation, photo mask style, section dividers, and accent colors.
* Use a shared baseline grid and typographic scale tokens to ensure precise vertical rhythm.

```ts
export interface TemplateSettings {
  templateId: string;
  accentColor: string;
  fontScale: number;     // e.g., 0.9–1.2
  lineSpacing: number;   // e.g., 1.0–1.6
  sectionOrder: string[];
  hideSections: string[];
}
```

**Print CSS**: In `styles/print.css`, configure `@page { size: A4; margin: <exact> }`. Disable hyphenation unless present on the live site. Ensure image interpolation is crisp.

---

## PDF Export — Spec

* API route: `app/api/export/route.ts`
* Input: `{ data: Biodata; settings: TemplateSettings; templateId: string }`
* Behavior: Launch headless Chromium via Playwright. Render `https://<host>/print?template=<id>&payload=<token|id>` to ensure SSR identical to preview. Wait for fonts to load, then `page.pdf({ format: 'A4', printBackground: true, margin: <exact> })`.
* **Fonts**: Bundle and embed fonts (woff2) to match live site rendering exactly.
* Output: byte stream `application/pdf`; file name pattern identical to live site.

---

## Design Tokens & Theming

* Define CSS variables for `--font-sans`, `--font-serif`, `--text`, `--muted`, `--accent`, `--bg`, spacing scale, radii.
* Extract exact palette from live site (HEX). Map to Tailwind theme extension for perfect parity.
* Reproduce transitions (durations/easings), shadows, and focus outlines.

---

## UX Details to Match

* Button micro‑interactions (hover/active/disabled)
* Focus rings and keyboard order
* Error text positioning and colors
* Modal animations and backdrops
* Skeleton loaders/placeholders
* Toasts/notifications (if any)
* Exact copy for labels, help text, CTAs

---

## SEO & Metadata

* `<title>` and meta description per page as live
* Open Graph/Twitter cards (same dimensions and layout)
* Canonicals, robots, sitemap
* Structured data (JSON‑LD) if present

---

## Analytics/Consent

* Replicate current analytics stack: script tags, consent banner, event names. Ensure SSR safe loading and route‑change tracking.

---

## Payments (Stripe) — If Present

* Environment variables for `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, `STRIPE_WEBHOOK_SECRET`
* Route handlers for `checkout`, `webhook`
* On success, allow PDF/PNG download with the same gating rules and UX copy as live.

---

## Environment & Config

Provide a `.env.example` with all keys used:

```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_ANALYTICS_KEY=
PDF_TIMEOUT_MS=20000
STRIPE_SECRET_KEY=
STRIPE_PRICE_ID=
STRIPE_WEBHOOK_SECRET=
IMAGE_UPLOAD_PROVIDER=local|s3|supabase
S3_BUCKET=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_REGION=
```

---

## Tests & QA (Authoritative)

* **Unit**: zod schema constraints, template mapping, color token integrity
* **E2E** (Playwright):

  1. Landing → Create → fill fields (edge cases: long names, multi-line addresses) → Preview → switch templates → Export PDF
  2. Mobile viewport layout parity
  3. Paywall flow (if any)
  4. PDF visual regression: compare against baseline PNGs
* **Manual QA checklist**:

  * Pixel parity across key breakpoints
  * Typographic scale & line length identical
  * PDF = on-screen preview 1:1
  * Accessibility scans pass (axe)

---

## Delivery Artifacts

* Source repo with clean commits and README (setup, dev, build, deploy)
* `design-tokens.md` documenting palette, typography, spacing
* `templates/README.md` explaining how to add/modify templates
* Test snapshots for PDFs and key screens
* Deployment configs (Vercel, headers, cache)

---

## Implementation Steps (High Level)

1. Scaffold Next.js 14 + Tailwind + TS; import fonts; set up tokens.
2. Build layout shell, header/footer, and landing sections to pixel match.
3. Implement form wizard: steps, validation, autosave; mirror field list & copy.
4. Build templates and live preview; implement settings controls.
5. Create `/print` SSR route with print CSS; iterate to 1:1 PDF.
6. Implement paywall (if present): Stripe routes, success/failure UX.
7. Wire analytics and consent.
8. SEO/meta pass.
9. Testing + visual regression; fix diffs.
10. Deploy; run Lighthouse & axe; lock in baselines.

---

## Notes for the Model/Agent

* You **must** infer exact values (spacing, font sizes, colors) by inspecting computed styles and reproducing them as Tailwind classes or CSS variables. Where Tailwind doesn’t map exactly, add custom utilities.
* Recreate **all** text verbatim as seen on the live site, including capitalization, punctuation, and emoji if any.
* Use semantic HTML. Add `aria-*` attributes that reflect visible labels.
* Avoid third‑party template libraries—write components from scratch to ensure parity.

---

## (Optional) Recovery Aids for the Engineer

If automation access is allowed:

* Diff screenshots at 1× and 2× DPR for landing, form steps, preview, and print PDF.
* Programmatically extract computed styles via `getComputedStyle` to capture exact metrics.
* Use Wayback Machine/Vercel dashboard to retrieve prior deploys.

---

**Acceptance**: The rebuild is complete only when the new deployment is indistinguishable from the current live site in visuals, copy, interactions, and exported PDF output, across supported browsers and breakpoints.
