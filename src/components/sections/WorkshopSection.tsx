"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  marginNotes,
  type WorkshopCategory,
  workshopProjects,
} from "@/data/portfolio";
import { MarginNote } from "@/components/MarginNote";
import { usePortfolio } from "@/components/PortfolioProviders";
import { SectionRule } from "@/components/SectionRule";

const DETENT_TRANSITION = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
};

type FilterOption = "All" | WorkshopCategory;

export function WorkshopSection() {
  const { lens } = usePortfolio();
  const [expandedInBrief, setExpandedInBrief] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const isExpanded = lens === "deep" || expandedInBrief;
  const workshopMarginNotes = marginNotes.filter(
    (note) => note.anchor === "workshop"
  );

  const categories = useMemo<FilterOption[]>(() => {
    const seen = new Set<WorkshopCategory>();
    for (const item of workshopProjects) {
      seen.add(item.category);
    }
    return ["All", ...Array.from(seen)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return workshopProjects;
    return workshopProjects.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <SectionRule
      id="workshop"
      index="03"
      title="More Work"
      subtitle={
        isExpanded
          ? "Smaller, self-contained builds exploring TCP servers, CRDTs, encrypted APIs, CLI tooling, and local search."
          : `${workshopProjects.length} smaller builds and experiments.`
      }
      dataSection="workshop"
      dataBlueprint="workshop-ledger"
      headerAction={
        lens === "brief" ? (
          isExpanded ? (
            <button
              type="button"
              onClick={() => setExpandedInBrief(false)}
              aria-expanded={true}
              className="inline-flex h-8 items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-3 font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              <span>Collapse</span>
              <span aria-hidden="true" className="tabular-nums text-[var(--accent)]">
                −
              </span>
            </button>
          ) : (
            <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] tabular-nums">
              {String(workshopProjects.length).padStart(2, "0")} Builds
            </span>
          )
        ) : (
          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] tabular-nums">
            {String(filteredProjects.length).padStart(2, "0")} /{" "}
            {String(workshopProjects.length).padStart(2, "0")} Shown
          </span>
        )
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {!isExpanded ? (
          <motion.div
            key="workshop-condensed"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={DETENT_TRANSITION}
          >
            <button
              type="button"
              onClick={() => setExpandedInBrief(true)}
              aria-expanded={false}
              className="group flex w-full flex-col items-start justify-between gap-3 border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-4 text-left transition-colors hover:border-[var(--accent)] sm:flex-row sm:items-center sm:px-5 cursor-pointer"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-mono text-[11px] font-medium text-[var(--accent)] tabular-nums">
                  {String(workshopProjects.length).padStart(2, "0")}
                </span>
                <span className="font-display text-[19px] text-[var(--ink)]">
                  More Builds &amp; Experiments
                </span>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  ({categories.slice(1).join(", ")})
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                <span>Expand</span>
                <span aria-hidden="true">→</span>
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="workshop-full"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={DETENT_TRANSITION}
            className="space-y-6"
          >
            {/* Filter bar + margin notes */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-8 items-start">
              <div
                className={`${
                  workshopMarginNotes.length > 0 ? "lg:col-span-9" : "lg:col-span-12"
                } min-w-0`}
              >
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] pb-3"
                >
                  {categories.map((category) => {
                    const active = activeFilter === category;
                    const count =
                      category === "All"
                        ? workshopProjects.length
                        : workshopProjects.filter(
                            (item) => item.category === category
                          ).length;

                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveFilter(category)}
                        className={`relative inline-flex h-8 items-center gap-1.5 border px-2.5 font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                          active
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)] font-medium"
                            : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 ${
                            active ? "bg-[var(--accent)]" : "bg-transparent"
                          }`}
                        />
                        <span>{category}</span>
                        <span className="text-[9.5px] text-[var(--ink-muted)] tabular-nums">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Desktop Table Header */}
                <div
                  aria-hidden="true"
                  className="hidden md:grid md:grid-cols-12 gap-x-4 border-b border-[var(--border-strong)] py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]"
                >
                  <span className="col-span-1">Idx</span>
                  <span className="col-span-3">Project</span>
                  <span className="col-span-4">Overview</span>
                  <span className="col-span-2">Stack</span>
                  <span className="col-span-1">Year</span>
                  <span className="col-span-1 text-right">Code</span>
                </div>

                {/* Rows */}
                <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="grid grid-cols-1 gap-2.5 py-4 md:grid-cols-12 md:gap-x-4 md:items-baseline transition-colors hover:bg-[var(--surface)]/55 md:px-1"
                    >
                      <div className="flex items-center justify-between md:col-span-1 md:block">
                        <span className="font-mono text-[11px] font-medium text-[var(--accent)] tabular-nums">
                          {project.index}
                        </span>
                        <span className="font-mono text-[10.5px] text-[var(--ink-muted)] tabular-nums md:hidden">
                          {project.year}
                        </span>
                      </div>

                      <div className="md:col-span-3 min-w-0 space-y-0.5">
                        <h3 className="font-display text-[17.5px] leading-snug text-[var(--ink)]">
                          {project.title}
                        </h3>
                        <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink-muted)]">
                          {project.category}
                        </p>
                      </div>

                      <div className="md:col-span-4 min-w-0">
                        <p className="text-[13px] leading-[1.58] text-[var(--ink)]/88">
                          {project.summary}
                        </p>
                      </div>

                      <div className="md:col-span-2 min-w-0">
                        <p className="font-mono text-[10.5px] leading-relaxed text-[var(--ink-muted)]">
                          {project.stack.join(", ")}
                        </p>
                      </div>

                      <div className="hidden md:block md:col-span-1">
                        <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                          {project.year}
                        </span>
                      </div>

                      <div className="md:col-span-1 flex items-center gap-3 md:justify-end">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} on GitHub`}
                          className="monograph-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] whitespace-nowrap"
                        >
                          <span>GitHub</span>
                          <span aria-hidden="true" className="text-[var(--accent)]">
                            ↗
                          </span>
                        </a>
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo`}
                            className="monograph-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)] whitespace-nowrap"
                          >
                            <span>Live</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Margin Notes Rail (3 cols) */}
              {workshopMarginNotes.length > 0 ? (
                <div className="lg:col-span-3 space-y-4">
                  {workshopMarginNotes.map((note) => (
                    <MarginNote
                      key={note.id}
                      id={note.id}
                      index={note.index}
                      label={note.title}
                    >
                      <p>{note.body}</p>
                    </MarginNote>
                  ))}
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionRule>
  );
}
