@AGENTS.md

# Génio — Tutor de IA Personalizado

Plataforma de aprendizado adaptativo com IA para alunos do Ensino Fundamental brasileiro. App web Next.js com onboarding multi-etapas e dashboard de aprendizado personalizado.

## Stack

- **Runtime:** Node.js / TypeScript 5
- **Framework:** Next.js 16.2.1 (App Router) — **read `node_modules/next/dist/docs/` before writing any Next.js code**
- **UI:** React 19, Tailwind CSS v4, Framer Motion 12, Lucide React
- **State:** Zustand 5
- **Forms:** React Hook Form 7 + Zod 4
- **Fonts:** Playfair Display (serif/display) + DM Sans (sans)
- **No backend / no database** — all data is currently mocked

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
npm run start    # Start production server
```

## Critical Rules

- **Read Next.js 16 docs first** — `node_modules/next/dist/docs/`. APIs and conventions differ from earlier versions.
- All pages use the App Router (`app/` directory). No `pages/` directory.
- Client components must have `"use client"` at the top.
- CSS custom properties (`--accent`, `--ink`, `--paper`, etc.) are defined in `globals.css` — use them via `style={}` props, not arbitrary Tailwind values.
- Language is **pt-BR** throughout — all user-facing strings in Portuguese.
- No test framework is configured — UI bugs use markdown test plans.

## Architecture

```
app/
├── layout.tsx         # Root layout: fonts, metadata, global styles
├── page.tsx           # Root → redirects to /onboarding
├── globals.css        # CSS vars (design tokens) + Tailwind v4 import
├── onboarding/
│   └── page.tsx       # Multi-step onboarding flow (client component)
└── dashboard/
    ├── page.tsx        # Main learning dashboard (client component)
    └── mock-data.ts    # Typed mock fixtures for the dashboard

store/
└── onboarding.ts      # Zustand store for onboarding state

features/
└── feature-log/       # Feature planning/log documents
```
