# INVEST User Stories: Bad → Good Reference Examples

Apply these silently while decomposing requirements so every story is ready to estimate, build, and test on the first pass.

## 1. Splitting an Oversized Epic into Thin Vertical Slices (Small + Independent)
- **Bad (`US-01`):** *Build the incident management system* — "As an IT manager, I want incidents ingested, prioritized, searched, and migrated so the service desk works better." *(Fails Small, Independent, Estimable.)*
- **Good:** Split into independently shippable, testable slices:
  - `US-01`: Auto-create incidents from critical monitoring alerts (`REQ-01`)
  - `US-02`: Auto-assign priority from Impact × Urgency matrix (`REQ-02`)
  - `US-03`: Migrate open and 3-year closed legacy tickets (`TR-01`)

## 2. Turning Technical Tasks into User-Valuable Slices (Valuable + Negotiable)
- **Bad (`US-02`):** "As a developer, I want to add a `priority_matrix` Postgres table and a REST controller so priority works." *(Horizontal technical layer—no standalone user value, prescribes implementation.)*
- **Good (`US-02`):** "As a **Service Desk Lead**, I want each incident's priority set automatically from Impact and Urgency, so that incidents with equal impact receive consistent priority." *(Delivers end-to-end value; implementation remains negotiable.)*

## 3. Writing Concrete, Testable Acceptance Criteria (Testable)
- **Bad:**
  - *AC-1:* Alerts create tickets properly.
  - *AC-2:* Errors are handled gracefully.
- **Good:**
  - **AC-1:** Given a critical alert with a new alert ID, when intake receives it, then an incident is created within 60s with alert source and CI pre-populated.
  - **AC-2:** Given a duplicate alert with an existing alert ID, when intake receives it, then intake ignores/updates it idempotently without creating a second incident.
  - **AC-3:** Given an alert with an unrecognized CI, when intake processes it, then the incident is created and flagged for manual CI triage instead of dropped.

## 4. Handling Non-Functional Requirements Without Awkward Fake Stories
- **Bad:** "As a user, I want fast search so that search is fast." *(No target, detached from workflow.)*
- **Good:** Either attach the NFR directly as an AC on the search story (`Traces to: REQ-04, NFR-01` → **AC-3:** 95% of queries return within 2s at peak shift load), OR create a clean enabler story when the NFR applies across the whole system (e.g., SSO/audit logging).

## 5. Never Hiding Unvalidated Requirements Inside `Ready` Stories
- **Bad:** Writing `Status: Ready` on a story whose acceptance criteria still say *"within TBD seconds"* or *"at `[Proposed: 75%]`"* while `REQ-03` is still `Draft`.
- **Good:** Exclude `Draft` requirements from `Ready` stories, list them under `Pending Draft Requirements`, and show `Coverage: 3/3 validated · 2 Draft pending` in the footer.
