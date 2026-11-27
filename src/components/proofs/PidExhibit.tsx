"use client";

import { useState } from "react";
import { FACTS } from "@/content/facts";
import { OpticalLoupe } from "./OpticalLoupe";

interface EngineeringRule {
  code: string;
  name: string;
  check: string;
  action: string;
}

const PID_RULES: EngineeringRule[] = [
  {
    code: "R001",
    name: "Tag Completeness",
    check: "Every detected equipment symbol must carry a parsed prefix + numeric identifier (e.g., R-1001, E-1002).",
    action: "Flags untagged vessels, exchangers, or pumps for analyst confirmation.",
  },
  {
    code: "R002",
    name: "Tag Uniqueness",
    check: "Detects duplicate equipment identifiers within the same sheet topology.",
    action: "Prevents double-counting in the exported Excel Material Take-Off.",
  },
  {
    code: "R003",
    name: "Loop Integrity",
    check: "Verifies instrument tags link back to an equipment node or process stream edge in NetworkX.",
    action: "Isolates broken control-loop associations before sign-off.",
  },
  {
    code: "R004",
    name: "Extraction Confidence Flag",
    check: "Surfaces any YOLO detection or connected-component OCR token below threshold.",
    action: "Explicitly marks uncertain rows for human-in-the-loop inspection.",
  },
  {
    code: "R005",
    name: "Orphan Node Detection",
    check: "Finds zero-degree graph nodes with no spatial proximity attachment to piping or equipment.",
    action: "Separates stray text annotations from real plant components.",
  },
  {
    code: "R006",
    name: "Valve Connection Topology",
    check: "Checks that detected inline valves sit along valid flow paths between adjacent symbols.",
    action: "Flags disconnected valve detections prior to MTO aggregation.",
  },
];

export function PidExhibit() {
  const [selectedRule, setSelectedRule] = useState<string>("R004");
  const activeRule =
    PID_RULES.find((r) => r.code === selectedRule) ?? PID_RULES[3];

  return (
    <section
      aria-label="P&ID Intelligence illustrative drawing, OCR benchmark, and deterministic rules"
      className="space-y-6"
    >
      {/* Part 1: Real plant-pid.png in OpticalLoupe (honestly captioned, original DNE untouched, ZERO fake YOLO boxes) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <OpticalLoupe
            src="/projects/plant-pid.png"
            alt="Illustrative methanol-to-DME stream-numbered chemical process drawing from the repository with original DNE label untouched"
            width={650}
            height={394}
            illustrationBadge={false}
            caption="Illustrative methanol-to-DME stream-numbered process drawing from the repository. The source drawing's original “DNE” outlet text (top-right) is left untouched, and no synthetic YOLO boxes are overlaid."
          />
        </div>

        {/* Part 2: Single-Drawing OCR Benchmark Ruled Bars */}
        <div className="flex flex-col justify-between border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] p-4 lg:col-span-5">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
              SINGLE-DRAWING OCR BENCHMARK · {FACTS.pid_ocr_speedup.value}
            </p>
            <h3 className="mt-1 text-lg font-bold tracking-tight text-[var(--ink,#0E0E0D)]">
              Connected-component pre-filtering before Tesseract
            </h3>

            <div className="mt-5 space-y-4 font-mono text-[12px]">
              <div>
                <div className="mb-1 flex justify-between text-[var(--graphite,#57534B)]">
                  <span>Full-image Tesseract baseline</span>
                  <span className="tabular-nums text-[var(--ink,#0E0E0D)]">
                    ~360 s
                  </span>
                </div>
                <div className="h-5 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                  <div
                    className="h-full bg-[var(--graphite,#57534B)]"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between text-[var(--ink,#0E0E0D)]">
                  <span className="font-semibold">
                    Connected-component-guided OCR
                  </span>
                  <span className="tabular-nums font-semibold text-[var(--redline,#B8301F)]">
                    7 s (~50× faster)
                  </span>
                </div>
                <div className="h-5 w-full border border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)]">
                  <div
                    className="h-full min-w-[8px] bg-[var(--redline,#B8301F)]"
                    style={{ width: "2%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-[rgba(14,14,13,0.18)] pt-3 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
            <p>
              Scope: one recorded project drawing benchmark ({FACTS.pid_stars.value}{" "}
              GitHub prototype). Does not guarantee multi-vendor accuracy or
              autonomous industrial sign-off.
            </p>
          </div>
        </div>
      </div>

      {/* Part 3: Six Deterministic Engineering Rules (R001–R006) */}
      <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-4 py-3">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--ink,#0E0E0D)]">
            DETERMINISTIC NETWORKX VALIDATION RULES · R001–R006
          </p>
          <span className="font-mono text-[12px] text-[var(--graphite,#57534B)]">
            {FACTS.pid_rules.value} · Optional 3-node LangGraph review
          </span>
        </div>

        <div className="grid grid-cols-2 border-b border-[var(--ink,#0E0E0D)] sm:grid-cols-6">
          {PID_RULES.map((rule, idx) => {
            const isSelected = rule.code === selectedRule;
            return (
              <button
                key={rule.code}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedRule(rule.code)}
                className={`px-3 py-2.5 text-left font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                  idx > 0 ? "border-l border-[var(--ink,#0E0E0D)]" : ""
                } ${
                  isSelected
                    ? "bg-[var(--ink,#0E0E0D)] text-[var(--paper,#F3EFE6)]"
                    : "bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]"
                }`}
              >
                <div className="font-semibold">{rule.code}</div>
                <div
                  className={`mt-0.5 truncate text-[12px] ${
                    isSelected
                      ? "text-[var(--paper-deep,#EAE4D7)]"
                      : "text-[var(--graphite,#57534B)]"
                  }`}
                >
                  {rule.name.split(" ")[0]}
                </div>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="grid grid-cols-1 gap-3 p-4 font-mono text-[12px] md:grid-cols-2"
        >
          <div>
            <span className="font-semibold text-[var(--redline,#B8301F)]">
              {activeRule.code} · {activeRule.name.toUpperCase()}
            </span>
            <p className="mt-1 leading-relaxed text-[var(--ink,#0E0E0D)]">
              {activeRule.check}
            </p>
          </div>
          <div className="border-t border-[rgba(14,14,13,0.16)] pt-2 md:border-t-0 md:border-l md:pt-0 md:pl-4">
            <span className="text-[var(--graphite,#57534B)]">MTO ACTION</span>
            <p className="mt-1 leading-relaxed text-[var(--ink,#0E0E0D)]">
              {activeRule.action}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
