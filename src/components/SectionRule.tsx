import React from "react";

export interface SectionRuleProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  dataSection?: string;
  dataBlueprint?: string;
  headerAction?: React.ReactNode;
  layout?: "stacked" | "split";
  children: React.ReactNode;
  className?: string;
}

export function SectionRule({
  id,
  index,
  title,
  subtitle,
  dataSection,
  dataBlueprint,
  headerAction,
  layout = "stacked",
  children,
  className = "",
}: SectionRuleProps) {
  const headingId = `${id}-heading`;

  if (layout === "split") {
    return (
      <section
        id={id}
        aria-labelledby={headingId}
        data-section={dataSection ?? id}
        data-blueprint={dataBlueprint ?? id}
        className={`relative scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16 lg:py-20 ${className}`}
      >
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-20 space-y-2.5">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] tabular-nums">
                  {index}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[var(--border-strong)]"
                />
              </div>
              <h2
                id={headingId}
                className="font-display text-2xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[28px] leading-[1.15]"
              >
                {title}
              </h2>
              {subtitle ? (
                <p className="max-w-[28ch] text-[13px] leading-relaxed text-[var(--ink-muted)]">
                  {subtitle}
                </p>
              ) : null}
              {headerAction ? <div className="pt-2">{headerAction}</div> : null}
            </div>
          </div>
          <div className="lg:col-span-9 min-w-0">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-section={dataSection ?? id}
      data-blueprint={dataBlueprint ?? id}
      className={`relative scroll-mt-20 border-t border-[var(--border)] py-14 sm:py-16 lg:py-20 ${className}`}
    >
      <header className="mb-8 sm:mb-10 lg:mb-12 grid grid-cols-1 gap-y-3 lg:grid-cols-12 lg:gap-x-8 lg:items-end">
        <div className="lg:col-span-3 space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] tabular-nums">
              {index}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[var(--border-strong)]"
            />
          </div>
          <h2
            id={headingId}
            className="font-display text-2xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[30px] leading-[1.12]"
          >
            {title}
          </h2>
        </div>

        <div className="lg:col-span-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border)] pb-3">
          {subtitle ? (
            <p className="max-w-[60ch] text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
              {subtitle}
            </p>
          ) : (
            <span aria-hidden="true" />
          )}
          {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
        </div>
      </header>

      <div className="min-w-0">{children}</div>
    </section>
  );
}
