"use client";

import { useState } from "react";
import { FACTS } from "@/content/facts";
import { OpticalLoupe } from "./OpticalLoupe";

interface GraphNode {
  id: string;
  step: string;
  name: string;
  role: string;
  guard: string;
  isRetryPath?: boolean;
}

const LANGGRAPH_NODES: GraphNode[] = [
  {
    id: "intent",
    step: "01",
    name: "Intent Router",
    role: "Splits conversational turns from relational Formula 1 queries before touching database schema context.",
    guard: "Prevents conversational prompts from triggering unnecessary SQL synthesis.",
  },
  {
    id: "rag",
    step: "02",
    name: "Enriched FAISS RAG",
    role: "Retrieves top-k table descriptions over 14 F1 tables (1950–2024) using enriched column & join semantics.",
    guard: "Independent-label dense MRR@7 lifted 0.678 → 0.888 (macro Recall@7 0.838 → 0.950).",
  },
  {
    id: "cooccur",
    step: "03",
    name: "Co-Occurrence Filter",
    role: "Adds required relational join bridges and strips application system tables (messages, conversations).",
    guard: "Eliminates system-table leakage into prompt schema windows.",
  },
  {
    id: "prompt",
    step: "04",
    name: "Schema Assembly",
    role: "Binds exact column types, foreign keys, and multi-turn conversation context into a bounded prompt.",
    guard: "Deterministic projection & ordering constraints.",
  },
  {
    id: "sqlgen",
    step: "05",
    name: "SQL Synthesis",
    role: "Generates candidate MySQL/TiDB SQL targeting the narrowed Formula 1 sub-schema.",
    guard: "39 / 40 (97.5%) first-attempt and final reference-result matches.",
    isRetryPath: true,
  },
  {
    id: "policy",
    step: "06",
    name: "Read-Only Policy Guard",
    role: "Parses SQL AST to permit read-only SELECT queries only and injects outer row caps.",
    guard: "Blocks mutating DDL/DML statements at the application boundary.",
  },
  {
    id: "execute",
    step: "07",
    name: "TiDB Execution",
    role: "Executes validated SQL against the 14-table F1 database and captures structured rows or DB exceptions.",
    guard: "Frozen evaluation snapshot: 701,433 rows (SHA-256 4235e1e7…).",
    isRetryPath: true,
  },
  {
    id: "reflect",
    step: "08",
    name: "Error Reflection",
    role: "FLASHBACK RETRY: feeds exact database error messages back to Node 05 to repair invalid columns or joins.",
    guard: "5 / 5 injected invalid-column probes recovered (reported separate from ordinary 39/40 eval).",
    isRetryPath: true,
  },
  {
    id: "answer",
    step: "09",
    name: "Grounded Answer",
    role: "Synthesizes the final explanation with inspectable generated SQL, result rows, and trace steps.",
    guard: "Every answer links directly back to executed SQL and returned rows.",
  },
];

