#!/usr/bin/env node
/**
 * CI facts & honesty linter for V/S monograph portfolio.
 * Run: node scripts/check-facts.mjs
 *
 * Verifies:
 * 1. Zero retired or forbidden claims anywhere under src/.
 * 2. Zero banned marketing fluff words under src/content/.
 * 3. Every FactId referenced in src/content/chapters.ts exists in src/content/facts.ts.
 * 4. Every FactEntry in src/content/facts.ts includes all required provenance fields.
 * 5. Hibernated CTR Streamlit link is not referenced in src/content/chapters.ts.
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const FACTS_PATH = path.join(SRC_DIR, "content", "facts.ts");
const CHAPTERS_PATH = path.join(SRC_DIR, "content", "chapters.ts");

const SCAN_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".json",
  ".md",
]);

const FORBIDDEN_PATTERNS = [
  { label: "0.9067 (retired leaked CTR score)", regex: /0\.9067/g },
  { label: "Unitech (excluded curricular funding claim)", regex: /\bUnitech\b/gi },
  { label: "1,00,000 (excluded Unitech amount)", regex: /1,00,000/g },
  { label: "Kaggriculture (excluded one-time activity)", regex: /\bKaggriculture\b/gi },
  { label: "fwer: 5.0 (fabricated AE FWER bug)", regex: /fwer\s*:\s*5\.0/gi },
  { label: "$-10,000 (improper minus sign; use −$10,000)", regex: /\$-10,000/g },
];

const BANNED_FLUFF_PATTERNS = [
  { label: "passionate", regex: /\bpassionate\b/gi },
  { label: "cutting-edge", regex: /\bcutting[- ]edge\b/gi },
  { label: "leverage", regex: /\bleverage[ds]?\b/gi },
  { label: "seamless", regex: /\bseamless(?:ly)?\b/gi },
];

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      results.push(...walkFiles(full));
    } else if (SCAN_EXTENSIONS.has(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

const errors = [];
const files = walkFiles(SRC_DIR);

// 1. Scan all src/ files for retired/forbidden strings (excluding unit tests that explicitly assert absence)
for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const isAbsenceTest =
    rel.endsWith(".test.ts") || rel.endsWith(".test.tsx");
  const text = fs.readFileSync(file, "utf8");

  if (!isAbsenceTest) {
    for (const { label, regex } of FORBIDDEN_PATTERNS) {
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const line = lineNumberAt(text, match.index);
        errors.push(`${rel}:${line} contains forbidden pattern: ${label}`);
      }
    }
  }

  // 2. Scan src/content/ for banned fluff words
  if (rel.startsWith("src/content/")) {
    for (const { label, regex } of BANNED_FLUFF_PATTERNS) {
      regex.lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        const line = lineNumberAt(text, match.index);
        errors.push(`${rel}:${line} contains banned fluff word: "${label}"`);
      }
    }
  }
}

// 3. Parse FactIds from src/content/facts.ts
if (!fs.existsSync(FACTS_PATH)) {
  errors.push("Missing src/content/facts.ts");
}
if (!fs.existsSync(CHAPTERS_PATH)) {
  errors.push("Missing src/content/chapters.ts");
}

let factIds = new Set();
let referencedFactIds = new Set();

if (fs.existsSync(FACTS_PATH) && fs.existsSync(CHAPTERS_PATH)) {
  const factsSrc = fs.readFileSync(FACTS_PATH, "utf8");
  const chaptersSrc = fs.readFileSync(CHAPTERS_PATH, "utf8");

  // Extract all `id: "<fact_id>"` entries from FACTS object
  const factsObjStart = factsSrc.indexOf("export const FACTS");
  const factsBody = factsObjStart >= 0 ? factsSrc.slice(factsObjStart) : factsSrc;

  const entryIdRegex = /\bid\s*:\s*"([a-z0-9_]+)"/g;
  let m;
  while ((m = entryIdRegex.exec(factsBody)) !== null) {
    factIds.add(m[1]);
  }

  // Verify each FactEntry declares required provenance keys
  const requiredFields = [
    "id",
    "value",
    "label",
    "n",
    "test",
    "source",
    "date",
    "limit",
  ];
  for (const id of factIds) {
    const anchor = new RegExp(`\\b${id}\\s*:\\s*\\{([\\s\\S]*?)\\n  \\},`);
    const blockMatch = anchor.exec(factsBody);
    if (!blockMatch) {
      errors.push(`src/content/facts.ts: could not locate entry block for "${id}"`);
      continue;
    }
    const block = blockMatch[1];
    for (const field of requiredFields) {
      const fieldRe = new RegExp(`\\b${field}\\s*:\\s*(?:"[^"]+"|\\n\\s*"[^"]+")`);
      if (!fieldRe.test(block)) {
        errors.push(
          `src/content/facts.ts: fact "${id}" is missing non-empty required field "${field}"`,
        );
      }
    }
  }

  // Extract all FactId references in src/content/chapters.ts
  const singleRefRegex = /\b(?:headlineFactId|factId)\s*:\s*"([a-z0-9_]+)"/g;
  while ((m = singleRefRegex.exec(chaptersSrc)) !== null) {
    referencedFactIds.add(m[1]);
  }

  const arrayRefRegex = /\bmetricFactIds\s*:\s*\[([^\]]+)\]/g;
  while ((m = arrayRefRegex.exec(chaptersSrc)) !== null) {
    const inner = m[1];
    const strRegex = /"([a-z0-9_]+)"/g;
    let sm;
    while ((sm = strRegex.exec(inner)) !== null) {
      referencedFactIds.add(sm[1]);
    }
  }

  for (const refId of referencedFactIds) {
    if (!factIds.has(refId)) {
      errors.push(
        `src/content/chapters.ts references missing FactId "${refId}" (not found in src/content/facts.ts)`,
      );
    }
  }

  // 5. Ensure hibernated Streamlit link is omitted from chapters.ts
  if (chaptersSrc.includes("ctrpredictor.streamlit.app")) {
    errors.push(
      "src/content/chapters.ts includes hibernated ctrpredictor.streamlit.app link; link directly to GitHub repo & evidence/benchmark.json instead.",
    );
  }
}

if (errors.length > 0) {
  console.error(`[check-facts] FAIL — ${errors.length} violation(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `[check-facts] PASS — scanned ${files.length} files, verified ${factIds.size} facts and ${referencedFactIds.size} chapter fact references.`,
);
