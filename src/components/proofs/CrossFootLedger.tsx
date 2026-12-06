"use client";

import { useCallback, useMemo, useState } from "react";
import { FACTS } from "@/content/facts";

interface LedgerRow {
  id: string;
  account: string;
  q1: number;
  q2: number;
  q3: number;
  q4Default: number;
  declaredTotal: number;
  bbox: string;
  isExpense?: boolean;
}

const LEDGER_ROWS: LedgerRow[] = [
  {
    id: "rev",
    account: "Operating Revenue",
    q1: 420000,
    q2: 445000,
    q3: 460000,
    q4Default: 485000,
    declaredTotal: 1810000,
    bbox: "p. 14 · bbox [412, 492, 498, 508]",
  },
  {
    id: "cogs",
    account: "Cost of Revenue",
    q1: -168000,
    q2: -176000,
    q3: -182000,
    q4Default: -190000,
    declaredTotal: -716000,
    bbox: "p. 14 · bbox [412, 534, 498, 550]",
    isExpense: true,
  },
  {
    id: "rd",
    account: "R&D Engineering",
    q1: -84000,
    q2: -86000,
    q3: -89000,
    q4Default: -92000,
    declaredTotal: -351000,
    bbox: "p. 14 · bbox [412, 576, 498, 592]",
    isExpense: true,
  },
  {
    id: "sga",
    account: "SG&A & Compliance",
    q1: -62000,
    q2: -64000,
    q3: -65000,
    q4Default: -68000,
    declaredTotal: -259000,
    bbox: "p. 14 · bbox [412, 618, 498, 634]",
    isExpense: true,
  },
];

const DECLARED_NET_Q1 = 106000;
const DECLARED_NET_Q2 = 119000;
const DECLARED_NET_Q3 = 124000;
const DECLARED_NET_Q4 = 135000;
const DECLARED_NET_FY = 484000;

/**
 * Formats USD using proper Unicode minus (U+2212) before the currency symbol:
 * e.g. −$10,000 (never improper hyphen/sign ordering).
 */
function formatUsd(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("en-US");
  if (amount < 0) return `\u2212$${abs}`;
  return `$${abs}`;
}

function formatDelta(delta: number): string {
  if (delta === 0) return "$0";
  const abs = Math.abs(Math.round(delta)).toLocaleString("en-US");
  return delta < 0 ? `\u2212$${abs}` : `+$${abs}`;
}

function parseCellInput(raw: string): number {
  const cleaned = raw
    .trim()
    .replace(/\u2212/g, "-")
    .replace(/[$,\s]/g, "");
  if (cleaned === "" || cleaned === "-") return 0;
  // Support accounting parentheses like (68000) -> -68000
  const parenMatch = /^\(([\d.]+)\)$/.exec(cleaned);
  if (parenMatch) {
    const val = Number(parenMatch[1]);
    return Number.isFinite(val) ? -Math.round(val) : 0;
  }
  const val = Number(cleaned);
  return Number.isFinite(val) ? Math.round(val) : 0;
}

