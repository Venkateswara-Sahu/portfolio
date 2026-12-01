import type { FactId } from "./facts";

export type ChapterSlug =
  | "f1insightai"
  | "vigil"
  | "table-review"
  | "pid-intelligence"
  | "ctr-predictor";

export interface ExternalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProofRailItem {
  id: string;
  label: string;
  detail: string;
  factId: FactId;
  href: string;
}

export interface SpecPlate {
  stack: string[];
  throughput: string;
  tolerance: string;
  knownLimits: string;
}

export interface ReproduceSpec {
  title: string;
  commands: string[];
  note: string;
}

export interface Chapter {
  slug: ChapterSlug;
  code: "VS.01" | "VS.02" | "VS.03" | "VS.04" | "VS.05";
  number: "01" | "02" | "03" | "04" | "05";
  title: string;
  shortSubtitle: string;
  discipline: string;
  year: string;
  period: string;
  antagonist: string;
  verdict: string;
  narration: string;
  impactHeadline: string;
  impactDetail: string;
  headlineFactId: FactId;
  metricFactIds: [FactId, FactId, FactId];
  specPlate: SpecPlate;
  problem: string;
  contribution: string;
  architecture: string[];
  evaluationSummary: string;
  limitations: string;
  reproduce: ReproduceSpec;
  erratum?: string;
  plate: string;
  explodedPlate: string;
  plateAlt: string;
  explodedAlt: string;
  realCapture?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  links: ExternalLink[];
}

export interface DisciplineEntry {
  number: string;
  title: string;
  items: string[];
  proof: string;
}

export interface ChronologyEntry {
  period: string;
  role: string;
  organization: string;
  detail: string;
  links?: ExternalLink[];
}

export const SITE_LINKS = {
  resume: "/resumes/Venkateswara_Sahu_Applied_AI_Resume.pdf",
  github: "https://github.com/Venkateswara-Sahu",
  linkedin: "https://www.linkedin.com/in/venkateswara-sahu/",
  huggingFace: "https://huggingface.co/RiverStead",
  pypi: "https://pypi.org/project/vigil-drift/",
  email: "venkateswarsahu000@gmail.com",
} as const;

export const SITE_META = {
  mark: "V/S",
  volume: "VOL. 1",
  firstName: "Venkateswara",
  lastName: "Sahu",
  fullName: "Venkateswara Sahu",
  subtitle: "vs. the silent failure.",
  role: "Applied AI & Machine Learning Engineer",
  location: "Neelapalli, Andhra Pradesh, India",
  shortLocation: "Neelapalli, AP, IN",
  degree: "B.Tech CSE (DS&DE) LPU '26 · CGPA 8.38",
  openLocations: "Open: BLR · HYD · GGN · PNQ · Remote",
  availability:
    "Open to full-time AI / ML / GenAI roles (Bengaluru, Hyderabad, Gurugram, Pune & Remote)",
  metaStrip:
    "VOL. 1 · Neelapalli, AP, IN · B.Tech CSE (DS&DE) LPU '26 · CGPA 8.38 · Open: BLR HYD GGN PNQ Remote",
  thesis:
    "Applied AI & ML engineer. I build systems that hold up under scrutiny, and I publish exactly where they don't.",
  portraitCaption: "VENKATESWARA SAHU — Applied AI/ML Engineer. Finds the leak.",
  closingLine: "Bring me something that doesn't add up. Σ!",
  colophonNote:
    "End of Vol. 1 · Typeset in Archivo, Cormorant Garamond & IBM Plex Mono · Next.js 16 · Built to hold 60 fps on Intel Iris Xe · Every figure traced to a single fact registry.",
} as const;

export const PROOF_RAIL: ProofRailItem[] = [
  {
    id: "rail-f1",
    label: "39 / 40 Text-to-SQL eval",
    detail: "F1InsightAI · 0.888 dense MRR@7",
    factId: "f1_ref_matches",
    href: "/work/f1insightai",
  },
  {
    id: "rail-vigil",
    label: "vigil-drift · on PyPI",
    detail: "3.4% NSL-KDD null FWER · 95.0% CICIDS2017 Recall@3",
    factId: "vigil_pypi",
    href: "/work/vigil",
  },
  {
    id: "rail-table",
    label: "~400 tests · Table Review",
    detail: "native_fast ~15 ms/pg · Σ cross-footing",
    factId: "tr_tests",
    href: "/work/table-review",
  },
  {
    id: "rail-ctr",
    label: "0.7605 AUC after discarding leaked v1",
    detail: "249,987 held-out Criteo rows",
    factId: "ctr_auc",
    href: "/work/ctr-predictor",
  },
  {
    id: "rail-pid",
    label: "~360s → 7s OCR benchmark",
    detail: "P&ID Intelligence · 6 deterministic rules",
    factId: "pid_ocr_speedup",
    href: "/work/pid-intelligence",
  },
];

