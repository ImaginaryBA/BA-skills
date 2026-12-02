# Verification Rubric (`ba-verify`)

Use this focused checklist when auditing requirements (especially in a fresh read-only sub-agent) or preparing a Dev Review Brief. Report **only concrete issues** grouped under **Blockers**, **Risks / Edge Cases**, and **Quick Polish**.

## What to Check

1. **Internal Consistency & Contradictions**
   - Do any two requirements conflict on timing, authority, priority, or data ownership?
   - Does any requirement silently violate `Out` of scope or `Constraints` in `need.md`?
2. **Technical Feasibility & Codebase Fit** *(inspect repo if present)*
   - Do required integrations, webhooks, schemas, or permissions actually exist or need new infrastructure?
   - Are NFR thresholds (latency, concurrency, retention) realistic for the current stack?
3. **Edge Cases & Failure Modes**
   - What happens on duplicate inputs, missing/invalid references, timeouts, partial failures, or permission denials?
   - Are transition/cutover items (`TR-xx`) reconciled and reversible?
4. **Testability & Gate Hygiene**
   - Could a QA engineer or automated test write a concrete pass/fail check from `Acceptance / Measure` without guessing?
   - Are any `Validated` items illegally carrying `[Proposed`, `[TBD`, or an open question?
   - Is any `Validated` item citing an unconfirmed `BO-xx` in `need.md`? *(Report as a visible warning.)*
5. **Source Grounding (`Why / Source`)**
   - Does every requirement cite a real `BO-xx` and stakeholder/session origin, or does any look like ungrounded scope creep?

## Mechanical Edit Classification Protocol

When proposing an edit to an already-`Validated` requirement:

| What is edited | Default action | Override |
| :--- | :--- | :--- |
| `Requirement` or `Acceptance / Measure` cell | **Reset `Status` → `Draft`** + add `[Re-validate with SH]` open question + flag affected `Ready` stories in `stories*.md` | Keep `Validated` / advance to `Verified` **only** if the human BA explicitly replies *"clarification only"* |
| `Verification Notes` only (implementation detail, module reference, non-behavioral constraint) | Keep `Validated` / advance to `Verified` | N/A |

## Dev Review Brief Template (Human Implementation Team Mode)

Output concisely in chat (1 screen max):

```markdown
### Dev Review Brief: <Initiative Name>

**Items ready for technical verification:** `REQ-01`, `REQ-02`, `TR-01` *(Draft items held back: `REQ-03`, `NFR-01`)*

**Technical questions for engineering:**
1. **`REQ-01` (Idempotency):** Does the monitoring webhook guarantee a stable unique alert ID on retries?
2. **`TR-01` (Migration):** Can the legacy export preserve ticket creation timestamps and attachment links?

**Assumptions to confirm or challenge:**
- Priority matrix lookup can live in config without requiring a schema change (`REQ-02`).
```
