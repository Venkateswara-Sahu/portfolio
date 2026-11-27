"use client";

import { useState } from "react";
import { FACTS } from "@/content/facts";

type SplitId = "train" | "val" | "test";

interface SplitSpec {
  id: SplitId;
  label: string;
  rows: number;
  rowsFormatted: string;
  sharePct: number;
  window: string;
  role: string;
}

const SPLITS: SplitSpec[] = [
  {
    id: "train",
    label: "Train",
    rows: 599971,
    rowsFormatted: "599,971",
    sharePct: 60.0,
    window: "[0, 600,000)",
    role: "Exclusive fit boundary for medians, category frequencies, BLAKE2b hash buckets, and 5-fold out-of-fold target encoding (excluding each row's own fold).",
  },
  {
    id: "val",
    label: "Validation",
    rows: 149994,
    rowsFormatted: "149,994",
    sharePct: 15.0,
    window: "[1,000,000, 1,150,000)",
    role: "Model and threshold selection only: chose LightGBM-63 at threshold 0.28 without touching held-out test rows.",
  },
  {
    id: "test",
    label: "Held-Out Test",
    rows: 249987,
    rowsFormatted: "249,987",
    sharePct: 25.0,
    window: "[10,000,001, 10,250,001)",
    role: "Protected single-shot evaluation beyond the historical 10M prefix after exact cross-split raw-feature deduplication. Zero test-driven retuning.",
  },
];