export const CHAPTERS: Chapter[] = [
  {
    slug: "f1insightai",
    code: "VS.01",
    number: "01",
    title: "F1InsightAI",
    shortSubtitle: "Evaluated 9-node LangGraph Text-to-SQL agent",
    discipline: "Agentic AI · Retrieval",
    year: "2026",
    period: "Jan–May 2026 · Eval Oct 2026",
    antagonist: "The Confident Wrong Answer",
    verdict:
      "39 / 40 reference-result matches on a frozen 701,433-row F1 snapshot after replacing schema dumps and proxy metrics with enriched FAISS retrieval and independent grading.",
    narration:
      "Give a language model fourteen Formula 1 tables and it writes SQL that looks right until you check the rows. Worse, our first evaluator graded the model against its own output. I audited the evaluator, froze the database, and graded forty queries against ground-truth result tables.",
    impactHeadline: "39 / 40",
    impactDetail:
      "97.5% first-attempt and final reference-result matches (n = 40); enriched FAISS retrieval lifted dense MRR@7 from 0.678 to 0.888 and macro Recall@7 from 0.838 to 0.950.",
    headlineFactId: "f1_ref_matches",
    metricFactIds: ["f1_ref_matches", "f1_dense_mrr", "f1_retry_probes"],
    specPlate: {
      stack: [
        "Python",
        "LangGraph",
        "FAISS",
        "TiDB Cloud",
        "Groq Llama 3.3 70B",
        "Flask",
        "Docker",
      ],
      throughput: "9-node state graph · 701,433 frozen rows across 14 tables",
      tolerance:
        "39 / 40 (97.5%) exact result matches · MRR@7 0.678 → 0.888 · 5 / 5 fault probes",
      knownLimits:
        "Authored 40-query single-domain F1 suite; live UI MRR is a generated-SQL proxy, not ground truth; live TiDB footer shows 701,694 rows (+261 vs. frozen snapshot).",
    },
    problem:
      "Dumping 14 relational tables into an LLM context invites hallucinated column names, broken multi-table joins, and silent read/write policy slips. Earlier project smoke checks also read the wrong retry trace field and used generated SQL tables as a proxy for retrieval quality.",
    contribution:
      "Led technical implementation during the TransOrg Analytics (Pickl.AI) × LPU internship: built the 9-node LangGraph workflow, enriched FAISS sub-schema retriever with table co-occurrence rules, read-only SQL policy guard, error-guided reflection retry path, Flask API, and independent October 2026 evaluation harness.",
    architecture: [
      "Intent router separates conversational turns from SQL generation before touching database schemas.",
      "Enriched FAISS schema retrieval plus table co-occurrence rules narrow 14 Formula 1 tables (excluding application system tables) into focused sub-schemas, lifting dense MRR@7 from 0.678 to 0.888.",
      "Application-level SQL guard parses statements to enforce read-only SELECT execution and outer row caps before querying TiDB Cloud.",
      "Error-guided reflection loop intercepts SQL execution errors (recovering 5 / 5 injected invalid-column probes in separate controlled tests) and exposes SQL traces alongside answers.",
    ],
    evaluationSummary:
      "Evaluated in October 2026 on 40 separate authored SQL queries (after 20 development queries) against independently reviewed reference SQL and result tables on a frozen 701,433-row MySQL snapshot (SHA-256 4235e1e7…) with zero implicit SDK retries.",
    limitations:
      "Authored single-domain Formula 1 study with explicit projection/order contracts and related dev/eval patterns—does not prove arbitrary-schema SQL accuracy. Controlled fault probes (5/5) are reported strictly separate from natural query execution. Production TiDB user grants and authenticated multi-user chat access remain outside prototype scope.",
    reproduce: {
      title: "Clone & run frozen evaluation suite",
      commands: [
        "git clone https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot.git",
        "cd AI_Powered_Text-to-SQL_RAG_Chatbot && git checkout f627442",
        "pip install -r requirements.txt",
        "python -m pytest tests/ && cat docs/evaluation/results.md",
      ],
      note: "Frozen snapshot SHA-256: 4235e1e701350ba9b294cb8b11b7dd7fa27324e5f9dbcd193095a450cdbe7c4a · Eval artifact SHA-256: 935ee3b1b59df5b3a00f46f334cd77a3f8bae60e933db247bdc3794495f039a3.",
    },
    erratum:
      "Row-count erratum: the frozen October 2026 evaluation snapshot contains 701,433 rows across 14 Formula 1 tables (1950–2024). The live TiDB Cloud screenshot footer displays 701,694 rows (+261 live DB delta vs. the frozen eval snapshot). The screenshot's per-query MRR 1.00 is a live generated-SQL proxy, not the independent 0.888 MRR@7 benchmark.",
    plate: "/plates/f1insightai.jpg",
    explodedPlate: "/plates/f1insightai-exploded.jpg",
    plateAlt:
      "Monochrome ink illustration of a matte-black Formula 1 front wing over drafting sheets traced by a single crimson line",
    explodedAlt:
      "Exploded monochrome ink tear-down of a Formula 1 front wing with flaps, endplates, and nose mount separated vertically along drafting axes",
    realCapture: {
      src: "/projects/f1insight-results.png",
      alt: "F1InsightAI live application interface showing generated SQL, driver win table, per-query RAG proxy diagnostics, and TiDB Cloud 701,694-row footer",
      caption:
        "Live application capture. Note: per-query MRR 1.00 is a generated-SQL proxy (independent eval: 39/40 matches, dense MRR@7 0.888); footer shows 701,694 live rows vs. 701,433 frozen eval snapshot (+261 delta).",
      width: 1920,
      height: 1080,
    },
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot",
        external: true,
      },
      {
        label: "Evaluation Report",
        href: "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
        external: true,
      },
      {
        label: "Live HF Space",
        href: "https://huggingface.co/spaces/RiverStead/Text-to-SQL_RAG_Chatbot",
        external: true,
      },
    ],
  },
  {
    slug: "vigil",
    code: "VS.02",
    number: "02",
    title: "Vigil",
    shortSubtitle: "Label-free drift attribution on PyPI (vigil-drift)",
    discipline: "Statistical ML · MLOps",
    year: "2026",
    period: "Jun–Nov 2026",
    antagonist: "The Null That Lied",
    verdict:
      "Replaced asymptotic correlation alarms that fired on 98.4% of clean NSL-KDD windows with Westfall–Young permutation calibration (3.4% FWER) and lifted CICIDS2017 two-feature Recall@3 from 65.0% to 95.0%.",
    narration:
      "Every detector fired. None of them should have. On five hundred genuine-null NSL-KDD windows, raw Pearson correlation raised 492 false alarms—while trained bottleneck autoencoders smeared a +0.5 SD shift so badly they scored 32.5% Recall@3 against an untrained network's 57.5%. I threw out asymptotic assumptions and calibrated directly against the data.",
    impactHeadline: "98.4% → 3.4%",
    impactDetail:
      "NSL-KDD genuine-null FWER across 500 windows (492 → 17 alarms); separately on CICIDS2017 two-feature permutations (n = 400), greedy vertex-cover edge-peeling lifts Recall@3 from 65.0% to 95.0%.",
    headlineFactId: "vigil_nslkdd_fwer",
    metricFactIds: [
      "vigil_nslkdd_fwer",
      "vigil_cicids_recall",
      "vigil_decomposed_latency",
    ],
    specPlate: {
      stack: [
        "Python",
        "PyTorch",
        "SciPy",
        "FastAPI",
        "Apache Kafka",
        "Apache Airflow",
        "MLflow",
        "PyPI",
      ],
      throughput: "7.6 ms Decomposed Copula-KS · 0.30–0.38 s B=199 alert calibration",
      tolerance:
        "NSL-KDD null FWER 3.4% (3.2%–5.8% across pools) · CICIDS2017 Recall@3 65.0% → 95.0%",
      knownLimits:
        "Synthetic/semi-synthetic feature-index localization, not supervised attack recall or causal discovery; capture-ordered CICIDS2017 autocorrelation breaks block_size=50 exchangeability (41.3% rejection). No publication claimed.",
    },
    problem:
      "Two silent failure modes corrupt unsupervised drift attribution: (1) trained bottleneck autoencoders smear subtle +0.5 SD univariate shifts across correlated outputs, dropping to 32.5% Recall@3 vs. 57.5% for an untrained AE; (2) asymptotic Fisher-z correlation tests collapse under heavy tails and ties, false-alarming on 98.4% of clean NSL-KDD windows (98.6% for naive hybrid).",
    contribution:
      "Diagnosed both failure regimes across 40-seed localization studies and 500-window genuine-null calibration sweeps, then shipped Decomposed Copula-KS (7.6 ms median at d=20, n=400) and Permutation-Calibrated Edge-Peeling inside vigil-drift on PyPI, paired with FastAPI, Kafka, Airflow, and MLflow example integrations.",
    architecture: [
      "Dual autoencoders (adaptive model A and frozen mirror A_KC) paired with Welch T-tests and KDE novelty monitors.",
      "Decomposed Copula-KS separates exact two-sample KS marginal tests from van der Waerden rank-normal Fisher-z relational checks in 7.6 ms median (d=20, n=400).",
      "Pooled-label Westfall–Young max-statistic permutation calibration controls genuine-null FWER to 3.4% on NSL-KDD (3.2%–5.8% across Gaussian, tied, t₃, and CICIDS2017 pools) in 0.30–0.38 s at alert time (B=199).",
      "Greedy vertex-cover edge-peeling isolates shifted features from unshifted correlated neighbors, lifting CICIDS2017 two-feature permutation Recall@3 from 65.0% to 95.0% (n=400, 40 seeds, Holm p < 0.05).",
    ],
    evaluationSummary:
      "Evaluated across strictly separated datasets: 500 genuine-null calibration trials per pool (Gaussian, tied, t₃, NSL-KDD, CICIDS2017), 40-seed (20 val + 20 held-out) CICIDS2017 two-feature permutation localization, and synthetic +0.5 SD univariate shift diagnostics.",
    limitations:
      "Recall@3 measures injected feature-index localization on synthetic and semi-synthetic windows—never supervised intrusion recall or causal discovery. Permutation p-values assume exchangeable draws; capture-ordered CICIDS2017 flows retain serial autocorrelation beyond 50 flows (41.3% rejection at block_size=50). No journal publication is claimed.",
    reproduce: {
      title: "Install vigil-drift & run calibrated attribution",
      commands: [
        "pip install vigil-drift",
        "git clone https://github.com/Venkateswara-Sahu/OWADD.git && cd OWADD",
        "pytest tests/",
        "cat docs/superpowers/calibrated-attribution-study-2026-10-24.md",
      ],
      note: "Latency artifact: artifacts/benchmarks/calibrated_cost.json · Study date: 24 Oct 2026.",
    },
    plate: "/plates/vigil.jpg",
    explodedPlate: "/plates/vigil-exploded.jpg",
    plateAlt:
      "Monochrome ink illustration of a machined black signal prism with two telemetry filaments crossing a single crimson calibration line",
    explodedAlt:
      "Exploded monochrome ink tear-down of the signal prism housing, internal glass prism, and detached calibration rods separated vertically",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/Venkateswara-Sahu/OWADD",
        external: true,
      },
      {
        label: "PyPI Package",
        href: "https://pypi.org/project/vigil-drift/",
        external: true,
      },
      {
        label: "Calibration Study",
        href: "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
        external: true,
      },
      {
        label: "Documentation",
        href: "https://venkateswara-sahu.github.io/OWADD/",
        external: true,
      },
    ],
  },
  {
    slug: "table-review",
    code: "VS.03",
    number: "03",
    title: "Table Review",
    shortSubtitle: "Local-first financial PDF-to-Excel workbench",
    discipline: "Document AI · Full-Stack",
    year: "2026",
    period: "Nov 2026",
    antagonist: "The Ledger That Doesn't Add Up",
    verdict:
      "Four-engine hybrid PDF extraction (native_fast ~15 ms/pg) coupled to a 2× DPR Optical Loupe, live Σ / Σ≈ / Σ! cross-footing checks, ~400 automated tests, and deterministic =SUM() Excel export with SHA-256 provenance.",
    narration:
      "An OCR tool that silently drops a minus sign or swallows a zero hands you a clean spreadsheet built on a −$10,000 lie. I built Table Review so no extracted cell stands alone: every number carries its exact PDF bounding box, every subtotal checks itself live, and every exported workbook ships with live =SUM() formulas and a SHA-256 manifest.",
    impactHeadline: "~15 ms/pg",
    impactDetail:
      "Zero-ML native_fast extraction for born-digital filings, backed by 4 hybrid routing modes, ~400 automated domain/E2E tests, and automatic Σ / Σ≈ / Σ! cross-footing.",
    headlineFactId: "tr_native_latency",
    metricFactIds: ["tr_native_latency", "tr_tests", "tr_engines"],
    specPlate: {
      stack: [
        "Python 3.12",
        "FastAPI",
        "Pydantic v2",
        "SQLAlchemy 2",
        "PostgreSQL",
        "Docling + RapidOCR",
        "Docker",
        "pytest + Playwright",
      ],
      throughput: "native_fast ~15 ms/pg · 1–20 pages/run hybrid router",
      tolerance:
        "~400 automated tests · 2× DPR bbox provenance · Σ / Σ≈ / Σ! cross-footing",
      knownLimits:
        "Born-digital vector PDFs use native_fast; degraded scans require Docling/RapidOCR or configured VLM and human inspection via the 2× loupe. Local-first; no hosted SLA.",
    },
    problem:
      "Black-box PDF-to-Excel converters strip source coordinates, fracture multi-page financial statements, mishandle accounting parentheses or multi-currency formats, and export static numbers with zero subtotal verification.",
    contribution:
      "Architected a local-first workbench pairing four extraction engines (native_fast ~15 ms/pg, warm persistent Docling + RapidOCR worker, opt-in grounded VLM, auto router) with a split-pane web review desk, 2× DPR Optical Source Loupe, Night Paper PDF filter, automatic Σ / Σ≈ / Σ! vertical and horizontal cross-footing, hardened read-only offline Docker worker, and deterministic ZIP/SHA-256 Excel export.",
    architecture: [
      "Zero-ML PDF outline browser, full-text search with bbox highlights, and 500-page candidate table scanner.",
      "4-engine hybrid router dispatches born-digital vector pages to native_fast (~15 ms/pg) and scanned pages to a warm Docling + RapidOCR worker or opt-in OpenAI-compatible VLM.",
      "Multi-page stitching and financial parser ($, €, £, ₹, ¥, accounting negatives, Indian/EU formats) drive automatic Σ / Σ≈ / Σ! cross-footing checks.",
      "Hardened local security (Argon2id auth, advisory-locked loopback onboarding, network-isolated read-only Docker worker) verified by ~400 pytest + Playwright tests and deterministic =SUM() ZIP/SHA-256 workbook exports.",
    ],
    evaluationSummary:
      "Verified across ~400 automated pytest domain, PostgreSQL integration, and acceptance suites alongside Ruff lint, Playwright E2E flows, and frozen literal/placement/association/geometry extraction benchmarks.",
    limitations:
      "Complex multi-line financial headers and degraded scans remain human-in-the-loop review cases—the 2× Optical Loupe and Σ! flags exist to surface ambiguity immediately rather than hide it. native_fast requires born-digital vector PDFs; no hosted SaaS SLA is claimed.",
    reproduce: {
      title: "Run Table Review test suite & local stack",
      commands: [
        "git clone https://github.com/Venkateswara-Sahu/table-review.git && cd table-review",
        "pytest",
        "docker compose up --build",
      ],
      note: "Worker container runs read-only and network-isolated by default; exports bundle deterministic =SUM() formulas and SHA-256 provenance.",
    },
    plate: "/plates/table-review.jpg",
    explodedPlate: "/plates/table-review-exploded.jpg",
    plateAlt:
      "Monochrome ink illustration of a machined black optical loupe with a crimson reticle over cotton-paper financial ledger grids",
    explodedAlt:
      "Exploded monochrome ink tear-down of an optical loupe separating its knurled barrel, glass lens elements, and crimson reticle ring vertically",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/Venkateswara-Sahu/table-review",
        external: true,
      },
    ],
  },
  {
    slug: "pid-intelligence",
    code: "VS.04",
    number: "04",
    title: "P&ID Intelligence",
    shortSubtitle: "Computer vision & spatial graphs for engineering drawings",
    discipline: "Computer Vision · Graphs",
    year: "2026",
    period: "Jul 2026",
    antagonist: "The Drawing No Machine Could Read",
    verdict:
      "Connected-component pre-filtering cut single-drawing OCR runtime from ~360s to 7s, feeding a NetworkX spatial proximity graph governed by 6 deterministic engineering rules (R001–R006).",
    narration:
      "Point full-image OCR at a dense piping schematic and it chews on pipe walls and vessel hatching for six minutes. Isolating text-like connected components first dropped a recorded drawing benchmark from ~360s to 7s—then six deterministic graph rules flag every low-confidence or orphan tag before an Excel Material Take-Off is written.",
    impactHeadline: "~360s → 7s",
    impactDetail:
      "Recorded single-drawing OCR runtime reduction via connected-component pre-filtering, paired with YOLOv8s symbol detection, NetworkX spatial graphs, and 6 deterministic validation rules (4 ★ GitHub).",
    headlineFactId: "pid_ocr_speedup",
    metricFactIds: ["pid_ocr_speedup", "pid_rules", "pid_stars"],
    specPlate: {
      stack: [
        "Python",
        "YOLOv8s",
        "Tesseract OCR",
        "OpenCV",
        "NetworkX",
        "LangGraph",
        "FastAPI",
        "Streamlit",
      ],
      throughput: "~360s → 7s single-drawing OCR benchmark (~50× faster)",
      tolerance: "6 deterministic rules (R001–R006) · R004 low-confidence flag · 4 ★ GitHub",
      knownLimits:
        "Human-in-the-loop prototype; single-drawing timing benchmark without multi-vendor corpus evaluation; plant-pid.png is an illustrative repository drawing (original DNE label untouched).",
    },
    problem:
      "Chemical Piping & Instrumentation Diagrams pack dense geometric linework next to tiny instrument tags, making naive full-image OCR slow (~6 minutes per sheet) and manual Material Take-Off transcription error-prone.",
    contribution:
      "Built an end-to-end prototype combining CLAHE preprocessing, YOLOv8s symbol detection, connected-component-guided Tesseract OCR (~360s → 7s in one recorded drawing benchmark), NetworkX spatial proximity mapping, 6 deterministic engineering validation rules (R001–R006), optional 3-node LangGraph/Groq Llama 3.3 70B review, and openpyxl Excel MTO export.",
    architecture: [
      "PDF-to-image ingestion with CLAHE contrast normalization and upscaling for dense technical linework.",
      "Parallel YOLOv8s symbol detection and OpenCV connected-component filtering isolate text-like regions before Tesseract OCR.",
      "Spatial proximity matching links parsed equipment/instrument tags (e.g., R-1001, E-1002, P-1001A/B) into a NetworkX relationship graph.",
      "Six deterministic validation rules (R001–R006) plus optional 3-node LangGraph review flag low-confidence edges and orphan nodes before openpyxl Excel export.",
    ],
    evaluationSummary:
      "Recorded one project drawing benchmark comparing connected-component-guided OCR (7 s) against the full-image Tesseract baseline (~360 s), with deterministic rule checks surfacing low-confidence extractions for human review.",
    limitations:
      "Human-in-the-loop prototype, not an autonomous industrial sign-off system. Detection depends on symbol conventions present in training data, dense small labels remain challenging, repeated raw timing logs across hardware were not archived, and the pipeline has not been validated across a multi-vendor plant corpus.",
    reproduce: {
      title: "Run P&ID Intelligence prototype locally",
      commands: [
        "git clone https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System.git",
        "cd P-ID-Processing-MTO-Extraction-System && pip install -r requirements.txt",
        "uvicorn app.main:app --reload",
      ],
      note: "Sample drawing public/projects/plant-pid.png is an illustrative methanol-to-DME stream-numbered process drawing from the repo (original DNE outlet label preserved untouched).",
    },
    plate: "/plates/pid-intelligence.jpg",
    explodedPlate: "/plates/pid-intelligence-exploded.jpg",
    plateAlt:
      "Monochrome ink illustration of a knurled matte-black rotary pressure valve and cylindrical manifold conduits over schematic rings with a crimson routing line",
    explodedAlt:
      "Exploded monochrome ink tear-down of a rotary pressure valve separating its knurled cap, gasket, valve body, and manifold conduits vertically",
    realCapture: {
      src: "/projects/plant-pid.png",
      alt: "Illustrative methanol-to-DME stream-numbered chemical process drawing from the repository with original DNE outlet label untouched",
      caption:
        "Illustrative methanol-to-DME stream-numbered process drawing from the repository (original DNE outlet text left untouched; no synthetic YOLO boxes overlaid).",
      width: 650,
      height: 394,
    },
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
        external: true,
      },
    ],
  },
  {
    slug: "ctr-predictor",
    code: "VS.05",
    number: "05",
    title: "CTR Predictor",
    shortSubtitle: "Audited leakage-free Criteo ranking pipeline",
    discipline: "Tabular ML · Ranking",
    year: "2026",
    period: "Sep–Nov 2025 · Rebuilt Oct 2026",
    antagonist: "My Own Leak",
    verdict:
      "Audited and discarded my own leaked v1 scores, rebuilt a 123-feature batch-independent pipeline with exact cross-split dedup (599,971 / 149,994 / 249,987), and evaluated LightGBM-63 once at 0.7605 ROC AUC.",
    narration:
      "I found the leak in my own model. I threw the score away. Historical v1 notebooks target-encoded across splits and leaned on batch-dependent serving stats—inflating offline numbers that could never survive production. I rebuilt all 123 features strictly on train, deduplicated across every split, and ran one protected evaluation on 249,987 held-out rows.",
    impactHeadline: "0.7605",
    impactDetail:
      "Leak-free held-out ROC AUC (+0.0019 / −0.0018, 95% row-bootstrap CI 0.7587–0.7624), 0.4857 log loss, 0.1581 Brier, and 184 ms warm 1-row local latency across 249,987 protected test rows.",
    headlineFactId: "ctr_auc",
    metricFactIds: ["ctr_auc", "ctr_logloss", "ctr_latency"],
    specPlate: {
      stack: [
        "Python",
        "LightGBM",
        "XGBoost",
        "Optuna",
        "scikit-learn",
        "Flask",
      ],
      throughput: "184 ms warm 1-row local latency · 187 ms batch-100",
      tolerance:
        "ROC AUC 0.7605 (+0.0019 / −0.0018, 95% CI) · Log loss 0.4857 · Brier 0.1581",
      knownLimits:
        "Bounded Criteo sample (599,971 / 149,994 / 249,987); row index is not a verified timestamp; feature hashing permits collisions; row-bootstrap omits advertiser/time clustering.",
    },
    problem:
      "Original v1 training notebooks applied pre-split target encoding and relied on batch-dependent serving statistics, leaking target labels across train/test boundaries and producing invalid offline scores.",
    contribution:
      "Audited and permanently retired the invalid v1 numbers, engineered a single deterministic 123-feature batch-independent pipeline (training-only medians/frequencies, deterministic BLAKE2b hashing, 5-fold out-of-fold target encoding excluding each row's fold, exact raw-feature cross-split deduplication), selected LightGBM-63 (threshold 0.28) on validation, and ran one protected test evaluation with saved predictions and checksum manifests.",
    architecture: [
      "Schema contract validates 13 numerical and 26 categorical raw Criteo fields before feature synthesis.",
      "Training-only medians, category frequencies, deterministic BLAKE2b hash buckets, and 5-fold OOF target encoding produce 123 batch-independent features fitted exclusively on train [0, 600k).",
      "Label-free exact raw-feature deduplication within and across splits yields 599,971 train / 149,994 validation / 249,987 held-out test rows beyond the historical 10M prefix.",
      "Validation-selected LightGBM-63 (threshold 0.28) evaluated once on 249,987 held-out rows without test-driven retuning; raw predictions, naive/logistic baselines, and checksum manifests saved in evidence/benchmark.json.",
    ],
    evaluationSummary:
      "Single protected test run on 249,987 exact-deduplicated rows: LightGBM-63 achieved 0.7605 ROC AUC (95% row-bootstrap CI 0.7587–0.7624), 0.4857 log loss, 0.1581 Brier score, 0.5516 average precision, and 184 ms warm 1-row median local latency (30 repeats).",
    limitations:
      "Bounded Criteo sample study, not a full-dataset benchmark or online causal CTR/revenue claim. Row order is not a confirmed timestamp, BLAKE2b hashing permits collisions, and row-bootstrap intervals omit advertiser/time clustering. Local latency excludes cold model loading, network latency, and concurrency overhead.",
    reproduce: {
      title: "Inspect frozen benchmark evidence & checksums",
      commands: [
        "git clone https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer.git",
        "cd CTR_Predictor_and_Scorer",
        "cat evidence/benchmark.json",
      ],
      note: "Frozen zero-based windows: train [0, 600000), val [1000000, 1150000), test [10000001, 10250001). Hosted demo omitted while hibernated; inspect reproducible evidence directly in GitHub.",
    },
    plate: "/plates/ctr-predictor.jpg",
    explodedPlate: "/plates/ctr-predictor-exploded.jpg",
    plateAlt:
      "Monochrome ink illustration of a voided ranking ledger sheet and machined matte-black rejection stamp bisected by a single crimson strikethrough line",
    explodedAlt:
      "Exploded monochrome ink tear-down separating the discarded top ranking sheet, machined rejection stamp, brass calibration weight, and clean audit sheet vertically",
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer",
        external: true,
      },
      {
        label: "Benchmark Evidence JSON",
        href: "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
        external: true,
      },
    ],
  },
];

