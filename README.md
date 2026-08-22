# preethicv.com

Bright, four-section career portfolio.
React · Vite · TypeScript (strict) · Tailwind · Framer Motion · Lucide

## Run
```bash
npm install
npm run dev     # → http://localhost:5199
```

## Build & deploy
```bash
npm run build   # → dist/
```

Hosted on **Netlify**, built from `main` on every push (`netlify.toml` holds the
build command, publish directory and cache headers). `dist/` is gitignored —
Netlify builds it, the repo carries source only.

Primary domain is the apex, **preethicv.com**; `www` redirects to it. The
`canonical`, OpenGraph, schema.org and sitemap URLs in `index.html` and
`public/` all use the bare domain — keep all five in sync if it ever changes.

## Structure
- `src/data/profile.ts` — all career content (single source of truth)
- `src/components/sections/` — Hero, Work, Experience, Expertise, AboutContact
- `src/components/layout/` — Navbar, Footer
- `src/components/ui/` — Button, Section primitives
- `public/resume/Preethi_Resume.pdf` — resume served by every Download button

## Notes
- No scroll hijacking; native browser scrolling only.
- No contact form — email/LinkedIn/GitHub links instead (no backend required).
