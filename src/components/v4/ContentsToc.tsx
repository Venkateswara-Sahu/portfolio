import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { CHAPTERS } from "@/content/chapters";
import { getFact } from "@/content/facts";

export function ContentsToc() {
  return (
    <section
      id="contents"
      aria-labelledby="contents-heading"
      className="relative z-10 scroll-mt-20 border-y-2 border-[var(--ink)] bg-[var(--paper-tint)] py-10 sm:py-14"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3">
            <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--redline)]">
              01 · Contents
            </p>
            <h2
              id="contents-heading"
              className="font-compressed mt-2 text-[clamp(2rem,3.6vw,3rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[var(--ink)]"
            >
              Five Fights
            </h2>
            <p className="font-mono-label mt-3 uppercase tracking-[0.08em] text-[var(--graphite)]">
              ~2-min read · 10-sec skim
            </p>
          </div>

          <ol className="divide-y divide-[var(--rule)] border-t border-[var(--ink)] lg:col-span-9 lg:border-t-0">
            {CHAPTERS.map((chapter) => {
              const headlineFact = getFact(chapter.headlineFactId);
              return (
                <li
                  key={chapter.slug}
                  className="group flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3.5 sm:flex-nowrap sm:items-baseline"
                >
                  <span className="font-mono-label w-14 shrink-0 font-medium uppercase tracking-[0.1em] text-[var(--redline)]">
                    {chapter.code}
                  </span>

                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <a
                      href={`#chapter-${chapter.slug}`}
                      className="font-display text-[1.15rem] font-bold tracking-[-0.015em] text-[var(--ink)] transition-colors hover:text-[var(--redline)] sm:text-[1.28rem]"
                    >
                      {chapter.title}
                    </a>
                    <span className="font-narrator text-[1.1rem] text-[var(--graphite)] sm:text-[1.2rem]">
                      vs. {chapter.antagonist}
                    </span>
                  </div>

                  <span aria-hidden="true" className="toc-leader hidden sm:block" />

                  <div className="ml-auto flex shrink-0 items-center gap-4">
                    <span className="font-mono-label font-medium text-[var(--ink)]">
                      {headlineFact.value}
                    </span>
                    <a
                      href={`#chapter-${chapter.slug}`}
                      aria-label={`Jump to ${chapter.title} preview`}
                      className="inline-flex min-h-[2.75rem] items-center gap-1 font-mono-label uppercase tracking-[0.08em] text-[var(--graphite)] transition-colors hover:text-[var(--ink)]"
                    >
                      <span className="hidden md:inline">Spread</span>
                      <ArrowDownRight size={14} aria-hidden="true" />
                    </a>
                    <Link
                      href={`/work/${chapter.slug}`}
                      aria-label={`Read ${chapter.title} full chapter`}
                      className="inline-flex min-h-[2.75rem] items-center gap-1 font-mono-label uppercase tracking-[0.08em] text-[var(--redline)] transition-colors hover:text-[var(--ink)]"
                    >
                      <span>Chapter</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
