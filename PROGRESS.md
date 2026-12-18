# PROGRESS.md — Aperion Next.js Migration Tracker

> **Purpose**: Persistent working log of audit findings, build phases, completed files, architectural decisions, and verification checks. Consult before editing any file to prevent redundant work.

**Project**: Aperion Pharma Ltd / Aperion Advisory — Static HTML to Next.js App Router Replication  
**Started**: 2026-12-18  
**Completed**: 2026-12-18  
**Current Phase**: Phase 6 — Complete & Verified

---

## Phase Overview

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Full audit of `site/`, `START-HERE.txt`, `SHA256SUMS.txt`, CSS, JS, and assets | Complete |
| Phase 2 | Create `CLAUDE.md` and `PROGRESS.md` governance & tracking docs | Complete |
| Phase 3 | Scaffold Next.js (TypeScript + App Router) project and install dependencies | Complete |
| Phase 4 | Copy `public/assets/`, port `globals.css`, create `src/lib/site.ts`, shared components, and root layout | Complete |
| Phase 5 | Replicate all 9 pages + configure legacy & `.html` redirects in `next.config.ts` | Complete |
| Phase 6 | Type-check, lint, production build, runtime HTTP & redirect verification, final `PROGRESS.md` update | Complete |

---

## File-by-File Checklist

### Documentation & Config
- [x] `CLAUDE.md` — Project architecture, scope audit, and guardrails
- [x] `PROGRESS.md` — This progress & edit tracking log
- [x] `package.json` — Next.js 15, React 19, TypeScript, ESLint dependencies and scripts
- [x] `tsconfig.json` — Strict TypeScript config with `@/*` path alias (`site/` excluded)
- [x] `next.config.ts` — Clean 308 redirects for legacy routes (`/partners`, `/what-we-do`) and all `/*.html` paths
- [x] `eslint.config.mjs` — ESLint flat config (`next/core-web-vitals`, `next/typescript`, ignores `site/` & `.next/`)
- [x] `.gitignore` — Standard Next.js ignores (`.next/`, `node_modules/`, etc.)

### Assets & Global Styles
- [x] `public/assets/*` — All 17 files mirrored verbatim from `site/assets/` (including `dm-sans.woff2`, `dm-sans-license.txt`, masks, photos, logos, favicon)
- [x] `src/app/globals.css` — Faithful port of `site/advisory.css` with root-relative `/assets/` paths
- [x] `src/lib/site.ts` — Shared metadata defaults, nav links, footer links, contact details, enquiry roles

### Shared Components & Layout
- [x] `src/components/ArrowIcon.tsx` — Shared 16×16 diagonal arrow SVG inside `<span aria-hidden="true">`
- [x] `src/components/SiteHeader.tsx` — Client component with mobile menu toggle, Escape focus return, active `aria-current="page"`
- [x] `src/components/SiteFooter.tsx` — Client component with footer links and active `aria-current="page"` on Privacy policy
- [x] `src/components/EnquiryForm.tsx` — Client component with `<Suspense>`-isolated `?role=` preselection (preserving full SSR form HTML) and `mailto:` composer
- [x] `src/app/layout.tsx` — Root layout (`html lang="en"`, favicon, OG defaults, skip link, header, children, footer)

### Pages (9 Active Routes)
- [x] `src/app/page.tsx` (`/`) — Parity with `site/index.html`
- [x] `src/app/advisory/page.tsx` (`/advisory`) — Parity with `site/advisory.html`
- [x] `src/app/who-we-help/page.tsx` (`/who-we-help`) — Parity with `site/who-we-help.html`
- [x] `src/app/how-we-work/page.tsx` (`/how-we-work`) — Parity with `site/how-we-work.html`
- [x] `src/app/about/page.tsx` (`/about`) — Parity with `site/about.html`
- [x] `src/app/insights/page.tsx` (`/insights`) — Parity with `site/insights.html`
- [x] `src/app/supply-capability/page.tsx` (`/supply-capability`) — Parity with `site/supply-capability.html`
- [x] `src/app/contact/page.tsx` (`/contact`) — Parity with `site/contact.html`
- [x] `src/app/privacy-policy/page.tsx` (`/privacy-policy`) — Parity with `site/privacy-policy.html`

