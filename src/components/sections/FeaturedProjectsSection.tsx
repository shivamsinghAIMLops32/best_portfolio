"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { featuredProjects, marginNotes } from "@/data/portfolio";
import { ArchitectureSchematic } from "@/components/ArchitectureSchematic";
import { MarginNote, MarginRail, MarginRef } from "@/components/MarginNote";
import { usePortfolio } from "@/components/PortfolioProviders";
import { SectionRule } from "@/components/SectionRule";

const DETENT_TRANSITION = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function FeaturedProjectsSection() {
  const { lens, setLens } = usePortfolio();
  const [expandedInBrief, setExpandedInBrief] = useState<Record<string, boolean>>({});

  const sectionNotes = marginNotes.filter((note) => note.anchor === "featured");

  const toggleDossierInBrief = (projectId: string) => {
    setExpandedInBrief((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  return (
    <SectionRule
      id="projects"
      index="02"
      title="Selected Systems"
      subtitle={
        lens === "deep"
          ? "Interactive architectural dossiers grounded in inspected repositories. Click any node or flow trace to inspect component roles, trade-offs, and verbatim configuration excerpts."
          : "Four primary engineering systems with key constraints and expandable architecture schematics."
      }
      dataSection="projects"
      dataBlueprint="featured-projects"
      headerAction={
        <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] tabular-nums">
          <span>{String(featuredProjects.length).padStart(2, "0")} Dossiers</span>
          {lens === "brief" ? (
            <button
              type="button"
              onClick={() => setLens("deep")}
              className="border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
            >
              Open All Schematics
            </button>
          ) : null}
        </div>
      }
    >
      <div className="space-y-12 sm:space-y-16 lg:space-y-20">
        {/* Section-level alignment margin note */}
        {sectionNotes.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-9 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border)] pb-3 font-mono text-[11px] text-[var(--ink-muted)]">
              <span className="uppercase tracking-[0.1em] text-[var(--ink)]">
                Index Jump
              </span>
              {featuredProjects.map((project) => (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  className="inline-flex items-baseline gap-1 hover:text-[var(--accent)] transition-colors"
                >
                  <span className="text-[var(--accent)] tabular-nums">
                    {project.index}
                  </span>
                  <span className="truncate max-w-[180px]">{project.repoName}</span>
                </a>
              ))}
            </div>
            <div className="lg:col-span-3 mt-4 lg:mt-0">
              {sectionNotes.map((note) => (
                <MarginNote
                  key={note.id}
                  id={note.id}
                  index={note.index}
                  label={note.title}
                >
                  <p>{note.body}</p>
                  {note.href ? (
                    <a
                      href={note.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="monograph-link mt-1.5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink)]"
                    >
                      <span>View Reference</span>
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        ↗
                      </span>
                    </a>
                  ) : null}
                </MarginNote>
              ))}
            </div>
          </div>
        ) : null}

        {/* Tier 1 Dossiers */}
        {featuredProjects.map((project) => {
          const isDossierDeep =
            lens === "deep" || Boolean(expandedInBrief[project.id]);

          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              aria-labelledby={`project-${project.id}-title`}
              className="scroll-mt-20 border-t border-[var(--border-strong)] pt-6 sm:pt-8 space-y-6 sm:space-y-8"
            >
              {/* Dossier Header */}
              <header className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-x-8 lg:items-baseline">
                <div className="lg:col-span-3 flex items-baseline gap-3">
                  <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[var(--accent)] tabular-nums">
                    {project.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] tabular-nums">
                    {project.year}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-1.5 min-w-0">
                  <h3
                    id={`project-${project.id}-title`}
                    className="font-display text-[26px] sm:text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-[var(--ink)]"
                  >
                    {project.title}
                  </h3>
                  <p className="font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                    {project.tagline}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap items-center gap-3 lg:justify-end">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>Source</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 border border-[var(--ink)] bg-[var(--ink)] px-3 font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#F5F3EE]"
                    >
                      <span>Live</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
              </header>

              {/* Adaptive Brief vs Deep Body */}
              <AnimatePresence mode="wait" initial={false}>
                {!isDossierDeep ? (
                  <motion.div
                    key={`${project.id}-brief`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={DETENT_TRANSITION}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-8 items-start border-t border-[var(--border)] pt-5"
                  >
                    {/* Stack & Repo Meta */}
                    <div className="lg:col-span-3 space-y-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {project.status}
                      </p>
                      <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
                        {project.stack.join(" · ")}
                      </p>
                    </div>

                    {/* Concise Outcome + Edge Case */}
                    <div className="lg:col-span-6 space-y-4 min-w-0">
                      <p className="max-w-[62ch] text-[15px] leading-[1.65] text-[var(--ink)]">
                        {project.briefSummary}
                      </p>
                      <div className="border-l-2 border-[var(--accent)]/70 pl-3.5 space-y-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--ink-muted)]">
                          Key Constraint / Edge Case
                        </p>
                        <p className="text-[13px] leading-[1.55] text-[var(--ink-muted)]">
                          {project.hardestEdgeCase}
                        </p>
                      </div>
                    </div>

                    {/* Inspect Trigger */}
                    <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-2">
                      <button
                        type="button"
                        onClick={() => toggleDossierInBrief(project.id)}
                        className="inline-flex h-9 items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <span>Inspect Architecture</span>
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          →
                        </span>
                      </button>
                      <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                        {project.diagram.nodes.length} nodes ·{" "}
                        {project.diagram.edges.length} edges
                      </span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${project.id}-deep`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={DETENT_TRANSITION}
                    className="space-y-8 border-t border-[var(--border)] pt-6"
                  >
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-8 items-start">
                      {/* Left Spec Column */}
                      <div className="lg:col-span-3 space-y-5 min-w-0">
                        <dl className="space-y-3 border-b border-[var(--border)] pb-4 font-mono text-[11px]">
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                              Repository
                            </dt>
                            <dd className="text-[var(--ink)] truncate">
                              {project.repoName}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                              Status
                            </dt>
                            <dd className="text-[var(--ink)] text-right">
                              {project.status}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-2">
                            <dt className="text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                              Topology
                            </dt>
                            <dd className="text-[var(--ink)] tabular-nums">
                              {project.diagram.nodes.length}N /{" "}
                              {project.diagram.edges.length}E
                            </dd>
                          </div>
                        </dl>

                        <div className="space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                            Stack
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[var(--border)] bg-[var(--surface)]/70 px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {project.sourceNote ? (
                          <div className="border-t border-[var(--border)] pt-3 space-y-1">
                            <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                              Verification Note
                            </p>
                            <p className="font-mono text-[10.5px] leading-relaxed text-[var(--ink-muted)] break-words">
                              {project.sourceNote}
                            </p>
                          </div>
                        ) : null}

                        {lens === "brief" ? (
                          <button
                            type="button"
                            onClick={() => toggleDossierInBrief(project.id)}
                            className="inline-flex h-8 items-center gap-1.5 border border-[var(--border-strong)] px-3 font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
                          >
                            <span>Collapse Schematic</span>
                            <span aria-hidden="true">−</span>
                          </button>
                        ) : null}
                      </div>

                      {/* Center Prose Breakdown */}
                      <div className="lg:col-span-6 space-y-6 min-w-0">
                        <p className="max-w-[64ch] text-[15px] sm:text-[15.5px] leading-[1.68] text-[var(--ink)]">
                          {project.deepSummary}
                          {project.marginNotes[0] ? (
                            <MarginRef
                              index={project.marginNotes[0].index}
                              href={`#${project.marginNotes[0].id}`}
                            />
                          ) : null}
                        </p>

                        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                          <div className="py-4 space-y-1.5">
                            <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                              01 · Problem
                            </h4>
                            <p className="max-w-[62ch] text-[13.5px] leading-[1.62] text-[var(--ink)]/90">
                              {project.problem}
                            </p>
                          </div>

                          <div className="py-4 space-y-1.5">
                            <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                              02 · Architecture
                            </h4>
                            <p className="max-w-[62ch] text-[13.5px] leading-[1.62] text-[var(--ink)]/90">
                              {project.architectureNarrative}
                              {project.marginNotes[1] ? (
                                <MarginRef
                                  index={project.marginNotes[1].index}
                                  href={`#${project.marginNotes[1].id}`}
                                />
                              ) : null}
                            </p>
                          </div>

                          <div className="py-4 space-y-1.5">
                            <h4 className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--accent)]">
                              03 · Hardest Edge Case
                            </h4>
                            <p className="max-w-[62ch] text-[13.5px] leading-[1.62] text-[var(--ink)]/90">
                              {project.hardestEdgeCase}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Tufte Margin Column */}
                      <div className="lg:col-span-3 min-w-0">
                        <MarginRail>
                          {project.marginNotes.map((note) => (
                            <MarginNote
                              key={note.id}
                              id={note.id}
                              index={note.index}
                              label={note.title}
                            >
                              <p>{note.body}</p>
                              {note.href ? (
                                <a
                                  href={note.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="monograph-link mt-1.5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink)]"
                                >
                                  <span>View Repository</span>
                                  <span aria-hidden="true" className="text-[var(--accent)]">
                                    ↗
                                  </span>
                                </a>
                              ) : null}
                            </MarginNote>
                          ))}
                        </MarginRail>
                      </div>
                    </div>

                    {/* Interactive Orthogonal SVG Schematic */}
                    <ArchitectureSchematic diagram={project.diagram} />
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </SectionRule>
  );
}
