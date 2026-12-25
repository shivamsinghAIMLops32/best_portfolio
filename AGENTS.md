# AGENTS.md — Repository Design & Architecture Invariants

Every agent and `/swarm` worker editing this repository MUST obey these hard constraints without exception.

## 1. Aesthetic: "Swiss Engineering Monograph"

Light-mode first, inspired by Swiss editorial monographs, technical datasheets, and Dieter Rams industrial design.

### Color Palette Tokens
**Light Mode (Default)**
- Archival Paper (page canvas): `#F5F3EE`
- Surface (cards, panels, callouts): `#ECE9E1`
- Hairline Rules (1px structural grid): `#D6D2C8`
- Primary Ink: `#111111`
- Secondary Ink: `#57534E`
- Accent (signal / active state / indices): `#E04F16`

**Dark Mode (Clean Toggle)**
- Background Canvas: `#111214`
- Maintain restrained contrast, hairline structural clarity, and the `#E04F16` accent without glow or neon effects.

## 2. Typography (`next/font` Only)

Load all fonts via `next/font/google` in `src/app/layout.tsx` and expose them as CSS variables mapped in Tailwind:
- **Display**: `Instrument Serif` or `Newsreader`
- **Body**: `Geist Sans` / `Inter`
- **Mono (specs, indices, diagrams, metadata)**: `JetBrains Mono` / `Geist Mono`

Use `tabular-nums` for indices, dates, measurements, and system specifications.

## 3. Strictly Forbidden

Do NOT introduce any of the following anywhere in the codebase or copy:
- Dark-mode neon gradients
- Glowing blobs
- Bento grids
- Skill percentage bars
- Tech-logo marquees
- Fake terminal typing animations
- 3D Three.js gimmicks
- Generic copy ("passionate developer", "seamless", "robust", and similar filler)

## 4. Single Source of Truth

- All resume facts, projects, margin notes, and diagram specs MUST live in `src/data/portfolio.ts`.
- UI components MUST consume typed exports from `src/data/portfolio.ts`; never hardcode resume details, project bullet points, architectural trade-offs, or SVG node data directly inside JSX/TSX components.
