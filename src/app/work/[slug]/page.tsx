/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ChapterProof } from "@/components/proofs/ChapterProof";
import { HalftoneWipeStage } from "@/components/stage/HalftoneWipeStage";
import {
  CHAPTERS,
  getChapterBySlug,
  getNextChapter,
} from "@/content/chapters";
import { getFact } from "@/content/facts";
import { PLATE_ASSETS } from "@/content/plateCoords";

export function generateStaticParams() {
  return CHAPTERS.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);
  if (!chapter) return {};

  const ogUrl = `/work/${chapter.slug}/opengraph-image`;

  return {
    title: `${chapter.code} ${chapter.title}`,
    description: chapter.verdict,
    openGraph: {
      title: `${chapter.code} ${chapter.title} — vs. ${chapter.antagonist}`,
      description: chapter.verdict,
      images: [
        {
          url: ogUrl,
          width: 1200,
          height: 630,
          alt: `${chapter.code} ${chapter.title} — ${chapter.antagonist}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${chapter.code} ${chapter.title} — vs. ${chapter.antagonist}`,
      description: chapter.verdict,
      images: [ogUrl],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const nextChapter = getNextChapter(chapter.slug);
  const plateAsset = PLATE_ASSETS[chapter.slug];
  const headlineFact = getFact(chapter.headlineFactId);
  const metrics = chapter.metricFactIds.map((id) => getFact(id));

  return (
    <main id="main-content" className="pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="editorial-container">
        {/* Top Monograph Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--ink)] pb-4">
          <Link
            href="/#contents"
            className="editorial-link font-mono-label uppercase tracking-[0.1em] text-[var(--ink)]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Vol. 1</span>
          </Link>

          <p className="font-mono-label m-0 uppercase tracking-[0.1em] text-[var(--graphite)]">
            {chapter.code} · {chapter.discipline} · {chapter.period}
          </p>
        </div>

        {/* 01 · Title Spread */}
        <header className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 font-mono-label uppercase tracking-[0.12em]">
              <span className="border-2 border-[var(--redline-stroke)] bg-[var(--paper)] px-2 py-0.5 font-medium text-[var(--redline)]">
                {chapter.code}
              </span>
              <span className="text-[var(--graphite)]">
                Chapter Tear-Down
              </span>
            </div>

            <h1 className="font-compressed mt-3 text-[clamp(3rem,8.5vw,7.8rem)] font-black uppercase leading-[0.85] tracking-[-0.03em] text-[var(--ink)]">
              {chapter.title}
            </h1>

            <p className="font-narrator mt-2.5 text-[clamp(1.55rem,3vw,2.6rem)] leading-[1.15] text-[var(--redline)]">
              vs. {chapter.antagonist}
            </p>

            <p className="mt-5 max-w-[44rem] text-[1.1rem] leading-[1.6] text-[var(--ink)]">
              {chapter.verdict}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono-label uppercase tracking-[0.08em] text-[var(--ink)] lg:col-span-4 lg:justify-end">
            {chapter.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                className="editorial-link font-medium"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </header>

        {/* Hardware Spec Plate immediately scannable */}
        <section
          aria-label="System specification plate"
          className="spec-plate mt-8 px-5 py-4 sm:px-6"
        >
          <dl className="m-0 grid grid-cols-1 gap-4 font-mono-label md:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="uppercase tracking-[0.1em] text-[var(--graphite)]">
                Stack
              </dt>
              <dd className="m-0 mt-1 text-[var(--ink)]">
                {chapter.specPlate.stack.join(" · ")}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-[var(--graphite)]">
                Throughput
              </dt>
              <dd className="m-0 mt-1 text-[var(--ink)]">
                {chapter.specPlate.throughput}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-[var(--graphite)]">
                Tolerance
              </dt>
              <dd className="m-0 mt-1 text-[var(--ink)]">
                {chapter.specPlate.tolerance}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.1em] text-[var(--redline)]">
                Known Limits
              </dt>
              <dd className="m-0 mt-1 text-[var(--graphite)]">
                {chapter.specPlate.knownLimits}
              </dd>
            </div>
          </dl>
        </section>

        {/* 02 · Verified Metrics Strip immediately under Spec Plate */}
        <section
          aria-label="Verified evaluation metrics"
          className="mt-10 grid grid-cols-1 divide-y divide-[var(--ink)] border-y-2 border-[var(--ink)] md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {metrics.map((metric) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between py-6 md:px-6 md:first:pl-0 md:last:pr-0"
            >
              <div>
                <p className="font-mono-label m-0 uppercase tracking-[0.1em] text-[var(--redline)]">
                  {metric.label}
                </p>
                <p className="stamped-figure mt-3 text-[clamp(2.2rem,3.6vw,3.3rem)] text-[var(--ink)]">
                  {metric.value}
                </p>
                <p className="mt-3 text-[0.94rem] leading-[1.6] text-[var(--graphite)]">
                  {metric.test}
                </p>
                <p className="font-mono-label mt-2 text-[var(--graphite)]">
                  n: {metric.n}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--rule)] pt-3 font-mono-label">
                <a
                  href={metric.source}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link uppercase tracking-[0.08em] text-[var(--ink)]"
                >
                  <span>Source ({metric.date})</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </section>

        {/* 03 · Literal Tear-Down Stage (constrained height so it fits inside a desktop viewport) */}
        <div className="mx-auto max-w-[52rem]">
          <HalftoneWipeStage
            assembledSrc={plateAsset?.assembled ?? chapter.plate}
            explodedSrc={plateAsset?.exploded ?? chapter.explodedPlate}
            assembledAlt={chapter.plateAlt}
            explodedAlt={chapter.explodedAlt}
            width={plateAsset?.width ?? 1200}
            height={plateAsset?.height ?? 896}
            chapterCode={chapter.code}
            title={chapter.title}
          />
        </div>

        {/* 04 · Setup -> The Dread -> The Catch (Impact Panel) */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <div className="narration-box">
              <p className="font-narrator m-0 text-[1.35rem] leading-[1.45] text-[var(--ink)]">
                {chapter.narration}
              </p>
            </div>

            <section className="border-t-2 border-[var(--ink)] pt-5">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
                Panel 01 · The Dread (What Silently Breaks)
              </p>
              <p className="mt-3 text-[1.04rem] leading-[1.72] text-[var(--ink)]">
                {chapter.problem}
              </p>
            </section>

            {/* Earned Sumi Ink Impact Panel */}
            <section
              aria-label="The catch"
              className="impact-panel p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--sumi-rule)] pb-3 font-mono-label uppercase tracking-[0.12em]">
                <span className="text-[var(--crimson-soft)]">
                  Impact · The Catch
                </span>
                <span className="text-[var(--sumi-faint)]">
                  {headlineFact.date}
                </span>
              </div>
              <p className="stamped-figure mt-4 text-[clamp(2.8rem,5.5vw,4.8rem)] text-[var(--sumi-ink)]">
                {chapter.impactHeadline}
              </p>
              <p className="mt-3 text-[1rem] leading-[1.65] text-[var(--sumi-soft)]">
                {chapter.impactDetail}
              </p>
              <p className="font-mono-label mt-4 border-t border-[var(--sumi-rule)] pt-3 text-[var(--sumi-faint)]">
                Scope: {headlineFact.limit}
              </p>
            </section>

            {chapter.erratum ? (
              <aside
                aria-label="Published erratum"
                className="border-l-4 border-[var(--redline-stroke)] bg-[var(--paper-deep)] px-5 py-4"
              >
                <p className="font-mono-label m-0 uppercase tracking-[0.12em] text-[var(--redline)]">
                  Erratum · Verified Reconciliation
                </p>
                <p className="mt-2 text-[0.94rem] leading-[1.65] text-[var(--ink)]">
                  {chapter.erratum}
                </p>
              </aside>
            ) : null}

            {/* The Build */}
            <section className="border-t-2 border-[var(--ink)] pt-5">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
                Panel 02 · Engineering Contribution
              </p>
              <p className="mt-3 text-[1.04rem] leading-[1.72] text-[var(--ink)]">
                {chapter.contribution}
              </p>
            </section>

            <section className="border-t-2 border-[var(--ink)] pt-5">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
                Panel 03 · System Architecture
              </p>
              <ol className="m-0 mt-4 list-none divide-y divide-[var(--rule)] border-t border-[var(--ink)] p-0">
                {chapter.architecture.map((step, i) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 py-4 text-[0.98rem] leading-[1.65] text-[var(--ink)]"
                  >
                    <span className="font-mono-label font-medium text-[var(--redline)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right Rail: Evaluation Protocol, Author's Note: Limits, Reproduce */}
          <aside className="min-w-0 space-y-8 lg:col-span-5 lg:border-l-2 lg:border-[var(--ink)] lg:pl-8">
            <section className="border-t-2 border-[var(--ink)] pt-5 lg:border-t-0 lg:pt-0">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--ink)]">
                Evaluation Protocol
              </p>
              <p className="mt-3 text-[0.96rem] leading-[1.68] text-[var(--graphite)]">
                {chapter.evaluationSummary}
              </p>
            </section>

            <section className="manga-panel bg-[var(--paper-tint)] p-6">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
                Author&apos;s Note · Honest Limits
              </p>
              <p className="mt-3 text-[0.96rem] leading-[1.68] text-[var(--ink)]">
                {chapter.limitations}
              </p>
            </section>

            <section className="min-w-0 border-t-2 border-[var(--ink)] pt-5">
              <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--ink)]">
                Reproduce · {chapter.reproduce.title}
              </p>
              <pre className="mt-3 max-w-full overflow-x-auto border-2 border-[var(--ink)] bg-[var(--sumi)] p-4 font-mono-label leading-[1.7] text-[var(--sumi-ink)]">
                <code>{chapter.reproduce.commands.join("\n")}</code>
              </pre>
              <p className="font-mono-label mt-3 break-words [overflow-wrap:anywhere] leading-[1.6] text-[var(--graphite)]">
                {chapter.reproduce.note}
              </p>
            </section>
          </aside>
        </div>

        {/* 05 · Surgical Interactive Proof (All 5 Chapters Covered) */}
        <div className="mt-16 border-t-2 border-[var(--ink)] pt-12">
          <ChapterProof slug={chapter.slug} />
        </div>

        {/* 06 · Cliffhanger Panel — Half-Spread Teaser to Next Chapter */}
        <section
          aria-label="Next chapter cliffhanger"
          className="mt-20 border-t-2 border-[var(--ink)] pt-10"
        >
          <div className="manga-panel panel-tone-shadow grid grid-cols-1 overflow-hidden bg-[var(--paper-tint)] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
                  Next Chapter · {nextChapter.code}
                </p>
                <h2 className="font-compressed mt-3 text-[clamp(2.4rem,5.5vw,4.8rem)] font-black uppercase leading-[0.86] tracking-[-0.025em] text-[var(--ink)]">
                  {nextChapter.title}
                </h2>
                <p className="font-narrator mt-2 text-[clamp(1.35rem,2.4vw,2rem)] text-[var(--redline)]">
                  vs. {nextChapter.antagonist}
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href={`/work/${nextChapter.slug}`}
                  className="inline-flex min-h-[2.75rem] items-center gap-2 border-2 border-[var(--ink)] bg-[var(--ink)] px-5 font-mono-label font-medium uppercase tracking-[0.1em] text-[var(--paper)] transition-colors hover:border-[var(--redline)] hover:bg-[var(--redline)]"
                >
                  <span>Open {nextChapter.code}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative border-t-2 border-[var(--ink)] bg-[var(--paper)] lg:col-span-5 lg:border-t-0 lg:border-l-2">
              <img
                src={nextChapter.plate}
                alt={nextChapter.plateAlt}
                width={1200}
                height={896}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
