"use client";

import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";

import { SITE_LINKS, SITE_META } from "@/content/chapters";

export function ColophonFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      window.dispatchEvent(new CustomEvent("monograph:scroll-top"));
    }
    const homeLink = document.querySelector<HTMLAnchorElement>(
      'a[aria-label="Venkateswara Sahu, home"]',
    );
    homeLink?.focus({ preventScroll: true });
  };

  return (
    <footer
      id="contact"
      data-red-thread-end
      className="relative bg-[var(--sumi)] pt-20 pb-12 text-[var(--sumi-ink)] sm:pt-28 sm:pb-16"
    >
      {/* Top 45-degree screentone band marking transition to sumi ink closing spread */}
      <div
        aria-hidden="true"
        className="screentone-dark absolute inset-x-0 top-0 h-3 opacity-70"
      />

      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="vs-badge vs-badge-dark">
                {SITE_META.mark}
              </span>
              <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--crimson-soft)]">
                Closing Spread · {SITE_META.volume}
              </p>
            </div>
            <h2 className="font-compressed mt-5 max-w-[16ch] text-[clamp(2.8rem,7.2vw,6.8rem)] font-black uppercase leading-[0.86] tracking-[-0.025em] text-[var(--sumi-ink)]">
              Bring me something that doesn&apos;t add up.{" "}
              <span className="text-[var(--crimson-soft)]">Σ!</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[1rem] leading-[1.65] text-[var(--sumi-soft)]">
              {SITE_META.availability}.
            </p>
            <p className="font-mono-label mt-3 uppercase tracking-[0.1em] text-[var(--sumi-faint)]">
              {SITE_META.location}
            </p>
          </div>
        </div>

        {/* Monumental Email Strip */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-y border-[var(--sumi-rule-strong)] py-7 sm:mt-16 sm:py-9">
          <a
            href={`mailto:${SITE_LINKS.email}`}
            className="font-display break-all text-[clamp(1.4rem,3.6vw,3.3rem)] font-bold tracking-[-0.03em] text-[var(--sumi-ink)] transition-colors hover:text-[var(--crimson-soft)]"
          >
            {SITE_LINKS.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            aria-live="polite"
            className="font-mono-label inline-flex min-h-[2.75rem] items-center gap-2 border border-[var(--sumi-rule-strong)] px-5 uppercase tracking-[0.12em] text-[var(--sumi-ink)] transition-colors hover:border-[var(--crimson-soft)] hover:text-[var(--crimson-soft)]"
          >
            {copied ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                <span>Copy address</span>
              </>
            )}
          </button>
        </div>

        {/* External Profiles + Back to Top */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <nav
            aria-label="External profiles"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 font-mono-label uppercase tracking-[0.08em] text-[var(--sumi-soft)]"
          >
            <a
              href={SITE_LINKS.resume}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--sumi-ink)]"
            >
              <span>Résumé</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--sumi-ink)]"
            >
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--sumi-ink)]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.huggingFace}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--sumi-ink)]"
            >
              <span>Hugging Face</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={SITE_LINKS.pypi}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--sumi-ink)]"
            >
              <span>PyPI</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="font-mono-label inline-flex min-h-[2.75rem] items-center gap-2 uppercase tracking-[0.12em] text-[var(--sumi-soft)] transition-colors hover:text-[var(--crimson-soft)]"
          >
            <span>Top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>

        {/* End of Vol. 1 Technical Colophon (no IST clock) */}
        <div className="mt-10 border-t border-[var(--sumi-rule)] pt-6 font-mono-label text-[var(--sumi-faint)]">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <p className="max-w-[58rem] leading-[1.6]">
              {SITE_META.colophonNote}
            </p>
            <span className="uppercase tracking-[0.1em]">
              © 2026 {SITE_META.fullName}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
