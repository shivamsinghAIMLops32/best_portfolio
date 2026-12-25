"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type {
  ArchitectureDiagramSpec,
  DiagramEdge,
  DiagramFlow,
  DiagramNode,
  DiagramPoint,
  NodeKind,
} from "@/data/portfolio";

export interface ArchitectureSchematicProps {
  diagram: ArchitectureDiagramSpec;
  className?: string;
  initialFlowId?: string;
  initialNodeId?: string;
}

const KIND_META: Record<NodeKind, { tag: string; glyph: "hollow" | "solid" | "bar" | "diamond" }> = {
  client: { tag: "CLIENT", glyph: "hollow" },
  gateway: { tag: "GATEWAY", glyph: "diamond" },
  service: { tag: "SERVICE", glyph: "bar" },
  queue: { tag: "QUEUE", glyph: "bar" },
  cache: { tag: "CACHE", glyph: "diamond" },
  database: { tag: "DATABASE", glyph: "solid" },
  storage: { tag: "STORAGE", glyph: "solid" },
  worker: { tag: "WORKER", glyph: "hollow" },
  external: { tag: "EXTERNAL", glyph: "diamond" },
};

const SPRING_DETENT = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.8,
};

function getAnchorPoint(node: DiagramNode, side: "left" | "right" | "top" | "bottom"): DiagramPoint {
  switch (side) {
    case "left":
      return { x: node.x, y: node.y + node.height / 2 };
    case "right":
      return { x: node.x + node.width, y: node.y + node.height / 2 };
    case "top":
      return { x: node.x + node.width / 2, y: node.y };
    case "bottom":
      return { x: node.x + node.width / 2, y: node.y + node.height };
  }
}

/**
 * Deterministic L/Z orthogonal fallback if an edge omits explicit waypoints.
 */
function resolveEdgePoints(
  edge: DiagramEdge,
  nodeMap: Map<string, DiagramNode>,
): DiagramPoint[] {
  if (edge.points && edge.points.length >= 2) {
    return edge.points;
  }

  const from = nodeMap.get(edge.from);
  const to = nodeMap.get(edge.to);
  if (!from || !to) return [];

  const fromCx = from.x + from.width / 2;
  const fromCy = from.y + from.height / 2;
  const toCx = to.x + to.width / 2;
  const toCy = to.y + to.height / 2;
  const dx = toCx - fromCx;
  const dy = toCy - fromCy;

  if (Math.abs(dx) >= Math.abs(dy)) {
    const start = getAnchorPoint(from, dx >= 0 ? "right" : "left");
    const end = getAnchorPoint(to, dx >= 0 ? "left" : "right");
    const midX = Math.round((start.x + end.x) / 2);
    if (start.y === end.y) return [start, end];
    return [start, { x: midX, y: start.y }, { x: midX, y: end.y }, end];
  }

  const start = getAnchorPoint(from, dy >= 0 ? "bottom" : "top");
  const end = getAnchorPoint(to, dy >= 0 ? "top" : "bottom");
  const midY = Math.round((start.y + end.y) / 2);
  if (start.x === end.x) return [start, end];
  return [start, { x: start.x, y: midY }, { x: end.x, y: midY }, end];
}

/**
 * Generates an SVG path string with restrained 3px corners for orthogonal polylines.
 */
function buildOrthogonalPath(points: DiagramPoint[], radius = 3): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const parts: string[] = [`M ${points[0].x} ${points[0].y}`];

  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    const v1x = curr.x - prev.x;
    const v1y = curr.y - prev.y;
    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;

    const len1 = Math.hypot(v1x, v1y);
    const len2 = Math.hypot(v2x, v2y);

    const isCollinear = Math.abs(v1x * v2y - v1y * v2x) < 0.01;
    const r = Math.min(radius, len1 / 2, len2 / 2);

    if (isCollinear || r < 1.5 || len1 < 8 || len2 < 8) {
      parts.push(`L ${curr.x} ${curr.y}`);
      continue;
    }

    const startX = curr.x - (v1x / len1) * r;
    const startY = curr.y - (v1y / len1) * r;
    const endX = curr.x + (v2x / len2) * r;
    const endY = curr.y + (v2y / len2) * r;

    parts.push(`L ${startX.toFixed(1)} ${startY.toFixed(1)}`);
    parts.push(`Q ${curr.x} ${curr.y} ${endX.toFixed(1)} ${endY.toFixed(1)}`);
  }

  const last = points[points.length - 1];
  parts.push(`L ${last.x} ${last.y}`);
  return parts.join(" ");
}

