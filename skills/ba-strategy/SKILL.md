---
name: ba-strategy
description: >-
  Frame a business or technical strategy decision into a concise 1-2 page
  strategy.md covering problem framing, Business Objectives (BO-xx), current vs.
  target state, 2-3 concrete options with tradeoffs, KPIs, risks, and a clear
  recommendation. Use for non-software strategy work or before committing to a
  solution direction ahead of ba-requirements.
---

# BA Strategy

Helps decision-makers choose *which* direction to pursue before anyone writes detailed requirements. Produces a crisp, executive-ready `strategy.md` (1–2 pages max) with zero textbook filler.

Read [strategy-template.md](references/strategy-template.md) before drafting.

## Rules

- **No unrequested framework padding:** Never pad `strategy.md` with SWOT, PESTLE, or Five Forces tables unless the user explicitly asks for a specific framework.
- **Anchor to Business Objectives (`BO-xx`):** If `need.md` already exists, reuse its `BO-01`..`BO-xx` IDs directly. If starting straight in strategy mode, number the objectives `BO-01`, `BO-02`, ... so an approved option feeds cleanly into `need.md` and `ba-requirements`.
- **Facts vs. assumptions:** Cite the source for every baseline metric, cost, or constraint (e.g., `Ops report Q3`, `Finance lead`). Never fabricate market, competitor, or financial figures—tag estimates or targets with `[Proposed: ...]` or `[TBD]` and list them under `## Open Decisions`.
- **Real options, not strawmen:** Always present 2–3 genuinely viable options (including "do nothing / minimal fix" when relevant) with honest pros, cons, rough effort/cost tier, and top risks.

## Workflow

1. **Load context:** Read `need.md` and `notes/` if present in the initiative folder.
2. **Ask only blocking questions (max 3–5):** If the decision to make, key constraints (budget/timeline/risk appetite), or candidate options are missing, ask up to 3–5 crisp questions. If the user says "draft now" or gives rich input, draft immediately.
3. **Draft or refine `strategy.md` in place:** Follow [strategy-template.md](references/strategy-template.md) concisely (target 1–2 scannable pages):
   - Decision & Problem Framing
   - Business Objectives (`BO-xx`) & Target KPIs
   - Current State vs. Target State (grounded facts only)
   - Options Comparison (2–3 concrete options)
   - Recommendation, Key Risks & Mitigations
   - Open Decisions & Next Steps
4. **Review & handoff:** Highlight any `[Proposed]` assumptions or open executive decisions clearly. Once stakeholders approve an option, update `Status: Approved (<Option>)` and suggest `ba-requirements` to derive delivery requirements (or `ba-discovery` to tighten `need.md` first).
