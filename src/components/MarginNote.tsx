import React from "react";

export interface MarginRefProps {
  index: string | number;
  href?: string;
  className?: string;
}

/**
 * Inline superscript monospace anchor linking body prose to a Tufte-style margin note.
 */
export function MarginRef({ index, href, className = "" }: MarginRefProps) {
  const label = `[${index}]`;
  const target = href ?? `#margin-note-${index}`;

  return (
    <sup className={`ml-0.5 align-super font-mono text-[10px] leading-none tabular-nums ${className}`}>
      <a
        href={target}
        aria-label={`Jump to note ${index}`}
        className="text-[var(--accent)] hover:underline underline-offset-2 transition-colors"
      >
        {label}
      </a>
    </sup>
  );
}

export interface MarginNoteProps {
  index: string | number;
  label?: string;
  id?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Tufte-style margin annotation.
 * Renders as a clean side-note in the desktop margin column (`lg+`)
 * and collapses inline as a hairline-ruled strip on narrow viewports (`< lg`)
 * without horizontal overflow.
 */
export function MarginNote({
  index,
  label,
  id,
  children,
  className = "",
}: MarginNoteProps) {
  const noteId = id ?? `margin-note-${index}`;

  return (
    <aside
      id={noteId}
      aria-label={`Note ${index}${label ? `: ${label}` : ""}`}
      className={`border-t border-[var(--border)] bg-[var(--surface)]/60 px-3 py-2.5 lg:bg-transparent lg:px-0 lg:py-0 lg:pt-2.5 text-[12.5px] leading-[1.55] text-[var(--ink-muted)] scroll-mt-24 ${className}`}
    >
      <div className="flex items-baseline gap-2 mb-1">
        <span className="font-mono text-[10.5px] font-medium text-[var(--accent)] tabular-nums shrink-0">
          [{index}]
        </span>
        {label ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink)]/80">
            {label}
          </span>
        ) : null}
      </div>
      <div className="min-w-0 break-words [overflow-wrap:anywhere]">{children}</div>
    </aside>
  );
}

export interface MarginRailProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Outer margin column container for pairing one or more <MarginNote /> items
 * inside a 12-column asymmetric Swiss grid (`lg:col-span-3`).
 */
export function MarginRail({ children, className = "" }: MarginRailProps) {
  return (
    <div className={`space-y-4 lg:space-y-6 min-w-0 ${className}`}>
      {children}
    </div>
  );
}