export function LangGraphPanelFlow() {
  const [selectedId, setSelectedId] = useState<string>("reflect");
  const activeNode =
    LANGGRAPH_NODES.find((n) => n.id === selectedId) ?? LANGGRAPH_NODES[7];

  return (
    <section
      aria-label="F1InsightAI 9-node LangGraph flow and real capture exhibit"
      className="space-y-6"
    >
      {/* Part 1: 9-Node Manga Panel Reading Sequence */}
      <div className="border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)]">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] px-4 py-3">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--graphite,#57534B)]">
              9-NODE LANGGRAPH READING ORDER · CLICK OR FOCUS ANY PANEL
            </p>
            <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[var(--ink,#0E0E0D)]">
              From natural question to audited SQL — with an explicit flashback retry loop.
            </h3>
          </div>
          <span className="border border-[var(--redline,#B8301F)] px-2 py-0.5 font-mono text-[12px] font-semibold text-[var(--redline,#B8301F)]">
            {FACTS.f1_ref_matches.value} REF MATCHES · {FACTS.f1_retry_probes.value} PROBES
          </span>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {LANGGRAPH_NODES.map((node) => {
              const isSelected = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(node.id)}
                  className={`relative flex flex-col justify-between border-[1.5px] p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--redline,#B8301F)] ${
                    isSelected
                      ? "border-[var(--ink,#0E0E0D)] bg-[var(--ink,#0E0E0D)] text-[var(--paper,#F3EFE6)]"
                      : node.isRetryPath
                        ? "border-dashed border-[var(--redline,#B8301F)] bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]"
                        : "border-[var(--ink,#0E0E0D)] bg-[var(--paper,#F3EFE6)] text-[var(--ink,#0E0E0D)] hover:bg-[var(--paper-deep,#EAE4D7)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[12px]">
                    <span
                      className={
                        isSelected
                          ? "text-[var(--paper-deep,#EAE4D7)]"
                          : node.isRetryPath
                            ? "font-semibold text-[var(--redline,#B8301F)]"
                            : "text-[var(--graphite,#57534B)]"
                      }
                    >
                      PANEL {node.step}
                    </span>
                    {node.id === "reflect" && (
                      <span
                        className={`px-1.5 py-0.5 text-[12px] leading-none ${
                          isSelected
                            ? "bg-[var(--redline,#B8301F)] text-[var(--paper,#F3EFE6)]"
                            : "border border-[var(--redline,#B8301F)] text-[var(--redline,#B8301F)]"
                        }`}
                      >
                        FLASHBACK
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-sans text-[15px] font-bold leading-snug">
                    {node.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dashed Flashback Retry Callout */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border border-dashed border-[var(--redline,#B8301F)] bg-[rgba(184,48,31,0.05)] px-3.5 py-2.5 font-mono text-[12px]">
            <span className="font-semibold text-[var(--redline,#B8301F)]">
              ↺ FLASHBACK RETRY LOOP (07 TiDB Exception → 08 Error Reflection → 05 SQL Synthesis)
            </span>
            <span className="text-[var(--ink,#0E0E0D)]">
              <strong>{FACTS.f1_retry_probes.value}</strong> injected invalid-column probes recovered (separate denominator)
            </span>
          </div>

          {/* Active Panel Inspector */}
          <div
            aria-live="polite"
            className="mt-3 border-t border-[rgba(14,14,13,0.18)] pt-3"
          >
            <div className="flex flex-wrap items-baseline gap-2 font-mono text-[12px]">
              <span className="font-semibold text-[var(--redline,#B8301F)]">
                NODE {activeNode.step} · {activeNode.name.toUpperCase()}
              </span>
              <span className="text-[var(--graphite,#57534B)]">—</span>
              <span className="text-[var(--ink,#0E0E0D)]">{activeNode.role}</span>
            </div>
            <p className="mt-1 font-mono text-[12px] text-[var(--graphite,#57534B)]">
              GUARD / EVIDENCE: {activeNode.guard}
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Real Capture in OpticalLoupe + Redline Margin Notes */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <OpticalLoupe
            src="/projects/f1insight-results.png"
            alt="F1InsightAI live application capture showing SQL results, RAG proxy diagnostics, and TiDB Cloud 701,694-row footer"
            width={1920}
            height={1080}
            illustrationBadge={false}
            caption="Real live application capture (not an illustration). Hover or use Arrow keys to inspect the SQL, proxy panel, and bottom-right row-count footer at 2.0×."
          />
        </div>

        {/* Redline Margin Notes */}
        <aside
          aria-label="F1InsightAI audit margin notes and erratum"
          className="flex flex-col justify-between gap-4 border-[2.5px] border-[var(--ink,#0E0E0D)] bg-[var(--paper-deep,#EAE4D7)] p-4 lg:col-span-4"
        >
          <div className="space-y-4">
            <div className="border-l-2 border-[var(--redline,#B8301F)] pl-3">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--redline,#B8301F)]">
                REDLINE 01 · PROXY VS. INDEPENDENT EVAL
              </p>
              <p className="mt-1 font-mono text-[12px] leading-relaxed text-[var(--ink,#0E0E0D)]">
                The live UI panel displays <strong>MRR 1.00</strong> using
                generated-SQL tables as a per-query proxy—that is{" "}
                <strong>not</strong> independent ground truth.
              </p>
              <p className="mt-1.5 font-mono text-[12px] leading-relaxed text-[var(--graphite,#57534B)]">
                Independent Oct 2026 evaluation (n = 40):{" "}
                <strong className="text-[var(--ink,#0E0E0D)]">
                  39 / 40 (97.5%)
                </strong>{" "}
                reference matches, dense{" "}
                <strong className="text-[var(--ink,#0E0E0D)]">
                  MRR@7 {FACTS.f1_dense_mrr.value}
                </strong>
                , macro{" "}
                <strong className="text-[var(--ink,#0E0E0D)]">
                  Recall@7 {FACTS.f1_macro_recall.value}
                </strong>
                .
              </p>
            </div>

            <div className="border-l-2 border-[var(--redline,#B8301F)] pl-3">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--redline,#B8301F)]">
                REDLINE 02 · ROW-COUNT ERRATUM
              </p>
              <p className="mt-1 font-mono text-[12px] leading-relaxed text-[var(--ink,#0E0E0D)]">
                Inspect bottom-right of the capture: live TiDB Cloud footer reads{" "}
                <strong>701,694 rows</strong>, whereas the frozen 14-table
                evaluation snapshot (1950–2024) holds{" "}
                <strong>{FACTS.f1_rows_frozen.value} rows</strong> (
                <strong className="text-[var(--redline,#B8301F)]">
                  {FACTS.f1_rows_live_delta.value}
                </strong>{" "}
                live DB delta).
              </p>
            </div>
          </div>

          <div className="border-t border-[rgba(14,14,13,0.2)] pt-3 font-mono text-[12px] text-[var(--graphite,#57534B)]">
            Snapshot SHA-256:{" "}
            <span className="text-[var(--ink,#0E0E0D)]">4235e1e7…be7c4a</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
