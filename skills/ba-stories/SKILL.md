---
name: ba-stories
description: >-
  Decompose validated or verified requirements into INVEST-checked User Stories
  with numbered testable Acceptance Criteria (AC-1..n) in clean, tool-agnostic
  Markdown (stories.md) ready for ticketing and dev/QA testing. Use when
  requirements are validated (solo path) or verified (team path) and ready to
  break down for delivery.
---

# BA Stories

Turns approved requirements into thin, testable user stories in `stories.md` that paste cleanly into any tracker (Jira, Linear, GitHub Issues, Azure DevOps) and give dev/QA a clear test baseline.

Read [stories-template.md](references/stories-template.md) and [invest-examples.md](references/invest-examples.md) before drafting.

## Eligibility & Path Rules

- **Team path:** Recommended after `ba-verify` (`Verified` requirements).
- **Solo / fast path:** **`Validated` is enough to start `ba-stories`** (verification can run before or alongside implementation).
- **Strict Draft boundary:** Only `Validated` or `Verified` requirements are eligible for `Ready` stories. List any remaining `Draft` requirements under `**Pending Draft Requirements (not yet storied):**` at the top of `stories.md`. Never create a `Ready` story tracing to a `Draft` requirement (if the user explicitly asks to preview a story for a `Draft` requirement, mark that story `Status: Draft`, never `Ready`).

## Decomposition Rules

1. **Read upstream:** Load `requirements*.md` (and `need.md` for user roles). For feature-split initiatives (`requirements-<feature>.md`), write matching `stories-<feature>.md` using `<FEAT>-US-01` IDs. Requirement IDs owned by another register (see `ba-requirements`) are cited exactly as written in `Traces to:`, never renumbered or reformatted; the same holds for story IDs that tickets already cite.
2. **Slice vertically:**
   - **Functional (`REQ-xx`):** 1 or more vertical stories per requirement; split any story that spans multiple distinct flows or fails **Small**.
   - **Non-Functional (`NFR-xx`):** Fold into Acceptance Criteria of the stories they constrain (listing the `NFR-xx` ID in `Traces to:`), or create a standalone enabler story only when cross-cutting.
   - **Transition (`TR-xx`):** Give migration/cutover requirements their own clear stories so delivery schedules and tests them explicitly.
3. **Number every Acceptance Criterion (`AC-1`, `AC-2`, ...):** Write crisp Given/When/Then or concrete pass/fail bullets including happy path + key failure/edge cases. Numbering lets `ba-ai-spec` and QA tests reference `US-01 / AC-2` directly without duplicating prose.
4. **Silent INVEST check:** Apply [invest-examples.md](references/invest-examples.md) silently during drafting (Independent, Negotiable, Valuable, Estimable, Small, Testable). Fix oversized or untestable stories before writing.
5. **Tool-agnostic ticket slot:** Include `**Ticket:** \`—\`` on each story (and update it in place later if the user shares ticket keys). No vendor-specific markup.

## Required Footer & Verification

Compute exact coverage across the eligible (`Validated` + `Verified`) requirements and pending `Draft` requirements, and end `stories*.md` with:

- When `Draft` requirements > 0:
  `*Checks — INVEST: <P> pass · <F> fail | Coverage: <C>/<E> validated · <D> Draft pending*`
- When `Draft` requirements == 0:
  `*Checks — INVEST: <P> pass · <F> fail | Coverage: <C>/<E> validated*`

Verify every `Validated`/`Verified` requirement is covered by at least one story and no `Ready` story traces to a `Draft` requirement. Suggest `ba-ai-spec` if an AI coding agent will implement the stories, or `node scripts/validate_skills.mjs --workspace <path>` to verify coverage and footers.
