---
name: editorial-ui-craft
description: Builds high-craft Swiss editorial and Dieter Rams inspired frontend components with hairline grids, keyboard navigation, and zero SaaS clichés. Use when designing layouts, typography, theme systems, or micro-interactions for the portfolio.
---

# Editorial UI Craft Protocol

Follow these protocols when designing or modifying layouts, typography, theme systems, or micro-interactions for the portfolio.

## 1. 12-Column Asymmetric Swiss Grid

- Structure pages on a **12-column asymmetric Swiss grid** (`grid-cols-1 lg:grid-cols-12`) with visible **1px structural rules** using the hairline token (`#D6D2C8` in light mode, restrained muted hairline in dark mode).
- Favor asymmetric editorial proportions over centered SaaS boxes:
  - Example desktop rhythm: `2–3` cols for section index/label, `6–7` cols for primary monograph prose/content, `2–3` cols for Tufte-style margin notes or metadata specs.
- Keep corners crisp (`rounded-none` or minimal `rounded-[2px]`), shadows absent (`shadow-none`), and separation achieved strictly through whitespace, surface shift (`#F5F3EE` vs `#ECE9E1`), and 1px hairline borders.
- Align headlines, monospace indices (`01`, `02`, `FIG. 01`), and body columns to shared horizontal rules.

## 2. Dual-Lens Mode (`30s Brief` vs `Deep Dive`)

- Provide a typed, globally accessible Dual-Lens state (`"brief" | "deep"`) via React context or a dedicated state provider, persisted cleanly (e.g., `localStorage` or URL query param with SSR-safe default).
- Expose a crisp, accessible segmented toggle labeled **`30s Brief`** and **`Deep Dive`**.
- Rules for rendering content in each lens:
  - **`30s Brief`**: Concise executive scan—outcome summary, core stack, key engineering constraint, and quick links. High whitespace, rapid readability.
  - **`Deep Dive`**: Full engineering depth—system mechanics, trade-offs, expanded prose, interactive architecture diagrams, margin annotations, and grounded code/config snippets.
- Both modes MUST pull exclusively from `src/data/portfolio.ts` and animate transitions smoothly without jarring layout jumps.
- Respect `prefers-reduced-motion` and keep the toggle keyboard-operable (`role="radiogroup"` or `aria-pressed` buttons with clear active state).

## 3. Tufte-Style Margin Annotations

- On desktop (`lg` / `xl` viewports), place contextual footnotes, clarifications, metrics, or side-notes in the dedicated outer margin column beside their referenced paragraph or figure, linked visually with a matching superscript monospace index (`[1]`, `[2]`, etc.).
- Anchor notes vertically near their callout where layout permits, keeping note text smaller, secondary-ink colored (`#57534E`), and scannable.
- On mobile and narrow viewports (`< lg`), **collapse cleanly inline**—either directly below the referenced block as a subtle hairline-bordered sidenote strip or behind an accessible disclosure/expand control—never overflowing horizontally or shrinking into unreadable sidebars.

## 4. Blueprint / X-Ray Overlay Mode (`X` Key)

- Support a global **Blueprint / X-Ray overlay mode** toggled by pressing the `X` key (case-insensitive) when focus is NOT inside `<input>`, `<textarea>`, `<select>`, or `[contenteditable]` elements. Also provide a subtle UI toggle button for pointer/touch users.
- When active, display:
  - A compact fixed monospace HUD readout showing **live viewport dimensions** (`W × H px`), **active Tailwind breakpoint** (`base` / `sm` / `md` / `lg` / `xl` / `2xl`), and grid column count.
  - **Subtle dashed component boundaries** (`outline: 1px dashed` with `#E04F16` at low opacity) around structural regions marked with a `data-blueprint` attribute, optionally surfacing small corner coordinate/component tags.
  - Zero disruption to document flow (`pointer-events-none` on overlays, zero layout shift).

## 5. Restrained Framer Motion Physics & Accessible Focus Rings

- Motion should feel like a precision mechanical detent (Dieter Rams switch / archival slide rule), never bouncy or theatrical:
  - Use restrained spring physics (e.g., `type: "spring", stiffness: 420, damping: 38, mass: 0.8`) or short crisp eases (`duration: 0.18–0.28`).
  - Animate only compositor-friendly properties (`transform`, `opacity`).
  - Wrap the app in `<MotionConfig reducedMotion="user">`.
- Accessibility invariants:
  - Every interactive control (links, toggles, diagram nodes, keyboard shortcuts) MUST have a high-contrast visible `:focus-visible` ring (e.g., `focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E04F16]`).
  - Preserve full keyboard navigation, semantic landmarks (`header`, `main`, `nav`, `section`, `aside`, `footer`), and legible contrast across both Light (`#F5F3EE`) and Dark (`#111214`) modes.