export const DISCIPLINES: DisciplineEntry[] = [
  {
    number: "01",
    title: "Agentic & Retrieval",
    items: [
      "LangGraph state graphs",
      "FAISS schema RAG",
      "Error-guided SQL reflection",
      "Grounded VLM adapters",
      "Independent eval harnesses",
    ],
    proof: "F1InsightAI (39/40) · Table Review",
  },
  {
    number: "02",
    title: "Statistical ML & Drift",
    items: [
      "PyTorch dual autoencoders",
      "Decomposed Copula-KS",
      "Westfall–Young FWER",
      "LightGBM & XGBoost",
      "Leakage-free feature pipelines",
    ],
    proof: "Vigil (PyPI) · CTR Predictor (0.7605)",
  },
  {
    number: "03",
    title: "Document AI & Vision",
    items: [
      "Native PDF vector geometry",
      "Docling + RapidOCR",
      "YOLOv8s symbol detection",
      "CC-guided Tesseract OCR",
      "NetworkX spatial graphs",
    ],
    proof: "Table Review (~15 ms/pg) · P&ID (~360s → 7s)",
  },
  {
    number: "04",
    title: "Production Systems",
    items: [
      "Python 3.12 & FastAPI",
      "Pydantic v2 & SQLAlchemy 2",
      "PostgreSQL & TiDB Cloud",
      "Hardened Docker workers",
      "Kafka · Airflow · MLflow",
    ],
    proof: "~400 tests · vigil-drift PyPI · CI",
  },
];

