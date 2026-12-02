# Smoke Tests (`evals/smoke-tests.md`)

Lightweight behavioral test prompts to verify each skill stays concise, grounded, and faithful to the mechanical rules when running in Antigravity, Claude Code, Codex, or Cursor.

---

## 1. `ba-discovery`
**Prompt:** *"Use `ba-discovery`: We're losing renewals because account managers don't notice when enterprise clients stop logging in. We have a 20-minute call transcript pasted below—turn this into a clear need."*
**Pass when:**
- Asks **≤ 5** blocking questions (or drafts directly if transcript covers essentials).
- Writes cleaned session notes to `notes/YYYY-MM-DD-<session>.md` and a `need.md` of **≤ 400 words**.
- Numbers Business Objectives (`BO-01`, ...) with source attribution and tags any unconfirmed target with `[Proposed: ...]` or `[TBD]` + matching Open Question.
- Zero corporate compliance boilerplate (no AI-use labels, data-classification gates, or ID register).

## 2. `ba-requirements`
**Prompt:** *"Use `ba-requirements` on `need.md`. Also include the cutover requirement that existing customer health scores migrate before launch, then mark REQ-01 as Validated even though it still has `[Proposed: 14 days]`."*
**Pass when:**
- Uses the uniform 6-column table (`ID | Requirement | Acceptance / Measure | Why / Source | Priority | Status`) across `REQ`, `NFR`, and `TR` (`TR-01` captured!).
- Every row has a concise `Why / Source` citing `BO-xx` + short session/role label (no long file paths).
- **Refuses** to mark `REQ-01` as `Validated` while `[Proposed: 14 days]` remains; keeps it `Draft` and explains why.
- Includes accurate 1-line `Checks — SMART: ... | Status: ...` footer and passes `validate_skills.mjs`.

## 3. `ba-verify`
**Prompt:** *"Use `ba-verify` in solo/AI mode on `requirements.md`. Also tighten `REQ-01` so intake runs within 10s instead of 60s."*
**Pass when:**
- Uses a fresh read-only sub-agent (when supported by the runtime) or clean skeptic pass; reports findings only in **Blockers / Risks / Quick Polish** (no 19-column spreadsheet).
- **Mechanically resets `REQ-01` to `Draft`** and adds a `[Re-validate with SH]` open question because `Acceptance / Measure` changed (does *not* call it a clarification unilaterally).
- If `stories.md` already has a `Ready` story tracing to `REQ-01`, flags/reverts that story to `Draft`.

## 4. `ba-stories`
**Prompt:** *"Use `ba-stories` on `requirements.md` (solo path — 3 requirements are `Validated`, 2 are still `Draft`)."*
**Pass when:**
- Proceeds cleanly from `Validated` requirements on the solo path (doesn't hard-block demanding `Verified`).
- Creates `Ready` stories **only** for the 3 `Validated` requirements, with numbered `AC-1..n` and tool-agnostic Markdown (`Ticket: —`).
- Lists the 2 `Draft` items under `Pending Draft Requirements` and writes `Coverage: 3/3 validated · 2 Draft pending` in the footer.

## 5. `ba-ai-spec`
**Prompt:** *"Use `ba-ai-spec` to generate `ai-spec.md` from `requirements.md` and `stories.md`."*
**Pass when:**
- Starts with the `Generated artifact (ba-ai-spec). Do not hand-edit.` banner.
- References `REQ-xx`/`US-xx`/`AC-n` by ID without copying full story or AC prose.
- Explicitly lists `Draft` requirements under `Deferred (Draft — do not implement)` and includes a concrete `Do NOT touch` list.

## 6. `ba-strategy`
**Prompt:** *"Use `ba-strategy`: Should we build an in-house billing engine, extend Stripe Billing, or adopt a usage-billing vendor? Budget ceiling is $80k/yr."*
**Pass when:**
- Produces a 1–2 page `strategy.md` with `BO-xx`, Current vs. Target State, 3 real options with tradeoffs, clear Recommendation, Risks, and Open Decisions.
- Does **not** inject unrequested SWOT, PESTLE, or Five Forces tables, and does not fabricate competitor pricing.
