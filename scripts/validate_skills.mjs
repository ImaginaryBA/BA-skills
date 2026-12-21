#!/usr/bin/env node
/**
 * Zero-dependency validator for BA-Skills repos and BA initiative workspaces.
 *
 * Usage:
 *   node scripts/validate_skills.mjs                       # Validate repo skills, docs, and worked example
 *   node scripts/validate_skills.mjs --workspace <path>    # Validate a specific BA initiative folder
 *   node scripts/validate_skills.mjs --strict              # Treat warnings as non-zero exit
 *   node scripts/validate_skills.mjs --self-test           # Run positive/negative self-tests on all rules
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_SKILL_LINES = 110;
const MAX_NEED_WORDS = 400;

const BO_ID_RE = /\bBO-\d+\b/g;
// Header line declaring requirement IDs owned by another register, e.g.
// **External IDs:** `TEAM-(?:FR|NFR|TR)-\d{3}` · team register, owned by the dev lead
const EXTERNAL_IDS_RE = /^\*\*External IDs:\*\*\s*`([^`]+)`/gim;
const PLACEHOLDER_TAG_RE = /\[(?:Proposed|TBD)\b/i;

const REQUIRED_REQ_COLUMNS = [
  "id",
  "requirement",
  "acceptance / measure",
  "why / source",
  "priority",
  "status",
];
const VALID_REQ_STATUSES = new Set(["Draft", "Validated", "Verified"]);

function createReport() {
  return {
    errors: [],
    warnings: [],
    infos: [],
    error(msg) {
      this.errors.push(msg);
    },
    warn(msg) {
      this.warnings.push(msg);
    },
    info(msg) {
      this.infos.push(msg);
    },
  };
}

// Build the requirement ID matchers for a workspace: the v2 formats plus any
// patterns its requirements files declare under **External IDs:**.
function makeIdMatchers(externalPatterns = []) {
  const parts = ["(?:[A-Z0-9]+-)?(?:REQ|NFR|TR)-\\d+", ...externalPatterns.map((p) => `(?:${p})`)];
  const alt = parts.join("|");
  return { find: new RegExp(`\\b(?:${alt})\\b`, "g"), exact: new RegExp(`^(?:${alt})$`) };
}

function readExternalIdPatterns(reqFiles, report) {
  const patterns = [];
  for (const rf of reqFiles) {
    const text = fs.readFileSync(rf, "utf8");
    for (const m of text.matchAll(EXTERNAL_IDS_RE)) {
      const src = m[1].trim();
      try {
        new RegExp(src);
        patterns.push(src);
      } catch (e) {
        report.error(`${path.basename(rf)}: invalid External IDs pattern '${src}': ${e.message}`);
      }
    }
  }
  return patterns;
}

const DEFAULT_IDS = makeIdMatchers();

function findAll(text, regex) {
  return [...text.matchAll(regex)].map((m) => m[0]);
}

function stripCodeBlocks(text) {
  return text.replace(/```[\s\S]*?```/g, "");
}

function extractSection(text, heading) {
  const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`^##\\s+${escaped}\\b[^\\n]*\\n([\\s\\S]*?)(?=^##\\s+|$)`, "mi");
  const m = text.match(re);
  return m ? m[1] : "";
}

function parseFrontmatter(text) {
  const lines = text.split(/\r?\n/);
  if (!lines.length || lines[0].trim() !== "---") return null;
  let endIdx = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === "---") {
      endIdx = i;
      break;
    }
  }
  if (endIdx === -1) return null;

  const fmLines = lines.slice(1, endIdx);
  const data = {};
  let i = 0;
  while (i < fmLines.length) {
    const line = fmLines[i];
    if (!line.trim() || line.trimStart().startsWith("#")) {
      i++;
      continue;
    }
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) {
      i++;
      continue;
    }
    const key = m[1];
    const val = m[2].trim();
    if ([">-", ">", "|-", "|"].includes(val)) {
      const block = [];
      i++;
      while (i < fmLines.length && (fmLines[i].startsWith("  ") || fmLines[i].trim() === "")) {
        if (fmLines[i].trim()) block.push(fmLines[i].trim());
        i++;
      }
      data[key] = block.join(" ").trim();
    } else {
      data[key] = val.replace(/^["']|["']$/g, "");
      i++;
    }
  }
  return { data, body: lines.slice(endIdx + 1).join("\n") };
}

function checkRelativeLinks(mdPath, repoRoot, report) {
  const raw = fs.readFileSync(mdPath, "utf8");
  const cleaned = stripCodeBlocks(raw).replace(/`[^`]*`/g, "");
  const linkRe = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const m of cleaned.matchAll(linkRe)) {
    const targetRaw = m[1].trim();
    if (
      !targetRaw ||
      targetRaw.startsWith("http://") ||
      targetRaw.startsWith("https://") ||
      targetRaw.startsWith("mailto:") ||
      targetRaw.startsWith("#")
    ) {
      continue;
    }
    const target = targetRaw.split("#")[0].trim();
    if (!target) continue;
    const resolved = path.resolve(path.dirname(mdPath), target);
    if (!fs.existsSync(resolved)) {
      report.error(`${path.relative(repoRoot, mdPath)}: broken relative link '${targetRaw}'`);
    }
  }
}

function validateRepoSkills(repoRoot, report) {
  const skillsDir = path.join(repoRoot, "skills");
  if (!fs.existsSync(skillsDir) || !fs.statSync(skillsDir).isDirectory()) {
    report.error(`Missing skills/ directory at ${skillsDir}`);
    return;
  }

  const folders = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  if (!folders.length) {
    report.error("No skill folders found under skills/");
    return;
  }

  for (const folder of folders) {
    const skillMd = path.join(skillsDir, folder, "SKILL.md");
    const relPath = path.relative(repoRoot, skillMd);
    if (!fs.existsSync(skillMd)) {
      report.error(`${folder}: missing SKILL.md`);
      continue;
    }
    const text = fs.readFileSync(skillMd, "utf8");
    const lineCount = text.split(/\r?\n/).length;
    if (lineCount > MAX_SKILL_LINES) {
      report.error(`${relPath}: ${lineCount} lines exceeds limit of ${MAX_SKILL_LINES}`);
    }
    const parsed = parseFrontmatter(text);
    if (!parsed) {
      report.error(`${relPath}: missing or invalid YAML frontmatter`);
      continue;
    }
    const name = parsed.data.name || "";
    const desc = parsed.data.description || "";
    if (name !== folder) {
      report.error(`${relPath}: frontmatter name '${name}' != folder '${folder}'`);
    }
    if (!desc) {
      report.error(`${relPath}: missing frontmatter description`);
    }
    checkRelativeLinks(skillMd, repoRoot, report);
  }

  for (const rootDoc of ["README.md", "INSTALL.md"]) {
    const docPath = path.join(repoRoot, rootDoc);
    if (fs.existsSync(docPath)) {
      checkRelativeLinks(docPath, repoRoot, report);
    }
  }

  report.info(`Validated ${folders.length} skills under skills/`);
}

function parseMarkdownTables(text) {
  const lines = stripCodeBlocks(text).split(/\r?\n/);
  const tables = [];
  let i = 0;
  while (i < lines.length - 1) {
    const line = lines[i].trim();
    const nextLine = lines[i + 1].trim();
    if (line.startsWith("|") && nextLine.startsWith("|") && /^\|[\s:|-]+\|$/.test(nextLine)) {
      const headers = line
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((c) => c.trim().toLowerCase());
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
        while (cells.length < headers.length) cells.push("");
        rows.push(cells.slice(0, headers.length));
        i++;
      }
      tables.push({ headers, rows });
    } else {
      i++;
    }
  }
  return tables;
}

function parseNeedFile(needPath, report) {
  const text = fs.readFileSync(needPath, "utf8");
  const words = text.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w));
  const baseName = path.basename(needPath);
  if (words.length > MAX_NEED_WORDS) {
    report.error(`${baseName}: ${words.length} words exceeds cap of ${MAX_NEED_WORDS} words`);
  } else {
    report.info(`${baseName}: ${words.length}/${MAX_NEED_WORDS} words`);
  }

  const unconfirmedBos = new Set();
  for (const line of text.split(/\r?\n/)) {
    if (/^\s*[-*]\s+\*\*BO-\d+\b/.test(line) && PLACEHOLDER_TAG_RE.test(line)) {
      for (const bo of findAll(line, BO_ID_RE)) unconfirmedBos.add(bo);
    }
  }

  const oqSection = extractSection(text, "Open Questions");
  for (const line of oqSection.split(/\r?\n/)) {
    if (/^\s*-\s+\[\s\]/.test(line)) {
      for (const bo of findAll(line, BO_ID_RE)) unconfirmedBos.add(bo);
    }
  }

  return unconfirmedBos;
}

function parseRequirementsFile(reqPath, unconfirmedBos, report, ids = DEFAULT_IDS) {
  const text = fs.readFileSync(reqPath, "utf8");
  const baseName = path.basename(reqPath);
  const tables = parseMarkdownTables(text);
  const rows = [];

  for (const { headers, rows: dataRows } of tables) {
    const looksLikeReqTable =
      headers.includes("id") && (headers.includes("requirement") || headers.includes("status"));
    if (!looksLikeReqTable) continue;

    const missingCols = REQUIRED_REQ_COLUMNS.filter((c) => !headers.includes(c));
    if (missingCols.length) {
      report.error(
        `${baseName}: requirement table missing uniform column(s): ${missingCols.join(", ")}`
      );
      continue;
    }

    const col = Object.fromEntries(headers.map((h, idx) => [h, idx]));
    for (const cells of dataRows) {
      const reqId = cells[col["id"]].replace(/`/g, "").trim();
      if (!ids.exact.test(reqId)) continue;

      const status = cells[col["status"]].replace(/`/g, "").trim();
      const row = {
        reqId,
        requirement: cells[col["requirement"]].trim(),
        acceptance: cells[col["acceptance / measure"]].trim(),
        whySource: cells[col["why / source"]].trim(),
        priority: cells[col["priority"]].trim(),
        status,
        sourceFile: baseName,
      };
      rows.push(row);

      if (!VALID_REQ_STATUSES.has(status)) {
        report.error(
          `${baseName}: ${reqId} has invalid status '${status}' (expected Draft, Validated, or Verified)`
        );
      }
      if (!row.whySource || ["—", "-", "N/A"].includes(row.whySource)) {
        report.error(`${baseName}: ${reqId} has empty 'Why / Source' cell`);
      }
    }
  }

  if (!rows.length) {
    report.error(
      `${baseName}: no requirement rows (REQ/NFR/TR, or IDs declared under **External IDs:**) found`
    );
    return rows;
  }

  // Unchecked open questions referencing requirement IDs.
  const oqSection = extractSection(text, "Open Questions");
  const openQuestionReqIds = new Set();
  for (const line of oqSection.split(/\r?\n/)) {
    if (/^\s*-\s+\[\s\]/.test(line)) {
      for (const rid of findAll(line, ids.find)) openQuestionReqIds.add(rid);
    }
  }

  // Anti-rubber-stamping gate + unconfirmed BO warnings.
  for (const r of rows) {
    if (r.status === "Validated" || r.status === "Verified") {
      const combined = [r.requirement, r.acceptance, r.whySource, r.priority].join(" | ");
      if (PLACEHOLDER_TAG_RE.test(combined)) {
        report.error(
          `${baseName}: ${r.reqId} is '${r.status}' but still contains a [Proposed]/[TBD] tag`
        );
      }
      if (openQuestionReqIds.has(r.reqId)) {
        report.error(
          `${baseName}: ${r.reqId} is '${r.status}' but has an unchecked Open Question`
        );
      }
      for (const boId of findAll(r.whySource, BO_ID_RE)) {
        if (unconfirmedBos.has(boId)) {
          report.warn(
            `${baseName}: ${r.reqId} is ${r.status}, but parent ${boId} in need.md is still unconfirmed`
          );
        }
      }
    }
  }

  // Recompute Status counts and verify against 1-line footer (SMART counts remain self-reported).
  const actual = {
    Validated: rows.filter((r) => r.status === "Validated").length,
    Draft: rows.filter((r) => r.status === "Draft").length,
    Verified: rows.filter((r) => r.status === "Verified").length,
  };
  const footerMatch = text.match(/Checks\s*[—-]\s*SMART:[^\n|]*\|\s*Status:\s*([^\n*]+)/i);
  if (!footerMatch) {
    report.error(
      `${baseName}: missing 1-line SMART/Status footer ('*Checks — SMART: ... | Status: X Validated · Y Draft · Z Verified*')`
    );
  } else {
    const reported = { Validated: 0, Draft: 0, Verified: 0 };
    let foundAny = false;
    for (const m of footerMatch[1].matchAll(/(\d+)\s+(Validated|Draft|Verified)\b/gi)) {
      foundAny = true;
      const label = m[2][0].toUpperCase() + m[2].slice(1).toLowerCase();
      reported[label] = Number.parseInt(m[1], 10);
    }
    if (
      !foundAny ||
      reported.Validated !== actual.Validated ||
      reported.Draft !== actual.Draft ||
      reported.Verified !== actual.Verified
    ) {
      report.error(
        `${baseName}: Status footer mismatch — footer says ` +
          `${reported.Validated} Validated · ${reported.Draft} Draft · ${reported.Verified} Verified, ` +
          `but tables have ${actual.Validated} Validated · ${actual.Draft} Draft · ${actual.Verified} Verified`
      );
    }
  }

  return rows;
}

function parseStoriesFile(storiesPath, pairedReqs, allReqsById, report, ids = DEFAULT_IDS) {
  const text = fs.readFileSync(storiesPath, "utf8");
  const baseName = path.basename(storiesPath);
  const tracedInFile = new Set();

  const headerRe = /^###\s+((?:[A-Z0-9]+-)?US-\d+)\b[^\n]*$/gm;
  const headers = [...text.matchAll(headerRe)];
  if (!headers.length) {
    report.error(`${baseName}: no user stories (### US-xx) found`);
    return tracedInFile;
  }

  for (let i = 0; i < headers.length; i++) {
    const storyId = headers[i][1];
    const start = headers[i].index + headers[i][0].length;
    const end = i + 1 < headers.length ? headers[i + 1].index : text.length;
    const body = text.slice(start, end);

    const tracesM = body.match(/\*\*Traces to:\*\*\s*([^\n|]+)/i);
    const statusM = body.match(/\*\*Status:\*\*\s*([A-Za-z]+)/i);
    const tracedIds = tracesM ? findAll(tracesM[1], ids.find) : [];
    const storyStatus = statusM ? statusM[1].trim() : "";

    if (!tracedIds.length) {
      report.error(`${baseName}: ${storyId} has no requirement IDs in 'Traces to:'`);
    }
    for (const rid of tracedIds) {
      tracedInFile.add(rid);
      const req = allReqsById.get(rid);
      if (!req) {
        report.error(`${baseName}: ${storyId} traces to unknown requirement '${rid}'`);
        continue;
      }
      if (storyStatus.toLowerCase() === "ready" && req.status === "Draft") {
        report.error(
          `${baseName}: ${storyId} is 'Ready', but traced requirement ${rid} is 'Draft'`
        );
      }
    }
  }

  // Recompute Coverage counts and verify against 1-line footer (INVEST counts remain self-reported).
  const eligibleIds = new Set(
    pairedReqs.filter((r) => r.status === "Validated" || r.status === "Verified").map((r) => r.reqId)
  );
  const draftIds = new Set(pairedReqs.filter((r) => r.status === "Draft").map((r) => r.reqId));
  const coveredEligible = new Set([...eligibleIds].filter((id) => tracedInFile.has(id)));

  const footerMatch = text.match(
    /Checks\s*[—-]\s*INVEST:[^\n|]*\|\s*Coverage:\s*(\d+)\s*\/\s*(\d+)\s+validated(?:\s*[·•]\s*(\d+)\s+Draft\s+pending)?/i
  );
  if (!footerMatch) {
    report.error(
      `${baseName}: missing or malformed 1-line INVEST/Coverage footer ('*Checks — INVEST: ... | Coverage: C/E validated [· D Draft pending]*')`
    );
  } else {
    const repCov = Number.parseInt(footerMatch[1], 10);
    const repElig = Number.parseInt(footerMatch[2], 10);
    const repDraft = footerMatch[3] !== undefined ? Number.parseInt(footerMatch[3], 10) : null;

    const expCov = coveredEligible.size;
    const expElig = eligibleIds.size;
    const expDraft = draftIds.size;

    const draftMismatch =
      (expDraft > 0 && repDraft !== expDraft) ||
      (expDraft === 0 && repDraft !== null && repDraft !== 0);

    if (repCov !== expCov || repElig !== expElig || draftMismatch) {
      const expectedStr =
        expDraft > 0
          ? `${expCov}/${expElig} validated · ${expDraft} Draft pending`
          : `${expCov}/${expElig} validated`;
      const reportedStr =
        repDraft !== null
          ? `${repCov}/${repElig} validated · ${repDraft} Draft pending`
          : `${repCov}/${repElig} validated`;
      report.error(
        `${baseName}: Coverage footer mismatch — footer says '${reportedStr}', actual is '${expectedStr}'`
      );
    }
  }

  const uncovered = [...eligibleIds].filter((id) => !coveredEligible.has(id)).sort();
  if (uncovered.length) {
    report.warn(
      `${baseName}: validated/verified requirements not yet covered by stories: ${uncovered.join(", ")}`
    );
  }

  return tracedInFile;
}

function validateAiSpec(aiSpecPath, allReqs, report, ids = DEFAULT_IDS) {
  if (!fs.existsSync(aiSpecPath)) {
    report.info("ai-spec.md not present — skipped");
    return;
  }

  const text = fs.readFileSync(aiSpecPath, "utf8");
  const baseName = path.basename(aiSpecPath);
  const head = text.split(/\r?\n/).slice(0, 12).join("\n").toLowerCase();
  if (!head.includes("generated artifact") || !head.includes("do not hand-edit")) {
    report.error(
      `${baseName}: missing generated-only banner ('Generated artifact ... Do not hand-edit.')`
    );
  }

  const referencedIds = new Set(findAll(text, ids.find));
  const eligibleIds = allReqs
    .filter((r) => r.status === "Validated" || r.status === "Verified")
    .map((r) => r.reqId);
  const draftIds = new Set(allReqs.filter((r) => r.status === "Draft").map((r) => r.reqId));

  const missing = eligibleIds.filter((id) => !referencedIds.has(id));
  if (missing.length) {
    report.error(
      `${baseName}: missing references to validated/verified requirement(s): ${missing.join(", ")}`
    );
  }

  const implMatch = text.match(/^\s*-\s*\*\*Implement:\*\*\s*(.+)$/im);
  if (implMatch) {
    const implIds = findAll(implMatch[1], ids.find);
    const badDrafts = [...new Set(implIds.filter((id) => draftIds.has(id)))].sort();
    if (badDrafts.length) {
      report.error(
        `${baseName}: Draft requirement(s) listed under Implement: ${badDrafts.join(", ")}`
      );
    }
  }
}

function validateWorkspace(wsPath, report) {
  if (!fs.existsSync(wsPath) || !fs.statSync(wsPath).isDirectory()) {
    report.error(`Workspace path does not exist or is not a directory: ${wsPath}`);
    return;
  }

  let unconfirmedBos = new Set();
  const needPath = path.join(wsPath, "need.md");
  if (fs.existsSync(needPath)) {
    unconfirmedBos = parseNeedFile(needPath, report);
  }

  const entries = fs.readdirSync(wsPath);
  const reqFiles = entries
    .filter((f) => /^requirements.*\.md$/.test(f))
    .sort()
    .map((f) => path.join(wsPath, f));

  const ids = makeIdMatchers(readExternalIdPatterns(reqFiles, report));

  const reqsByFile = new Map();
  const allReqs = [];
  for (const rf of reqFiles) {
    const parsed = parseRequirementsFile(rf, unconfirmedBos, report, ids);
    reqsByFile.set(path.basename(rf), parsed);
    allReqs.push(...parsed);
  }

  const allReqsById = new Map(allReqs.map((r) => [r.reqId, r]));

  const storyFiles = entries
    .filter((f) => /^stories.*\.md$/.test(f))
    .sort()
    .map((f) => path.join(wsPath, f));

  for (const sf of storyFiles) {
    const name = path.basename(sf);
    let paired;
    if (name === "stories.md") {
      paired = reqsByFile.get("requirements.md") || allReqs;
    } else {
      const feature = name.slice("stories-".length, -".md".length);
      paired = reqsByFile.get(`requirements-${feature}.md`) || allReqs;
    }
    parseStoriesFile(sf, paired, allReqsById, report, ids);
  }

  if (reqFiles.length) {
    validateAiSpec(path.join(wsPath, "ai-spec.md"), allReqs, report, ids);
    report.info(
      `Validated workspace ${path.basename(wsPath)}: ${allReqs.length} requirements across ${reqFiles.length} file(s)`
    );
  }
}

function runSelfTests() {
  const failures = [];

  function check(name, files, expectErrors, expectWarns = null) {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ba-skills-test-"));
    try {
      for (const [rel, content] of Object.entries(files)) {
        const full = path.join(tmpDir, rel);
        fs.mkdirSync(path.dirname(full), { recursive: true });
        fs.writeFileSync(full, content, "utf8");
      }
      const rep = createReport();
      validateWorkspace(tmpDir, rep);

      if (expectErrors.length) {
        for (const needle of expectErrors) {
          if (!rep.errors.some((e) => e.toLowerCase().includes(needle.toLowerCase()))) {
            failures.push(
              `[${name}] expected error containing '${needle}', got errors=${JSON.stringify(rep.errors)}`
            );
          }
        }
      } else if (rep.errors.length) {
        failures.push(`[${name}] expected 0 errors, got ${JSON.stringify(rep.errors)}`);
      }

      if (expectWarns !== null) {
        if (expectWarns.length) {
          for (const needle of expectWarns) {
            if (!rep.warnings.some((w) => w.toLowerCase().includes(needle.toLowerCase()))) {
              failures.push(
                `[${name}] expected warning containing '${needle}', got warnings=${JSON.stringify(rep.warnings)}`
              );
            }
          }
        } else if (rep.warnings.length) {
          failures.push(`[${name}] expected 0 warnings, got ${JSON.stringify(rep.warnings)}`);
        }
      }
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  const baseNeed = [
    "# Need: Test",
    "",
    "## Business Objectives",
    "- **BO-01:** Confirmed objective *(Ops)*.",
    "",
    "## Open Questions",
    "- *(None)*",
    "",
  ].join("\n");

  const baseReqs = [
    "# Requirements: Test",
    "",
    "## Functional Requirements",
    "",
    "| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |",
    "| :--- | :--- | :--- | :--- | :--- | :--- |",
    "| REQ-01 | Do X. | X happens in 1s. | BO-01 · driver (Ops) | Must | Validated |",
    "",
    "## Open Questions",
    "- *(None)*",
    "",
    "---",
    "*Checks — SMART: 1 pass · 0 Proposed · 0 fail | Status: 1 Validated · 0 Draft · 0 Verified*",
    "",
  ].join("\n");

  const baseStories = [
    "# User Stories: Test",
    "",
    "### US-01: Do X",
    "**Traces to:** `REQ-01` | **Ticket:** `—` | **Status:** Ready",
    "",
    "**Acceptance Criteria**",
    "- **AC-1:** Given A, when B, then C.",
    "",
    "---",
    "*Checks — INVEST: 1 pass · 0 fail | Coverage: 1/1 validated*",
    "",
  ].join("\n");

  // 1. Clean baseline + optional ai-spec.md skipped cleanly
  check("clean-baseline-no-aispec", { "need.md": baseNeed, "requirements.md": baseReqs, "stories.md": baseStories }, [], []);

  // 2. [Proposed] on Validated -> FAIL
  check("proposed-validated-fails", { "need.md": baseNeed, "requirements.md": baseReqs.replace("1s.", "[Proposed: 1s].") }, ["[Proposed]/[TBD]"]);

  // 3. [TBD] tag on Validated -> FAIL
  check("tbd-tag-validated-fails", { "need.md": baseNeed, "requirements.md": baseReqs.replace("1s.", "[TBD].") }, ["[Proposed]/[TBD]"]);

  // 4. Bare TBD in ordinary prose on Validated -> PASS (zero false positives)
  check("bare-tbd-prose-passes", { "need.md": baseNeed, "requirements.md": baseReqs.replace("Do X.", "Migrate legacy TBD status labels cleanly.") }, [], []);

  // 5. Unchecked Open Question referencing Validated REQ -> FAIL
  check(
    "open-question-validated-fails",
    {
      "need.md": baseNeed,
      "requirements.md": baseReqs.replace("- *(None)*", "- [ ] **REQ-01 (Ops):** Confirm rule."),
    },
    ["unchecked Open Question"]
  );

  // 6. Unconfirmed BO behind Validated REQ -> WARN (0 errors)
  check(
    "unconfirmed-bo-warns",
    {
      "need.md": baseNeed.replace("Confirmed objective", "Reach `[Proposed: 5%]`"),
      "requirements.md": baseReqs,
    },
    [],
    ["parent BO-01 in need.md is still unconfirmed"]
  );

  // 7. Reordered table columns parsed by header name -> PASS
  const reorderedReqs = [
    "# Requirements: Reordered",
    "",
    "| Status | ID | Why / Source | Priority | Acceptance / Measure | Requirement |",
    "| :--- | :--- | :--- | :--- | :--- | :--- |",
    "| Validated | REQ-01 | BO-01 · driver (Ops) | Must | X happens in 1s. | Do X. |",
    "",
    "---",
    "*Checks — SMART: 1 pass · 0 Proposed · 0 fail | Status: 1 Validated · 0 Draft · 0 Verified*",
    "",
  ].join("\n");
  check("reordered-columns-by-header", { "need.md": baseNeed, "requirements.md": reorderedReqs }, [], []);

  // 8. Stale Ready story tracing to Draft requirement -> FAIL
  const draftReqs = baseReqs
    .replace("| Validated |", "| Draft |")
    .replace("1 Validated · 0 Draft", "0 Validated · 1 Draft");
  check(
    "stale-ready-story-fails",
    {
      "need.md": baseNeed,
      "requirements.md": draftReqs,
      "stories.md": baseStories.replace("1/1 validated", "0/0 validated · 1 Draft pending"),
    },
    ["is 'Ready', but traced requirement REQ-01 is 'Draft'"]
  );

  // 9. Mismatched Status footer -> FAIL
  check(
    "status-footer-mismatch-fails",
    {
      "need.md": baseNeed,
      "requirements.md": baseReqs.replace("1 Validated · 0 Draft", "2 Validated · 0 Draft"),
    },
    ["Status footer mismatch"]
  );

  // 10. Mismatched Coverage footer -> FAIL
  check(
    "coverage-footer-mismatch-fails",
    {
      "need.md": baseNeed,
      "requirements.md": baseReqs,
      "stories.md": baseStories.replace("1/1 validated", "2/2 validated"),
    },
    ["Coverage footer mismatch"]
  );

  // 11. need.md > 400 words -> FAIL
  check("need-word-cap-fails", { "need.md": baseNeed + "\n" + "word ".repeat(405) }, ["exceeds cap of 400 words"]);

  // 12. Empty Why / Source -> FAIL
  check(
    "empty-why-source-fails",
    { "need.md": baseNeed, "requirements.md": baseReqs.replace("BO-01 · driver (Ops)", "") },
    ["empty 'Why / Source'"]
  );

  // 13. ai-spec.md missing banner & listing Draft under Implement -> FAIL
  check(
    "bad-aispec-fails",
    { "need.md": baseNeed, "requirements.md": draftReqs, "ai-spec.md": "# AI Spec\n- **Implement:** `REQ-01`\n" },
    ["missing generated-only banner", "Draft requirement(s) listed under Implement"]
  );

  // 14. Feature-split workspace (requirements-auth.md + stories-auth.md) -> PASS
  check(
    "feature-split-passes",
    {
      "need.md": baseNeed,
      "requirements-auth.md": baseReqs.replaceAll("REQ-01", "AUTH-REQ-01"),
      "stories-auth.md": baseStories.replaceAll("US-01", "AUTH-US-01").replaceAll("REQ-01", "AUTH-REQ-01"),
    },
    [],
    []
  );

  // 15. Externally owned IDs declared in the header -> PASS (requirements, open questions, stories)
  const extHeader = "**External IDs:** `ACME-(?:FR|NFR|TR)-\\d{3}` · team register, owned by the dev lead\n\n";
  const extReqs = baseReqs
    .replace("# Requirements: Test\n\n", "# Requirements: Test\n\n" + extHeader)
    .replaceAll("REQ-01", "ACME-FR-001");
  const extStories = baseStories.replaceAll("REQ-01", "ACME-FR-001");
  check("external-ids-declared-pass", { "need.md": baseNeed, "requirements.md": extReqs, "stories.md": extStories }, [], []);

  // 16. Same IDs without the declaration -> FAIL (rows are not recognised)
  check(
    "external-ids-undeclared-fail",
    { "need.md": baseNeed, "requirements.md": baseReqs.replaceAll("REQ-01", "ACME-FR-001") },
    ["no requirement rows"]
  );

  // 17. Declared external ID still under the anti-rubber-stamping gate
  check(
    "external-ids-gate-still-applies",
    {
      "need.md": baseNeed,
      "requirements.md": extReqs.replace("- *(None)*", "- [ ] **ACME-FR-001 (Ops):** Confirm rule."),
    },
    ["has an unchecked Open Question"]
  );

  // 18. Invalid External IDs pattern -> FAIL
  check(
    "external-ids-invalid-pattern-fails",
    { "need.md": baseNeed, "requirements.md": extReqs.replace("ACME-(?:FR|NFR|TR)", "ACME-(FR") },
    ["invalid External IDs pattern"]
  );

  if (failures.length) {
    console.error(`SELF-TEST FAILED (${failures.length} failure(s)):`);
    for (const f of failures) console.error(`  FAIL: ${f}`);
    return 1;
  }

  console.log("SELF-TEST PASSED: all 18 positive/negative rule tests passed.");
  return 0;
}

function main() {
  const args = process.argv.slice(2);
  let workspace = null;
  let strict = false;
  let selfTest = false;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--workspace" && args[i + 1]) {
      workspace = args[++i];
    } else if (args[i] === "--strict") {
      strict = true;
    } else if (args[i] === "--self-test") {
      selfTest = true;
    } else if (args[i] === "--help" || args[i] === "-h") {
      console.log(
        "Usage: node scripts/validate_skills.mjs [--workspace <path>] [--strict] [--self-test]"
      );
      return 0;
    } else {
      console.error(`Unknown argument: ${args[i]}`);
      return 2;
    }
  }

  if (selfTest) return runSelfTests();

  const report = createReport();
  if (workspace) {
    validateWorkspace(path.resolve(workspace), report);
  } else {
    const scriptDir = path.dirname(fileURLToPath(import.meta.url));
    const repoRoot = path.resolve(scriptDir, "..");
    validateRepoSkills(repoRoot, report);
    const exampleWs = path.join(repoRoot, "examples", "incident-triage");
    if (fs.existsSync(exampleWs)) {
      validateWorkspace(exampleWs, report);
    }
  }

  for (const msg of report.infos) console.log(`INFO: ${msg}`);
  for (const msg of report.warnings) console.log(`WARN: ${msg}`);
  for (const msg of report.errors) console.error(`FAIL: ${msg}`);

  if (report.errors.length) {
    console.error(
      `\nValidation FAILED (${report.errors.length} error(s), ${report.warnings.length} warning(s)).`
    );
    return 1;
  }
  if (strict && report.warnings.length) {
    console.error(
      `\nValidation FAILED in --strict mode (${report.warnings.length} warning(s)).`
    );
    return 1;
  }

  console.log(`\nValidation PASSED (0 errors, ${report.warnings.length} warning(s)).`);
  return 0;
}

process.exit(main());