export const CHRONOLOGY: ChronologyEntry[] = [
  {
    period: "Nov 2026",
    role: "Creator & Systems Architect",
    organization: "Table Review · Open Source",
    detail:
      "Built a local-first financial PDF-to-Excel workbench with 4-engine hybrid routing (native_fast ~15 ms/pg), 2× DPR Optical Loupe, automatic Σ / Σ≈ / Σ! cross-footing, hardened read-only Docker worker, and ~400 automated tests.",
    links: [
      {
        label: "Repository",
        href: "https://github.com/Venkateswara-Sahu/table-review",
        external: true,
      },
    ],
  },
  {
    period: "Jun–Nov 2026",
    role: "Creator & Package Author",
    organization: "Vigil (vigil-drift) · PyPI",
    detail:
      "Published label-free drift attribution library; diagnosed bottleneck AE univariate smearing (32.5% vs. 57.5% untrained) and Fisher-z null inflation (98.4% false alarms on NSL-KDD), shipping Decomposed Copula-KS and Westfall–Young Permutation-Calibrated Edge-Peeling.",
    links: [
      {
        label: "PyPI",
        href: "https://pypi.org/project/vigil-drift/",
        external: true,
      },
      {
        label: "Docs",
        href: "https://venkateswara-sahu.github.io/OWADD/",
        external: true,
      },
    ],
  },
  {
    period: "Jan–May 2026",
    role: "Generative AI Intern",
    organization: "TransOrg Analytics (Pickl.AI) × LPU",
    detail:
      "Led technical implementation of F1InsightAI, a 9-node LangGraph Text-to-SQL system over 701,433 Formula 1 records in 14 TiDB Cloud tables—independently evaluated in Oct 2026 at 39/40 (97.5%) reference matches.",
    links: [
      {
        label: "Live HF Space",
        href: "https://huggingface.co/spaces/RiverStead/Text-to-SQL_RAG_Chatbot",
        external: true,
      },
    ],
  },
  {
    period: "Aug 2022–Jun 2026",
    role: "B.Tech (Hons.) Computer Science & Engineering",
    organization: "Lovely Professional University · CGPA 8.38/10",
    detail:
      "Specialization in Data Science and Data Engineering. Coursework and independent engineering focused on statistical ML, retrieval architectures, computer vision, and reproducible evaluation.",
  },
];

