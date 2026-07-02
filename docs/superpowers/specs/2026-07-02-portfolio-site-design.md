# Portfolio Website — Design Spec

**Date:** 2026-07-02
**Owner:** Nithin Boopalan (nithinb2004@gmail.com)
**Status:** Approved

## Goal

Personal portfolio website showcasing experience and side projects, sourced from resume data, hosted on GitHub Pages. Visually distinctive dark design. Content must be trivially editable later.

## Stack & Hosting

- **Vite + React + TypeScript + Tailwind CSS** (matches owner's stack)
- **GitHub Pages** deployment via GitHub Actions workflow — builds and deploys on every push to `main`
- Repo: `niththemyth/Portfolio` → site at `https://niththemyth.github.io/Portfolio/`
- Vite `base` config set to `/Portfolio/` for correct asset paths
- Future option (out of scope now): rename repo to `niththemyth.github.io` for root URL

## Architecture

Single-page scroll site. All content lives in **`src/data.ts`** — one typed file holding hero info, experience entries, projects, and skills. Components render purely from this data; later content edits touch only this file.

Components:
- `Hero` — profile photo, name, tagline ("Computer Engineering @ UIUC — Software Engineer"), location, GitHub / LinkedIn / email buttons
- `Experience` — vertical timeline of 4 entries; each shows company logo, company name linking to the company's LinkedIn page, role title, dates, and resume bullets
- `Projects` — responsive card grid; each card has a preview image on top, title, description, tech tags, and click-through link(s)
- `Skills` — grouped chips: Languages / Frontend & UI / Backend, Data & AI / Cloud & DevOps
- `Footer` — contact links

## Content (from resume, June 2026 version)

### Experience
1. **Digital Business Enablement Intern** — Philips-Medisize, a Molex company | Hudson, WI | May 2026 – Present
2. **Course Assistant, CS 417 (Virtual Reality)** — UIUC | Jan 2026 – Present
3. **Software Engineering Intern** — Pragmatrix | Chicago, IL | May 2025 – Oct 2025
4. **Software Engineering Intern** — Ensar Solutions Inc | Naperville, IL | May 2024 – Aug 2024

Each entry links to the company's LinkedIn page and displays the company's logo.

### Projects
1. **GPT-2 CUDA** (CUDA, C++) — GPU-accelerated inference kernels
2. **ScoreLink** (C++, Arduino, React, TypeScript) — live scoreboard streaming system
3. **HealthPal** (Go, React, TypeScript, PostgreSQL) — AI symptom tracker; **live at https://health-pal-tawny.vercel.app** and public repo `niththemyth/HealthPal`
4. **SLC-3 Processor** (SystemVerilog, C) — 16-bit pipelined processor on FPGA

Bullets/descriptions taken from resume.

### Project links & previews
- Every project card is a "link with preview": image on top, whole card (or explicit buttons) clicks through.
- **HealthPal**: preview = real screenshot of the live site; links to live demo + GitHub repo.
- **GPT-2 CUDA / ScoreLink / SLC-3**: no public repos yet → preview = custom themed SVG art (GPU kernel grid / scoreboard / circuit board); link = placeholder pointing to `https://github.com/niththemyth` until real URLs exist. Swapping in a real link later is a one-line `data.ts` edit.

## Assets

All downloaded once and committed to `public/` — no hotlinking to LinkedIn CDN (URLs rotate):
- Owner's LinkedIn profile photo → hero
- Company logos (Philips-Medisize, UIUC, Pragmatrix, Ensar Solutions) → experience timeline
- HealthPal live-site screenshot → project card
- Hand-made SVG art for the other three projects

If a logo can't be sourced from LinkedIn, fall back to the company website favicon/press asset; if none, a styled monogram tile.

## Visual Design

- Dark, refined engineer aesthetic: near-black background, single accent color, high-contrast type
- Space Grotesk (headings) + Inter (body), via Google Fonts
- Subtle scroll-reveal animations; hover lift + accent glow on project cards
- Fully responsive (mobile → desktop)

## Error Handling

Static site — no runtime data fetching, so no network error states. Images have alt text; missing-image fallback is a styled placeholder background.

## Testing / Verification

- Local: run dev server, verify each section renders, links resolve, responsive layouts at mobile/tablet/desktop widths
- Deploy: push to GitHub, confirm Actions workflow succeeds, verify live URL loads with correct asset paths

## Out of Scope

- Blog, CMS, contact form, analytics
- Custom domain
- Detailed per-project pages (may come later when owner adds detailed info)
