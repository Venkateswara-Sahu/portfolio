"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { CrossFootLedger } from "@/components/proofs/CrossFootLedger";
import { VigilNullGrid } from "@/components/proofs/VigilNullGrid";

type ProofTab = "table-review" | "vigil";

const TABS: {
  id: ProofTab;
  code: string;
  label: string;
  href: string;
  linkLabel: string;
}[] = [
  {
    id: "table-review",
    code: "VS.03",
    label: "Table Review · Cross-Foot Ledger",
    href: "/work/table-review",
    linkLabel: "Full Table Review tear-down",
  },
  {
    id: "vigil",
    code: "VS.02",
    label: "Vigil · 500-Window Drift Grid",
    href: "/work/vigil",
    linkLabel: "Full Vigil tear-down",
  },
];

export function LiveProofDesk() {
  const [activeTab, setActiveTab] = useState<ProofTab>("table-review");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="live-proofs"
      aria-labelledby="live-proofs-heading"
      className="relative z-10 scroll-mt-24 border-b-2 border-[var(--ink)] bg-[var(--paper)] py-12 sm:py-16"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-label m-0 uppercase tracking-[0.14em] text-[var(--redline)]">
              Live Proof Desk · Interactive
            </p>
            <h2
              id="live-proofs-heading"
              className="font-compressed mt-2 text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[var(--ink)]"
            >
              Try the systems inline.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive system proofs"
            className="flex flex-wrap items-center gap-2"
          >
            {TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-mono-label min-h-[2.75rem] border px-3.5 uppercase tracking-[0.08em] transition-colors ${
                    selected
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                      : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink)] hover:border-[var(--redline)] hover:text-[var(--redline)]"
                  }`}
                >
                  <span
                    className={
                      selected
                        ? "mr-2 text-[var(--crimson-soft)]"
                        : "mr-2 text-[var(--redline)]"
                    }
                  >
                    {tab.code}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7">
          {activeTab === "table-review" ? (
            <CrossFootLedger />
          ) : (
            <VigilNullGrid />
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 font-mono-label uppercase tracking-[0.08em] text-[var(--graphite)]">
          <span>
            Three more interactive proofs (LangGraph SQL, P&amp;ID Rules, CTR
            Leak Diff) live inside their chapters.
          </span>
          <Link
            href={current.href}
            className="editorial-link font-medium text-[var(--ink)]"
          >
            <span>{current.linkLabel}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
