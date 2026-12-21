---
name: ba-discovery
description: >-
  Gather and clarify a stakeholder business need from rough ideas, meeting notes,
  or interview transcripts, or prepare targeted stakeholder interview questions.
  Produces a concise 1-page need.md (<= 400 words) with numbered Business Objectives
  (BO-xx) and optional cleaned session summaries in notes/. Use at the start of an
  initiative, after stakeholder conversations, or when a need is still fuzzy.
---

# BA Discovery

Clarifies *why* an initiative exists and *what* problem must be solved before anyone writes requirements. Keeps `need.md` scannable (≤ 400 words) while preserving multi-session evidence cleanly in `notes/`.

Read [need-template.md](references/need-template.md) before writing `need.md`. Consult [elicitation-prompts.md](references/elicitation-prompts.md) when probing a vague need or preparing stakeholder interviews.

## Modes

Adapt automatically to what the user provides:
- **Clarify a rough need:** Probe only the missing essentials, then draft `need.md`.
- **Digest session notes / transcripts:** Save a cleaned summary in `notes/YYYY-MM-DD-<session>.md` (drop small talk, keep facts attributed to roles) and update `need.md` in place.
- **Prepare stakeholder questions:** Output 5–8 high-signal questions targeted to specific stakeholder roles (using [elicitation-prompts.md](references/elicitation-prompts.md)) without creating ceremony files.

## Workflow

1. **Read existing context:** Check the initiative folder for an existing `need.md` and any files in `notes/` so you never re-ask answered questions. If the folder has the v1 layout (`INITIATIVE.md` and no `need.md`), convert it first with the v1-to-v2 path in `ba-requirements/references/v1-to-v2-conversion.md`: `need.md` is written from `INITIATIVE.md`, and each v1 business requirement becomes one `BO-xx`, with the mapping recorded.
2. **Ask only blocking questions (max 3–5):** If essential facts are missing (core pain, who is affected, desired outcome/metric, hard scope boundary), ask at most 3–5 crisp numbered questions in one turn. Skip questions already answered by the input. If the user says "draft now" or provides rich notes, skip straight to step 3.
3. **Preserve multi-session notes (optional `notes/`):** When ingesting raw notes, emails, or transcripts from a session, write a concise summary to `notes/YYYY-MM-DD-<session>.md` (key facts, pain points, constraints, open questions attributed to roles). Link it in the `**Notes:**` line of `need.md`. For a single simple prompt with no raw notes, skip `notes/`.
4. **Draft or update `need.md` in place:** Follow [need-template.md](references/need-template.md) strictly:
   - Keep total length **≤ 400 words** (one human-scannable page).
   - Number every business goal / success signal as **`BO-01`**, **`BO-02`**, ... with its source role or session in parentheses.
   - Capture hard boundaries (`In` / `Out` of scope) and technical, timeline, or migration constraints (so transition needs aren't lost).
   - **Never invent facts or numbers silently:** mark inferred targets with `[Proposed: ...]` or `[TBD]` and list a matching unchecked (`- [ ]`) item under `## Open Questions` naming the owner role.

## Quality Checks Before Finishing

- `need.md` is **≤ 400 words** and readable in under 60 seconds.
- Every `BO-xx` cites a real stakeholder or session source (no unsupported goals).
- Every `[Proposed: ...]` or `[TBD]` tag in `need.md` has a matching unchecked `- [ ]` entry in `## Open Questions`.
- **Handoff:** Tell the user what's ready and suggest the natural next step: `ba-requirements` (software/delivery work) or `ba-strategy` (evaluating strategic options first).
