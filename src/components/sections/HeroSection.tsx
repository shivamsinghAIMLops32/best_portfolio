"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { marginNotes, profile, siteMeta } from "@/data/portfolio";
import { MarginNote, MarginRail, MarginRef } from "@/components/MarginNote";
import { usePortfolio } from "@/components/PortfolioProviders";

const DETENT_TRANSITION = {
  duration: 0.22,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function HeroSection() {
  const { lens, toggleLens, copyEmail } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const heroNotes = marginNotes.filter((note) => note.anchor === "hero");
  const primaryHeroNote = heroNotes[0];

  const handleCopyEmail = async () => {
    await copyEmail(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="hero"
      data-section="hero"
      data-blueprint="hero"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-16 py-12 sm:py-16 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* Left Metadata Rail (3 cols) */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-8 lg:border-r lg:border-[var(--border)] lg:pr-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {profile.location}
              </span>
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-[var(--ink-muted)]">
              Updated{" "}
              <span className="text-[var(--ink)] tabular-nums">
                {siteMeta.updatedAt}
              </span>
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[var(--border)] pt-5 lg:grid-cols-1 lg:gap-y-3.5">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col border-b border-[var(--border)]/70 pb-3 last:border-b-0 last:pb-0 lg:flex-row lg:items-baseline lg:justify-between lg:gap-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                  {stat.label}
                </dt>
                <dd className="mt-0.5 text-left lg:mt-0 lg:text-right">
                  <span className="font-mono text-[12.5px] font-medium text-[var(--ink)] tabular-nums">
                    {stat.value}
                  </span>
                  {stat.note ? (
                    <span className="block font-mono text-[9.5px] text-[var(--ink-muted)]">
                      {stat.note}
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Primary Intro Column (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8 min-w-0">
          <div className="space-y-5">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[var(--ink)]"
            >
              {profile.name}
            </h1>

            <p className="font-mono text-[12px] sm:text-[13px] tracking-[0.02em] text-[var(--ink-muted)] border-b border-[var(--border)] pb-5">
              {profile.role}
            </p>

            <AnimatePresence mode="wait" initial={false}>
              {lens === "brief" ? (
                <motion.p
                  key="hero-brief"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={DETENT_TRANSITION}
                  className="max-w-[54ch] text-[17px] sm:text-[18px] leading-[1.58] text-[var(--ink)]"
                >
                  {profile.briefSummary}
                </motion.p>
              ) : (
                <motion.p
                  key="hero-deep"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={DETENT_TRANSITION}
                  className="max-w-[60ch] text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[var(--ink)]/92"
                >
                  {profile.deepSummary}
                  {primaryHeroNote ? (
                    <MarginRef
                      index={primaryHeroNote.index}
                      href={`#${primaryHeroNote.id}`}
                    />
                  ) : null}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Primary Actions */}
          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex h-10 items-center gap-2 border border-[var(--ink)] bg-[var(--ink)] px-4 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--bg)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#F5F3EE]"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M2.5 13.5h11" />
                </svg>
                <span>Download Resume</span>
              </a>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-4 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <path d="M5 11 11.5 4.5M6.5 4.5h5v5" />
                </svg>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex h-10 items-center gap-2 border px-4 font-mono text-[11px] uppercase tracking-[0.09em] transition-colors cursor-pointer ${
                  copied
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                {copied ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5 6.2 11.7 13 4.8" />
                  </svg>
                ) : (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <rect x="5" y="5" width="8.5" height="8.5" />
                    <path d="M11 5V2.5H2.5V11H5" />
                  </svg>
                )}
                <span>{copied ? "Email Copied" : "Copy Email"}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3.5 font-mono text-[10.5px] text-[var(--ink-muted)]">
              <span className="truncate">{profile.email}</span>
              <button
                type="button"
                onClick={() => toggleLens()}
                className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                <span>
                  View:{" "}
                  <strong className="font-medium text-[var(--ink)]">
                    {lens === "brief" ? "30s Brief" : "Deep Dive"}
                  </strong>
                </span>
                <span
                  aria-hidden="true"
                  className="border border-[var(--border-strong)] px-1 py-0.5 text-[9.5px] leading-none text-[var(--ink)]"
                >
                  B
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Notes & Quick Jump (3 cols) */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-6">
          {heroNotes.length > 0 ? (
            <MarginRail>
              {heroNotes.map((note) => (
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
                      target={note.href.startsWith("http") ? "_blank" : undefined}
                      rel={note.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="monograph-link mt-1.5 inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink)]"
                    >
                      <span>Open</span>
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        ↗
                      </span>
                    </a>
                  ) : null}
                </MarginNote>
              ))}
            </MarginRail>
          ) : (
            <div className="hidden lg:block" aria-hidden="true" />
          )}

          <div className="hidden lg:block border-t border-[var(--border)] pt-4 space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Jump To
            </p>
            <div className="flex flex-col gap-1.5 font-mono text-[11px]">
              <a
                href="#projects"
                className="monograph-link inline-flex items-center justify-between text-[var(--ink)]"
              >
                <span>Featured Projects</span>
                <span className="text-[var(--accent)]">→</span>
              </a>
              <a
                href="#ledger"
                className="monograph-link inline-flex items-center justify-between text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <span>Education &amp; Skills</span>
                <span>↓</span>
              </a>
              <a
                href="#contact"
                className="monograph-link inline-flex items-center justify-between text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <span>Get in Touch</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
