# Shivam Singh — Engineering Monograph Portfolio

A Swiss editorial portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Highlights

- **Swiss Engineering Monograph aesthetic**: Light-mode first (`#F5F3EE` archival paper, `#ECE9E1` surface, `#D6D2C8` 1px hairlines, `#111111` ink, `#57534E` muted ink, `#E04F16` accent) with a FOUC-free Dark Mode toggle (`#111214`).
- **Single source of truth**: All resume data, Tier 1 & Tier 2 projects, Tufte margin notes, and interactive SVG diagram specs live in `src/data/portfolio.ts`.
- **Dual-Lens reading mode**: Switch between `30s Brief` and `Deep Dive` (`B`), auto-condensing the Tier 2 Workshop ledger and full dossiers for rapid scanning.
- **Interactive SVG architecture schematics**: Orthogonal, keyboard-accessible diagrams with flow filtering and an inspector panel detailing component role, engineering trade-offs, and grounded snippets.
- **Keyboard shortcuts**: `J`/`K` (section jump), `B` (Brief/Deep), `X` (Blueprint X-Ray overlay), `C` (copy email), `?` (shortcuts reference).

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Deploying to Vercel

1. Import this repository in Vercel.
2. Framework preset: **Next.js** (auto-detected).
3. No environment variables are required; the site prerenders statically (`/` and `/_not-found`) and serves the resume PDF from `/Resume_Dec2026.pdf`.