export function LeakDiff() {
  const [selectedSplit, setSelectedSplit] = useState<SplitId>("test");
  const activeSplit =
    SPLITS.find((s) => s.id === selectedSplit) ?? SPLITS[2];

  return (
    <section
      aria-label="CTR Predictor v1 leakage audit and rebuilt v2 evidence"
      className="space-y-6"
    >
      {/* Part 1: Struck-through v1 vs Rebuilt Batch-Independent v2 Diff */}
      <div className="grid grid-cols-1 border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] lg:grid-cols-2">
        {/* Left: Discarded v1 */}
        <div className="border-b border-[var(--ink,#0E0E0D)] bg-[rgba(184,48,31,0.05)] p-4 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between gap-2 font-mono text-[12px]">
            <span className="font-semibold uppercase tracking-[0.08em] text-[var(--redline,#B8301F)]">
              − DISCARDED · v1 PIPELINE
            </span>
            <span className="border border-[var(--redline,#B8301F)] px-1.5 py-0.5 text-[var(--redline,#B8301F)]">
              VOIDED
            </span>
          </div>

          <h3 className="mt-2 font-mono text-[14px] font-semibold text-[var(--redline,#B8301F)] line-through decoration-2">
            v1 pipeline — pre-split leakage · discarded
          </h3>

          <ul className="mt-3 space-y-2 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
            <li className="line-through decoration-[var(--redline,#B8301F)]">
              − Target encoding fitted before train/test split (leaked labels)
            </li>
            <li className="line-through decoration-[var(--redline,#B8301F)]">
              − Batch-dependent serving normalization (drifts by request size)
            </li>
            <li className="line-through decoration-[var(--redline,#B8301F)]">
              − Conflicting README vs. dashboard split labels — permanently retired
            </li>
          </ul>
        </div>

        {/* Right: Rebuilt v2 */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2 font-mono text-[12px]">
            <span className="font-semibold uppercase tracking-[0.08em] text-[var(--ink,#0E0E0D)]">
              + REBUILT · v2 BATCH-INDEPENDENT PIPELINE
            </span>
            <span className="border border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] px-1.5 py-0.5 text-[var(--paper,#F3EFE6)]">
              VERIFIED
            </span>
          </div>

          <h3 className="mt-2 font-mono text-[14px] font-semibold text-[var(--ink,#0E0E0D)]">
            123 fixed features from 39 raw Criteo fields
          </h3>

          <ul className="mt-3 space-y-2 font-mono text-[12px] leading-relaxed text-[var(--ink,#0E0E0D)]">
            <li>+ Training-only medians &amp; category frequencies on [0, 600k)</li>
            <li>+ Deterministic BLAKE2b hash buckets + 5-fold OOF target encoding</li>
            <li>+ Exact raw-feature deduplication within &amp; across splits</li>
            <li>+ Single protected evaluation of LightGBM-63 (threshold 0.28)</li>
          </ul>
        </div>
      </div>

      {/* Part 2: Exact Cross-Split Deduplicated Proportional Bar */}
      <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
            EXACT CROSS-SPLIT DEDUPLICATED WINDOWS · TOTAL 999,952 RETAINED ROWS
          </p>
          <span className="font-mono text-[12px] tabular-nums text-[var(--ink,#0E0E0D)]">
            {FACTS.ctr_splits.value}
          </span>
        </div>

        {/* Proportional Interactive Bar */}
        <div
          role="group"
          aria-label="Inspect exact cross-split deduplicated row counts"
          className="mt-3 flex h-11 w-full border-[1.5px] border-[var(--ink,#0E0E0D)]"
        >
          {SPLITS.map((split, idx) => {
            const isSelected = split.id === selectedSplit;
            const bgClass =
              split.id === "test"
                ? isSelected
                  ? "bg-[var(--redline,#B8301F)] text-[var(--paper,#F3EFE6)]"
                  : "bg-[rgba(184,48,31,0.16)] text-[var(--ink,#0E0E0D)] hover:bg-[rgba(184,48,31,0.26)]"
                : split.id === "train"
                  ? isSelected
                    ? "bg-[var(--ink,#0E0E0D)] text-[var(--paper,#F3EFE6)]"
                    : "bg-[var(--paper-deep,#EAE4D7)] text-[var(--ink,#0E0E0D)] hover:bg-[rgba(14,14,13,0.12)]"
                  : isSelected
                    ? "bg-[var(--graphite,#57534B)] text-[var(--paper,#F3EFE6)]"
                    : "bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]";

            return (
              <button
                key={split.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSplit(split.id)}
                style={{ width: `${split.sharePct}%` }}
                className={`flex items-center justify-center px-2 font-mono text-[12px] tabular-nums transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                  idx > 0 ? "border-l border-[var(--ink,#0E0E0D)]" : ""
                } ${bgClass}`}
              >
                <span className="truncate font-semibold">
                  {split.label} · {split.rowsFormatted}
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="mt-3 border-t border-[rgba(14,14,13,0.18)] pt-3 font-mono text-[12px]"
        >
          <span className="font-semibold text-[var(--ink,#0E0E0D)]">
            {activeSplit.label.toUpperCase()} {activeSplit.window} (
            {activeSplit.rowsFormatted} rows):{" "}
          </span>
          <span className="text-[var(--graphite,#57534B)]">
            {activeSplit.role}
          </span>
        </div>
      </div>

      {/* Part 3: Hardware Tolerance Spec Readout */}
      <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] p-4 text-[var(--paper,#F3EFE6)]">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--paper-deep,#EAE4D7)] opacity-80">
          PROTECTED HELD-OUT TOLERANCE SPEC · LIGHTGBM-63 · n = 249,987
        </p>

        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
          <div className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
            AUC {FACTS.ctr_auc.value}{" "}
            <span className="text-base font-normal text-[#EAE4D7]">
              · +0.0019 / −0.0018 (95% CI: 0.7587–0.7624)
            </span>
          </div>
          <a
            href={FACTS.ctr_auc.source}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[var(--paper,#F3EFE6)] px-3 py-1 font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--paper,#F3EFE6)] hover:bg-[var(--paper,#F3EFE6)] hover:text-[var(--ink,#0E0E0D)]"
          >
            evidence/benchmark.json ↗
          </a>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[rgba(243,239,230,0.2)] pt-3 font-mono text-[12px] sm:grid-cols-4">
          <div>
            <dt className="opacity-70">LOG LOSS</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums">
              {FACTS.ctr_logloss.value}
            </dd>
          </div>
          <div>
            <dt className="opacity-70">BRIER SCORE</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums">
              {FACTS.ctr_brier.value}
            </dd>
          </div>
          <div>
            <dt className="opacity-70">AVG PRECISION</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums">0.5516</dd>
          </div>
          <div>
            <dt className="opacity-70">WARM 1-ROW LATENCY</dt>
            <dd className="mt-0.5 text-sm font-semibold tabular-nums">
              {FACTS.ctr_latency.value}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
