# Converting a v1 workspace to v2

Use this when an initiative folder has the v1 layout (`INITIATIVE.md`, `stakeholders.md`, and folders such as `elicitation/`, `analysis/`, `decisions/`, `requirements/`, `reviews/`, `stories/`) and the BA wants to keep working with the v2 skills. Convert; do not rewrite. The conversion moves and reshapes what exists. It adds no requirement, removes none and rewords none.

## Before you start

1. Ask the BA to confirm the conversion. Say which folder and that nothing will be deleted.
2. Find out who owns the requirement IDs. If the IDs come from another register (a team repository, a tracker, a contract annex), they are externally owned: see the "Externally owned IDs" rule in `SKILL.md`. Note the register's name, location and owner.
3. Check whether code, tests, tickets or other documents cite the current IDs. If they do, keep the IDs even when the BA owns them: renumbering would break every one of those links.

## File mapping

| v1 | v2 |
|---|---|
| `INITIATIVE.md` business need, scope, constraints | `need.md`, written with `ba-discovery` and its template (≤ 400 words) |
| Business requirements (`BR-xx` or the register's own IDs) | `BO-xx` in `need.md`, one objective per business requirement. Record the mapping in the `need.md` header ("BO-01 is BR-001 in the register"). |
| `requirements/` current version | `requirements.md` at the folder root, in the six-column tables |
| Older requirement versions | `v1-archive-<YYYY-MM-DD>/` |
| `elicitation/`, `analysis/`, `reviews/`, `decisions/` session files | `notes/`, one file per session, names kept or prefixed with the date |
| `stakeholders.md`, glossary, ID register, `INITIATIVE.md` itself | `v1-archive-<YYYY-MM-DD>/`. Stakeholder roles that matter for open questions go into `need.md` as owner roles. |
| `stories/` | `stories.md` with `ba-stories`, keeping the story IDs that tickets already cite |

Keep the folder name. Links from outside the folder point to it.

## Filling the v2 columns

- **Requirement:** the v1 text, unchanged.
- **Acceptance / Measure:** take it from the v1 acceptance, threshold or fit criterion. Where v1 has none, write `[TBD]` and add an open question. Never invent a measure.
- **Why / Source:** the `BO-xx` it serves, plus the v1 source (session, finding or register).
- **Priority:** the v1 priority if there is one, otherwise `[TBD]` on every row and one open question for the BA.
- **Status:** `Draft`, unless v1 records a sign-off for that item. A v1 "approved" without a recorded stakeholder sign-off stays `Draft`.

Carry the v1 open questions into `## Open Questions` with their numbers, as a checklist; answered ones are ticked.

## Header note

For externally owned IDs, add the `**External IDs:**` line from the rule in `SKILL.md` under the title, so the validator recognises the rows. Then add one paragraph: the conversion date, the v1 version it came from, that no requirement was added, removed or reworded, and, for externally owned IDs, the register, its owner and why the v2 ID format and the feature split are not used.

## Check before handing back

- Row count in `requirements.md` equals the active requirement count in v1.
- Every ID in v1 appears once in v2, unchanged.
- Every `[TBD]` has an open question.
- The footer counts are recomputed.
- `node scripts/validate_skills.mjs --workspace <path>` recognises every row (its row count equals the v1 count).
- Nothing was deleted: every v1 file is in v2, in `notes/` or in the archive folder.
