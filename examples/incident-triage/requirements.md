# Requirements: Automated Incident Triage

**Source:** `need.md` | **Lifecycle:** `Draft → Validated (SH) → Verified (Impl/AI)`

## Functional Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| REQ-01 | Create an incident automatically from each critical monitoring alert, mapping alert source and affected CI. | 100% of critical alerts create a linked incident within 60s; zero duplicates per alert ID. | BO-03 · re-keying alerts (SD workshop 12-Oct) | Must | Validated |
| REQ-02 | Derive incident priority automatically from recorded Impact and Urgency using the agreed priority matrix. | Saving an incident sets priority deterministically per matrix; manual override requires a reason. | BO-01 · inconsistent priority (SD workshop 12-Oct) | Must | Validated |
| REQ-03 | Warn the responsible team lead when an open incident reaches `[Proposed: 75%]` of its resolution SLA without closure. | Warning fires once per incident at threshold, naming incident ID, assignee, and time left. | BO-01 · late breach visibility (SD workshop 12-Oct) | Must | Draft |

## Non-Functional Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| NFR-01 | **Performance:** Return historical incident search results fast enough to avoid disrupting live calls. | 95% of searches return in ≤ `[Proposed: 2s]` at peak shift load. | BO-01 · >3s stalls calls (SD workshop 12-Oct) | Should | Draft |

## Transition Requirements

| ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| TR-01 | Migrate all open legacy tickets and 3 years of closed tickets with full history before cutover. | 100% of open tickets and 3-year closed count reconciled against legacy export with zero broken links. | BO-02 · legacy retirement (need.md) | Must | Validated |

## Open Questions
- [ ] **REQ-03 (Service Desk Lead):** Confirm warning threshold (`75%` of SLA vs. fixed minutes before breach) before validating.
- [ ] **NFR-01 (Service Desk Lead):** Confirm peak concurrency and max search latency (`2s`) before validating.

## Verification Notes *(populated by `ba-verify`)*
- *(Pending technical verification. Editing `Requirement` or `Acceptance / Measure` resets Status to `Draft` unless the BA explicitly marks it a clarification.)*

---
*Checks — SMART: 3 pass · 2 Proposed · 0 fail | Status: 3 Validated · 2 Draft · 0 Verified*
