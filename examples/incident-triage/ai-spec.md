# AI Implementation Spec: Automated Incident Triage

> **Generated artifact (`ba-ai-spec`). Do not hand-edit.** Update `requirements.md` or `stories.md` and regenerate.
> **Sources:** `requirements.md`, `stories.md`

## Scope & Guardrails
- **Implement:** `REQ-01` (`US-01`), `REQ-02` (`US-02`), `TR-01` (`US-03`).
- **Deferred (Draft — do not implement):** `REQ-03`, `NFR-01`.
- **Do NOT touch:** Monitoring platform alert rules, problem/change management modules, hardware asset inventory tables, authentication middleware.

## Traceability & Test Matrix

| Source ID | Criteria Ref | Target Module / File | Verification Test |
| :--- | :--- | :--- | :--- |
| `REQ-01` / `US-01` | `AC-1`, `AC-2`, `AC-3` | `src/intake/alertWebhook.ts` | `tests/intake/alertWebhook.test.ts` (new alert, duplicate `alertId`, unmapped CI) |
| `REQ-02` / `US-02` | `AC-1`, `AC-2` | `src/triage/priorityMatrix.ts` | `tests/triage/priorityMatrix.test.ts` (all 9 matrix cells, override validation + audit log) |
| `TR-01` / `US-03` | `AC-1`, `AC-2` | `scripts/migrateLegacyTickets.ts` | `tests/migration/reconcile.test.ts` (open + 3-year closed counts, history link integrity) |

## Data Contracts & State Transitions

### `CriticalAlertPayload` (`REQ-01` / `US-01`)
- **Schema:** `{ alertId: string (non-empty), severity: "critical", source: string, ciCode: string, raisedAt: ISO8601 }`
- **Idempotency:** Unique index on `incidents.external_alert_id`; duplicate `alertId` returns `200 OK` with existing incident ID (`US-01 / AC-2`).
- **Unmapped CI:** If `ciCode` is not found in `configuration_items`, persist with `ci_id = null` and `triage_flag = "unmapped_ci"` (`US-01 / AC-3`).

### `PriorityResolution` (`REQ-02` / `US-02`)
- **Enums:** `impact ∈ {low, medium, high}`, `urgency ∈ {low, medium, high}`, `priority ∈ {P1, P2, P3, P4}`.
- **Override Invariant:** Changing `priority` away from matrix output requires non-empty `overrideReason`; write `{ previousPriority, newPriority, overrideReason, actorId, at }` to `incident_audit_log` (`US-02 / AC-2`).

### `LegacyMigrationRun` (`TR-01` / `US-03`)
- **Scope Filter:** `status == "open" OR closed_at >= (cutoverDate - 3 years)`.
- **Reconciliation Artifact:** Emit JSON summary `{ sourceOpen, importedOpen, sourceClosed3y, importedClosed3y, brokenLinks }`; migration fails non-zero unless counts match and `brokenLinks == 0` (`US-03 / AC-1`, `AC-2`).

## Edge-Case & Failure Matrix

| Trigger / Failure Mode | Applies To | Expected System Behavior |
| :--- | :--- | :--- |
| Duplicate `alertId` webhook retry | `REQ-01` (`US-01 / AC-2`) | Return `200 OK` with existing incident ID; zero duplicate inserts |
| Unknown `ciCode` in critical alert | `REQ-01` (`US-01 / AC-3`) | Create incident with `triage_flag = "unmapped_ci"`; never drop alert |
| Missing `alertId` or non-critical severity | `REQ-01` | Return `400 Bad Request` (missing field) or `202 Ignored` (non-critical) |
| Manual priority override with blank reason | `REQ-02` (`US-02 / AC-2`) | Reject with `422 Unprocessable Entity`; do not mutate priority |
| Legacy row references deleted CI or user | `TR-01` (`US-03 / AC-2`) | Map to placeholder archived record and log in reconciliation diff |
| Batch DB failure mid-migration | `TR-01` (`US-03 / AC-1`) | Roll back failed transaction batch; script is safely re-runnable by `legacy_ticket_id` |

## Verification Commands
```bash
npm run typecheck
npm test -- tests/intake/alertWebhook.test.ts tests/triage/priorityMatrix.test.ts tests/migration/reconcile.test.ts
```
