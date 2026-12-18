# CLAUDE.md — Aperion Advisory / Aperion Pharma Ltd (Next.js)

> **Authoritative Project Reference & Guardrails**  
> Always read this file and [PROGRESS.md](./PROGRESS.md) before making any changes. Update `PROGRESS.md` after every milestone to avoid duplicate work or unnecessary edits.

---

## 1. Project Scope & Source of Truth

This repository contains:
1. **Original Static Handover (`site/`, `START-HERE.txt`, `SHA256SUMS.txt`)** — Site version 15 (17 December 2026) for **Aperion Pharma Ltd** / **Aperion Advisory** (Lagos, Nigeria).
   - **DO NOT modify, rename, or delete anything inside `site/`, `START-HERE.txt`, or `SHA256SUMS.txt`.** They are the immutable reference package and checksum baseline.
2. **Next.js App Router Replication (Workspace Root)** — A faithful, production-ready Next.js (TypeScript, App Router) replication of the entire static website with full visual, content, SEO, accessibility, and URL-redirect parity.

---

## 2. Audit Findings (Complete Scope)

### Active Pages (9) & Legacy Redirects (2)

| Clean Next.js Route | Source File | Page `<title>` | Special Features / Anchors |
|---|---|---|---|
| `/` | `site/index.html` | `Aperion Advisory \| Pharmaceutical Market Entry and Launch Strategy in Nigeria` | Dual-petal hero figure, 4-stat `<dl>`, challenge/services/audiences/steps/execution/insights/end sections |
| `/advisory` | `site/advisory.html` | `Pharmaceutical Market Entry, Launch and Supply Strategy \| Aperion Advisory` | `#services` (dark 3-col cards with bullet lists), `#why-aperion`, phased steps with `.output` |
| `/who-we-help` | `site/who-we-help.html` | `Who We Help \| Pharmaceutical Manufacturers, Investors and Distributors` | `.audience-title` container-query hero heading, alternating `.feature` / `.reverse` image blocks, role-preselected `/contact?role=...#enquiry` CTAs |
| `/how-we-work` | `site/how-we-work.html` | `Our Process \| Pharmaceutical Advisory and Market Entry Support` | 4-step process with `.output`, engagement principles bullet list |
| `/about` | `site/about.html` | `About Aperion Advisory \| Pharmaceutical Strategy and Execution` | Who we are, Our story, `.dark` `.pair` Vision/Mission, 4-card 2x2 Values grid |
| `/insights` | `site/insights.html` | `Pharmaceutical Market Entry Insights in Nigeria \| Aperion Advisory` | 6 content theme cards in 3x2 grid |
| `/supply-capability` | `site/supply-capability.html` | `Pharmaceutical Supply Capability \| Aperion Pharma Ltd` | Hero, 3 execution support cards, Advisory connection feature block |
| `/contact` | `site/contact.html` | `Discuss Your Pharmaceutical Market Opportunity \| Aperion Advisory` | `#enquiry` client form, `?role=` query preselection, `mailto:info@aperionpharma.com` draft composer, aside contact/confidentiality details |
| `/privacy-policy` | `site/privacy-policy.html` | `Privacy Policy \| Aperion Pharma Ltd` | `<main id="main" class="policy">`, sticky `<details open>` TOC (`#section-1`..`#section-10`), Version 1.0, effective 18 December 2026 |
| `/partners` & `/partners.html` | `site/partners.html` | Permanent redirect → `/who-we-help` | Configured in `next.config.ts` |
| `/what-we-do` & `/what-we-do.html` | `site/what-we-do.html` | Permanent redirect → `/supply-capability` | Configured in `next.config.ts` |

All legacy `/*.html` paths (`/index.html`, `/advisory.html`, `/who-we-help.html`, `/how-we-work.html`, `/about.html`, `/insights.html`, `/supply-capability.html`, `/contact.html`, `/privacy-policy.html`) permanently redirect to their clean Next.js routes in `next.config.ts`.

### Stylesheet Audit
- **ONLY `site/advisory.css` (190 lines) is active** across all 9 HTML pages.
- `brand.css`, `home.css`, `inner-hero.css`, `interiors.css`, `petals.css`, and `styles.css` have **0 references** in any HTML file (retained in `site/` solely for historical release parity). **Do NOT migrate or import those legacy CSS files.**
- Active styles live in `src/app/globals.css`, faithfully ported from `site/advisory.css` with asset paths rewritten from relative `assets/...` to root-relative `/assets/...`.
- **Do NOT add Tailwind CSS or CSS resets** that would alter native element styling (`header`, `nav`, `section`, `article`, `small`, `dl`, `figure`, `form`, `footer`, `details`).

### Typography & Assets Audit
- **Fonts**: Local `Intelo` (weights 300, 400, 500, 700, 800 via `local(...)`) with bundled variable WOFF2 fallback `"DM Sans"` (`/assets/dm-sans.woff2`, weights 400–800, `font-display: swap`). **Keep `/assets/dm-sans-license.txt` in `public/assets/`.**
- **Color Tokens**:
  - `--navy: #1c2a63` (primary ink, `.dark`/`.end` background, `.btn` background)
  - `--blue: #0079bf` (accent, hover, eyebrow text, `.text` links)
  - `--ice: #effafc` (`.wash` section and `footer` background)
  - `--line: #c6dee7` (borders; `#546294` inside `.dark`/`.end`)
  - `--cyan: #6fccdd` (eyebrow petal icon, list markers)
  - Dark-section body & list ink (`.dark p`, `.end p`, `.dark ul`): `#cbd5e1` (bright light grey for clear hierarchy under white headings; updated per user request)