function getEdgeLabelPosition(edge: DiagramEdge, points: DiagramPoint[]): DiagramPoint | null {
  if (edge.labelPosition) return edge.labelPosition;
  if (points.length < 2) return null;

  let bestLen = -1;
  let bestMid: DiagramPoint = points[0];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len > bestLen) {
      bestLen = len;
      bestMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
  }
  return bestMid;
}

function estimateLabelWidth(label: string): number {
  return Math.max(40, Math.ceil(label.length * 5.75 + 12));
}

function renderKindGlyph(kind: NodeKind, x: number, y: number, color: string) {
  const { glyph } = KIND_META[kind];
  if (glyph === "solid") {
    return <rect x={x} y={y - 3} width={6} height={6} fill={color} />;
  }
  if (glyph === "diamond") {
    return (
      <polygon
        points={`${x + 3},${y - 3.5} ${x + 6.5},${y} ${x + 3},${y + 3.5} ${x - 0.5},${y}`}
        fill="none"
        stroke={color}
        strokeWidth={1.1}
      />
    );
  }
  if (glyph === "bar") {
    return (
      <g>
        <line x1={x} y1={y - 2} x2={x + 6} y2={y - 2} stroke={color} strokeWidth={1.15} />
        <line x1={x} y1={y + 2} x2={x + 6} y2={y + 2} stroke={color} strokeWidth={1.15} />
      </g>
    );
  }
  return <rect x={x} y={y - 3} width={6} height={6} fill="none" stroke={color} strokeWidth={1.1} />;
}