export function CrossFootLedger() {
  const [q4Raw, setQ4Raw] = useState<Record<string, string>>(() =>
    Object.fromEntries(LEDGER_ROWS.map((r) => [r.id, String(r.q4Default)])),
  );
  const [activeRowId, setActiveRowId] = useState<string>("sga");
  const [nightPaper, setNightPaper] = useState(false);

  const parsedQ4 = useMemo(() => {
    const map: Record<string, number> = {};
    for (const row of LEDGER_ROWS) {
      map[row.id] = parseCellInput(q4Raw[row.id] ?? "0");
    }
    return map;
  }, [q4Raw]);

  const rowStates = useMemo(
    () =>
      LEDGER_ROWS.map((row) => {
        const q4 = parsedQ4[row.id];
        const computedFy = row.q1 + row.q2 + row.q3 + q4;
        const variance = computedFy - row.declaredTotal;
        const absVar = Math.abs(variance);
        const status: "ok" | "approx" | "err" =
          absVar === 0 ? "ok" : absVar <= 10 ? "approx" : "err";
        return { row, q4, computedFy, variance, status };
      }),
    [parsedQ4],
  );

  const computedNetQ4 = rowStates.reduce((acc, r) => acc + r.q4, 0);
  const computedNetFy = rowStates.reduce((acc, r) => acc + r.computedFy, 0);
  const netQ4Variance = computedNetQ4 - DECLARED_NET_Q4;
  const netFyVariance = computedNetFy - DECLARED_NET_FY;
  const overallStatus: "ok" | "approx" | "err" =
    rowStates.some((r) => r.status === "err") || Math.abs(netFyVariance) > 10
      ? "err"
      : rowStates.some((r) => r.status === "approx") ||
          Math.abs(netFyVariance) > 0
        ? "approx"
        : "ok";

  const injectSlip = useCallback(() => {
    setQ4Raw((prev) => ({
      ...prev,
      // OCR misreads −68,000 as −78,000 -> creates exact −$10,000 variance
      sga: "-78000",
    }));
    setActiveRowId("sga");
  }, []);

  const resetLedger = useCallback(() => {
    setQ4Raw(
      Object.fromEntries(LEDGER_ROWS.map((r) => [r.id, String(r.q4Default)])),
    );
    setActiveRowId("sga");
  }, []);

  const activeRowState =
    rowStates.find((r) => r.row.id === activeRowId) ?? rowStates[3];

  return (
    <section
      aria-label="Table Review interactive Σ cross-footing ledger"
      className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)]"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-4 py-3">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
            LIVE CROSS-FOOTING VERIFIER · EDIT ANY Q4 CELL OR INJECT AN OCR SLIP
          </p>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[var(--ink,#0E0E0D)]">
            Every cell ties back to its PDF bbox and live =SUM() check.
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={injectSlip}
            className="border border-[var(--redline,#B8301F)] bg-[var(--redline,#B8301F)] px-3 py-1.5 font-mono text-[12px] font-medium text-[var(--paper,#F3EFE6)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink,#0E0E0D)]"
          >
            Inject OCR Slip (Σ!)
          </button>
          <button
            type="button"
            onClick={resetLedger}
            className="border border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink,#0E0E0D)] hover:bg-[var(--ink,#0E0E0D)] hover:text-[var(--paper,#F3EFE6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)]"
          >
            Reset (Σ OK)
          </button>
        </div>
      </div>

      {/* Main Split: Editable Ledger + PDF Source Specimen Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 8 cols: Interactive Table */}
        <div className="overflow-x-auto border-b border-[var(--ink,#0E0E0D)] lg:col-span-8 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between border-b border-[rgba(14,14,13,0.16)] bg-[var(--paper-deep,#EAE4D7)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--graphite,#57534B)] sm:hidden">
            <span>Swipe table →</span>
            <span className="font-semibold text-[var(--redline,#B8301F)]">
              Q4 (EDIT) &amp; =SUM()
            </span>
          </div>
          <table className="w-full min-w-[580px] border-collapse text-left font-mono text-[12px] tabular-nums">
            <thead>
              <tr className="border-b border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] text-[var(--graphite,#57534B)]">
                <th className="whitespace-nowrap px-3 py-2.5 font-medium">LINE ITEM</th>
                <th className="whitespace-nowrap px-2.5 py-2.5 text-right font-medium">Q1</th>
                <th className="whitespace-nowrap px-2.5 py-2.5 text-right font-medium">Q2</th>
                <th className="whitespace-nowrap px-2.5 py-2.5 text-right font-medium">Q3</th>
                <th className="whitespace-nowrap px-2.5 py-2.5 text-right font-medium text-[var(--ink,#0E0E0D)]">
                  Q4 (EDIT)
                </th>
                <th className="whitespace-nowrap px-2.5 py-2.5 text-right font-medium">
                  =SUM() FY
                </th>
                <th className="whitespace-nowrap px-3 py-2.5 text-right font-medium">CHECK</th>
              </tr>
            </thead>
            <tbody>
              {rowStates.map(({ row, computedFy, variance, status }) => {
                const isSelected = row.id === activeRowId;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setActiveRowId(row.id)}
                    className={`border-b border-[rgba(14,14,13,0.16)] ${
                      status === "err"
                        ? "bg-[rgba(184,48,31,0.08)]"
                        : isSelected
                          ? "bg-[rgba(14,14,13,0.04)]"
                          : ""
                    }`}
                  >
                    <td className="whitespace-nowrap px-3 py-2.5 font-sans text-[13px] font-medium text-[var(--ink,#0E0E0D)]">
                      {row.account}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2.5 text-right text-[var(--graphite,#57534B)]">
                      {formatUsd(row.q1)}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2.5 text-right text-[var(--graphite,#57534B)]">
                      {formatUsd(row.q2)}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2.5 text-right text-[var(--graphite,#57534B)]">
                      {formatUsd(row.q3)}
                    </td>
                    <td className="px-2 py-1.5 text-right">
                      <label htmlFor={`q4-${row.id}`} className="sr-only">
                        {row.account} Q4 amount
                      </label>
                      <input
                        id={`q4-${row.id}`}
                        type="text"
                        inputMode="numeric"
                        value={q4Raw[row.id] ?? ""}
                        onFocus={() => setActiveRowId(row.id)}
                        onChange={(e) =>
                          setQ4Raw((prev) => ({
                            ...prev,
                            [row.id]: e.target.value,
                          }))
                        }
                        className={`w-24 border px-2 py-1 text-right font-mono text-[12px] tabular-nums focus-visible:outline-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                          status === "err"
                            ? "border-[var(--redline,#B8301F)] bg-[var(--paper,#F3EFE6)] font-semibold text-[var(--redline,#B8301F)]"
                            : "border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)]"
                        }`}
                      />
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2.5 text-right font-semibold text-[var(--ink,#0E0E0D)]">
                      {formatUsd(computedFy)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 text-right">
                      {status === "ok" && (
                        <span className="inline-block border border-[var(--ink,#0E0E0D)] px-1.5 py-0.5 text-[var(--ink,#0E0E0D)]">
                          Σ OK
                        </span>
                      )}
                      {status === "approx" && (
                        <span className="inline-block border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-1.5 py-0.5 text-[var(--ink,#0E0E0D)]">
                          Σ≈ {formatDelta(variance)}
                        </span>
                      )}
                      {status === "err" && (
                        <span className="inline-block border border-[var(--redline,#B8301F)] bg-[var(--redline,#B8301F)] px-1.5 py-0.5 font-semibold text-[var(--paper,#F3EFE6)]">
                          Σ! {formatDelta(variance)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}

              {/* Vertical Cross-Foot Totals Row */}
              <tr className="border-t-2 border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] font-semibold text-[var(--ink,#0E0E0D)]">
                <td className="whitespace-nowrap px-3 py-3 font-sans text-[13px] font-bold">
                  Net Operating Income (Σ)
                </td>
                <td className="whitespace-nowrap px-2.5 py-3 text-right">
                  {formatUsd(DECLARED_NET_Q1)}
                </td>
                <td className="whitespace-nowrap px-2.5 py-3 text-right">
                  {formatUsd(DECLARED_NET_Q2)}
                </td>
                <td className="whitespace-nowrap px-2.5 py-3 text-right">
                  {formatUsd(DECLARED_NET_Q3)}
                </td>
                <td
                  className={`whitespace-nowrap px-2.5 py-3 text-right ${
                    netQ4Variance !== 0
                      ? "text-[var(--redline,#B8301F)]"
                      : "text-[var(--ink,#0E0E0D)]"
                  }`}
                >
                  {formatUsd(computedNetQ4)}
                </td>
                <td
                  className={`px-2.5 py-3 text-right ${
                    netFyVariance !== 0
                      ? "text-[var(--redline,#B8301F)]"
                      : "text-[var(--ink,#0E0E0D)]"
                  }`}
                >
                  {formatUsd(computedNetFy)}
                </td>
                <td className="px-3 py-3 text-right">
                  {overallStatus === "ok" ? (
                    <span className="inline-block border border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] px-2 py-0.5 text-[var(--paper,#F3EFE6)]">
                      Σ OK
                    </span>
                  ) : overallStatus === "approx" ? (
                    <span className="inline-block border border-[var(--ink,#0E0E0D)] px-2 py-0.5">
                      Σ≈ {formatDelta(netFyVariance)}
                    </span>
                  ) : (
                    <span className="inline-block border border-[var(--redline,#B8301F)] bg-[var(--redline,#B8301F)] px-2 py-0.5 text-[var(--paper,#F3EFE6)]">
                      Σ! {formatDelta(netFyVariance)}
                    </span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Live Variance Diagnostic Strip */}
          <div
            aria-live="polite"
            className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(14,14,13,0.18)] px-4 py-2.5 font-mono text-[12px]"
          >
            <span className="text-[var(--graphite,#57534B)]">
              PROVENANCE:{" "}
              <strong className="text-[var(--ink,#0E0E0D)]">
                {activeRowState.row.bbox}
              </strong>
            </span>
            <span
              className={
                overallStatus === "err"
                  ? "font-semibold text-[var(--redline,#B8301F)]"
                  : "text-[var(--ink,#0E0E0D)]"
              }
            >
              {overallStatus === "ok"
                ? "All horizontal & vertical cross-foots reconcile · =SUM() export ready"
                : `Cross-foot discrepancy ${formatDelta(netFyVariance)} vs. declared FY ${formatUsd(DECLARED_NET_FY)} · Export flagged Σ!`}
            </span>
          </div>
        </div>

        {/* Right 4 cols: PDF Source Specimen Strip with Night Paper PDF Filter wink */}
        <div className="flex flex-col justify-between p-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-[var(--graphite,#57534B)]">
                PDF SOURCE SPECIMEN
              </span>
              <button
                type="button"
                aria-pressed={nightPaper}
                onClick={() => setNightPaper((prev) => !prev)}
                className={`border px-2.5 py-1 font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                  nightPaper
                    ? "border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] text-[var(--paper,#F3EFE6)]"
                    : "border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]"
                }`}
              >
                Night Paper PDF: {nightPaper ? "ON" : "OFF"}
              </button>
            </div>

            {/* Scoped PDF Specimen (the ONLY dark/light optical filter in the site — scoped strictly to this PDF strip!) */}
            <div
              className={`mt-3 border-[1.5px] p-3.5 font-mono text-[12px] transition-colors ${
                nightPaper
                  ? "border-[var(--ink,#0E0E0D)] bg-[#161513] text-[#EAE4D7]"
                  : "border-[var(--ink,#0E0E0D)] bg-[#FAF8F3] text-[var(--ink,#0E0E0D)]"
              }`}
            >
              <div className="flex items-center justify-between border-b border-current/20 pb-2 text-[12px] opacity-80">
                <span>10-K_EXTRACT_P14.PDF</span>
                <span>2× DPR CROP</span>
              </div>

              <div className="mt-3 space-y-2">
                <div className="opacity-70">{activeRowState.row.account}</div>
                <div className="relative border-[1.5px] border-[var(--redline,#B8301F)] px-2.5 py-2">
                  <span className="absolute -top-2.5 right-2 bg-[var(--redline,#B8301F)] px-1.5 py-0.5 text-[12px] leading-none text-[#F3EFE6]">
                    PDF BBOX
                  </span>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="opacity-75">Printed Q4:</span>
                    <strong className="tabular-nums">
                      {formatUsd(activeRowState.row.q4Default)}
                    </strong>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="opacity-75">Extracted Q4:</span>
                    <strong
                      className={`tabular-nums ${
                        activeRowState.variance !== 0
                          ? "text-[var(--redline,#B8301F)]"
                          : ""
                      }`}
                    >
                      {formatUsd(activeRowState.q4)}
                    </strong>
                  </div>
                </div>
                <div className="pt-1 text-[12px] opacity-75">
                  {activeRowState.row.bbox}
                </div>
              </div>
            </div>
          </div>

          {/* Provenance footer */}
          <dl className="mt-4 space-y-1.5 border-t border-[rgba(14,14,13,0.18)] pt-3 font-mono text-[12px]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--graphite,#57534B)]">Extractor</dt>
              <dd className="text-[var(--ink,#0E0E0D)]">
                native_fast {FACTS.tr_native_latency.value} · {FACTS.tr_engines.value}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--graphite,#57534B)]">Suite</dt>
              <dd className="text-[var(--ink,#0E0E0D)]">
                {FACTS.tr_tests.value} · ZIP / SHA-256
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
