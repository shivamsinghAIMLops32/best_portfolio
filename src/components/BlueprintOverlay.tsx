"use client";

import React, { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "./PortfolioProviders";

interface ViewportSnapshot {
  width: number;
  height: number;
  breakpoint: "base" | "sm" | "md" | "lg" | "xl" | "2xl";
  columns: 4 | 8 | 12;
}

const SERVER_SNAPSHOT = "0x0";

function subscribeViewport(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getViewportSignature(): string {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  return `${window.innerWidth}x${window.innerHeight}`;
}

function parseViewport(signature: string): ViewportSnapshot {
  const [wStr, hStr] = signature.split("x");
  const width = Number(wStr) || 0;
  const height = Number(hStr) || 0;

  let breakpoint: ViewportSnapshot["breakpoint"] = "base";
  if (width >= 1536) breakpoint = "2xl";
  else if (width >= 1280) breakpoint = "xl";
  else if (width >= 1024) breakpoint = "lg";
  else if (width >= 768) breakpoint = "md";
  else if (width >= 640) breakpoint = "sm";

  const columns: 4 | 8 | 12 = width >= 1024 ? 12 : width >= 768 ? 8 : 4;

  return { width, height, breakpoint, columns };
}

/**
 * Global Blueprint / X-Ray HUD overlay toggled via `X` key or top-bar button.
 * Purely visual (`pointer-events-none`), zero layout shift.
 */
export function BlueprintOverlay() {
  const { blueprint, lens, theme } = usePortfolio();
  const signature = useSyncExternalStore(
    subscribeViewport,
    getViewportSignature,
    () => SERVER_SNAPSHOT
  );
  const viewport = parseViewport(signature);

  return (
    <AnimatePresence>
      {blueprint ? (
        <motion.div
          key="blueprint-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="pointer-events-none fixed inset-0 z-30"
          aria-hidden="true"
        >
          {/* Subtle architectural column grid matching container gutters */}
          <div className="mx-auto h-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid h-full grid-cols-4 gap-x-4 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-8">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-full border-x border-[var(--accent)]/12 ${
                    idx >= 8
                      ? "hidden lg:block"
                      : idx >= 4
                        ? "hidden md:block"
                        : "block"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Live monospace diagnostic readout */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 38, mass: 0.8 }}
            className="fixed bottom-4 left-4 z-50 border border-[var(--accent)] bg-[var(--bg)]/95 px-3 py-2 font-mono text-[10.5px] leading-tight text-[var(--ink)] tabular-nums"
          >
            <div className="flex items-center gap-2 border-b border-[var(--border)] pb-1 mb-1.5">
              <span className="inline-block h-1.5 w-1.5 bg-[var(--accent)]" />
              <span className="uppercase tracking-[0.12em] text-[var(--accent)] font-medium">
                X-Ray Blueprint
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px]">
              <span className="text-[var(--ink-muted)] uppercase">Viewport</span>
              <span className="text-right">
                {viewport.width} × {viewport.height} px
              </span>
              <span className="text-[var(--ink-muted)] uppercase">Breakpt</span>
              <span className="text-right text-[var(--accent)]">
                {viewport.breakpoint}
              </span>
              <span className="text-[var(--ink-muted)] uppercase">Columns</span>
              <span className="text-right">{viewport.columns}-col grid</span>
              <span className="text-[var(--ink-muted)] uppercase">State</span>
              <span className="text-right uppercase">
                {lens} · {theme}
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
