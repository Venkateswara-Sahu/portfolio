"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { OpticalLoupe } from "@/components/proofs/OpticalLoupe";
import { CHAPTERS, type Chapter } from "@/content/chapters";
import { getFact } from "@/content/facts";

function ImpactPanelStamp({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [stamped, setStamped] = useState(false);
  const headlineFact = getFact(chapter.headlineFactId);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStamped(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="impact-panel p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--sumi-rule)] pb-3 font-mono-label uppercase tracking-[0.12em]">
        <span className="text-[var(--crimson-soft)]">
          Impact · Silent Failure Caught
        </span>
        <span className="text-[var(--sumi-faint)]">
          {headlineFact.date}
        </span>
      </div>

      {/* Stamped final figure — NEVER counts up; 1-frame offset-print crimson ghost */}
      <p
        data-stamped={stamped ? "true" : "false"}
        className="stamped-figure mt-5 text-[clamp(2.6rem,5.2vw,4.6rem)] text-[var(--sumi-ink)]"
      >
        {chapter.impactHeadline}
      </p>

      <p className="mt-4 text-[0.98rem] leading-[1.62] text-[var(--sumi-soft)]">
        {chapter.impactDetail}
      </p>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-t border-[var(--sumi-rule)] pt-3 font-mono-label text-[var(--sumi-faint)]">
        <span>{headlineFact.n}</span>
        <a
          href={headlineFact.source}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-[var(--sumi-ink)] underline decoration-[var(--crimson-soft)] underline-offset-4 hover:text-[var(--crimson-soft)]"
        >
          <span>Source</span>
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function ChapterSpread() {
  return (
    <section
      id="chapters"
      aria-label="Five flagship engineering chapters"
      className="relative py-8 sm:py-12"
    >
      <div className="editorial-container">
        {CHAPTERS.map((chapter, index) => {
          const isEven = index % 2 === 1;
          const isFinalClimax = chapter.slug === "ctr-predictor";

          return (
            <article
              key={chapter.slug}
              aria-labelledby={`chapter-heading-${chapter.slug}`}
              className="relative"
            >
              {/* Slow-burn manga gutter beat — dread gutter before the catch / finale */}
              <div
                aria-hidden="true"
                className={
                  index === 0
                    ? "gutter-pause"
                    : isFinalClimax
                      ? "gutter-dread"
                      : "gutter-pause"
                }
              />

              {/* Top Chapter Rule & Giant Hollow Outline Numeral (zero title overlap; anchor lands cleanly past gutter) */}
              <div
                id={`chapter-${chapter.slug}`}
                className="relative scroll-mt-24 border-t-2 border-[var(--ink)] pt-6 sm:pt-8"
              >
                <span
                  aria-hidden="true"
                  className="chapter-outline-num pointer-events-none absolute top-5 right-0 hidden text-[clamp(4.5rem,9.5vw,8.5rem)] sm:block"
                >
                  {chapter.number}
                </span>

                <div className="relative z-10 flex flex-wrap items-center gap-3 pr-4 font-mono-label uppercase tracking-[0.12em] sm:pr-36">
                  <span className="border-2 border-[var(--redline-stroke)] bg-[var(--paper)] px-2 py-0.5 font-medium text-[var(--redline)]">
                    {chapter.code}
                  </span>
                  <span className="text-[var(--ink)]">
                    {chapter.discipline}
                  </span>
                  <span aria-hidden="true" className="text-[var(--graphite)]">
                    ·
                  </span>
                  <span className="text-[var(--graphite)]">
                    {chapter.period}
                  </span>
                </div>

                {/* Chapter Title + Antagonist Fight Card */}
                <div className="relative z-10 mt-3.5 pr-4 sm:mt-4 sm:pr-36">
                  <h2
                    id={`chapter-heading-${chapter.slug}`}
                    className="font-compressed text-[clamp(2.8rem,6.8vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.025em] text-[var(--ink)]"
                  >
                    <Link
                      href={`/work/${chapter.slug}`}
                      className="transition-colors hover:text-[var(--redline)]"
                    >
                      {chapter.title}
                    </Link>
                  </h2>
                  <p className="font-narrator mt-2 text-[clamp(1.45rem,2.7vw,2.3rem)] leading-[1.15] text-[var(--redline)]">
                    vs. {chapter.antagonist}
                  </p>
                </div>

                {/* Asymmetric 12-Col Tankōbon Spread (alternating rhythm; webtoon strip on mobile) */}
                <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Editorial + Impact + Spec Plate Column */}
                  <div
                    className={`relative z-10 space-y-6 lg:col-span-6 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    {/* Manga Narration Box */}
                    <div className="narration-box">
                      <p className="font-narrator m-0 text-[1.24rem] leading-[1.48] text-[var(--ink)] sm:text-[1.35rem]">
                        {chapter.narration}
                      </p>
                    </div>

                    {/* Earned Sumi Ink Impact Panel */}
                    <ImpactPanelStamp chapter={chapter} />

                    {/* Hardware Spec Plate (IEM / Flagship Tolerance Table) */}
                    <div className="spec-plate px-4 py-3.5 sm:px-5">
                      <p className="font-mono-label m-0 border-b border-[var(--rule-strong)] pb-2 uppercase tracking-[0.12em] text-[var(--redline)]">
                        Spec Plate · {chapter.code}
                      </p>
                      <dl className="m-0 divide-y divide-[var(--rule)] font-mono-label">
                        <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12 sm:gap-3">
                          <dt className="uppercase tracking-[0.08em] text-[var(--graphite)] sm:col-span-4">
                            Stack
                          </dt>
                          <dd className="m-0 text-[var(--ink)] sm:col-span-8">
                            {chapter.specPlate.stack.join(" · ")}
                          </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12 sm:gap-3">
                          <dt className="uppercase tracking-[0.08em] text-[var(--graphite)] sm:col-span-4">
                            Throughput
                          </dt>
                          <dd className="m-0 text-[var(--ink)] sm:col-span-8">
                            {chapter.specPlate.throughput}
                          </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12 sm:gap-3">
                          <dt className="uppercase tracking-[0.08em] text-[var(--graphite)] sm:col-span-4">
                            Tolerance
                          </dt>
                          <dd className="m-0 text-[var(--ink)] sm:col-span-8">
                            {chapter.specPlate.tolerance}
                          </dd>
                        </div>
                        <div className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-12 sm:gap-3">
                          <dt className="uppercase tracking-[0.08em] text-[var(--redline)] sm:col-span-4">
                            Known Limits
                          </dt>
                          <dd className="m-0 text-[var(--graphite)] sm:col-span-8">
                            {chapter.specPlate.knownLimits}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  {/* Hardware Plate Column — Red Thread Target + Optical Loupe + Chapter CTA */}
                  <div
                    className={`relative z-10 lg:col-span-6 ${
                      isEven ? "lg:order-1 lg:pt-8" : "lg:order-2 lg:pt-4"
                    }`}
                  >
                    <div
                      data-red-thread-plate={chapter.slug}
                      className="panel-tone-shadow relative bg-[var(--paper)]"
                    >
                      <OpticalLoupe
                        src={chapter.plate}
                        alt={chapter.plateAlt}
                        width={1200}
                        height={896}
                        illustrationBadge
                        badgeText="ILLUSTRATION · not system output"
                      />
                    </div>

                    <div className="relative z-10 -mx-2 mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ink)] bg-[var(--paper)] px-2 py-4">
                      <p className="m-0 max-w-[26rem] text-[0.95rem] leading-[1.55] text-[var(--graphite)]">
                        {chapter.verdict}
                      </p>

                      <Link
                        href={`/work/${chapter.slug}`}
                        className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-2 border-2 border-[var(--ink)] bg-[var(--ink)] px-5 font-mono-label font-medium uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--redline)] hover:bg-[var(--redline)]"
                      >
                        <span>Open tear-down</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        <div
          aria-hidden="true"
          data-red-thread-chapters-end
          className="gutter-pause"
        />
      </div>
    </section>
  );
}
