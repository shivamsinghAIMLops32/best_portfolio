---
name: architecture-diagram-svg
description: Converts real GitHub repository architecture into interactive, clickable React SVG system schematics. Use when modeling backend services, queues, caches, databases, or pipelines as visual portfolio components.
---

# Architecture Diagram SVG Protocol

Follow these protocols whenever modeling backend services, queues, caches, databases, pipelines, or client/sidecar topologies as interactive React SVG schematics.

## 1. Strict Typed Schema (`src/data/portfolio.ts`)

All diagram topology and inspector metadata MUST be defined in `src/data/portfolio.ts` using strict TypeScript types—never hardcoded inside SVG JSX.

Required core schema shape:
- **`nodes`**: Array of typed components containing at minimum:
  - `id`: unique string identifier
  - `label`: concise monospace display label
  - `sublabel` (optional): runtime, protocol, or role tag (e.g., `Go / Chi`, `PostgreSQL`, `Redis Pub/Sub`)
  - `kind`: semantic category (e.g., `"client" | "service" | "queue" | "cache" | "database" | "storage" | "worker" | "external"`)
  - `x`, `y`, `width`, `height`: explicit layout coordinates within the diagram `viewBox`
  - `role`: clear description of what the component does in the real system
  - `tradeOff`: real engineering trade-off (what was gained, what was sacrificed, or why it was chosen over an alternative)
  - `snippet`: grounded code or config snippet from the repository (`filename`, `language`, `code`)
- **`edges`**: Array of directed/bidirectional connections containing:
  - `id`: unique string identifier
  - `from`, `to`: node IDs
  - `label` (optional): protocol or payload annotation (e.g., `HTTP/1.1`, `WS`, `presigned PUT`, `pgx pool`)
  - `points` (optional): explicit orthogonal waypoint coordinates for deterministic routing
  - `bidirectional` (optional): boolean for duplex links (e.g., WebSocket / WebRTC signaling)
  - `dashed` (optional): boolean for async/background or webhook paths
- **`flows`**: Array of selectable end-to-end execution paths containing:
  - `id`, `label`, `summary`
  - `nodeIds`: ordered array of node IDs participating in the flow
  - `edgeIds`: ordered array of edge IDs highlighted during the flow

## 2. Visual Layout, Routing & Responsive Scaling

- **Orthogonal routing only**: Route every edge using horizontal and vertical segments (90-degree corners or tiny crisp chamfers). Avoid arbitrary diagonal spaghetti curves.
- **Generous `viewBox` padding**: Maintain at least `32–48` SVG units of margin around outermost nodes, labels, and arrowheads so nothing clips against the viewport edge.
- **Monospace node labels**: Render all node labels, sublabels, port/protocol tags, and edge annotations in the configured monospace font (`JetBrains Mono` / `Geist Mono`), with high-contrast fills derived from theme CSS variables so both Light (`#F5F3EE`) and Dark (`#111214`) modes remain crisp.
- **Zero overlapping text**:
  - Size node boxes to fit label length with comfortable internal padding.
  - Place edge labels with a small background halo/rect matching the canvas color (`#F5F3EE` / `#111214`) whenever a label sits near or crosses a line.
  - Verify visually that arrowheads terminate cleanly at node perimeters without overlapping text.
- **Responsive scaling down to 375px**:
  - Use explicit `viewBox="0 0 W H"` with `w-full h-auto` and preserve aspect ratio (`preserveAspectRatio="xMidYMid meet"`).
  - For wide horizontal topologies, place the SVG inside an `overflow-x-auto` container with a legible `min-w-[640px]` option on narrow viewports OR design compact multi-row stacked layouts that stay crisp and readable down to **375px** width.

## 3. Interactive Selection & Inspector Panel

- Every node MUST be interactive via both **pointer click** and **keyboard** (`tabIndex={0}`, `role="button"`, `aria-pressed={isSelected}`, `aria-label`, `Enter` / `Space` selection, plus optional arrow-key traversal).
- Apply a crisp visible `:focus-visible` indicator and highlight the selected node and its incident edges using the `#E04F16` accent token while subtly dimming unrelated nodes/edges.
- When a `flow` filter is selected, highlight only that flow's `nodeIds` and `edgeIds` so readers can trace request, job, or media lifecycles step by step.
- Selecting any node reveals a crisp, hairline-bordered **Inspector Panel** (adjacent on desktop, stacked cleanly below the SVG on mobile) containing three required sections:
  1. **Component Role**: What this node actually owns and executes in the system.
  2. **Engineering Trade-off**: A concrete, honest design trade-off—no marketing fluff.
  3. **Grounded Snippet**: A real code or config excerpt from the repository with filename and monospace formatting (`overflow-x-auto`, clean syntax readability without neon themes).