---

## Key Architectural Decisions

1. **Workspace Root Placement**: Next.js lives at workspace root (`package.json`, `src/`, `public/`) while `site/`, `START-HERE.txt`, and `SHA256SUMS.txt` remain completely untouched. Zero file collisions and direct Vercel/Node compatibility.
2. **Pure CSS Fidelity over Tailwind**: Because `site/advisory.css` is a self-contained 190-line stylesheet relying on semantic element selectors (`header`, `section`, `article`, `small`, `dl`, `figure`), porting it directly into `src/app/globals.css` guarantees exact visual parity without utility-framework preflight interference.
3. **Native `<img>` Parity for Masked Images**: The CSS rules `figure img`, `.hero img`, `.image img`, and `header img` style native `<img>` elements with CSS `mask-image`, `aspect-ratio: 1`, and `transform: translateX(-15%)`. Using standard `<img>` tags (and disabling `@next/next/no-img-element` in `eslint.config.mjs`) preserves exact CSS mask and layout behavior.
4. **Isolated `<Suspense>` for `useSearchParams()`**: Inside `EnquiryForm.tsx`, only a null-rendering `<RoleParamSync>` child calls `useSearchParams()` inside `<Suspense fallback={null}>`. This keeps the full `<form id="enquiry">` statically prerendered in SSR HTML while supporting `?role=` query preselection on the client with zero build warnings.
5. **Comprehensive Redirects**: Both clean legacy paths (`/partners`, `/what-we-do`) and all `.html` paths (`/index.html`, `/advisory.html`, `/partners.html`, `/what-we-do.html`, etc.) return HTTP 308 permanent redirects in `next.config.ts`.

---

## Post-Migration Refinements

| Date | Change | Files Modified |
|---|---|---|
| 2026-12-18 | Updated dark-section paragraph and bullet list text color (`.dark p`, `.end p`, `.dark ul`) from near-white (`#e1edf9` / `#f4f9ff`) to bright light grey (`#cbd5e1`) for softer visual hierarchy under white headings | `src/app/globals.css`, `CLAUDE.md`, `PROGRESS.md` |

---

## Errors & Resolutions Log

| Date | Issue | Attempt | Resolution |
|---|---|---|---|
| 2026-12-18 | Non-blocking autoprefixer warning in `globals.css` (`align-items: start` on `.grid article`) | — | Preserved verbatim from `site/advisory.css` for exact source parity; CSS Grid/Subgrid `start` works in all target browsers. |

---

## Verification Matrix (Completed 2026-12-18)

- [x] `npx tsc --noEmit` — Passed with 0 errors
- [x] `npm run lint` — Passed with 0 errors and 0 warnings
- [x] `npm run build` — Passed (Next.js 15.5.31); all 9 routes + `/_not-found` statically prerendered (`○`)
- [x] Runtime HTTP check (`next start -p 3055`) — All 9 routes returned HTTP `200` with exact verbatim `<title>` parity
- [x] Redirect check — `/partners`, `/partners.html` → `308 /who-we-help`; `/what-we-do`, `/what-we-do.html` → `308 /supply-capability`; `/advisory.html` → `308 /advisory`; `/index.html` → `308 /`
- [x] Asset check — `/assets/dm-sans.woff2` (36,932 B), `/assets/wordmark.png` (46,148 B), `/assets/petal-left.webp` (8,482 B), `/assets/favicon.png` (1,997 B) all returned HTTP `200`
- [x] Integrity check — Every entry in `SHA256SUMS.txt` matched `site/` with `0` mismatches
