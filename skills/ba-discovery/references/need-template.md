# Template: `need.md`

Target length: **≤ 400 words** (checked by `validate_skills.mjs`). Keep prose crisp; put detailed multi-session raw summaries into `notes/YYYY-MM-DD-<session>.md`.

```markdown
# Need: <Short Initiative Name>

**Status:** Draft / Clarified | **Stakeholders:** <Sponsor role>, <Key stakeholder roles>
**Notes:** `notes/YYYY-MM-DD-<session>.md` *(omit line if no notes/ files exist)*

## Problem & Goal
<2–4 plain sentences: what hurts today, who feels it, and what changes when solved.>

## Business Objectives
- **BO-01:** <Measurable business outcome or `[Proposed: target]`> *(<Source role or session>)*
- **BO-02:** <Second distinct objective> *(<Source role or session>)*

## Scope
- **In:** <Comma-separated core capabilities or processes in scope>
- **Out:** <Explicit exclusions to prevent scope creep>

## Constraints
- <Hard technical, integration, regulatory, timeline, or cutover/migration constraints>

## Open Questions
- [ ] **<BO-xx or Topic> (<Owner role>):** <Specific decision or number needed>
```

---

## Optional Session Note Template (`notes/YYYY-MM-DD-<session>.md`)

Use only when digesting transcripts, workshops, or multiple interviews so `need.md` stays ≤ 400 words:

```markdown
# <Session Name> (YYYY-MM-DD)

**Participants (roles):** <Role A>, <Role B>

## Key Facts & Pain Points
- **<Role>:** <Concrete observation, frequency, or impact>
- **<Role>:** <Constraint, dependency, or conflict with earlier info>

## Decisions & Numbers Stated
- <Exact numbers, dates, or agreements stated — never extrapolated>

## Follow-ups
- [ ] **<Role>:** <Unanswered question from this session>
```
