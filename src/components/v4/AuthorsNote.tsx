/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight } from "lucide-react";

import {
  AUTHORS_NOTE,
  CHRONOLOGY,
  DISCIPLINES,
  SITE_LINKS,
  SITE_META,
} from "@/content/chapters";

export function AuthorsNote() {
  return (
    <section
      id="specs"
      aria-labelledby="specs-heading"
      className="relative z-10 border-t-2 border-[var(--ink)] bg-[var(--paper)] py-20 sm:py-28"
    >
      <div className="editorial-container">
        {/* Part 1: Engineering Spec Index (Unboxed Ink-Ruled Ledger) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--redline)]">
              06 · Specifications
            </p>
            <h2
              id="specs-heading"
              className="font-compressed mt-2 text-[clamp(2.4rem,4.5vw,4rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[var(--ink)]"
            >
              Systems &amp; Tolerances
            </h2>
            <p className="mt-4 max-w-[22rem] text-[0.98rem] leading-[1.6] text-[var(--graphite)]">
              Every capability below is anchored to a shipped repository, test
              suite, or published package in this volume.
            </p>
          </div>

          <div className="divide-y divide-[var(--ink)] border-y-2 border-[var(--ink)] lg:col-span-8">
            {DISCIPLINES.map((discipline) => (
              <div
                key={discipline.number}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-4">
                  <span className="font-mono-label text-[var(--redline)]">
                    {discipline.number}
                  </span>
                  <h3 className="font-display mt-1 text-[1.25rem] font-bold tracking-[-0.015em] text-[var(--ink)]">
                    {discipline.title}
                  </h3>
                  <p className="font-mono-label mt-1.5 text-[var(--graphite)]">
                    {discipline.proof}
                  </p>
                </div>

                <ul className="flex flex-wrap content-start gap-x-5 gap-y-1.5 text-[0.95rem] text-[var(--ink)] sm:col-span-8">
                  {discipline.items.map((item, idx) => (
                    <li key={item} className="inline-flex items-center gap-2">
                      {idx > 0 ? (
                        <span
                          aria-hidden="true"
                          className="text-[var(--rule-strong)]"
                        >
                          /
                        </span>
                      ) : null}
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Chronology */}
        <div className="mt-20 border-t-2 border-[var(--ink)] pt-16 sm:mt-24 sm:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--redline)]">
                Chronology
              </p>
              <h2 className="font-compressed mt-2 text-[clamp(2.2rem,4vw,3.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[var(--ink)]">
                Track Record
              </h2>
            </div>

            <ol className="divide-y divide-[var(--rule)] border-t border-[var(--ink)] lg:col-span-8">
              {CHRONOLOGY.map((entry) => (
                <li
                  key={`${entry.period}-${entry.role}`}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-mono-label uppercase tracking-[0.08em] text-[var(--graphite)] sm:col-span-3">
                    {entry.period}
                  </p>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-[1.22rem] font-bold leading-snug tracking-[-0.015em] text-[var(--ink)]">
                      {entry.role}
                    </h3>
                    <p className="font-mono-label mt-0.5 text-[var(--redline)]">
                      {entry.organization}
                    </p>
                    <p className="mt-2.5 max-w-[40rem] text-[0.98rem] leading-[1.65] text-[var(--graphite)]">
                      {entry.detail}
                    </p>
                    {entry.links && entry.links.length > 0 ? (
                      <div className="mt-2 flex flex-wrap gap-6 font-mono-label uppercase tracking-[0.08em] text-[var(--ink)]">
                        {entry.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noreferrer" : undefined}
                            className="editorial-link"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Part 3: Tankōbon Author's Note Afterword */}
        <div id="author" className="mt-20 scroll-mt-24 sm:mt-24">
          <div className="manga-panel panel-tone-shadow grid grid-cols-1 bg-[var(--paper-tint)] lg:grid-cols-12">
            {/* Left Afterword Portrait Block */}
            <div className="flex flex-col justify-between border-b-2 border-[var(--ink)] bg-[var(--paper-deep)] p-6 sm:p-8 lg:col-span-4 lg:border-r-2 lg:border-b-0">
              <div className="flex items-center justify-between font-mono-label uppercase tracking-[0.12em] text-[var(--graphite)]">
                <span>Afterword · 06</span>
                <span className="text-[var(--redline)]">{SITE_META.mark}</span>
              </div>

              <div className="mt-5 overflow-hidden border-2 border-[var(--ink)] bg-[var(--paper)]">
                <img
                  src="/portrait-screentone.png"
                  alt="Editorial halftone portrait of Venkateswara Sahu"
                  width={900}
                  height={1125}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 border-t border-[var(--rule-strong)] pt-3 font-mono-label uppercase tracking-[0.08em] text-[var(--ink)]">
                <p>{SITE_META.fullName}</p>
                <p className="mt-0.5 text-[var(--graphite)]">
                  {SITE_META.degree}
                </p>
              </div>
            </div>

            {/* Right Honest Note + Off the Clock */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <div>
                <p className="font-mono-label uppercase tracking-[0.14em] text-[var(--redline)]">
                  {AUTHORS_NOTE.subhead}
                </p>
                <h2
                  id="author-heading"
                  className="font-compressed mt-2 text-[clamp(2.4rem,4.5vw,3.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[var(--ink)]"
                >
                  {AUTHORS_NOTE.heading}
                </h2>
                <p className="font-narrator mt-4 text-[1.3rem] leading-[1.45] text-[var(--ink)] sm:text-[1.45rem]">
                  &ldquo;If an evaluation looks too flattering, assume the
                  pipeline is lying until you inspect the rows.&rdquo;
                </p>
                <p className="mt-4 max-w-[42rem] text-[1rem] leading-[1.68] text-[var(--graphite)]">
                  {AUTHORS_NOTE.body}
                </p>
              </div>

              <dl className="mt-8 divide-y divide-[var(--rule)] border-t-2 border-[var(--ink)]">
                {AUTHORS_NOTE.tastes.map((item) => (
                  <div
                    key={item.index}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-mono-label uppercase tracking-[0.1em] text-[var(--ink)] sm:col-span-4">
                      <span className="mr-2 text-[var(--redline)]">
                        {item.index}
                      </span>
                      {item.label}
                    </dt>
                    <dd className="m-0 text-[0.94rem] leading-[1.58] text-[var(--graphite)] sm:col-span-8">
                      {item.note}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[var(--rule-strong)] pt-4 font-mono-label uppercase tracking-[0.08em] text-[var(--ink)]">
                <a
                  href={SITE_LINKS.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[var(--redline)]"
                >
                  <span>Download Résumé PDF</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
