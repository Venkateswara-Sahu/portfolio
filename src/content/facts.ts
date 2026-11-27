export type FactId =
  | "f1_ref_matches"
  | "f1_dense_mrr"
  | "f1_macro_recall"
  | "f1_retry_probes"
  | "f1_rows_frozen"
  | "f1_rows_live_delta"
  | "f1_nodes"
  | "vigil_cicids_recall"
  | "vigil_nslkdd_fwer"
  | "vigil_nslkdd_raw_pearson"
  | "vigil_nslkdd_naive_hybrid"
  | "vigil_ae_univariate"
  | "vigil_decomposed_latency"
  | "vigil_pypi"
  | "tr_native_latency"
  | "tr_engines"
  | "tr_tests"
  | "tr_loupe"
  | "pid_ocr_speedup"
  | "pid_rules"
  | "pid_stars"
  | "ctr_auc"
  | "ctr_logloss"
  | "ctr_brier"
  | "ctr_latency"
  | "ctr_splits";

export interface FactEntry {
  id: FactId;
  value: string;
  label: string;
  n: string;
  test: string;
  source: string;
  date: string;
  limit: string;
}

export const FACTS: Record<FactId, FactEntry> = {
  // VS.01 — F1InsightAI
  f1_ref_matches: {
    id: "f1_ref_matches",
    value: "39 / 40",
    label: "Reference-result matches (97.5%)",
    n: "40 separate authored SQL queries (after 20 dev queries)",
    test: "First-attempt and final result-table equivalence against reviewed reference SQL on an isolated frozen MySQL snapshot",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Authored single-domain Formula 1 suite with explicit projection/order contracts; does not establish arbitrary-schema SQL accuracy.",
  },
  f1_dense_mrr: {
    id: "f1_dense_mrr",
    value: "0.678 → 0.888",
    label: "Dense MRR@7 (plain → enriched)",
    n: "40 evaluation SQL queries, identical embeddings and frozen snapshot",
    test: "Independent required-table relevance labels (0.678155 plain vs. 0.887500 enriched FAISS schema retrieval)",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Distinct from the live UI per-query MRR proxy (which grades against generated SQL tables rather than independent labels).",
  },
  f1_macro_recall: {
    id: "f1_macro_recall",
    value: "0.838 → 0.950",
    label: "Macro Recall@7 (plain → enriched)",
    n: "40 evaluation SQL queries across 14 F1 relational tables",
    test: "Independent required-table macro Recall@7 with enriched schema metadata and table co-occurrence rules",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Measured over the 14 Formula 1 data tables only (excluding application system tables messages and conversations).",
  },
  f1_retry_probes: {
    id: "f1_retry_probes",
    value: "5 / 5",
    label: "Injected invalid-column probes recovered",
    n: "5 controlled error-injection probes (zero implicit SDK retries)",
    test: "Forced invalid-column SQL faults routed through the error-guided reflection node",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Controlled fault-injection denominator kept strictly separate from ordinary-query natural retry rate.",
  },
  f1_rows_frozen: {
    id: "f1_rows_frozen",
    value: "701,433",
    label: "Frozen F1 evaluation rows (14 tables)",
    n: "14 Formula 1 relational tables covering 1950–2024 seasons",
    test: "Frozen MySQL snapshot SHA-256 4235e1e701350ba9b294cb8b11b7dd7fa27324e5f9dbcd193095a450cdbe7c4a",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Erratum: the live TiDB Cloud UI capture footer displays 701,694 rows (+261 live DB delta vs. the frozen 701,433-row eval snapshot).",
  },
  f1_rows_live_delta: {
    id: "f1_rows_live_delta",
    value: "+261",
    label: "Live TiDB Cloud vs. frozen snapshot delta",
    n: "701,694 live UI footer rows vs. 701,433 frozen evaluation rows",
    test: "Direct visual reconciliation between public/projects/f1insight-results.png and frozen evaluation manifest",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
    date: "2026-10-04",
    limit:
      "Live TiDB Cloud rows can drift over time; all 39/40 evaluation claims bind strictly to the frozen 701,433-row snapshot.",
  },
  f1_nodes: {
    id: "f1_nodes",
    value: "9 nodes",
    label: "LangGraph stateful SQL workflow",
    n: "9 add_node registrations in agent/agent.py",
    test: "Static code audit of routing, FAISS schema retrieval, SQL policy guard, execution, reflection, and answer synthesis",
    source:
      "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot",
    date: "2026-10-04",
    limit:
      "Multi-user authentication, production TiDB privilege grants, and live hosting SLA remain outside prototype scope.",
  },

  // VS.02 — Vigil (vigil-drift)
  vigil_cicids_recall: {
    id: "vigil_cicids_recall",
    value: "65.0% → 95.0%",
    label: "CICIDS2017 two-feature Recall@3",
    n: "n = 400 window size, 40 seeds (20 val + 20 held-out test), Holm p < 0.05",
    test: "CICIDS2017 two-feature permutation localization: pre-peeling attribution (65.0%) vs. greedy vertex-cover edge-peeling (95.0%)",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
    date: "2026-10-24",
    limit:
      "Semi-synthetic feature-index localization on CICIDS2017 windows; not supervised intrusion-detection recall or causal discovery.",
  },
  vigil_nslkdd_fwer: {
    id: "vigil_nslkdd_fwer",
    value: "3.4%",
    label: "NSL-KDD genuine-null FWER",
    n: "500 genuine-null NSL-KDD windows (17 / 500 alarms)",
    test: "Pooled-label Westfall–Young permutation calibration at nominal alpha = 0.05 (3.2%–5.8% across Gaussian, tied, t₃, and CICIDS2017 pools)",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
    date: "2026-10-24",
    limit:
      "Requires exchangeable draws; on capture-ordered CICIDS2017 flows, serial autocorrelation persists past block_size=50 (41.3% rejection). No journal publication claimed.",
  },
  vigil_nslkdd_raw_pearson: {
    id: "vigil_nslkdd_raw_pearson",
    value: "98.4%",
    label: "NSL-KDD raw Pearson false alarms",
    n: "500 genuine-null NSL-KDD windows (492 / 500 false alarms)",
    test: "Asymptotic Fisher-z Pearson correlation test under zero injected drift on normal-only NSL-KDD traffic",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
    date: "2026-10-24",
    limit:
      "Specific to heavy-tailed, tied NSL-KDD genuine-null draws where asymptotic normality assumptions fail.",
  },
  vigil_nslkdd_naive_hybrid: {
    id: "vigil_nslkdd_naive_hybrid",
    value: "98.6%",
    label: "NSL-KDD naive hybrid false alarms",
    n: "500 genuine-null NSL-KDD windows (493 / 500 false alarms)",
    test: "Uncalibrated marginal + correlation hybrid detector on normal-only NSL-KDD genuine-null windows",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
    date: "2026-10-24",
    limit:
      "Demonstrates that combining asymptotic tests without permutation calibration compounds family-wise error.",
  },
  vigil_ae_univariate: {
    id: "vigil_ae_univariate",
    value: "32.5% vs 57.5%",
    label: "Trained vs. untrained AE Recall@3 (+0.5 SD)",
    n: "40 seeds on synthetic +0.5 SD single-feature univariate shift",
    test: "Bottleneck autoencoder per-feature reconstruction error ranking vs. untrained random-weight autoencoder baseline",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/final-mechanism-decision-2026-09-28.md",
    date: "2026-09-28",
    limit:
      "Documents cross-feature error smearing in trained bottleneck autoencoders; this is a localization Recall@3 measurement, not a false-alarm FWER rate.",
  },
  vigil_decomposed_latency: {
    id: "vigil_decomposed_latency",
    value: "7.6 ms",
    label: "Decomposed Copula-KS median latency",
    n: "d = 20 features, n = 400 window size (alert-time B = 199 permutation mode: 0.30–0.38 s)",
    test: "Local benchmark of two-sample KS marginal + van der Waerden rank-normal Fisher-z relational attribution",
    source:
      "https://github.com/Venkateswara-Sahu/OWADD/blob/main/artifacts/benchmarks/calibrated_cost.json",
    date: "2026-10-24",
    limit:
      "Local CPU runtime at d = 20, n = 400; scales quadratically with feature dimension d and linearly with permutation count B.",
  },
  vigil_pypi: {
    id: "vigil_pypi",
    value: "vigil-drift",
    label: "Published Python package on PyPI",
    n: "PyPI release + FastAPI, Kafka, Airflow, and MLflow example integrations",
    test: "Packaged library installable via pip install vigil-drift",
    source: "https://pypi.org/project/vigil-drift/",
    date: "2026-11-01",
    limit:
      "Open-source library and example streaming integrations; not a managed service or certified production SLA.",
  },

  // VS.03 — Table Review
  tr_native_latency: {
    id: "tr_native_latency",
    value: "~15 ms/pg",
    label: "Zero-ML native PDF extraction",
    n: "Born-digital financial PDF pages via native_fast vector/text extractor",
    test: "Local extraction timing returning cell geometry, bounding boxes, and table captions without model downloads",
    source: "https://github.com/Venkateswara-Sahu/table-review",
    date: "2026-11-15",
    limit:
      "Applies to born-digital vector PDFs; scanned or degraded filings route to warm Docling + RapidOCR or opt-in VLM.",
  },
  tr_engines: {
    id: "tr_engines",
    value: "4 engines",
    label: "Hybrid extraction routing modes",
    n: "native_fast, warm Docling + RapidOCR, opt-in OpenAI-compatible VLM, and auto router",
    test: "Page-level extraction dispatch across 1–20 pages/run with multi-page stitching",
    source: "https://github.com/Venkateswara-Sahu/table-review",
    date: "2026-11-15",
    limit:
      "Complex multi-line financial headers and low-DPI scans still require human inspection against the 2× Optical Loupe.",
  },
  tr_tests: {
    id: "tr_tests",
    value: "~400 tests",
    label: "Automated domain & E2E verification",
    n: "~400 pytest domain, PostgreSQL integration, acceptance, Ruff, and Playwright E2E checks",
    test: "Automated CI/local verification including frozen literal, placement, association, and geometry extraction checks",
    source: "https://github.com/Venkateswara-Sahu/table-review",
    date: "2026-11-15",
    limit:
      "Local-first workbench verification; no hosted multi-tenant SLA is claimed.",
  },
  tr_loupe: {
    id: "tr_loupe",
    value: "2× DPR",
    label: "Optical Loupe · Σ cross-footing · SHA-256 export",
    n: "Cell-level PDF bbox provenance, Σ / Σ≈ / Σ! subtotal checks, deterministic =SUM() Excel + ZIP/SHA-256 manifest",
    test: "Split-pane React 19 review desk with Night Paper PDF filter and hardened read-only offline Docker worker",
    source: "https://github.com/Venkateswara-Sahu/table-review",
    date: "2026-11-15",
    limit:
      "Human-in-the-loop review tool designed to expose OCR slips, not autonomous zero-review accounting sign-off.",
  },

  // VS.04 — P&ID Intelligence
  pid_ocr_speedup: {
    id: "pid_ocr_speedup",
    value: "~360s → 7s",
    label: "Single-drawing OCR benchmark",
    n: "1 recorded project drawing benchmark (full-image Tesseract vs. connected-component-guided OCR)",
    test: "Observed wall-clock OCR runtime drop (~50× faster) after isolating text-like blobs before Tesseract",
    source:
      "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
    date: "2026-07-15",
    limit:
      "Single recorded implementation benchmark without repeated hardware timing logs; not a general throughput or multi-vendor accuracy guarantee.",
  },
  pid_rules: {
    id: "pid_rules",
    value: "6 rules",
    label: "Deterministic engineering checks (R001–R006)",
    n: "6 deterministic rules over NetworkX spatial proximity graph + optional 3-node LangGraph review",
    test: "Tag completeness, uniqueness, loop integrity, confidence flagging (R004), orphan nodes, and valve connections",
    source:
      "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
    date: "2026-07-15",
    limit:
      "Human-in-the-loop prototype; detection depends on symbol conventions in training data and has not been validated on a multi-vendor plant corpus.",
  },
  pid_stars: {
    id: "pid_stars",
    value: "4 ★",
    label: "GitHub open-source prototype",
    n: "Public FastAPI + Streamlit repository with Excel MTO export",
    test: "Public GitHub repository signal; plant-pid.png is an illustrative methanol-to-DME process drawing from the repo",
    source:
      "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
    date: "2026-07-15",
    limit:
      "Illustrative repository drawing (original DNE outlet text left untouched); not an industrial sign-off validation corpus.",
  },

  // VS.05 — CTR Predictor
  ctr_auc: {
    id: "ctr_auc",
    value: "0.7605",
    label: "Leak-free held-out ROC AUC",
    n: "249,987 protected held-out test rows (evaluated once; 95% row-bootstrap CI 0.7587–0.7624, +0.0019 / −0.0018)",
    test: "Validation-selected LightGBM-63 (threshold 0.28) on rebuilt batch-independent 123-feature pipeline after discarding leaked v1 scores",
    source:
      "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
    date: "2026-10-05",
    limit:
      "Bounded Criteo sample study; row order is not a verified timestamp, hashing permits collisions, and row-bootstrap ignores advertiser/time clustering.",
  },
  ctr_logloss: {
    id: "ctr_logloss",
    value: "0.4857",
    label: "Held-out test log loss",
    n: "249,987 protected held-out test rows (Average Precision 0.5516)",
    test: "Single frozen test evaluation of LightGBM-63 alongside saved naive and logistic baselines with checksum manifests",
    source:
      "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
    date: "2026-10-05",
    limit:
      "Offline probability calibration on bounded Criteo sample; does not claim online causal CTR lift or revenue impact.",
  },
  ctr_brier: {
    id: "ctr_brier",
    value: "0.1581",
    label: "Held-out test Brier score",
    n: "249,987 protected held-out test rows",
    test: "Mean squared error of predicted click probabilities on exact cross-split deduplicated held-out window",
    source:
      "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
    date: "2026-10-05",
    limit:
      "Bounded sample calibration diagnostic; no full-dataset or production drift SLA claimed.",
  },
  ctr_latency: {
    id: "ctr_latency",
    value: "184 ms",
    label: "Warm 1-row local latency",
    n: "30 warmed repetitions (183.78 ms median 1-row; 186.94 ms batch-100)",
    test: "End-to-end local scoring including 123-feature batch-independent preprocessing",
    source:
      "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
    date: "2026-10-05",
    limit:
      "Local single-process measurement excluding cold model loading, network transport, and concurrency overhead.",
  },
  ctr_splits: {
    id: "ctr_splits",
    value: "599,971 / 149,994 / 249,987",
    label: "Exact dedup train / val / test rows",
    n: "Train [0, 600k), Val [1.0M, 1.15M), Held-out Test [10.000001M, 10.250001M) after exact raw-feature dedup",
    test: "Label-free exact raw-feature deduplication within and across splits across 123 features from 39 raw fields",
    source:
      "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
    date: "2026-10-05",
    limit:
      "Test window sits beyond the historical 10M prefix, but row index is not a confirmed chronological timestamp.",
  },
};

export const FACT_IDS = Object.keys(FACTS) as FactId[];

export function getFact(id: FactId): FactEntry {
  return FACTS[id];
}
