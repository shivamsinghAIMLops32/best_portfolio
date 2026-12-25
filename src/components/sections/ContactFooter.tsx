"use client";

import React, { useState } from "react";
import { profile, siteMeta } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioProviders";

export function ContactFooter() {
  const { copyEmail, toggleShortcuts } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyEmail(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <footer
      id="contact"
      data-section="contact"
      data-blueprint="contact-footer"
      className="scroll-mt-16 border-t border-[var(--border-strong)] py-14 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* Left Index */}
        <div className="lg:col-span-3 space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--accent)] tabular-nums">
              04
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[var(--border-strong)]"
            />
          </div>
          <h2 className="font-display text-2xl sm:text-[28px] font-normal tracking-[-0.015em] text-[var(--ink)]">
            Contact
          </h2>
          <p className="font-mono text-[11px] text-[var(--ink-muted)]">
            {profile.location}
          </p>
        </div>

        {/* Center Direct Actions */}
        <div className="lg:col-span-6 space-y-6 min-w-0">
          <p className="max-w-[52ch] text-[15px] leading-[1.6] text-[var(--ink)]/90">
            Open to full-time Full-Stack and AI engineering roles. Reach out
            directly by email and I will get back to you quickly.
          </p>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="font-display text-2xl sm:text-[30px] tracking-[-0.015em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors break-all"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex h-8 items-center gap-1.5 border px-3 font-mono text-[10.5px] uppercase tracking-[0.09em] transition-colors cursor-pointer shrink-0 ${
                  copied
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                <span>{copied ? "Copied" : "Copy"}</span>
                {copied ? (
                  <span aria-hidden="true">✓</span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="border border-[var(--border-strong)] px-1 text-[9px] leading-tight text-[var(--ink-muted)]"
                  >
                    C
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border)] pt-5">
            <a
              href={profile.resumeUrl}
              download
              className="monograph-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)]"
            >
              <span>Download Resume</span>
              <span aria-hidden="true" className="text-[var(--accent)]">
                ↓
              </span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="monograph-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)]"
            >
              <span>GitHub</span>
              <span aria-hidden="true" className="text-[var(--accent)]">
                ↗
              </span>
            </a>
          </div>
        </div>

        {/* Right Links & Footer Meta */}
        <div className="lg:col-span-3 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
              Links
            </p>
            <ul className="space-y-2">
              {profile.socialLinks.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <li
                    key={link.label}
                    className="flex items-baseline justify-between gap-2 border-b border-[var(--border)]/70 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      {link.label}
                    </span>
                    <a
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="monograph-link truncate font-mono text-[11px] text-[var(--ink)]"
                    >
                      {link.handle}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-1.5 font-mono text-[10px] text-[var(--ink-muted)]">
            <p className="tabular-nums">
              © 2026 {siteMeta.copyright} · {profile.location}
            </p>
            <button
              type="button"
              onClick={toggleShortcuts}
              className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              <span className="tracking-[0.06em]">
                Shortcuts: J/K · B · X · C · ?
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
