"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FACTS } from "@/content/facts";

type NullMode = "raw_pearson" | "naive_hybrid" | "westfall_young";

interface ModeSpec {
  id: NullMode;
  label: string;
  shortRate: string;
  alarms: number;
  summary: string;
}

const COLS = 25;
const ROWS = 20;
const TOTAL_WINDOWS = COLS * ROWS; // 500 genuine-null NSL-KDD windows

const MODES: Record<NullMode, ModeSpec> = {
  raw_pearson: {
    id: "raw_pearson",
    label: "Raw Pearson (Fisher-z)",
    shortRate: FACTS.vigil_nslkdd_raw_pearson.value,
    alarms: 492,
    summary:
      "492 / 500 genuine-null windows raised false alarms (98.4%). Asymptotic normality collapses on heavy-tailed, tied NSL-KDD flows.",
  },
  naive_hybrid: {
    id: "naive_hybrid",
    label: "Naive Hybrid",
    shortRate: FACTS.vigil_nslkdd_naive_hybrid.value,
    alarms: 493,
    summary:
      "493 / 500 genuine-null windows raised false alarms (98.6%). Combining uncalibrated marginal and correlation tests compounds FWER.",
  },
  westfall_young: {
    id: "westfall_young",
    label: "Westfall–Young Calibrated",
    shortRate: FACTS.vigil_nslkdd_fwer.value,
    alarms: 17,
    summary:
      "17 / 500 genuine-null windows fired (3.4% FWER, controlled below nominal 5%; range 3.2%–5.8% across Gaussian, tied, t₃, and CICIDS2017 pools).",
  },
};

/**
 * Deterministic Fisher-Yates permutation so each mode paints an exact,
 * reproducible subset of 500 cells without random flicker.
 */
function buildAlarmMask(alarmCount: number, seed: number): Uint8Array {
  const indices = Array.from({ length: TOTAL_WINDOWS }, (_, i) => i);
  let state = seed >>> 0;
  for (let i = indices.length - 1; i > 0; i -= 1) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  const mask = new Uint8Array(TOTAL_WINDOWS);
  for (let k = 0; k < alarmCount; k += 1) {
    mask[indices[k]] = 1;
  }
  return mask;
}

