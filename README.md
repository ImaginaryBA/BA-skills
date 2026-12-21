# BA-Skills

Lean, human-first Business Analysis skills for agentic coding tools (Antigravity, Claude Code, Codex, Cursor). Built for real BA work: scannable documents, strict source traceability, mechanical validation gates, and a clean split between human specs and AI coding specs.

## The 6 Skills

| Skill | Mental Mode | Produces / Updates |
| :--- | :--- | :--- |
| [`ba-discovery`](skills/ba-discovery/SKILL.md) | Clarify stakeholder need (ideas, transcripts, interview prep) | `need.md` (≤ 400 words) + optional `notes/` |
| [`ba-requirements`](skills/ba-requirements/SKILL.md) | Derive SMART requirements & stakeholder validation summary | `requirements.md` (`REQ`, `NFR`, `TR`) |
| [`ba-verify`](skills/ba-verify/SKILL.md) | Technical & adversarial verification (dev team or AI codebase audit) | Verification review + `Verification Notes` |
| [`ba-stories`](skills/ba-stories/SKILL.md) | Decompose into INVEST user stories & testable acceptance criteria | `stories.md` (`US-xx`, tool-agnostic Markdown) |
| [`ba-ai-spec`](skills/ba-ai-spec/SKILL.md) | Compile approved requirements/stories into an AI coding contract | `ai-spec.md` *(generated-only, optional)* |
| [`ba-strategy`](skills/ba-strategy/SKILL.md) | Frame strategy decisions, options, tradeoffs, and KPIs | `strategy.md` *(parallel track)* |

## Natural BA Workflow

```text
[notes/] ──▶ need.md (BO-xx) ──▶ requirements.md (Draft → Validated → Verified) ──▶ stories.md (US-xx)
                   │                         │                                             │
                   ▼                         └── (Solo path: Validated is enough) ─────────┼──▶ ai-spec.md
             strategy.md                                                                   (optional, generated)
```

## Core Rules (Enforced Mechanically)

1. **Source traceability without bloat:** Every requirement (`REQ-xx`, `NFR-xx`, `TR-xx`) sits in a uniform 6-column table with a short `Why / Source` cell citing its Business Objective (`BO-xx`) and stakeholder/session origin.
2. **No rubber-stamping `[Proposed]` values:** An item cannot be `Validated` or `Verified` while its row contains `[Proposed` or `[TBD` tags, or while an unchecked (`- [ ]`) open question references its ID. Validating a requirement whose parent `BO-xx` in `need.md` is still unconfirmed emits a warning.
3. **Mechanical re-validation rule:** Any edit to a requirement's `Requirement` or `Acceptance / Measure` cell automatically resets its status to `Draft` (and flags `[Re-validate with SH]`) unless the human BA explicitly marks the edit as a clarification. Any `Ready` story tracing to a `Draft` requirement fails validation.
4. **Solo vs. team story gating:** On a team path, verify with engineering (`Validated → Verified`) before writing stories. On a solo/fast path, `Validated` is enough to start `ba-stories` or `ba-ai-spec`.
5. **Silent checks, 1-line audit footers:** SMART and INVEST checks run quietly during drafting and write a 1-line summary footer. Status and coverage counts are mechanically recomputed by the validator.
6. **Zero-drift AI specs:** `ai-spec.md` is regenerated output—never hand-edited—and references `REQ-xx`/`US-xx`/`AC-n` by ID rather than copying acceptance criteria prose.

## Initiative Folder Layout & Scaling

Default (flat folder, up to ~25 requirements):

```text
<initiative>/
├── notes/               # Optional: cleaned multi-session summaries (YYYY-MM-DD-<session>.md)
├── need.md              # Problem, BO-01..BO-xx objectives, scope, constraints (<= 400 words)
├── requirements.md      # Functional (REQ), Non-Functional (NFR), Transition (TR)
├── stories.md           # INVEST user stories (US-xx) with numbered AC-1..n
├── strategy.md          # Optional: strategy brief
└── ai-spec.md           # Optional: generated coding-agent spec
```

**Scaling past ~25 requirements:** Split into `requirements-<feature>.md` and `stories-<feature>.md` using feature-prefixed IDs (`AUTH-REQ-01`, `AUTH-US-01`) so feature files stay collision-free without a central ID register. When another register already owns the IDs, keep them as written and declare them with an `**External IDs:**` line in the file header (see `ba-requirements`); the skills never renumber them.

**Converting a v1 workspace:** `ba-requirements` has a conversion mode that moves a v1 folder (`INITIATIVE.md`, `requirements/`, `elicitation/`) into the v2 layout without adding, removing, rewording or renumbering anything.

## Quick Start

1. Install the skills per [`INSTALL.md`](INSTALL.md).
2. *(Optional)* Drop [`templates/project-AGENTS.md`](templates/project-AGENTS.md) into your project repo as `AGENTS.md` or `CLAUDE.md` to hold project-specific glossary and constraints.
3. Inspect the complete worked example in [`examples/incident-triage/`](examples/incident-triage/need.md).
4. Validate your repo or any BA initiative workspace with zero dependencies:

```bash
node scripts/validate_skills.mjs
node scripts/validate_skills.mjs --workspace path/to/your-initiative
```

See [`evals/smoke-tests.md`](evals/smoke-tests.md) for behavioral test prompts per skill.
