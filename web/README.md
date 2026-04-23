# AURA — Next.js site

Next.js 15 + React 19 + Tailwind v4 + shadcn/ui + Framer Motion. Static-exported to GitHub Pages from `web/out/`.

## Local dev

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

Produces `web/out/` — a fully static site. In production builds, `basePath` is set to `/fresh-hands` for GitHub Pages at `inigoackland.github.io/fresh-hands/`.

## Stack

- Next.js 15 (App Router, static export)
- React 19
- Tailwind CSS v4 (CSS-based theme via `@theme`)
- shadcn/ui (new-york style)
- Framer Motion
- lucide-react

## Structure

```
web/
├── src/
│   ├── app/                  # Next app router
│   │   ├── layout.tsx        # fonts, metadata
│   │   ├── page.tsx          # landing page
│   │   └── globals.css       # design tokens + Tailwind theme
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Impact.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── CTA.tsx
│   │   ├── Footer.tsx
│   │   ├── PatentFigure.tsx  # Fig. 6 SVG
│   │   ├── MotionSection.tsx # scroll-reveal wrapper
│   │   └── ui/
│   │       └── button.tsx    # shadcn Button
│   └── lib/
│       └── utils.ts          # cn() helper
├── public/
│   └── .nojekyll             # GitHub Pages: serve _next/ folder
├── next.config.ts
├── postcss.config.mjs
├── components.json           # shadcn config
├── tsconfig.json
└── package.json
```

## Adding shadcn components

```bash
npx shadcn@latest add card input dialog
```

They land in `src/components/ui/`.

## Design tokens

Edit `src/app/globals.css` — the `@theme` block defines all colors, fonts, and radii as Tailwind custom properties.
