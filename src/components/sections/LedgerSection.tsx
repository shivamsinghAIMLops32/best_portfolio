"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  achievements,
  education,
  experience,
  skills,
} from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProviders";
import { SectionRule } from "@/components/SectionRule";

const DETENT_TRANSITION = {
  duration: 0.2,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function LedgerSection() {
  const { lens } = usePortfolio();
  const isDeep = lens === "deep";

  return (
    <SectionRule
      id="ledger"
      index="01"
      title="Index & Ledger"
      subtitle={
        isDeep
          ? "Academic background, peer-reviewed publication, hackathon recognition, and grouped engineering competencies—drawn directly from Resume_Dec2026.pdf."
          : "Education, publication, hackathon record, and core technical domains."
      }
      dataSection="ledger"
      dataBlueprint="ledger"
      layout="split"
    >
      <div className="space-y-10 sm:space-y-12">
        {/* Experience (only rendered if populated in portfolio.ts) */}
        {experience.length > 0 ? (
          <div>
            <div className="mb-3 flex items-baseline justify-between border-b border-[var(--border-strong)] pb-2">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
                Experience
              </h3>
              <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
                {String(experience.length).padStart(2, "0")} Entries
              </span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-x-4"
                >
                  <div className="sm:col-span-3 flex items-baseline gap-2.5">
                    <span className="font-mono text-[10.5px] text-[var(--accent)] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <div className="sm:col-span-9 space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <p className="font-display text-[19px] leading-snug text-[var(--ink)]">
                        {item.role}
                      </p>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {item.organization} · {item.location}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                      {item.summary}
                    </p>
                    {isDeep && item.highlights.length > 0 ? (
                      <ul className="mt-2 space-y-1 border-l border-[var(--border)] pl-3 text-[13px] leading-relaxed text-[var(--ink)]/90">
                        {item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Education */}
        <div>
          <div className="mb-1 flex items-baseline justify-between border-b border-[var(--border-strong)] pb-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
              Education
            </h3>
            <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
              {String(education.length).padStart(2, "0")} Entry
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-x-4 items-baseline"
              >
                <div className="sm:col-span-3 flex items-baseline gap-2.5">
                  <span className="font-mono text-[10.5px] text-[var(--accent)] tabular-nums">
                    {edu.index}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {edu.period}
                  </span>
                </div>
                <div className="sm:col-span-9 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between min-w-0">
                  <div className="min-w-0">
                    <p className="font-display text-[19px] leading-snug text-[var(--ink)]">
                      {edu.degree}
                    </p>
                    <p className="text-[13.5px] text-[var(--ink-muted)] mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] shrink-0">
                    {edu.location}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Publications & Achievements */}
        <div>
          <div className="mb-1 flex items-baseline justify-between border-b border-[var(--border-strong)] pb-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
              Publications &amp; Recognition
            </h3>
            <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
              {String(achievements.length).padStart(2, "0")} Entries
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-x-4 items-baseline"
              >
                <div className="sm:col-span-3 flex items-baseline gap-2.5">
                  <span className="font-mono text-[10.5px] text-[var(--accent)] tabular-nums">
                    {item.index}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    {item.date}
                  </span>
                </div>
                <div className="sm:col-span-9 space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-display text-[18.5px] leading-snug text-[var(--ink)]">
                      {item.title}
                    </p>
                    <span className="inline-block border border-[var(--border-strong)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)] shrink-0">
                      {item.type}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {item.venue}
                  </p>
                  <AnimatePresence initial={false}>
                    {isDeep ? (
                      <motion.p
                        key={`${item.id}-summary`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -2 }}
                        transition={DETENT_TRANSITION}
                        className="max-w-[65ch] text-[13.5px] leading-relaxed text-[var(--ink)]/85 pt-0.5"
                      >
                        {item.summary}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Taxonomy (NO bars, NO marquees, NO percentages) */}
        <div>
          <div className="mb-1 flex items-baseline justify-between border-b border-[var(--border-strong)] pb-2">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink)]">
              Technical Index
            </h3>
            <span className="font-mono text-[10px] text-[var(--ink-muted)] tabular-nums">
              {String(skills.length).padStart(2, "0")} Domains
            </span>
          </div>

          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {skills.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:gap-x-4 items-baseline"
              >
                <div className="sm:col-span-3 flex items-baseline gap-2.5">
                  <span className="font-mono text-[10.5px] text-[var(--accent)] tabular-nums">
                    {group.index}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[var(--ink)]">
                    {group.category}
                  </span>
                </div>
                <div className="sm:col-span-9 min-w-0">
                  {isDeep ? (
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)] before:content-['·'] before:mr-3 before:text-[var(--border-strong)] first:before:content-none"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="font-mono text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                      {group.items.slice(0, 6).join(" · ")}
                      {group.items.length > 6 ? (
                        <span className="text-[var(--ink)] tabular-nums">
                          {" "}
                          +{group.items.length - 6}
                        </span>
                      ) : null}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionRule>
  );
}
