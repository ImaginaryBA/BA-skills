# Template: `requirements.md`

All three sections (`Functional`, `Non-Functional`, `Transition`) use the **exact same 6 column headers** so humans scan consistently and the validator parses by header name. Omit any section that has zero items.

## Single-File Default (`requirements.md`)

```markdown
# Requirements: <Initiative Name>

**Source:** `need.md` | **Lifecycle:** `Draft → Validated (SH) → Verified (Impl/AI)`

## Functional Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| REQ-01 | <Single clear capability> | <Observable pass/fail condition or `[Proposed: target]`> | BO-01 · <short reason> (<session/role>) | Must | Draft |

## Non-Functional Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| NFR-01 | **Performance:** <Quality constraint> | <Quantified threshold + load/time condition> | BO-01 · <short reason> (<session/role>) | Should | Draft |

## Transition Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TR-01 | <Data migration, training, or cutover need> | <Reconciliation or readiness check before go-live> | BO-02 · <short reason> (need.md) | Must | Draft |

## Open Questions
- [ ] **REQ-01 (<Owner role>):** <Exact decision or threshold needed before validating>

## Verification Notes *(populated by `ba-verify`)*
- *(Pending technical verification. Editing `Requirement` or `Acceptance / Measure` resets Status to `Draft` unless the BA explicitly marks it a clarification.)*

---
*Checks — SMART: 2 pass · 1 Proposed · 0 fail | Status: 0 Validated · 3 Draft · 0 Verified*
```

## Scaling Rule (> ~25 Requirements)

When an initiative exceeds ~25 items or spans independent streams, split in the same folder:
- Files: `requirements-<feature>.md` (e.g., `requirements-intake.md`, `requirements-reporting.md`)
- IDs: `<FEAT>-REQ-01`, `<FEAT>-NFR-01`, `<FEAT>-TR-01` (keeps files collision-free without an ID register)

## Stakeholder Validation Summary Format

When preparing stakeholder sign-off, output a 1-screen plain-language message (in chat, not a separate bureaucracy file):

```markdown
### Validation Summary: <Initiative Name>

**What we're confirming (in plain language):**
- **REQ-01:** <1-sentence outcome for stakeholders>
- **TR-01:** <1-sentence cutover/migration commitment>

**Decisions needed to finalize (currently marked `[Proposed]` / `[TBD]`):**
1. **REQ-03 (<Owner>):** Is `75% of SLA` the right pre-breach warning trigger, or do you want fixed minutes?
2. **NFR-01 (<Owner>):** Is `≤ 2s` search time acceptable during peak shift?

Reply with "Confirmed" (or adjustments to items 1–2) and I'll lock these as Validated.
```