export function ArchitectureSchematic({
  diagram,
  className = "",
  initialFlowId = "all",
  initialNodeId,
}: ArchitectureSchematicProps) {
  const rawReactId = useId();
  const uid = rawReactId.replace(/[^a-zA-Z0-9_-]/g, "");

  const nodeMap = useMemo(() => {
    const map = new Map<string, DiagramNode>();
    for (const node of diagram.nodes) {
      map.set(node.id, node);
    }
    return map;
  }, [diagram.nodes]);

  const [activeFlowId, setActiveFlowId] = useState<string>(() => {
    if (initialFlowId === "all") return "all";
    return diagram.flows.some((f) => f.id === initialFlowId) ? initialFlowId : "all";
  });

  const [selectedNodeId, setSelectedNodeId] = useState<string>(() => {
    if (initialNodeId && nodeMap.has(initialNodeId)) return initialNodeId;
    if (initialFlowId !== "all") {
      const flow = diagram.flows.find((f) => f.id === initialFlowId);
      const firstFlowNode = flow?.nodeIds.find((id) => nodeMap.has(id));
      if (firstFlowNode) return firstFlowNode;
    }
    return diagram.nodes[0]?.id ?? "";
  });

  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nodeRefs = useRef<Map<string, SVGGElement>>(new Map());

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeFlow: DiagramFlow | null = useMemo(
    () => (activeFlowId === "all" ? null : diagram.flows.find((f) => f.id === activeFlowId) ?? null),
    [activeFlowId, diagram.flows],
  );

  const flowNodeSet = useMemo(
    () => (activeFlow ? new Set(activeFlow.nodeIds) : null),
    [activeFlow],
  );

  const flowEdgeSet = useMemo(
    () => (activeFlow ? new Set(activeFlow.edgeIds) : null),
    [activeFlow],
  );

  const resolvedSelectedNodeId = useMemo(() => {
    if (nodeMap.has(selectedNodeId)) return selectedNodeId;
    return diagram.nodes[0]?.id ?? "";
  }, [diagram.nodes, nodeMap, selectedNodeId]);

  const selectedNode = nodeMap.get(resolvedSelectedNodeId) ?? null;

  const selectedNodeIndex = useMemo(
    () => diagram.nodes.findIndex((n) => n.id === resolvedSelectedNodeId),
    [diagram.nodes, resolvedSelectedNodeId],
  );

  const incidentEdgeSet = useMemo(() => {
    const set = new Set<string>();
    if (!resolvedSelectedNodeId) return set;
    for (const edge of diagram.edges) {
      if (edge.from === resolvedSelectedNodeId || edge.to === resolvedSelectedNodeId) {
        set.add(edge.id);
      }
    }
    return set;
  }, [diagram.edges, resolvedSelectedNodeId]);

  const relatedLinks = useMemo(() => {
    if (!resolvedSelectedNodeId) return { incoming: [], outgoing: [] };
    const incoming: Array<{ edge: DiagramEdge; node: DiagramNode }> = [];
    const outgoing: Array<{ edge: DiagramEdge; node: DiagramNode }> = [];

    for (const edge of diagram.edges) {
      if (edge.to === resolvedSelectedNodeId) {
        const peer = nodeMap.get(edge.from);
        if (peer) incoming.push({ edge, node: peer });
      }
      if (edge.from === resolvedSelectedNodeId) {
        const peer = nodeMap.get(edge.to);
        if (peer) outgoing.push({ edge, node: peer });
      }
    }
    return { incoming, outgoing };
  }, [diagram.edges, nodeMap, resolvedSelectedNodeId]);

  const resolvedEdges = useMemo(
    () =>
      diagram.edges.map((edge) => {
        const points = resolveEdgePoints(edge, nodeMap);
        const pathD = buildOrthogonalPath(points);
        const labelPoint = getEdgeLabelPosition(edge, points);
        const inFlow = flowEdgeSet ? flowEdgeSet.has(edge.id) : false;
        const isIncident = incidentEdgeSet.has(edge.id);

        let visualState: "incident-active" | "flow" | "incident-muted" | "default" | "dim" = "default";
        if (activeFlow) {
          if (isIncident && inFlow) visualState = "incident-active";
          else if (inFlow) visualState = "flow";
          else if (isIncident) visualState = "incident-muted";
          else visualState = "dim";
        } else {
          if (isIncident) visualState = "incident-active";
          else visualState = "default";
        }

        return { edge, pathD, labelPoint, visualState };
      }),
    [activeFlow, diagram.edges, flowEdgeSet, incidentEdgeSet, nodeMap],
  );

  const orderedEdges = useMemo(() => {
    const rank = { dim: 0, default: 1, "incident-muted": 2, flow: 3, "incident-active": 4 };
    return [...resolvedEdges].sort((a, b) => rank[a.visualState] - rank[b.visualState]);
  }, [resolvedEdges]);

  const handleSelectFlow = useCallback(
    (flowId: string) => {
      setActiveFlowId(flowId);
      if (flowId === "all") return;
      const targetFlow = diagram.flows.find((f) => f.id === flowId);
      if (!targetFlow) return;
      if (!targetFlow.nodeIds.includes(resolvedSelectedNodeId)) {
        const firstNode = targetFlow.nodeIds.find((id) => nodeMap.has(id));
        if (firstNode) setSelectedNodeId(firstNode);
      }
    },
    [diagram.flows, nodeMap, resolvedSelectedNodeId],
  );

  const handleSelectNode = useCallback((nodeId: string) => {
    setSelectedNodeId(nodeId);
    setCopiedSnippet(false);
  }, []);

  const handleStepNode = useCallback(
    (delta: number) => {
      if (diagram.nodes.length === 0) return;
      const current = selectedNodeIndex >= 0 ? selectedNodeIndex : 0;
      const next = (current + delta + diagram.nodes.length) % diagram.nodes.length;
      const target = diagram.nodes[next];
      if (target) handleSelectNode(target.id);
    },
    [diagram.nodes, handleSelectNode, selectedNodeIndex],
  );

  const handleNodeKeyDown = useCallback(
    (event: React.KeyboardEvent<SVGGElement>, nodeId: string, index: number) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleSelectNode(nodeId);
        return;
      }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIdx = (index + 1) % diagram.nodes.length;
        const nextNode = diagram.nodes[nextIdx];
        if (nextNode) {
          handleSelectNode(nextNode.id);
          nodeRefs.current.get(nextNode.id)?.focus();
        }
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIdx = (index - 1 + diagram.nodes.length) % diagram.nodes.length;
        const prevNode = diagram.nodes[prevIdx];
        if (prevNode) {
          handleSelectNode(prevNode.id);
          nodeRefs.current.get(prevNode.id)?.focus();
        }
      }
    },
    [diagram.nodes, handleSelectNode],
  );

  const handleCopySnippet = useCallback(async () => {
    if (!selectedNode) return;
    try {
      await navigator.clipboard.writeText(selectedNode.snippet.code);
      setCopiedSnippet(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedSnippet(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }, [selectedNode]);

  const gridPatternId = `${uid}-draft-grid`;
  const arrowEndDefault = `${uid}-arrow-end-default`;
  const arrowEndActive = `${uid}-arrow-end-active`;
  const arrowEndDim = `${uid}-arrow-end-dim`;
  const arrowStartDefault = `${uid}-arrow-start-default`;
  const arrowStartActive = `${uid}-arrow-start-active`;
  const arrowStartDim = `${uid}-arrow-start-dim`;
  const tabIndicatorId = `${uid}-flow-indicator`;

  const hasBidirectional = diagram.edges.some((e) => e.bidirectional);
  const hasDashed = diagram.edges.some((e) => e.dashed);

  return (
    <figure
      data-blueprint={`diagram:${diagram.id}`}
      className={`border border-border bg-bg text-ink ${className}`}
      aria-label={diagram.title}
    >
      {/* Schematic Header Strip */}
      <div className="flex flex-col gap-2 border-b border-border bg-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <figcaption className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink">
            {diagram.title}
          </figcaption>
          <p className="mt-0.5 font-mono text-[11px] tabular-nums text-ink-muted">
            {diagram.subtitle}
          </p>
        </div>

        {/* Drafting Legend */}
        <div
          className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted"
          aria-label="Schematic legend"
        >
          <span className="inline-flex items-center gap-1.5">
            <svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true">
              <line x1="0" y1="4" x2="13" y2="4" stroke="var(--border-strong)" strokeWidth="1.3" />
              <polygon points="12,1.5 17.5,4 12,6.5" fill="var(--border-strong)" />
            </svg>
            Sync
          </span>
          {hasDashed && (
            <span className="inline-flex items-center gap-1.5">
              <svg width="18" height="8" viewBox="0 0 18 8" aria-hidden="true">
                <line
                  x1="0"
                  y1="4"
                  x2="13"
                  y2="4"
                  stroke="var(--border-strong)"
                  strokeWidth="1.3"
                  strokeDasharray="3 2"
                />
                <polygon points="12,1.5 17.5,4 12,6.5" fill="var(--border-strong)" />
              </svg>
              Async
            </span>
          )}
          {hasBidirectional && (
            <span className="inline-flex items-center gap-1.5">
              <svg width="20" height="8" viewBox="0 0 20 8" aria-hidden="true">
                <polygon points="6,1.5 0.5,4 6,6.5" fill="var(--border-strong)" />
                <line x1="5" y1="4" x2="15" y2="4" stroke="var(--border-strong)" strokeWidth="1.3" />
                <polygon points="14,1.5 19.5,4 14,6.5" fill="var(--border-strong)" />
              </svg>
              Duplex
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-accent">
            <span className="inline-block h-1.5 w-3 bg-accent" aria-hidden="true" />
            Active
          </span>
        </div>
      </div>

      {/* Flow Selector Bar */}
      <div className="border-b border-border bg-bg">
        <div
          role="group"
          aria-label="Trace execution flow"
          className="flex flex-wrap items-center gap-x-1 border-b border-border px-2 sm:px-3"
        >
          <span className="px-2 py-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
            Flow
          </span>
          {[
            { id: "all", label: "All Paths" },
            ...diagram.flows.map((f, i) => ({
              id: f.id,
              label: `${String(i + 1).padStart(2, "0")} · ${f.label}`,
            })),
          ].map((item) => {
            const isActive = activeFlowId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectFlow(item.id)}
                className={`relative cursor-pointer px-2.5 py-2.5 font-mono text-[11px] tabular-nums transition-colors ${
                  isActive ? "text-accent font-medium" : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={tabIndicatorId}
                    transition={SPRING_DETENT}
                    className="absolute inset-x-1 bottom-0 h-[2px] bg-accent"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Flow Summary */}
        <div className="min-h-[38px] px-4 py-2 font-mono text-[11px] leading-relaxed text-ink-muted">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={activeFlow ? activeFlow.id : "all-summary"}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeFlow ? (
                <>
                  <span className="mr-2 font-medium text-accent">
                    TRACE [{activeFlow.nodeIds.length} nodes · {activeFlow.edgeIds.length} links]
                  </span>
                  <span className="text-ink">{activeFlow.summary}</span>
                </>
              ) : (
                "Select a flow to trace an execution path, or click / focus any component to inspect its role, trade-off, and grounded snippet."
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Main Split: Orthogonal SVG Canvas + Hairline Inspector Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* SVG Viewport */}
        <div className="min-w-0 bg-bg">
          <div
            aria-hidden="true"
            className="flex items-center justify-between border-b border-border bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted md:hidden"
          >
            <span>Schematic Canvas</span>
            <span className="font-medium text-ink">
              SCROLL <span className="text-accent">↔</span>
            </span>
          </div>

          <div className="w-full max-w-full overflow-x-auto px-2 py-3 sm:px-4 sm:py-4">
            <svg
              viewBox={`0 0 ${diagram.viewBox.width} ${diagram.viewBox.height}`}
              preserveAspectRatio="xMidYMid meet"
              className="block h-auto w-full min-w-[720px] select-none md:min-w-0"
              role="region"
              aria-label={`${diagram.title} interactive node-and-edge schematic`}
            >
              <defs>
                {/* Faint archival drafting dot grid */}
                <pattern
                  id={gridPatternId}
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1" cy="1" r="0.8" fill="var(--border)" opacity="0.65" />
                </pattern>

                {/* Arrowheads (userSpaceOnUse keeps sizes uniform across stroke weights) */}
                <marker
                  id={arrowEndDefault}
                  markerWidth="7"
                  markerHeight="7"
                  refX="6.3"
                  refY="3.5"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="0.5,0.8 6.5,3.5 0.5,6.2" fill="var(--border-strong)" />
                </marker>
                <marker
                  id={arrowEndActive}
                  markerWidth="7.5"
                  markerHeight="7.5"
                  refX="6.7"
                  refY="3.75"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="0.5,0.8 7,3.75 0.5,6.7" fill="var(--accent)" />
                </marker>
                <marker
                  id={arrowEndDim}
                  markerWidth="6.5"
                  markerHeight="6.5"
                  refX="5.8"
                  refY="3.25"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="0.5,0.8 6,3.25 0.5,5.7" fill="var(--border-strong)" opacity="0.32" />
                </marker>

                <marker
                  id={arrowStartDefault}
                  markerWidth="7"
                  markerHeight="7"
                  refX="0.7"
                  refY="3.5"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="6.5,0.8 0.5,3.5 6.5,6.2" fill="var(--border-strong)" />
                </marker>
                <marker
                  id={arrowStartActive}
                  markerWidth="7.5"
                  markerHeight="7.5"
                  refX="0.8"
                  refY="3.75"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="7,0.8 0.5,3.75 7,6.7" fill="var(--accent)" />
                </marker>
                <marker
                  id={arrowStartDim}
                  markerWidth="6.5"
                  markerHeight="6.5"
                  refX="0.7"
                  refY="3.25"
                  orient="auto"
                  markerUnits="userSpaceOnUse"
                >
                  <polygon points="6,0.8 0.5,3.25 6,5.7" fill="var(--border-strong)" opacity="0.32" />
                </marker>
              </defs>

              {/* Drafting Background Plane */}
              <rect
                x="0"
                y="0"
                width={diagram.viewBox.width}
                height={diagram.viewBox.height}
                fill={`url(#${gridPatternId})`}
              />

              {/* Subtle inner drafting frame */}
              <rect
                x="10"
                y="10"
                width={diagram.viewBox.width - 20}
                height={diagram.viewBox.height - 20}
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.75"
                opacity="0.6"
              />

              {/* Layer 1: Orthogonal Edges */}
              <g aria-hidden="true">
                {orderedEdges.map(({ edge, pathD, visualState }) => {
                  let stroke = "var(--border-strong)";
                  let strokeWidth = 1.25;
                  let opacity = 0.72;
                  let endMarker = `url(#${arrowEndDefault})`;
                  let startMarker = edge.bidirectional ? `url(#${arrowStartDefault})` : undefined;

                  if (visualState === "incident-active") {
                    stroke = "var(--accent)";
                    strokeWidth = 2;
                    opacity = 1;
                    endMarker = `url(#${arrowEndActive})`;
                    startMarker = edge.bidirectional ? `url(#${arrowStartActive})` : undefined;
                  } else if (visualState === "flow") {
                    stroke = "var(--accent)";
                    strokeWidth = 1.55;
                    opacity = 0.86;
                    endMarker = `url(#${arrowEndActive})`;
                    startMarker = edge.bidirectional ? `url(#${arrowStartActive})` : undefined;
                  } else if (visualState === "incident-muted") {
                    stroke = "var(--ink-muted)";
                    strokeWidth = 1.25;
                    opacity = 0.45;
                  } else if (visualState === "dim") {
                    stroke = "var(--border-strong)";
                    strokeWidth = 1;
                    opacity = 0.24;
                    endMarker = `url(#${arrowEndDim})`;
                    startMarker = edge.bidirectional ? `url(#${arrowStartDim})` : undefined;
                  }

                  return (
                    <path
                      key={edge.id}
                      d={pathD}
                      fill="none"
                      stroke={stroke}
                      strokeWidth={strokeWidth}
                      strokeDasharray={edge.dashed ? "4.5 3" : undefined}
                      opacity={opacity}
                      markerEnd={endMarker}
                      markerStart={startMarker}
                      className="transition-[opacity,stroke,stroke-width] duration-200"
                    />
                  );
                })}
              </g>

              {/* Layer 2: Interactive Nodes */}
              <g>
                {diagram.nodes.map((node, index) => {
                  const isSelected = node.id === resolvedSelectedNodeId;
                  const inFlow = flowNodeSet ? flowNodeSet.has(node.id) : false;
                  const isIncidentPeer =
                    !isSelected &&
                    diagram.edges.some(
                      (e) =>
                        (e.from === resolvedSelectedNodeId && e.to === node.id) ||
                        (e.to === resolvedSelectedNodeId && e.from === node.id),
                    );
                  const isDimmed = activeFlow !== null && !inFlow;

                  let fill = "var(--surface)";
                  let stroke = "var(--border-strong)";
                  let strokeWidth = 1;
                  let opacity = 1;
                  let accentBarColor = "var(--border-strong)";
                  let tagColor = "var(--ink-muted)";

                  if (isSelected) {
                    fill = "var(--bg)";
                    stroke = "var(--accent)";
                    strokeWidth = 1.8;
                    accentBarColor = "var(--accent)";
                    tagColor = "var(--accent)";
                  } else if (activeFlow && inFlow) {
                    fill = "var(--surface)";
                    stroke = "var(--accent)";
                    strokeWidth = 1.2;
                    accentBarColor = "var(--accent)";
                    tagColor = "var(--accent)";
                  } else if (isDimmed) {
                    fill = "var(--surface)";
                    stroke = "var(--border)";
                    opacity = 0.34;
                    accentBarColor = "var(--border)";
                  } else if (isIncidentPeer) {
                    fill = "var(--surface)";
                    stroke = "var(--ink-muted)";
                    strokeWidth = 1.2;
                    accentBarColor = "var(--ink-muted)";
                  }

                  const nodeIdxLabel = String(index + 1).padStart(2, "0");
                  const isExternal = node.kind === "external";

                  return (
                    <g
                      key={node.id}
                      ref={(el) => {
                        if (el) nodeRefs.current.set(node.id, el);
                        else nodeRefs.current.delete(node.id);
                      }}
                      data-node={node.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`${node.label}${node.sublabel ? `, ${node.sublabel}` : ""} (${KIND_META[node.kind].tag}). ${isSelected ? "Selected." : "Press Enter to inspect."}`}
                      onClick={() => handleSelectNode(node.id)}
                      onKeyDown={(e) => handleNodeKeyDown(e, node.id, index)}
                      style={{ opacity }}
                      className="group cursor-pointer outline-none transition-opacity duration-200 focus-visible:outline-none [&:focus-visible_.node-focus-ring]:opacity-100"
                    >
                      {/* High-contrast keyboard focus ring */}
                      <rect
                        className="node-focus-ring pointer-events-none opacity-0 transition-opacity duration-150"
                        x={node.x - 4}
                        y={node.y - 4}
                        width={node.width + 8}
                        height={node.height + 8}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />

                      {/* Node Body */}
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.width}
                        height={node.height}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        strokeDasharray={isExternal && !isSelected ? "4 2.5" : undefined}
                        className="transition-[fill,stroke,stroke-width] duration-150 group-hover:stroke-accent"
                      />

                      {/* Subtle top header strip inside node */}
                      <line
                        x1={node.x}
                        y1={node.y + 18}
                        x2={node.x + node.width}
                        y2={node.y + 18}
                        stroke={isSelected ? "var(--accent)" : "var(--border)"}
                        strokeWidth="0.75"
                        opacity={isSelected ? 0.4 : 0.85}
                      />

                      {/* Left structural accent strip */}
                      <rect
                        x={node.x}
                        y={node.y}
                        width={3}
                        height={node.height}
                        fill={accentBarColor}
                      />

                      {/* Kind glyph + micro tag */}
                      {renderKindGlyph(node.kind, node.x + 10, node.y + 9, tagColor)}
                      <text
                        x={node.x + 21}
                        y={node.y + 9.5}
                        dominantBaseline="central"
                        fill={tagColor}
                        className="font-mono"
                        fontSize="7.8"
                        letterSpacing="0.09em"
                      >
                        {KIND_META[node.kind].tag}
                      </text>

                      {/* Node index in top-right */}
                      <text
                        x={node.x + node.width - 8}
                        y={node.y + 9.5}
                        textAnchor="end"
                        dominantBaseline="central"
                        fill={isSelected ? "var(--accent)" : "var(--ink-muted)"}
                        className="font-mono tabular-nums"
                        fontSize="8"
                      >
                        {nodeIdxLabel}
                      </text>

                      {/* Primary Monospace Label */}
                      <text
                        x={node.x + node.width / 2 + 1}
                        y={node.sublabel ? node.y + 34 : node.y + 41}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="var(--ink)"
                        className="font-mono"
                        fontSize="11.2"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>

                      {/* Secondary Sublabel */}
                      {node.sublabel && (
                        <text
                          x={node.x + node.width / 2 + 1}
                          y={node.y + 50}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="var(--ink-muted)"
                          className="font-mono"
                          fontSize="9.2"
                        >
                          {node.sublabel}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* Layer 3: Edge Labels with opaque canvas-matching halo rects (above lines & nodes) */}
              <g className="pointer-events-none" aria-hidden="true">
                {orderedEdges.map(({ edge, labelPoint, visualState }) => {
                  if (!edge.label || !labelPoint) return null;
                  const haloW = estimateLabelWidth(edge.label);
                  const haloH = 16;
                  const isHighlighted =
                    visualState === "incident-active" || visualState === "flow";
                  const isDim = visualState === "dim";

                  return (
                    <g
                      key={`${edge.id}-label`}
                      opacity={isDim ? 0.28 : 1}
                      className="transition-opacity duration-200"
                    >
                      <rect
                        x={labelPoint.x - haloW / 2}
                        y={labelPoint.y - haloH / 2}
                        width={haloW}
                        height={haloH}
                        rx="1"
                        fill="var(--bg)"
                        stroke={
                          isHighlighted
                            ? "var(--accent)"
                            : visualState === "incident-muted"
                              ? "var(--border-strong)"
                              : "var(--border)"
                        }
                        strokeWidth={isHighlighted ? 0.9 : 0.6}
                      />
                      <text
                        x={labelPoint.x}
                        y={labelPoint.y + 0.4}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill={isHighlighted ? "var(--accent)" : "var(--ink-muted)"}
                        className="font-mono"
                        fontSize="9.2"
                        fontWeight={isHighlighted ? "500" : "400"}
                      >
                        {edge.label}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Subtle Schematic Footer Hint */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2 font-mono text-[10px] text-ink-muted">
            <span>Click a component or press Tab / Arrow keys to step through nodes.</span>
            <span className="tabular-nums">
              VIEWBOX {diagram.viewBox.width} × {diagram.viewBox.height}
            </span>
          </div>
        </div>

        {/* Hairline Inspector Panel */}
        <aside
          aria-label="Component Inspector"
          className="flex min-w-0 flex-col border-t border-border bg-surface xl:border-t-0 xl:border-l"
        >
          {/* Inspector Header Strip */}
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
              Inspector · Node{" "}
              <span className="tabular-nums text-accent">
                {String((selectedNodeIndex >= 0 ? selectedNodeIndex : 0) + 1).padStart(2, "0")}
              </span>
              <span className="tabular-nums">
                {" "}
                / {String(diagram.nodes.length).padStart(2, "0")}
              </span>
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStepNode(-1)}
                aria-label="Previous component"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-border bg-bg font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => handleStepNode(1)}
                aria-label="Next component"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-border bg-bg font-mono text-[11px] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                →
              </button>
            </div>
          </div>

          {selectedNode ? (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col divide-y divide-border"
              >
                {/* Selected Component Identity */}
                <div className="px-4 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="border border-accent px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.09em] text-accent">
                      {KIND_META[selectedNode.kind].tag}
                    </span>
                    {selectedNode.sublabel && (
                      <span className="truncate font-mono text-[10px] text-ink-muted">
                        {selectedNode.sublabel}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2 font-display text-[22px] leading-tight text-ink">
                    {selectedNode.label}
                  </h4>

                  {(relatedLinks.incoming.length > 0 || relatedLinks.outgoing.length > 0) && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {relatedLinks.incoming.map(({ edge, node }) => (
                        <button
                          key={`in-${edge.id}`}
                          type="button"
                          onClick={() => handleSelectNode(node.id)}
                          className="cursor-pointer border border-border bg-bg px-1.5 py-0.5 font-mono text-[9.5px] text-ink-muted transition-colors hover:border-accent hover:text-accent"
                          title={edge.label ? `${node.label} → ${selectedNode.label} (${edge.label})` : node.label}
                        >
                          {edge.bidirectional ? "↔" : "←"} {node.label}
                        </button>
                      ))}
                      {relatedLinks.outgoing.map(({ edge, node }) => (
                        <button
                          key={`out-${edge.id}`}
                          type="button"
                          onClick={() => handleSelectNode(node.id)}
                          className="cursor-pointer border border-border bg-bg px-1.5 py-0.5 font-mono text-[9.5px] text-ink-muted transition-colors hover:border-accent hover:text-accent"
                          title={edge.label ? `${selectedNode.label} → ${node.label} (${edge.label})` : node.label}
                        >
                          {edge.bidirectional ? "↔" : "→"} {node.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* 01 · Component Role */}
                <div className="px-4 py-3.5">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                    <span className="mr-1.5 tabular-nums text-accent">01</span>
                    Component Role
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink">
                    {selectedNode.role}
                  </p>
                </div>

                {/* 02 · Engineering Trade-off */}
                <div className="px-4 py-3.5">
                  <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                    <span className="mr-1.5 tabular-nums text-accent">02</span>
                    Engineering Trade-off
                  </div>
                  <p className="mt-1.5 border-l-2 border-accent pl-3 text-[13px] leading-relaxed text-ink">
                    {selectedNode.tradeOff}
                  </p>
                </div>

                {/* 03 · Grounded Snippet */}
                <div className="flex flex-1 flex-col px-4 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                      <span className="mr-1.5 tabular-nums text-accent">03</span>
                      Grounded Snippet
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      className="cursor-pointer border border-border bg-bg px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {copiedSnippet ? "Copied" : "Copy"}
                    </button>
                  </div>

                  <div className="mt-2 border border-border bg-bg">
                    <div className="flex items-center justify-between gap-2 border-b border-border bg-surface-strong px-2.5 py-1.5 font-mono text-[10px]">
                      <span className="truncate text-ink" title={selectedNode.snippet.filename}>
                        {selectedNode.snippet.filename}
                      </span>
                      <span className="shrink-0 uppercase tracking-[0.06em] text-ink-muted">
                        {selectedNode.snippet.language}
                      </span>
                    </div>
                    <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-[1.55] text-ink">
                      <code>{selectedNode.snippet.code}</code>
                    </pre>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="px-4 py-8 font-mono text-[11px] text-ink-muted">
              No components defined for this schematic.
            </div>
          )}
        </aside>
      </div>
    </figure>
  );
}
