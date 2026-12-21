---
name: ba-ai-spec
description: >-
  Compile validated or verified requirements (requirements.md) and/or user
  stories (stories.md) into a generated, machine-grade engineering specification
  (ai-spec.md) for AI coding agents. References REQ-xx/US-xx/AC-n by ID without
  copying prose, maps codebase touchpoints, data contracts, edge cases, and test
  assertions. Use when handing off BA specs to an AI coding agent or building solo.
---

# BA AI Spec

Compiles human-readable BA artifacts into an unambiguous engineering contract (`ai-spec.md`) optimized for AI coding agents—keeping `need.md`, `requirements.md`, and `stories.md` lean for humans while giving coding agents exact technical precision.

Read [ai-spec-template.md](references/ai-spec-template.md) before generating `ai-spec.md`.

## Upstream Inputs (Flexible)

- **Full path:** `requirements*.md` + `stories*.md` (maps both requirement IDs and `US-xx / AC-n`).
- **Solo / fast path:** `requirements*.md` alone (skips formal stories; `Validated` is enough to proceed).
- **Codebase context (if present):** Inspect the repository to identify real files, modules, schemas, existing patterns, and test commands. For greenfield projects, propose a crisp target module layout.

## Non-Negotiable Rules

1. **Generated-only artifact (never hand-edited):** Always include the top banner:
   `> **Generated artifact (ba-ai-spec). Do not hand-edit.** Update upstream requirements/stories and regenerate.`
   When upstream requirements or stories change, regenerate `ai-spec.md` cleanly from source rather than patching prose.
2. **Reference by ID — never copy prose:** Never duplicate user story narratives or full acceptance criteria text into `ai-spec.md`. Reference `REQ-01`, `NFR-01`, `TR-01`, `US-01`, and `AC-1..n` by ID so `ai-spec.md` cannot silently drift from `stories.md` or `requirements.md`. Where the IDs are owned by another register, cite them exactly as written.
3. **Never build unvalidated `Draft` items:** Include only `Validated` or `Verified` requirements (and their `Ready` stories) under **Implement**. Explicitly list any remaining `Draft` requirements under **Deferred (Draft — do not implement)** so the coding agent never builds guesses.
4. **Explicit non-goals & boundaries:** Always include a concrete **Do NOT touch** list (files, modules, schemas, or out-of-scope features from `need.md`) to prevent agent scope drift.
5. **No silent behavior invention:** If generating contracts or error handling reveals a missing business rule or technical ambiguity, stop and flag it (or add an Open Question back in `requirements.md`) instead of silently deciding business behavior.

## Workflow

1. **Load upstream files:** Read `requirements*.md`, `stories*.md` (if present), and `need.md` (`Out` of scope and `Constraints`).
2. **Inspect codebase (if available):** Locate exact entry points, data models, config/env conventions, and test runner commands.
3. **Generate `ai-spec.md`:** Fill [ai-spec-template.md](references/ai-spec-template.md) with:
   - Scope & Do-NOT-Touch guardrails (`Implement` vs. `Deferred` IDs)
   - Traceability & Test Matrix (`Source ID` + `Criteria Ref` → `Target Module/File` → `Automated Test`)
   - Data Contracts, Types & State Transitions (referencing IDs)
   - Edge-Case & Failure Matrix (invalid input, duplicates, timeouts, partial failures, auth)
   - Exact build/lint/test verification commands
4. **Verify before handoff:** Confirm every `Validated`/`Verified` requirement ID appears in the Traceability & Test Matrix, zero `Draft` IDs appear under `Implement`, and `node scripts/validate_skills.mjs --workspace <path>` passes cleanly.