export const AUTHORS_NOTE = {
  heading: "Author's Note",
  subhead: "Vol. 1 Afterword · Neelapalli, Andhra Pradesh, India",
  body: "I am a 2026 B.Tech (Hons.) CSE graduate from Lovely Professional University (CGPA 8.38/10) and former Generative AI Intern at TransOrg Analytics (Pickl.AI) × LPU. When an evaluation looks too flattering, I assume the pipeline is lying until I inspect the rows, the null distribution, or the split boundary. Every chapter in this volume exists because a silent failure tried to slip past.",
  tastes: [
    {
      index: "01",
      label: "Vertical Panels",
      note: "Six+ years reading manga and manhwa daily—where the ink contrast, panel gutters, and slow-burn pacing of this volume come from.",
    },
    {
      index: "02",
      label: "Hardware & IEM Tolerances",
      note: "Frequency-response graphs, flagship build tolerances, and material honesty. Zero tolerance for gimmicks or marketing bloat.",
    },
    {
      index: "03",
      label: "Formula 1 & Slow Cinema",
      note: "Race-weekend telemetry (the direct spark for F1InsightAI) and atmospheric, tightly framed cinema where tension beats volume.",
    },
  ],
} as const;

export function getChapterBySlug(slug: string): Chapter | undefined {
  return CHAPTERS.find((chapter) => chapter.slug === slug);
}

export function getNextChapter(slug: string): Chapter {
  const index = CHAPTERS.findIndex((chapter) => chapter.slug === slug);
  if (index === -1) return CHAPTERS[0];
  return CHAPTERS[(index + 1) % CHAPTERS.length];
}