- **Assets (`public/assets/`)**: All 17 files from `site/assets/` are copied intact (9 actively referenced photography/wordmark/mask/font/favicon assets + 8 brand/license parity assets).

### JavaScript Behavior Audit (`site/site.js`)
1. **Mobile Navigation (`src/components/SiteHeader.tsx`, `'use client'`)**:
   - Breakpoint `<= 1120px` displays the `Menu` / `Close` button (`aria-controls="nav"`, `aria-expanded`).
   - Clicking a link inside `<nav>` or navigating routes closes the menu.
   - Pressing `Escape` while open closes the menu and restores focus to the toggle button.
   - Sets `aria-current="page"` on the matching route link.
2. **Footer Active State (`src/components/SiteFooter.tsx`, `'use client'`)**:
   - Renders the exact 8 footer links and sets `aria-current="page"` on `/privacy-policy` when active.
3. **Contact Enquiry Form (`src/components/EnquiryForm.tsx`, `'use client'`)**:
   - Wrapped in `<Suspense>` on `/contact` so static generation succeeds cleanly.
   - Reads `?role=` query parameter and preselects the `I am a` `<select>` if the value matches `Manufacturer`, `Investor`, `Distributor`, or `Other`.
   - On submit: constructs `mailto:info@aperionpharma.com` with:
     - `subject`: `'Supply or other enquiry'` if `role === 'Other'`, else `'Advisory enquiry - ' + role`.
     - `body`: `FieldName: trimmedValue` joined by `\n\n`.
   - Updates the `<p role="status">` message to:
     `If your email app didn’t open, send your details to info@aperionpharma.com. This form does not send automatically.`
   - **Important Policy**: Do NOT show a fake "enquiry received" confirmation unless a real server-side submission backend is explicitly requested and wired up (see `START-HERE.txt`).

---

## 3. Architecture & File Structure

```text
aperion-pharma-hosting/
├── CLAUDE.md                        # This file: architecture, scope, guardrails
├── PROGRESS.md                      # Live checklist, edit log, verification record
├── START-HERE.txt                   # Original handover guide (DO NOT EDIT)
├── SHA256SUMS.txt                   # Original checksums (DO NOT EDIT)
├── site/                            # Original static source (DO NOT EDIT)
├── next.config.ts                   # Redirects (legacy + .html) & config
├── package.json                     # Next.js, React, TypeScript scripts
├── tsconfig.json                    # TypeScript configuration
├── public/
│   └── assets/                      # Exact mirror of site/assets/
└── src/
    ├── app/
    │   ├── globals.css              # Ported from site/advisory.css
    │   ├── layout.tsx               # Root HTML, metadata defaults, Header, Footer
    │   ├── page.tsx                 # / (Home)
    │   ├── advisory/page.tsx        # /advisory
    │   ├── who-we-help/page.tsx     # /who-we-help
    │   ├── how-we-work/page.tsx     # /how-we-work
    │   ├── about/page.tsx           # /about
    │   ├── insights/page.tsx        # /insights
    │   ├── supply-capability/page.tsx # /supply-capability
    │   ├── contact/page.tsx         # /contact
    │   └── privacy-policy/page.tsx  # /privacy-policy
    ├── components/
    │   ├── ArrowIcon.tsx            # Shared diagonal arrow SVG (<span aria-hidden>)
    │   ├── SiteHeader.tsx           # Header + responsive accessible mobile nav
    │   ├── SiteFooter.tsx           # Shared footer + active privacy link
    │   └── EnquiryForm.tsx          # Mailto enquiry form with ?role= preselection
    └── lib/
        └── site.ts                  # Shared SEO constants, nav links, contact info
```

---

## 4. Working Rules (Preventing Unnecessary Edits)

1. **Check `PROGRESS.md` first**: Before editing any file, verify whether it is already marked `[x]` complete and verified. Only modify completed files if a verified bug, spec mismatch, or new user request requires it.
2. **Server Components by default**: Keep all pages (`src/app/**/page.tsx`) and `ArrowIcon.tsx` as Server Components. Only `SiteHeader.tsx`, `SiteFooter.tsx`, and `EnquiryForm.tsx` use `'use client'`.
3. **Preserve DOM structure for CSS fidelity**: Every page must render `<main id="main">` (or `<main id="main" className="policy">` on `/privacy-policy`) directly as the child of `<body>` between `<header>` and `<footer>` so every selector in `globals.css` matches identically.
4. **Keep copy verbatim**: All headings, paragraphs, punctuation, smart quotes, `alt` attributes, `<title>` tags, and `<meta>` descriptions must match `site/*.html` verbatim unless the user explicitly requests copy changes.
5. **No unrequested analytics or cookies**: Per `START-HERE.txt`, no analytics, tracking scripts, or backend form endpoints are integrated unless explicitly requested.
6. **Verify before finishing**: Run `npm run build` and `npx tsc --noEmit` after changes, verify zero errors, verify `site/` checksums remain untouched, and log results in `PROGRESS.md`.

---

## 5. Commands

```powershell
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type-check
npx tsc --noEmit

# Production build (verifies static prerendering of all 9 routes)
npm run build

# Start production server
npm run start
```
