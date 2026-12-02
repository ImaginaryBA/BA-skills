# User Stories: Automated Incident Triage

**Source:** `requirements.md` | **Pending Draft Requirements (not yet storied):** `REQ-03`, `NFR-01`

### US-01: Auto-create incidents from critical monitoring alerts
**Traces to:** `REQ-01` | **Ticket:** `—` | **Status:** Ready

As a **Service Desk Agent**, I want critical monitoring alerts to create incidents automatically, so that I don't re-key alerts manually or mistype configuration items.

**Acceptance Criteria**
- **AC-1:** Given a critical alert with a new `alertId`, when intake receives it, then an incident is created within 60s with alert source and CI pre-populated.
- **AC-2:** Given a duplicate webhook for an existing `alertId`, when intake receives it, then intake handles it idempotently without creating a second incident.
- **AC-3:** Given an alert whose CI code is unrecognized, when intake processes it, then the incident is still created and flagged for manual CI triage instead of dropped.

---

### US-02: Auto-assign incident priority from Impact and Urgency
**Traces to:** `REQ-02` | **Ticket:** `—` | **Status:** Ready

As a **Service Desk Lead**, I want each incident's priority derived automatically from Impact and Urgency, so that incidents with equal business impact receive consistent priority across shifts.

**Acceptance Criteria**
- **AC-1:** Given an incident saved with Impact and Urgency, when the record is persisted, then its priority matches the agreed 3×3 matrix deterministically.
- **AC-2:** Given an agent manually overrides the calculated priority, when saving without a reason, then the save is rejected; when a reason is provided, both the override and reason are logged.

---

### US-03: Migrate open and 3-year closed legacy tickets before cutover
**Traces to:** `TR-01` | **Ticket:** `—` | **Status:** Ready

As **Head of IT Ops**, I want all open tickets and 3 years of closed tickets migrated from the legacy tool with history intact, so that the legacy system can be retired cleanly without losing audit or incident context.

**Acceptance Criteria**
- **AC-1:** Given a legacy export covering open tickets and 3 years of closed tickets, when migration completes, then 100% of record counts and status totals reconcile against the source export.
- **AC-2:** Given migrated tickets with comments and linked CIs, when verified post-import, then zero broken history or reference links remain.

---
*Checks — INVEST: 3 pass · 0 fail | Coverage: 3/3 validated · 2 Draft pending*
