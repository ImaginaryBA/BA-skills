---
name: ba-requirements
description: >-
  Derive concise, SMART-checked Functional (REQ), Non-Functional (NFR), and
  Transition (TR) requirements from need.md or direct context, produce a
  plain-language Stakeholder Validation Summary, and record stakeholder sign-off.
  Use when turning a clarified need into requirements, refining requirements,
  preparing for stakeholder validation, or marking requirements Validated.
---

# BA Requirements

Turns a clarified need into a scannable, traceable requirement set (`requirements.md`) assessed silently against **SMART**, and supports stakeholder **Validation** without rubber-stamping guesses.

Read [requirements-template.md](references/requirements-template.md) and [smart-examples.md](references/smart-examples.md) before drafting or editing.

## Modes

1. **Draft / Refine Requirements:** Read `need.md` (and relevant `notes/` if present) and write or update `requirements.md` in place.
2. **Stakeholder Validation Pack:** Produce a short, plain-language summary of outcomes plus the specific `[Proposed: ...]` / `[TBD]` decisions stakeholders need to confirm (ready for Slack, email, or a review call).
3. **Record Stakeholder Validation:** Apply confirmed answers, clear resolved tags/questions, and update eligible items to `Status: Validated`.
4. **Convert a v1 workspace:** When the folder has the v1 layout (`INITIATIVE.md`, `requirements/`, `elicitation/`), follow [v1-to-v2-conversion.md](references/v1-to-v2-conversion.md). It moves and reshapes what exists, keeps every requirement ID, and adds, removes or rewords nothing.

## Drafting Rules

- **Uniform 6-column tables:** Use `| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |` across Functional (`REQ-xx`), Non-Functional (`NFR-xx`), and Transition (`TR-xx`) sections. Omit any section that has zero items. For NFRs, prefix the category inside `Requirement` (e.g., `**Performance:** ...`).
- **Short `Why / Source` traceability:** Every row must cite its Business Objective (`BO-xx`) plus a short human-readable source (e.g., `BO-03 · re-keying alerts (SD workshop 12-Oct)`). Never paste long file paths in cells, and never invent requirements without a clear driver—if a driver is missing from `need.md`, flag it instead of forcing a false `BO-xx` link.
- **Silent SMART check:** Apply [smart-examples.md](references/smart-examples.md) while drafting so every item is Specific, Measurable, Achievable, Relevant, and Time-bound/bounded. Eliminate vague words (`fast`, `easy`, `robust`, `appropriate`, `seamless`).
- **Placeholder tags:** Never fabricate numbers silently. Use bracketed **`[Proposed: ...]`** (preferred, for quick yes/no confirmation) or **`[TBD]`** (never bare `TBD`), and pair each with an unchecked `- [ ] **<ID> (<Owner role>):** ...` item under `## Open Questions`.
- **Externally owned IDs:** When requirement IDs belong to another register (a team repository, a tracker, a contract annex) or are already cited by code, tests or tickets, never modify them: no renumbering, no renaming, no `REQ-xx` reformat, and no feature split by ID. Use them as written in the `ID` column, and declare them in the file header with one line the validator reads: ``**External IDs:** `<regex>` · <register>, owned by <role>`` (for example ``**External IDs:** `TEAM-(?:FR|NFR|TR)-\d{3}` · team register, owned by the dev lead``). New items get IDs from that owner; until then mark them `[TBD]` with an open question for the owner.
- **Scaling (> ~25 items):** Default to `requirements.md`. Above ~25 requirements or across independent feature streams, split into `requirements-<feature>.md` using feature-prefixed IDs (`<FEAT>-REQ-01`, `<FEAT>-NFR-01`, `<FEAT>-TR-01`). Not for externally owned IDs, which stay as written.

## Strict Status & Validation Rules

- **Anti-rubber-stamping gate:** **NEVER** set an item's status to `Validated` (or `Verified`) while its row still contains `[Proposed` or `[TBD`, OR while an unchecked (`- [ ]`) open question references its ID. Keep it `Draft` until resolved.
- **Unconfirmed `BO-xx` warning:** If a requirement is ready for `Validated` but its parent `BO-xx` in `need.md` still has `[Proposed` / `[TBD` or an open question, allow `Validated` and print a clear warning to the BA (matching the validator rule).
- **Mechanical reset on edit:** If you edit the `Requirement` or `Acceptance / Measure` cell of an already-`Validated` or `Verified` item, **automatically reset `Status` to `Draft`** and add a `- [ ] **<ID> (Re-validate with SH):** ...` open question—**unless the user explicitly marks the edit as a clarification** (`clarification — keep Validated`).

## Required Footer & Handoff

End every `requirements*.md` file with the 1-line check footer (recomputed accurately from the tables on every edit):

```markdown
---
*Checks — SMART: <P> pass · <R> Proposed · <F> fail | Status: <V> Validated · <D> Draft · <E> Verified*
```

**Next steps:** After stakeholders validate, recommend `ba-verify` (team path: verify with devs/AI before stories) or `ba-stories` / `ba-ai-spec` directly on a solo path (`Validated` is enough to start stories solo). Run `node scripts/validate_skills.mjs --workspace <path>` when available.
