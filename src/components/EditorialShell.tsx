"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BlueprintOverlay } from "./BlueprintOverlay";
import { KeyboardShortcuts } from "./KeyboardShortcuts";
import { type LensMode, usePortfolio } from "./PortfolioProviders";

export interface NavItem {
  id: string;
  label: string;
  index?: string;
}

export interface EditorialShellProps {
  wordmark: string;
  monogram?: string;
  eyebrow?: string;
  navItems?: NavItem[];
  email?: string;
  children: React.ReactNode;
}

const DETENT_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 38,
  mass: 0.8,
};

function deriveMonogram(wordmark: string): string {
  const parts = wordmark
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "M";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function EditorialShell({
  wordmark,
  monogram,
  eyebrow,
  navItems = [],
  email,
  children,
}: EditorialShellProps) {
  const {
    theme,
    toggleTheme,
    lens,
    setLens,
    blueprint,
    toggleBlueprint,
    shortcutsOpen,
    toggleShortcuts,
    registerEmail,
    toast,
    dismissToast,
  } = usePortfolio();

  useEffect(() => {
    if (email) {
      registerEmail(email);
    }
  }, [email, registerEmail]);

  const badgeText = monogram ?? deriveMonogram(wordmark);

  const lensOptions: { id: LensMode; shortLabel: string; fullPrefix?: string; fullSuffix?: string }[] = [
    { id: "brief", shortLabel: "Brief", fullPrefix: "30s " },
    { id: "deep", shortLabel: "Deep", fullSuffix: " Dive" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:border focus:border-[var(--accent)] focus:bg-[var(--bg)] focus:px-3 focus:py-2 focus:font-mono focus:text-[11px] focus:text-[var(--ink)]"
      >
        Skip to content
      </a>

      {/* Sticky Hairline Top Navigation Bar */}
      <header
        data-blueprint="masthead"
        className="sticky top-0 z-40 h-14 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-[2px]"
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8 xl:border-x xl:border-[var(--border)]">
          {/* Brand / Index Link */}
          <a
            href="#hero"
            className="flex min-w-0 items-center gap-2.5 shrink-0 group"
            aria-label={`${wordmark} — back to top`}
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-[10.5px] font-medium tracking-[0.06em] text-[var(--ink)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              {badgeText}
            </span>
            <span className="hidden sm:flex flex-col min-w-0 leading-none">
              <span className="truncate font-display text-[15px] tracking-[-0.01em] text-[var(--ink)]">
                {wordmark}
              </span>
              {eyebrow ? (
                <span className="truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mt-0.5">
                  {eyebrow}
                </span>
              ) : null}
            </span>
          </a>

          {/* Desktop Section Navigation */}
          {navItems.length > 0 ? (
            <nav
              aria-label="Primary sections"
              className="hidden lg:flex items-center gap-5 xl:gap-7"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="inline-flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  {item.index ? (
                    <span className="text-[var(--accent)] tabular-nums">
                      {item.index}
                    </span>
                  ) : null}
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          ) : null}

          {/* Controls: Dual-Lens Segmented Toggle + Utility Hairline Switches */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Segmented Dual-Lens Toggle */}
            <div
              role="radiogroup"
              aria-label="Reading depth"
              className="inline-flex h-8 items-center border border-[var(--border-strong)] bg-[var(--surface)] p-0.5"
            >
              {lensOptions.map((option) => {
                const active = lens === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setLens(option.id)}
                    className={`relative inline-flex h-full items-center justify-center px-2 sm:px-2.5 font-mono text-[10.5px] tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "text-[var(--ink)] font-medium"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {active ? (
                      <motion.span
                        layoutId="lens-active-indicator"
                        transition={DETENT_SPRING}
                        className="absolute inset-0 border border-[var(--border-strong)] bg-[var(--bg)]"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 transition-colors ${
                          active ? "bg-[var(--accent)]" : "bg-transparent"
                        }`}
                      />
                      <span>
                        {option.fullPrefix ? (
                          <span className="hidden sm:inline">{option.fullPrefix}</span>
                        ) : null}
                        {option.shortLabel}
                        {option.fullSuffix ? (
                          <span className="hidden sm:inline">{option.fullSuffix}</span>
                        ) : null}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* X-Ray Blueprint Toggle */}
            <button
              type="button"
              onClick={toggleBlueprint}
              aria-pressed={blueprint}
              aria-label="Toggle X-Ray Blueprint overlay (X)"
              title="Toggle Blueprint X-Ray (X)"
              className={`inline-flex h-8 w-8 items-center justify-center border font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                blueprint
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              }`}
            >
              X
            </button>

            {/* Theme Toggle (Light / Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-transparent text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
            >
              {theme === "dark" ? (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="8" r="3" />
                  <path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3" />
                </svg>
              ) : (
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="miter"
                  aria-hidden="true"
                >
                  <path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.6 5.6 0 1 0 7 7Z" />
                </svg>
              )}
            </button>

            {/* Keyboard Shortcuts Toggle */}
            <button
              type="button"
              onClick={toggleShortcuts}
              aria-expanded={shortcutsOpen}
              aria-label="Open keyboard shortcuts (?)"
              title="Keyboard shortcuts (?)"
              className={`inline-flex h-8 w-8 items-center justify-center border font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                shortcutsOpen
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
              }`}
            >
              ?
            </button>
          </div>
        </div>
      </header>

      {/* Main Monograph Sheet */}
      <main
        id="main-content"
        className="relative mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-8 xl:border-x xl:border-[var(--border)] min-w-0"
      >
        {children}
      </main>

      {/* Blueprint X-Ray HUD & Keyboard Controller */}
      <BlueprintOverlay />
      <KeyboardShortcuts />

      {/* Crisp Hairline Toast Notification */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={DETENT_SPRING}
            className="fixed top-[68px] right-4 z-50 flex max-w-[calc(100vw-2rem)] sm:max-w-[320px] items-start gap-3 border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--accent)]"
            />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink)]">
                {toast.message}
              </p>
              {toast.detail ? (
                <p className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--ink-muted)]">
                  {toast.detail}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="font-mono text-[11px] leading-none text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              ×
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
