/* eslint-disable @next/next/no-img-element */
import { ArrowDownRight, ArrowDownToLine, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { OpticalLoupe } from "@/components/proofs/OpticalLoupe";
import { PROOF_RAIL, SITE_LINKS, SITE_META } from "@/content/chapters";
import { getFact } from "@/content/facts";
import { MEDIA_DIMS } from "@/content/plateCoords";

export function HeroSpread() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative z-10 overflow-x-clip bg-[var(--paper)] pt-[4.25rem] sm:pt-[4.5rem]"
    >
      {/* Single clean 12px mono top meta strip (zero eyebrow inflation) */}
      <div className="border-b border-[var(--ink)] bg-[var(--paper-deep)]">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 font-mono-label uppercase tracking-[0.06em] text-[var(--ink)] sm:py-2.5 sm:tracking-[0.08em]">
          <p className="m-0 leading-snug">
            <span className="sm:hidden">
              {SITE_META.volume} · {SITE_META.degree} · BLR/HYD/GGN/PNQ/Remote
            </span>
            <span className="hidden sm:inline">{SITE_META.metaStrip}</span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 sm:flex">
            <a
              href={SITE_LINKS.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[var(--redline)] underline-offset-4 hover:underline"
            >
              <span>Résumé PDF</span>
              <ArrowDownToLine size={12} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${SITE_LINKS.email}`}
              className="text-[var(--graphite)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      {/* Tankōbon Cover Spread — 100% SSR instant LCP (zero hidden text, zero loader) */}
      <div className="editorial-container py-5 sm:py-10 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6">
          {/* Child 1: Monumental Variable-Width Name + Redline Pass + Thesis + Actions */}
          <div className="lg:col-span-8 lg:col-start-1 lg:row-start-1">
            <h1 id="hero-heading" className="m-0 text-[var(--ink)]">
              <span className="font-compressed block text-[clamp(2.6rem,10.2vw,8.8rem)] font-extrabold uppercase leading-[0.83] tracking-[-0.03em]">
                {SITE_META.firstName}
              </span>

              <span className="my-1.5 flex items-center gap-4 sm:my-3">
                <span className="font-narrator text-[clamp(1.25rem,2.6vw,2.25rem)] leading-none text-[var(--redline)]">
                  {SITE_META.subtitle}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-[var(--rule-strong)] sm:block"
                />
              </span>

              <span className="font-expanded block text-[clamp(3.1rem,12vw,10.5rem)] font-black uppercase leading-[0.81] tracking-[-0.035em]">
                {SITE_META.lastName}
              </span>
            </h1>

            {/* The Redline Pass — single 2px crimson baseline stroke drawing left -> right */}
            <div className="relative mt-3 sm:mt-5">
              <div
                aria-hidden="true"
                className="redline-stroke-draw h-[2px] w-full bg-[var(--redline-stroke)]"
              />
              <span
                aria-hidden="true"
                data-red-thread-start
                className="pointer-events-none absolute right-0 top-[1px] h-1 w-1"
              />
            </div>

            {/* Thesis + Primary Recruiter Actions */}
            <div className="mt-4 flex flex-col justify-between gap-3 sm:mt-7 sm:flex-row sm:items-end sm:gap-5">
              <p className="m-0 max-w-[36rem] text-[0.98rem] leading-[1.5] text-[var(--ink)] sm:text-[1.18rem] sm:leading-[1.55]">
                {SITE_META.thesis}
              </p>

              <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 font-mono-label uppercase tracking-[0.08em] sm:gap-x-6">
                <a
                  href="#contents"
                  className="editorial-link font-medium text-[var(--ink)]"
                >
                  <span>Five Chapters</span>
                  <ArrowDownRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-medium text-[var(--redline)]"
                >
                  <span>Résumé PDF</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[var(--graphite)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Child 2: Manhwa Character-Intro Portrait Panel (above 844px fold on mobile, right 4 cols on desktop) */}
          <div className="mx-auto w-full max-w-[16.5rem] sm:max-w-[22rem] lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none">
            <div className="relative pt-1">
              {/* Outer 45-degree halftone shadow offset behind the manga panel */}
              <div className="panel-tone-shadow relative bg-[var(--paper)]">
                {/* OpticalLoupe reveals unaltered true-color /portrait.jpg at 2x magnification */}
                <OpticalLoupe
                  src={MEDIA_DIMS.portraitScreentone.src}
                  rawSrc={MEDIA_DIMS.portrait.src}
                  alt="Editorial halftone portrait of Venkateswara Sahu — inspect with optical loupe to reveal raw studio photograph"
                  width={MEDIA_DIMS.portraitScreentone.width}
                  height={MEDIA_DIMS.portraitScreentone.height}
                  priority
                  imgClassName="object-cover object-top"
                >
                  {/* Internal top panel border line crossing BEHIND the crown of his hair */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[24%] z-10 border-t-[2.5px] border-[var(--ink)]"
                  />
                  {/* Non-photo blue drafting ticks inside upper headroom */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[24%] nonphoto-grid opacity-55"
                  />
                  {/* Monochrome-matched crown-of-hair cutout breaking cleanly OVER the 2.5px ink border */}
                  <img
                    src={MEDIA_DIMS.portraitCutout.src}
                    alt=""
                    aria-hidden="true"
                    width={MEDIA_DIMS.portraitCutout.width}
                    height={MEDIA_DIMS.portraitCutout.height}
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-cover object-top grayscale contrast-[1.35] brightness-[0.88]"
                    style={{ clipPath: "inset(0 0 75.5% 0)" }}
                  />
                  {/* Fight-card plate tag in top-left headroom (hidden < sm to prevent overlap with Loupe badge) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 z-10 hidden border border-[var(--ink)] bg-[var(--paper)] px-2 py-0.5 font-mono-label uppercase tracking-[0.1em] text-[var(--ink)] sm:inline-block"
                  >
                    00 · Author
                  </span>
                </OpticalLoupe>
              </div>

              {/* Manhwa Character-Intro Caption Box */}
              <div className="manga-panel border-t-0 bg-[var(--paper-tint)] px-3.5 py-2.5 sm:px-4 sm:py-3">
                <p className="font-mono-label m-0 font-medium uppercase tracking-[0.06em] text-[var(--ink)]">
                  {SITE_META.portraitCaption}
                </p>
                <p className="font-mono-label mt-1 text-[var(--graphite)]">
                  Ex-GenAI Intern · TransOrg Analytics (Pickl.AI) × LPU · Author
                  of vigil-drift
                </p>
              </div>
            </div>
          </div>

          {/* Child 3: Proof Rail — unboxed ink-ruled recruiter proof bar with crimson accents */}
          <nav
            aria-label="Verified flagship proofs"
            className="border-t-2 border-[var(--ink)] pt-4 lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:mt-2"
          >
            <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-3 p-0 sm:grid-cols-2 xl:grid-cols-3">
              {PROOF_RAIL.map((item, idx) => {
                const fact = getFact(item.factId);
                return (
                  <li
                    key={item.id}
                    className="border-b border-[var(--rule)] pb-3"
                  >
                    <Link
                      href={item.href}
                      className="group block focus-visible:outline-2"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono-label font-medium text-[var(--ink)] underline decoration-[var(--redline-stroke)] decoration-[1.5px] underline-offset-4 transition-colors group-hover:text-[var(--redline)]">
                          {item.label}
                        </span>
                        <span className="font-mono-label shrink-0 text-[var(--redline)]">
                          [{String(idx + 1).padStart(2, "0")}]
                        </span>
                      </div>
                      <p className="font-mono-label mt-1.5 text-[var(--graphite)]">
                        {item.detail}
                      </p>
                      <span className="sr-only">
                        {fact.test} ({fact.date})
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
