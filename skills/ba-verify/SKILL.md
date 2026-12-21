---
name: ba-verify
description: >-
  Verify validated requirements for technical feasibility, edge cases,
  contradictions, and testability—either preparing a concise Dev Review Brief
  for an implementation team or running an independent adversarial/codebase audit
  (using a fresh sub-agent when available) when building solo or with AI. Use
  after stakeholder validation, before or alongside story decomposition.
---

# BA Verify

Checks whether stakeholder-validated requirements are clear, consistent, feasible, and testable enough to build—without burying the BA in a compliance spreadsheet.

Read [verify-rubric.md](references/verify-rubric.md) before running an audit or drafting a dev brief.

## Modes

1. **Human Implementation Team:** Pre-check `requirements*.md` against `need.md`, produce a 1-screen **Dev Review Brief** (concrete technical questions, integration/data assumptions, NFR feasibility), then fold the team's feedback back into `requirements*.md`.
2. **Solo / AI Audit:** Inspect `requirements*.md`, `need.md`, and the target codebase (if present). **When the host runtime supports sub-agents, run the critique in a fresh read-only sub-agent** (passing `requirements*.md`, `need.md`, [verify-rubric.md](references/verify-rubric.md), and relevant codebase paths) so author bias from drafting does not hide blind spots. Otherwise, run an explicit skeptic pass.

*(Note: On a team path, verify before writing stories. On a solo/fast path, `Validated` is enough to start `ba-stories` or `ba-ai-spec`, and verification can run before or alongside implementation.)*

## Reporting Findings

Keep output tight—one short grouped list with max 3 severity tiers (no 19-column matrix):
- **Blockers:** Contradictions, untestable criteria, infeasible constraints, or hidden dependencies that prevent safe implementation.
- **Risks / Edge Cases:** Missing failure modes, concurrency/idempotency gaps, data migration risks, or unconfirmed parent `BO-xx` objectives in `need.md`.
- **Quick Polish:** Minor wording clarifications or missing trace details.

Ask the user which fixes to apply—and **for each proposed edit to a `Requirement` or `Acceptance / Measure` cell, ask whether it is a meaning change (reset to `Draft`) or a pure clarification (`keep Validated`)**.

## Mechanical Status & Reset Rules

- **Default mechanical reset:** Any edit to a requirement's **`Requirement`** or **`Acceptance / Measure`** cell **automatically resets `Status` to `Draft`** and adds `- [ ] **<ID> (Re-validate with SH):** <what changed>` under `## Open Questions`—**unless the human BA explicitly marks the edit as a clarification**. Never make that call unilaterally. Requirement IDs owned by another register are never changed by a verify pass, even when the brief finds them inconsistent: raise it as an open question for the register's owner.
- **Stale-story protection:** Whenever verification resets a requirement back to `Draft` and `stories*.md` exists, check `stories*.md` immediately and flag/revert any `Ready` story tracing to that `Draft` requirement back to `Draft`.
- **Marking `Verified`:** Only items currently `Validated` with zero `[Proposed` / `[TBD` tags and zero unchecked (`- [ ]`) open questions may advance to `Verified`. Warn (do not block) if a `Verified` item's parent `BO-xx` in `need.md` is still unconfirmed.
- **Update notes & footer:** Record confirmed technical constraints/decisions concisely under `## Verification Notes` in `requirements*.md` and recompute the `Status:` counts in the 1-line footer accurately.

## Handoff

Suggest `ba-stories` (to decompose into INVEST user stories) or `ba-ai-spec` (fast solo path directly to `ai-spec.md`). Recommend running `node scripts/validate_skills.mjs --workspace <path>` to verify status gates, footers, and story alignment.
