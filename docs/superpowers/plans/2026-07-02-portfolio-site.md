# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Single-page dark-themed portfolio site (hero, experience timeline, project cards with previews, skills) deployed to GitHub Pages.

**Architecture:** Vite + React + TypeScript + Tailwind CSS v4 single-page app. All content in one typed `src/data.ts`; components render purely from it. GitHub Actions builds and deploys to Pages on push to `main`.

**Tech Stack:** Vite 6, React 18, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), GitHub Actions (`actions/deploy-pages`).

## Global Constraints

- Vite `base: '/Portfolio/'` (repo name) — all asset paths must respect it
- All images committed to `public/` — no hotlinking to LinkedIn CDN
- Fonts: Space Grotesk (headings), Inter (body) via Google Fonts
- Dark palette: background `#0a0a0f`, surface `#12121a`, accent `#22d3ee` (cyan-400), text `#e5e7eb`, muted `#9ca3af`
- Content lives ONLY in `src/data.ts` — components never hardcode resume text
- Owner handles: name Nithin Boopalan, email nithinb2004@gmail.com, GitHub `niththemyth`, LinkedIn `linkedin.com/in/nithinb2`

---

### Task 1: Scaffold project

**Files:**
- Create: Vite scaffold at repo root (package.json, index.html, src/*, tsconfig, vite.config.ts)
- Create: `.gitignore` (scaffold provides)

**Interfaces:**
- Produces: running dev server; `npm run build` green; Tailwind utilities usable in components

- [ ] **Step 1: Scaffold Vite React-TS app in current dir**

```bash
cd /Users/nithinboopalan/Documents/GitHub/Portfolio
npm create vite@latest . -- --template react-ts
npm install
npm install -D @tailwindcss/vite tailwindcss
```

(Scaffolding into non-empty dir: choose "Ignore files and continue" — docs/ and .claude/ must survive.)

- [ ] **Step 2: Configure Vite — base path + Tailwind plugin**

`vite.config.ts`:
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Step 3: Replace src/index.css with Tailwind v4 import + theme tokens**

```css
@import "tailwindcss";

@theme {
  --color-bg: #0a0a0f;
  --color-surface: #12121a;
  --color-accent: #22d3ee;
  --color-body: #e5e7eb;
  --color-muted: #9ca3af;
  --font-display: "Space Grotesk", sans-serif;
  --font-body: "Inter", sans-serif;
}

html { scroll-behavior: smooth; }
body { background: var(--color-bg); color: var(--color-body); font-family: var(--font-body); }
```

Delete `src/App.css`. Add Google Fonts `<link>` for Inter + Space Grotesk and set `<title>Nithin Boopalan</title>` + meta description in `index.html`.

- [ ] **Step 4: Verify build + dev render**

Run: `npm run build` → exits 0. Start dev server, load page, confirm dark background renders (Tailwind active).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "chore: scaffold Vite + React + TS + Tailwind v4"
```

### Task 2: Data layer (`src/data.ts`)

**Files:**
- Create: `src/data.ts`

**Interfaces:**
- Produces (consumed by every component task):

```ts
export interface Profile { name: string; tagline: string; location: string; email: string; github: string; linkedin: string; photo: string }
export interface ExperienceEntry { role: string; company: string; companyLinkedIn: string; logo: string; location: string; dates: string; bullets: string[] }
export interface Project { title: string; dates: string; tech: string[]; description: string; bullets: string[]; image: string; liveUrl?: string; repoUrl?: string; linkLabel: string; linkUrl: string }
export interface SkillGroup { label: string; items: string[] }
export const profile: Profile
export const experience: ExperienceEntry[]
export const projects: Project[]
export const skills: SkillGroup[]
```

- [ ] **Step 1: Write `src/data.ts` with full resume content**

All four experience entries (Philips-Medisize / CS417 CA / Pragmatrix / Ensar) with resume bullets verbatim; four projects (GPT-2 CUDA, ScoreLink, HealthPal, SLC-3) with resume bullets; skill groups (Languages / Frontend & UI / Backend, Data & AI / Cloud & DevOps) from resume. Image paths: `logos/<company>.png`, `projects/<slug>.{png,svg}` (relative — components prefix `import.meta.env.BASE_URL`). HealthPal: `liveUrl: 'https://health-pal-tawny.vercel.app'`, `repoUrl: 'https://github.com/niththemyth/HealthPal'`, linkUrl = liveUrl. Other three: linkUrl `https://github.com/niththemyth`, linkLabel `"GitHub →"`. Company LinkedIn URLs: philips-medisize → `linkedin.com/company/philips-medisize`, UIUC → `linkedin.com/school/university-of-illinois-urbana-champaign`, Pragmatrix and Ensar → verify exact company-page slugs at execution time via web search; fall back to LinkedIn search URL if no page exists.

- [ ] **Step 2: Verify types compile**

Run: `npx tsc --noEmit` → exits 0.

- [ ] **Step 3: Commit**

```bash
git add src/data.ts && git commit -m "feat: add typed resume data layer"
```

### Task 3: Assets

**Files:**
- Create: `public/photo.jpg` (LinkedIn profile photo)
- Create: `public/logos/{philips-medisize,uiuc,pragmatrix,ensar}.png` (or .svg/.jpg — match data.ts)
- Create: `public/projects/healthpal.png` (live-site screenshot), `public/projects/{gpt2-cuda,scorelink,slc3}.svg` (hand-made themed art)

**Interfaces:**
- Consumes: image paths declared in `src/data.ts` (Task 2) — filenames must match
- Produces: all images resolvable under dev server and built site

- [ ] **Step 1: Profile photo** — fetch og:image from `https://www.linkedin.com/in/nithinb2` (curl with browser UA); if blocked, ask user to drop a photo in `public/photo.jpg`
- [ ] **Step 2: Company logos** — try LinkedIn company-page og:image; fallback chain: `logo.clearbit.com/{molex.com,illinois.edu,pragmatrix domain,ensarsolutions.com}` → company site favicon → styled monogram tile SVG generated locally
- [ ] **Step 3: HealthPal screenshot** — open `https://health-pal-tawny.vercel.app` in browser tooling at 1280×800, screenshot → `public/projects/healthpal.png`
- [ ] **Step 4: Themed SVG art** for gpt2-cuda (GPU kernel grid), scorelink (scoreboard digits), slc3 (circuit traces) — dark background matching `#12121a`, accent-colored motifs, 800×500 viewBox
- [ ] **Step 5: Verify** — all paths referenced in data.ts exist on disk (`ls public/logos public/projects`)
- [ ] **Step 6: Commit**

```bash
git add public/ && git commit -m "feat: add profile photo, logos, project previews"
```

### Task 4: Components + page assembly

**Files:**
- Create: `src/components/{Hero,Experience,Projects,Skills,Footer}.tsx`, `src/components/Reveal.tsx`
- Modify: `src/App.tsx` (render sections in order), delete scaffold boilerplate

**Interfaces:**
- Consumes: `profile`, `experience`, `projects`, `skills` from `src/data.ts`; images via `import.meta.env.BASE_URL + path`
- Produces: complete rendered page

Component specs (invoke frontend-design skill before writing these):
- `Reveal`: IntersectionObserver wrapper — children fade/translate in on first view
- `Hero`: full-viewport; photo (accent ring), name in Space Grotesk ~clamp(3rem,8vw,5rem), tagline, location, pill buttons GitHub/LinkedIn/email
- `Experience`: vertical timeline, accent line + dots; each entry: logo tile (rounded, surface bg), company name links to `companyLinkedIn` (new tab), role, dates, bullets
- `Projects`: 2-col grid (1-col mobile); card = image top (object-cover, 16/10), title, tech chips, description bullets, footer links (live/repo/placeholder); hover: translate-y lift + accent border glow
- `Skills`: four groups, chip = surface bg, rounded-full, border
- `Footer`: email + GitHub + LinkedIn, muted

- [ ] **Step 1: Invoke frontend-design skill; write all six components + App.tsx**
- [ ] **Step 2: Verify render** — dev server: every section renders, all images load (no 404s in console), external links have `target="_blank" rel="noreferrer"`
- [ ] **Step 3: Responsive check** — 375px / 768px / 1280px: no horizontal overflow, hero legible, grid collapses to 1-col on mobile
- [ ] **Step 4: Build check** — `npm run build` exits 0
- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: build portfolio sections"
```

### Task 5: Deploy to GitHub Pages

**Files:**
- Create: `.github/workflows/deploy.yml`

**Interfaces:**
- Consumes: `npm run build` output in `dist/`
- Produces: live site at `https://niththemyth.github.io/Portfolio/`

- [ ] **Step 1: Write workflow**

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Create GitHub repo + push**

```bash
gh repo create niththemyth/Portfolio --public --source . --push
```

- [ ] **Step 3: Enable Pages (source: GitHub Actions)**

```bash
gh api -X POST repos/niththemyth/Portfolio/pages -f build_type=workflow || gh api -X PUT repos/niththemyth/Portfolio/pages -f build_type=workflow
```

- [ ] **Step 4: Verify deploy** — `gh run watch` until success; `curl -sI https://niththemyth.github.io/Portfolio/` → 200; load in browser, confirm images + fonts load (base path correct)

- [ ] **Step 5: Commit** (workflow committed before push in Step 2; if edited after, commit + push again)

```bash
git add .github && git commit -m "ci: add GitHub Pages deploy workflow" && git push
```