export function VigilNullGrid() {
  const [mode, setMode] = useState<NullMode>("raw_pearson");
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeSpec = MODES[mode];

  const masks = useMemo(
    () => ({
      raw_pearson: buildAlarmMask(MODES.raw_pearson.alarms, 20261024),
      naive_hybrid: buildAlarmMask(MODES.naive_hybrid.alarms, 20261025),
      westfall_young: buildAlarmMask(MODES.westfall_young.alarms, 20261026),
    }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const logicalW = 700;
    const logicalH = 320;
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Archival paper base
    ctx.fillStyle = "#F3EFE6";
    ctx.fillRect(0, 0, logicalW, logicalH);

    const padX = 16;
    const padY = 16;
    const gap = 3;
    const cellW = (logicalW - padX * 2 - gap * (COLS - 1)) / COLS;
    const cellH = (logicalH - padY * 2 - gap * (ROWS - 1)) / ROWS;
    const mask = masks[mode];

    // Non-photo blue decorative registration grid rules
    ctx.strokeStyle = "#8FB9DB";
    ctx.lineWidth = 0.75;
    for (let c = 5; c < COLS; c += 5) {
      const gx = padX + c * (cellW + gap) - gap / 2;
      ctx.beginPath();
      ctx.moveTo(gx, 6);
      ctx.lineTo(gx, logicalH - 6);
      ctx.stroke();
    }
    for (let r = 5; r < ROWS; r += 5) {
      const gy = padY + r * (cellH + gap) - gap / 2;
      ctx.beginPath();
      ctx.moveTo(6, gy);
      ctx.lineTo(logicalW - 6, gy);
      ctx.stroke();
    }

    // Draw 500 cells (25 × 20)
    for (let row = 0; row < ROWS; row += 1) {
      for (let col = 0; col < COLS; col += 1) {
        const idx = row * COLS + col;
        const x = padX + col * (cellW + gap);
        const y = padY + row * (cellH + gap);
        const alarmed = mask[idx] === 1;

        if (alarmed) {
          ctx.fillStyle = "#B8301F";
          ctx.fillRect(x, y, cellW, cellH);
        } else {
          ctx.fillStyle = "#EAE4D7";
          ctx.fillRect(x, y, cellW, cellH);
          ctx.strokeStyle = "rgba(14, 14, 13, 0.28)";
          ctx.lineWidth = 0.75;
          ctx.strokeRect(x + 0.375, y + 0.375, cellW - 0.75, cellH - 0.75);
        }
      }
    }
  }, [masks, mode]);

  const handleCopyPip = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("pip install vigil-drift");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <section
      aria-label="Vigil statistical calibration and attribution proof"
      className="space-y-6"
    >
      {/* Dataset 1: NSL-KDD Genuine-Null Calibration (500 windows) */}
      <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)]">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-4 py-3">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
              DATASET 01 · NSL-KDD GENUINE-NULL CALIBRATION (500 WINDOWS · 25 × 20 GRID)
            </p>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[var(--ink,#0E0E0D)]">
              Zero injected drift. Every crimson cell is a false alarm.
            </h3>
          </div>
          <div className="font-mono text-[12px] tabular-nums text-[var(--ink,#0E0E0D)]">
            <span className="font-semibold text-[var(--redline,#B8301F)]">
              {activeSpec.alarms} / {TOTAL_WINDOWS}
            </span>{" "}
            ({activeSpec.shortRate})
          </div>
        </div>

        {/* Interactive Mode Switcher */}
        <div
          role="group"
          aria-label="Select NSL-KDD null calibration detector"
          className="grid grid-cols-1 border-b border-[var(--ink,#0E0E0D)] sm:grid-cols-3"
        >
          {(["raw_pearson", "naive_hybrid", "westfall_young"] as NullMode[]).map(
            (id, index) => {
              const spec = MODES[id];
              const isSelected = mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setMode(id)}
                  className={`flex items-center justify-between gap-2 px-4 py-3 text-left font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                    index > 0
                      ? "border-t border-[var(--ink,#0E0E0D)] sm:border-t-0 sm:border-l"
                      : ""
                  } ${
                    isSelected
                      ? "bg-[var(--ink,#0E0E0D)] text-[var(--paper,#F3EFE6)]"
                      : "bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]"
                  }`}
                >
                  <span>{spec.label}</span>
                  <span
                    className={`tabular-nums font-semibold ${
                      isSelected
                        ? "text-[var(--paper,#F3EFE6)]"
                        : id === "westfall_young"
                          ? "text-[var(--ink,#0E0E0D)]"
                          : "text-[var(--redline,#B8301F)]"
                    }`}
                  >
                    {spec.shortRate}
                  </span>
                </button>
              );
            },
          )}
        </div>

        {/* 25 × 20 Canvas2D Grid */}
        <div className="p-4">
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`25 by 20 grid of 500 genuine-null NSL-KDD windows under ${activeSpec.label}: ${activeSpec.alarms} false alarms (${activeSpec.shortRate}) and ${TOTAL_WINDOWS - activeSpec.alarms} calm windows.`}
            className="block h-auto w-full border border-[var(--ink,#0E0E0D)]"
          />

          <div
            aria-live="polite"
            className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(14,14,13,0.18)] pt-3 font-mono text-[12px] text-[var(--graphite,#57534B)]"
          >
            <p className="max-w-3xl leading-relaxed">{activeSpec.summary}</p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 bg-[var(--redline,#B8301F)]"
                />
                False alarm
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 border border-[rgba(14,14,13,0.35)] bg-[var(--paper-deep,#EAE4D7)]"
                />
                Null pass
              </span>
            </div>
          </div>

          {/* Latency spec strip */}
          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[rgba(14,14,13,0.18)] pt-3 font-mono text-[12px] text-[var(--ink,#0E0E0D)] sm:grid-cols-2">
            <div>
              <span className="text-[var(--graphite,#57534B)]">
                DECOMPOSED COPULA-KS LATENCY:{" "}
              </span>
              <strong className="tabular-nums">
                {FACTS.vigil_decomposed_latency.value}
              </strong>{" "}
              median (d=20, n=400)
            </div>
            <div>
              <span className="text-[var(--graphite,#57534B)]">
                ALERT-TIME PERMUTATION (B=199):{" "}
              </span>
              <strong className="tabular-nums">0.30–0.38 s</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Strictly Separated Secondary Dataset Cards (NEVER mixed onto the same bar!) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Dataset 2: CICIDS2017 Two-Feature Permutation Localization */}
        <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] p-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
            DATASET 02 · CICIDS2017 TWO-FEATURE PERMUTATION (n=400 · 40 SEEDS · HOLM p &lt; 0.05)
          </p>
          <h4 className="mt-1 text-base font-bold text-[var(--ink,#0E0E0D)]">
            Greedy Vertex-Cover Edge-Peeling Localization
          </h4>

          <div className="mt-4 space-y-3 font-mono text-[12px]">
            <div>
              <div className="mb-1 flex justify-between text-[var(--graphite,#57534B)]">
                <span>Pre-peeling attribution (Recall@3)</span>
                <span className="tabular-nums text-[var(--ink,#0E0E0D)]">
                  65.0%
                </span>
              </div>
              <div className="h-4 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                <div
                  className="h-full bg-[var(--graphite,#57534B)]"
                  style={{ width: "65%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-[var(--ink,#0E0E0D)]">
                <span className="font-semibold">
                  Greedy vertex-cover edge-peeling (Recall@3)
                </span>
                <span className="tabular-nums font-semibold text-[var(--redline,#B8301F)]">
                  95.0%
                </span>
              </div>
              <div className="h-4 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                <div
                  className="h-full bg-[var(--redline,#B8301F)]"
                  style={{ width: "95%" }}
                />
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
            Scope: semi-synthetic feature-index localization on CICIDS2017
            windows; kept strictly separate from NSL-KDD null calibration above.
          </p>
        </div>

        {/* Dataset 3: Synthetic +0.5 SD Univariate Shift (AE Error Smearing) */}
        <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] p-4">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
            DATASET 03 · SYNTHETIC +0.5 SD UNIVARIATE SHIFT (40 SEEDS · RECALL@3)
          </p>
          <h4 className="mt-1 text-base font-bold text-[var(--ink,#0E0E0D)]">
            Why Bottleneck Autoencoders Blind Themselves
          </h4>

          <div className="mt-4 space-y-3 font-mono text-[12px]">
            <div>
              <div className="mb-1 flex justify-between text-[var(--ink,#0E0E0D)]">
                <span className="font-semibold">
                  Trained bottleneck AE (error smearing)
                </span>
                <span className="tabular-nums font-semibold text-[var(--redline,#B8301F)]">
                  32.5%
                </span>
              </div>
              <div className="h-4 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                <div
                  className="h-full bg-[var(--redline,#B8301F)]"
                  style={{ width: "32.5%" }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-[var(--graphite,#57534B)]">
                <span>Untrained random-weight AE baseline</span>
                <span className="tabular-nums text-[var(--ink,#0E0E0D)]">
                  57.5%
                </span>
              </div>
              <div className="h-4 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                <div
                  className="h-full bg-[var(--ink,#0E0E0D)]"
                  style={{ width: "57.5%" }}
                />
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
            Training on correlated inputs spreads a single-feature +0.5 SD shift
            across unshifted reconstructions, dropping Recall@3 below an
            untrained network.
          </p>
        </div>
      </div>

      {/* Install Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-4 py-3">
        <div className="font-mono text-[12px] text-[var(--ink,#0E0E0D)]">
          <span className="mr-2 text-[var(--graphite,#57534B)]">PYPI $</span>
          <code>pip install vigil-drift</code>
        </div>
        <button
          type="button"
          onClick={handleCopyPip}
          className="border border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--ink,#0E0E0D)] transition-colors hover:bg-[var(--ink,#0E0E0D)] hover:text-[var(--paper,#F3EFE6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)]"
        >
          {copied ? "Copied" : "Copy install"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Copied pip install vigil-drift to clipboard." : ""}
        </span>
      </div>
    </section>
  );
}
