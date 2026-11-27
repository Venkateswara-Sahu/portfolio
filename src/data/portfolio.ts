export interface ExternalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
  evidenceHref: string;
}

export interface ProjectWork {
  slug: string;
  number: string;
  chapter: string;
  title: string;
  shortSubtitle: string;
  discipline: string;
  year: string;
  period: string;
  headlineFigure: string;
  headlineCaption: string;
  plate: string;
  plateAlt: string;
  realCapture?: {
    src: string;
    alt: string;
    caption: string;
  };
  summary: string;
  problem: string;
  contribution: string;
  architecture: string[];
  evaluationSummary: string;
  metrics: VerifiedMetric[];
  limitations: string;
  stack: string[];
  links: ExternalLink[];
}

export interface DisciplineColumn {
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

export interface NoiseToVerifiedEntry {
  id: string;
  system: string;
  slug: string;
  before: string;
  after: string;
  mechanism: string;
}

export interface ColophonNote {
  index: string;
  label: string;
  note: string;
}

export const SITE_LINKS = {
  resume: "/resumes/Venkateswara_Sahu_Applied_AI_Resume.pdf",
  github: "https://github.com/Venkateswara-Sahu",
  linkedin: "https://www.linkedin.com/in/venkateswara-sahu/",
  huggingFace: "https://huggingface.co/RiverStead",
  pypi: "https://pypi.org/project/vigil-drift/",
  email: "venkateswarsahu000@gmail.com",
} as const;

export const PORTFOLIO = {
  identity: {
    firstName: "Venkateswara",
    lastName: "Sahu",
    fullName: "Venkateswara Sahu",
    role: "Applied AI & Machine Learning Engineer",
    location: "Neelapalli, Andhra Pradesh, India",
    availability: "Open to full-time AI / ML roles — India & Remote",
    heroLead:
      "Engineering verifiable AI systems—from local-first Document AI and concept-drift attribution to evaluated LangGraph pipelines.",
    manifesto:
      "Most AI demos break the moment someone checks the numbers. I build applied machine learning systems designed to hold up under scrutiny—linking every extracted cell, drift signal, and generated SQL query back to inspectable evidence.",
    credentialLine:
      "B.Tech (Hons.) CSE (Data Science & Data Engineering), LPU · CGPA 8.38 · Author of vigil-drift on PyPI · Ex-Generative AI Intern, TransOrg Analytics (Pickl.AI)",
    bio:
      "I am a Computer Science graduate focused on applied machine learning, statistical reliability, and document & retrieval systems. When an evaluation looks too flattering, I audit the pipeline until the leak or failure mode is exposed—and ship the fix with tests and reproducible artifacts.",
  },

  noiseToVerified: [
    {
      id: "01",
      system: "Vigil · NSL-KDD Null Calibration",
      slug: "vigil",
      before: "98.4% false alarms",
      after: "3.4% FWER",
      mechanism:
        "Replaced asymptotic Fisher-z correlation tests with pooled-label Westfall–Young permutation calibration across 500 genuine-null windows.",
    },
    {
      id: "02",
      system: "CTR Predictor · Leakage Audit",
      slug: "ctr-predictor",
      before: "Invalid leaked v1",
      after: "0.7605 ROC AUC",
      mechanism:
        "Discarded pre-split target-encoded scores, rebuilt a batch-independent 123-feature pipeline, and evaluated once on 249,987 held-out rows.",
    },
    {
      id: "03",
      system: "P&ID Intelligence · OCR Latency",
      slug: "pid-intelligence",
      before: "~360s full-image",
      after: "7s guided OCR",
      mechanism:
        "Isolated text-like regions via connected-component pre-filtering before Tesseract OCR and spatial proximity graphing.",
    },
  ] as NoiseToVerifiedEntry[],

  projects: [
    {
      slug: "table-review",
      number: "01",
      chapter: "CH. 01",
      title: "Table Review",
      shortSubtitle: "Local-first financial PDF-to-Excel workbench",
      discipline: "Document AI · Full-Stack",
      year: "2026",
      period: "Nov 2026",
      headlineFigure: "~15 ms/pg",
      headlineCaption: "Zero-ML native PDF extraction · ~400 domain tests",
      plate: "/plates/table-review.jpg",
      plateAlt:
        "Japanese sumi-ink monochrome print of a machined black optical loupe with a crimson reticle resting over layered cotton-paper financial ledger grids",
      summary:
        "A local-first financial PDF-to-Excel workbench that places a spreadsheet-grade review desk beside the original PDF page, links every cell back to its exact bounding-box coordinates, verifies financial subtotals automatically, and exports audit-ready Excel workbooks with live =SUM() formulas.",
      problem:
        "Financial analysts lose hours checking black-box OCR exports that silently drop source coordinates, fracture multi-page statements, and misalign accounting negatives or subtotals.",
      contribution:
        "Architected a four-engine hybrid extraction backend (native_fast ~15 ms/page, persistent Docling + RapidOCR worker, opt-in grounded VLM, auto router), React 19 split-pane review desk with 2× DPR Optical Source Loupe and Night Paper mode, automatic Σ / Σ≈ / Σ! cross-footing checks, hardened offline Docker worker, and deterministic ZIP/SHA-256 workbook provenance.",
      architecture: [
        "Instant zero-ML PDF outline browser, full-text search with page bounding-box highlights, and 500-page candidate table scanner.",
        "Hybrid extraction router dispatching born-digital pages to native_fast (~15 ms/page) and complex scans to a warm Docling + RapidOCR worker or opt-in VLM.",
        "Multi-page table stitching and multi-currency financial parser ($, €, £, ₹, ¥, accounting negatives, Indian/EU numbering) with automatic vertical and horizontal cross-footing verification.",
        "Hardened local-first security: Argon2id credentials, advisory-locked loopback first-run onboarding, read-only network-isolated Docker worker, and ~400 automated pytest + Playwright checks.",
      ],
      evaluationSummary:
        "Verified across ~400 fast domain unit tests, PostgreSQL integration and acceptance suites, Playwright end-to-end checks, and frozen literal/placement/association/geometry extraction benchmarks.",
      metrics: [
        {
          value: "~15 ms/pg",
          label: "Native PDF extraction",
          context:
            "Zero-ML digital vector/text extractor returning cell bounding boxes and captions without downloading large model weights.",
          evidenceHref: "https://github.com/Venkateswara-Sahu/table-review",
        },
        {
          value: "~400",
          label: "Domain test suite",
          context:
            "Automated pytest domain, integration, and acceptance suites paired with Ruff lint and Playwright E2E coverage.",
          evidenceHref: "https://github.com/Venkateswara-Sahu/table-review",
        },
        {
          value: "4 engines",
          label: "Hybrid routing modes",
          context:
            "native_fast, warm Docling + RapidOCR, opt-in OpenAI-compatible VLM, and automatic page-level routing across 1–20 pages/run.",
          evidenceHref: "https://github.com/Venkateswara-Sahu/table-review",
        },
      ],
      limitations:
        "Complex multi-line financial headers or degraded scans still require human inspection against the 2× optical loupe and PDF highlight. native_fast targets born-digital vector PDFs; scanned pages require Docling/OCR or a configured VLM backend. No hosted SLA is claimed.",
      stack: [
        "Python 3.12",
        "FastAPI",
        "Docling + RapidOCR",
        "PostgreSQL",
        "React 19",
        "TypeScript",
        "TanStack Query",
        "Docker",
        "Playwright",
      ],
      links: [
        {
          label: "GitHub Repository",
          href: "https://github.com/Venkateswara-Sahu/table-review",
          external: true,
        },
      ],
    },
    {
      slug: "vigil",
      number: "02",
      chapter: "CH. 02",
      title: "Vigil",
      shortSubtitle: "Label-free drift attribution on PyPI (vigil-drift)",
      discipline: "Statistical ML · MLOps",
      year: "2026",
      period: "Jun–Nov 2026",
      headlineFigure: "65% → 95%",
      headlineCaption: "CICIDS2017 Recall@3 via calibrated edge peeling · 3.4% null FWER",
      plate: "/plates/vigil.jpg",
      plateAlt:
        "Japanese sumi-ink monochrome print of a machined black signal prism with two black telemetry filaments peeling across a single crimson calibration hairline",
      summary:
        "An open-source Python library published on PyPI for unsupervised concept-drift detection and feature-level root-cause attribution—combining dual autoencoders with Decomposed Copula-KS and Permutation-Calibrated Edge-Peeling.",
      problem:
        "Standard bottleneck autoencoders fail on subtle univariate shifts (32.5% Recall@3) due to cross-feature error smearing, while asymptotic Fisher-z correlation tests false-alarm 98.4% of the time on genuine-null heavy-tailed network flows.",
      contribution:
        "Diagnosed both failure regimes across 40-seed and 500-trial null-calibration studies, then built Decomposed Copula-KS (7.6 ms median) and pooled-label Westfall–Young Permutation-Calibrated Edge-Peeling inside vigil-drift, alongside a FastAPI service, Streamlit Signal Observatory, Kafka streaming consumer, and Airflow retraining DAG.",
      architecture: [
        "Dual autoencoders (adaptive model A and frozen reference mirror A_KC) paired with replicated Welch T-tests and KDE novelty detection.",
        "Decomposed Copula-KS attribution: exact two-sample KS for marginal shifts combined with van der Waerden rank-normal Fisher-z differences for relational shifts in 7.6 ms (d=20, n=400).",
        "Permutation-Calibrated mode: pooled-label Westfall–Young max-statistic p-values controlling FWER at 3.2%–5.8% across Gaussian, tied, t₃, and CICIDS2017 pools (3.4% on normal-only NSL-KDD).",
        "Greedy vertex-cover edge peeling separates permuted features from unshifted correlated partners, lifting CICIDS2017 two-feature permutation Recall@3 from 65.0% to 95.0%.",
      ],
      evaluationSummary:
        "Benchmarked across 40 seeds (20 validation + 20 untouched held-out test seeds across synthetic and CICIDS2017 splits) plus 500 genuine-null calibration trials and 5-seed NSL-KDD streaming comparisons against river baselines.",
      metrics: [
        {
          value: "65% → 95%",
          label: "Calibrated Recall@3",
          context:
            "CICIDS2017 two-feature permutation localization lift via greedy vertex-cover edge peeling (n=400, Holm p < 0.05).",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
        },
        {
          value: "3.4%",
          label: "NSL-KDD null FWER",
          context:
            "Controlled below nominal 5% across 500 genuine-null windows, vs. 98.4% raw Pearson and 98.6% naive hybrid false alarms.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/OWADD/blob/main/docs/superpowers/calibrated-attribution-study-2026-10-24.md",
        },
        {
          value: "7.6 ms",
          label: "Decomposed latency",
          context:
            "Median attribution runtime at d=20, n=400 (0.30–0.38 s for B=199 permutation-calibrated mode at alert time).",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/OWADD/blob/main/artifacts/benchmarks/calibrated_cost.json",
        },
      ],
      limitations:
        "Recall@3 and MRR measure localization of injected feature indices on synthetic and semi-synthetic CICIDS2017 windows, not supervised attack recall or causal discovery. On capture-ordered CICIDS2017 windows, serial autocorrelation extends past 50 flows (41.3% rejection at block_size=50), so calibrated p-values require exchangeable draws. No journal publication is claimed.",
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
          label: "Documentation",
          href: "https://venkateswara-sahu.github.io/OWADD/",
          external: true,
        },
      ],
    },
    {
      slug: "f1insightai",
      number: "03",
      chapter: "CH. 03",
      title: "F1InsightAI",
      shortSubtitle: "Evaluated 9-node LangGraph Text-to-SQL agent",
      discipline: "Agentic AI · Retrieval",
      year: "2026",
      period: "Jan–May 2026 · Eval Oct 2026",
      headlineFigure: "39 / 40",
      headlineCaption: "Reference-result matches · 0.888 dense MRR@7",
      plate: "/plates/f1insightai.jpg",
      plateAlt:
        "Japanese sumi-ink monochrome print of a matte-black carbon Formula 1 front wing resting on layered drafting sheets traced by a single crimson trajectory curve",
      realCapture: {
        src: "/projects/f1insight-results.png",
        alt: "F1InsightAI live application interface displaying generated SQL, result table, and retrieval diagnostics",
        caption:
          "Actual application interface displaying generated SQL, query results, and runtime diagnostics.",
      },
      summary:
        "An evaluated nine-node LangGraph workflow translating natural-language Formula 1 questions into validated read-only SQL across 701,433 records in 14 TiDB Cloud tables, served through a Dockerized Flask API and public Hugging Face Space.",
      problem:
        "Multi-table relational schemas flood language models with irrelevant definitions, triggering hallucinated columns, invalid joins, and unsafe query execution.",
      contribution:
        "Led technical implementation during the TransOrg Analytics (Pickl.AI) × LPU industry internship—designing the 9-node LangGraph state graph, enriched FAISS sub-schema retrieval with table co-occurrence rules, read-only SQL policy guard, error-guided reflection retry path, Flask API, and live demo.",
      architecture: [
        "Intent classifier routes conversational turns separately from relational SQL synthesis.",
        "Enriched FAISS schema retrieval and table co-occurrence rules focus 14 Formula 1 tables into relevant sub-schemas (dense MRR@7 improved 0.678 → 0.888).",
        "Application-level SQL validation enforces read-only SELECT execution and outer row caps before querying TiDB Cloud.",
        "Error-guided reflection loop catches database exceptions (recovering 5/5 injected invalid-column probes) and returns answers with inspectable SQL traces.",
      ],
      evaluationSummary:
        "Independently evaluated in October 2026 on 40 separate authored SQL questions (after 20 development queries) against reference SQL/results on a frozen 701,433-row MySQL copy of the original 14-table Formula 1 snapshot.",
      metrics: [
        {
          value: "39 / 40",
          label: "Reference matches",
          context:
            "97.5% first-attempt and 97.5% final reference-result matches across all 40 evaluation queries; 5/5 separate invalid-column probes recovered.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
        },
        {
          value: "0.888",
          label: "Dense MRR@7",
          context:
            "Independent-label retrieval lift from 0.678 plain to 0.888 enriched (macro Recall@7 0.838 → 0.950) on identical embeddings and snapshot.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
        },
        {
          value: "701,433",
          label: "Indexed F1 rows",
          context:
            "Fourteen Formula 1 relational tables covering races from 1950 to 2024 in TiDB Cloud and the frozen evaluation snapshot.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot/blob/f627442cacb4ee9c3c0b504b0d5fa1ffebc539b5/docs/evaluation/results.md",
        },
      ],
      limitations:
        "Small authored single-domain F1 study with related development and evaluation query patterns—does not establish arbitrary-schema SQL accuracy. Controlled probes are reported separately from natural retry recovery, and multi-user authentication / production TiDB grants remain outside prototype scope.",
      stack: [
        "Python",
        "LangGraph",
        "FAISS",
        "TiDB Cloud",
        "Groq API",
        "Flask",
        "Docker",
      ],
      links: [
        {
          label: "GitHub Repository",
          href: "https://github.com/Venkateswara-Sahu/AI_Powered_Text-to-SQL_RAG_Chatbot",
          external: true,
        },
        {
          label: "Live Demo",
          href: "https://huggingface.co/spaces/RiverStead/Text-to-SQL_RAG_Chatbot",
          external: true,
        },
      ],
    },
    {
      slug: "pid-intelligence",
      number: "04",
      chapter: "CH. 04",
      title: "P&ID Intelligence",
      shortSubtitle: "Computer vision & spatial graphs for engineering drawings",
      discipline: "Computer Vision · Graphs",
      year: "2026",
      period: "Jul 2026",
      headlineFigure: "~360s → 7s",
      headlineCaption: "Connected-component OCR benchmark · 4★ GitHub",
      plate: "/plates/pid-intelligence.jpg",
      plateAlt:
        "Japanese sumi-ink monochrome print of a knurled matte-black rotary pressure valve and cylindrical manifold conduits over schematic rings with a crimson routing line",
      realCapture: {
        src: "/projects/plant-pid.png",
        alt: "Sample Piping and Instrumentation Diagram from the repository",
        caption:
          "Sample input engineering drawing from the repository (illustrative input, not an industrial validation corpus).",
      },
      summary:
        "A computer-vision and spatial-graph prototype converting dense Piping & Instrumentation Diagrams into reviewable Material Take-Off spreadsheets using YOLOv8, connected-component-guided OCR, NetworkX, and deterministic engineering rules.",
      problem:
        "Industrial schematics interweave piping geometry with tiny instrument tags, making naive full-image OCR painfully slow (~6 minutes per sheet) and manual takeoff error-prone.",
      contribution:
        "Built an end-to-end pipeline pairing custom YOLOv8s symbol detection with connected-component text pre-filtering (cutting OCR runtime from ~360 s to 7 s in one project benchmark), spatial proximity matching in NetworkX, six deterministic validation rules, optional LangGraph/Llama 3.3 70B review, and openpyxl Excel export.",
      architecture: [
        "PDF-to-image ingestion with CLAHE contrast normalization and upscaling for dense technical linework.",
        "Parallel YOLOv8s symbol detection and connected-component analysis isolating text-like blobs before Tesseract OCR.",
        "Spatial proximity engine associates parsed tags (e.g., FV-101, PI-202) to nearest equipment symbols in a NetworkX relationship graph.",
        "Six deterministic engineering rules plus optional 3-node LangGraph validation flag low-confidence relationships before Excel MTO generation.",
      ],
      evaluationSummary:
        "Benchmarked connected-component-guided OCR against the full-image OCR baseline on the project drawing setup (~360 s → 7 s), with deterministic rule checks flagging low-confidence entities for human review.",
      metrics: [
        {
          value: "~360s → 7s",
          label: "OCR benchmark",
          context:
            "Recorded single-drawing benchmark comparing connected-component-guided OCR against full-image baseline (~50× faster).",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
        },
        {
          value: "6 rules",
          label: "Deterministic checks",
          context:
            "Covers tag completeness, uniqueness, loop integrity, confidence flagging (R004), orphan nodes, and valve connections.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
        },
        {
          value: "4 ★",
          label: "Open-source signal",
          context:
            "Public FastAPI + Streamlit prototype with interactive graph visualization and structured Excel MTO export.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/P-ID-Processing-MTO-Extraction-System",
        },
      ],
      limitations:
        "Human-in-the-loop prototype rather than an autonomous industrial sign-off tool. Detection depends on symbol conventions present in training data, dense small labels remain challenging, and it has not been evaluated across a representative multi-vendor drawing corpus.",
      stack: [
        "Python",
        "YOLOv8",
        "Tesseract OCR",
        "OpenCV",
        "NetworkX",
        "LangGraph",
        "FastAPI",
        "Streamlit",
      ],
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
      number: "05",
      chapter: "CH. 05",
      title: "CTR Predictor",
      shortSubtitle: "Audited leakage-free Criteo ranking pipeline",
      discipline: "Tabular ML · Ranking",
      year: "2026",
      period: "Sep–Nov 2025 · Rebuilt Oct 2026",
      headlineFigure: "0.7605",
      headlineCaption: "Leak-free held-out ROC AUC across 249,987 rows",
      plate: "/plates/ctr-predictor.jpg",
      plateAlt:
        "Japanese sumi-ink monochrome print of seven ascending matte-black calibration gauge blocks on drafting sheets bisected by a crimson threshold hairline",
      summary:
        "A Criteo click-prediction and candidate-ranking system rebuilt from scratch after auditing and discarding pre-split target-label leakage—sharing one deterministic 123-feature pipeline across offline evaluation, Flask, and Streamlit.",
      problem:
        "Historical v1 notebooks suffered from pre-split target encoding leakage and batch-dependent serving statistics, inflating offline scores into numbers that could not hold up in production.",
      contribution:
        "Audited and retired the invalid v1 scores, rebuilt a batch-independent 123-feature pipeline (training-only medians/frequencies, deterministic BLAKE2b hashing, 5-fold out-of-fold target encoding, exact cross-split deduplication), evaluated once on 249,987 protected test rows, and served the validation-selected LightGBM-63 model.",
      architecture: [
        "Schema validation across 13 numerical and 26 categorical raw Criteo fields.",
        "Training-fitted, batch-independent 123-feature pipeline fitted exclusively on train [0, 600k) with 5-fold OOF target encoding and deterministic BLAKE2b hashing.",
        "Exact raw-feature deduplication within and across splits (599,971 train / 149,994 validation / 249,987 held-out test rows beyond the historical 10M prefix).",
        "Validation-selected LightGBM-63 (threshold 0.28) served via Flask API and live Streamlit app with saved raw predictions and checksums.",
      ],
      evaluationSummary:
        "Single protected evaluation on 249,987 held-out rows without test-driven retuning, saving raw predictions, naive and logistic baselines, calibration diagnostics, and checksum manifests.",
      metrics: [
        {
          value: "0.7605",
          label: "Held-out ROC AUC",
          context:
            "249,987 held-out rows with 95% row-bootstrap interval 0.7587–0.7624; evaluated once after model selection on validation.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
        },
        {
          value: "0.4857",
          label: "Test log loss",
          context:
            "Brier score 0.1581 and average precision 0.5516 for LightGBM-63 alongside saved naive and logistic baselines.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
        },
        {
          value: "184 ms",
          label: "Warm local latency",
          context:
            "Median one-row inference across 30 warmed repetitions (187 ms batch-100), preprocessing included.",
          evidenceHref:
            "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer/blob/main/evidence/benchmark.json",
        },
      ],
      limitations:
        "Bounded sample study rather than a full-dataset or causal online lift claim. Row order is not a verified timestamp, feature hashing allows collisions, and row-bootstrap intervals omit advertiser/time clustering. Local latency excludes network and concurrency overhead.",
      stack: [
        "Python",
        "LightGBM",
        "XGBoost",
        "Optuna",
        "scikit-learn",
        "Flask",
        "Streamlit",
      ],
      links: [
        {
          label: "GitHub Repository",
          href: "https://github.com/Venkateswara-Sahu/CTR_Predictor_and_Scorer",
          external: true,
        },
        {
          label: "Live App",
          href: "https://ctrpredictor.streamlit.app/",
          external: true,
        },
      ],
    },
  ] as ProjectWork[],

  disciplines: [
    {
      number: "01",
      title: "Agentic & Retrieval",
      items: [
        "LangGraph state graphs",
        "FAISS schema RAG",
        "Error-guided SQL retries",
        "Grounded VLM adapters",
        "Evaluation harnesses",
      ],
      proof: "F1InsightAI · Table Review",
    },
    {
      number: "02",
      title: "Statistical ML & Drift",
      items: [
        "PyTorch autoencoders",
        "Decomposed Copula-KS",
        "Westfall–Young FWER",
        "LightGBM & XGBoost",
        "Leakage-free pipelines",
      ],
      proof: "Vigil (PyPI) · CTR Predictor",
    },
    {
      number: "03",
      title: "Document AI & Vision",
      items: [
        "Docling + RapidOCR",
        "Native PDF geometry",
        "YOLOv8 symbol detection",
        "CC-guided Tesseract OCR",
        "NetworkX spatial graphs",
      ],
      proof: "Table Review · P&ID Intelligence",
    },
    {
      number: "04",
      title: "Production Systems",
      items: [
        "Python 3.12 & FastAPI",
        "React 19 & TypeScript",
        "PostgreSQL & TiDB Cloud",
        "Hardened Docker Compose",
        "Kafka · Airflow · MLflow",
      ],
      proof: "~400 tests · PyPI · CI/CD",
    },
  ] as DisciplineColumn[],

  chronology: [
    {
      period: "Nov 2026",
      role: "Creator & Systems Architect",
      organization: "Table Review · Open Source",
      detail:
        "Built a local-first financial PDF-to-Excel review workbench with hybrid native/Docling extraction, 2× optical source loupe, Σ cross-footing checks, hardened offline Docker worker, and ~400 automated tests.",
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
        "Published label-free drift monitoring library; diagnosed autoencoder error smearing and Fisher-z null miscalibration, then engineered Decomposed Copula-KS and Permutation-Calibrated Edge-Peeling.",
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
        "Led technical implementation of F1InsightAI, a 9-node LangGraph Text-to-SQL system over 701,433 Formula 1 records in TiDB Cloud—independently evaluated at 39/40 reference-result matches.",
      links: [
        {
          label: "Live Demo",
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
        "Specialization in Data Science and Data Engineering, focused on statistical machine learning, retrieval systems, computer vision, and reproducible ML engineering.",
    },
  ] as ChronologyEntry[],

  offTheClock: [
    {
      index: "01",
      label: "Vertical Panels",
      note: "Six+ years of daily manga & manhwa reading—where this portfolio's obsession with negative space, panel borders, and ink contrast comes from.",
    },
    {
      index: "02",
      label: "Hardware Tolerances",
      note: "Spec-sheet deep dives across flagship phones, IEM tuning graphs, and industrial hardware. Zero patience for cheap tolerances or marketing bloat.",
    },
    {
      index: "03",
      label: "Race Telemetry & Cinema",
      note: "Formula 1 race weekends (the direct inspiration behind F1InsightAI) and slow-burn atmospheric cinema.",
    },
  ] as ColophonNote[],
};

export function getProjectBySlug(slug: string): ProjectWork | undefined {
  return PORTFOLIO.projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectWork {
  const idx = PORTFOLIO.projects.findIndex((project) => project.slug === slug);
  if (idx === -1) return PORTFOLIO.projects[0];
  return PORTFOLIO.projects[(idx + 1) % PORTFOLIO.projects.length];
}
