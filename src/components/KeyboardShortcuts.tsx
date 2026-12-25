"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolio } from "./PortfolioProviders";

interface ShortcutEntry {
  keys: string[];
  label: string;
  detail: string;
  status?: string;
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  if (target.closest("[contenteditable='true']")) return true;
  return false;
}

function navigateSections(direction: "next" | "prev") {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("[data-section]")
  ).filter((el) => el.offsetParent !== null);

  if (sections.length === 0) return;

  const anchorOffset = 92; // sticky bar + small editorial margin
  const positions = sections.map((el) =>
    Math.round(el.getBoundingClientRect().top + window.scrollY)
  );
  const currentScroll = window.scrollY + anchorOffset;

  let targetIdx = 0;

  if (direction === "next") {
    const found = positions.findIndex((top) => top > currentScroll + 8);
    targetIdx = found === -1 ? sections.length - 1 : found;
  } else {
    let found = -1;
    for (let i = positions.length - 1; i >= 0; i -= 1) {
      if (positions[i] < currentScroll - 24) {
        found = i;
        break;
      }
    }
    targetIdx = found === -1 ? 0 : found;
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  sections[targetIdx]?.scrollIntoView({
    behavior: prefersReduced ? "auto" : "smooth",
    block: "start",
  });
}

/**
 * Global keyboard navigation controller + hairline-bordered reference sheet.
 * Ignores keystrokes inside editable fields.
 */
export function KeyboardShortcuts() {
  const {
    lens,
    toggleLens,
    blueprint,
    toggleBlueprint,
    copyEmail,
    email,
    shortcutsOpen,
    setShortcutsOpen,
    toggleShortcuts,
  } = usePortfolio();

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && shortcutsOpen) {
        event.preventDefault();
        setShortcutsOpen(false);
        return;
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;

      const key = event.key;

      if (key === "?" || (key === "/" && event.shiftKey)) {
        event.preventDefault();
        toggleShortcuts();
        return;
      }

      if (shortcutsOpen) return;

      switch (key.toLowerCase()) {
        case "j":
          event.preventDefault();
          navigateSections("next");
          break;
        case "k":
          event.preventDefault();
          navigateSections("prev");
          break;
        case "b":
          event.preventDefault();
          toggleLens(true);
          break;
        case "x":
          event.preventDefault();
          toggleBlueprint();
          break;
        case "c":
          // Only trigger copy shortcut if user has no active text selection
          if (window.getSelection()?.toString()) return;
          event.preventDefault();
          void copyEmail();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    shortcutsOpen,
    setShortcutsOpen,
    toggleShortcuts,
    toggleLens,
    toggleBlueprint,
    copyEmail,
  ]);

  useEffect(() => {
    if (shortcutsOpen) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [shortcutsOpen]);

  const entries: ShortcutEntry[] = [
    {
      keys: ["J", "K"],
      label: "Section navigation",
      detail: "Jump smoothly to the next or previous monograph section.",
    },
    {
      keys: ["B"],
      label: "Toggle reading lens",
      detail: "Switch between 30s Brief summary and Deep Dive documentation.",
      status: lens === "brief" ? "30s Brief" : "Deep Dive",
    },
    {
      keys: ["X"],
      label: "X-Ray Blueprint",
      detail: "Overlay grid columns, viewport readout, and component bounds.",
      status: blueprint ? "Active" : "Off",
    },
    {
      keys: ["C"],
      label: "Copy email address",
      detail: email
        ? `Copies ${email} to the clipboard.`
        : "Copies contact email to the clipboard.",
    },
    {
      keys: ["?"],
      label: "Shortcut sheet",
      detail: "Open or close this keyboard index.",
    },
    {
      keys: ["Esc"],
      label: "Dismiss",
      detail: "Close active modal dialogs.",
    },
  ];

  return (
    <AnimatePresence>
      {shortcutsOpen ? (
        <motion.div
          key="shortcuts-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          onClick={() => setShortcutsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
        >
          <motion.div
            key="shortcuts-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="shortcuts-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 420, damping: 38, mass: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] border border-[var(--border-strong)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
              <div className="space-y-0.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  Keyboard Index
                </p>
                <h2
                  id="shortcuts-title"
                  className="font-display text-xl font-normal text-[var(--ink)]"
                >
                  Navigation &amp; Controls
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Close keyboard shortcuts"
                className="inline-flex h-8 items-center border border-[var(--border)] px-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                Esc
              </button>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {entries.map((entry) => (
                <div
                  key={entry.label}
                  className="grid grid-cols-[96px_1fr] items-start gap-4 px-5 py-3"
                >
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    {entry.keys.map((k, idx) => (
                      <React.Fragment key={k}>
                        <kbd className="inline-flex min-w-[24px] items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--ink)] tabular-nums">
                          {k}
                        </kbd>
                        {idx < entry.keys.length - 1 ? (
                          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                            /
                          </span>
                        ) : null}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[13px] font-medium text-[var(--ink)]">
                        {entry.label}
                      </span>
                      {entry.status ? (
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent)] tabular-nums">
                          {entry.status}
                        </span>
                      ) : null}
                    </div>
                    <p className="text-[12px] leading-relaxed text-[var(--ink-muted)]">
                      {entry.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-mono text-[10px] text-[var(--ink-muted)]">
              Single-key shortcuts pause automatically while typing inside form inputs.
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
