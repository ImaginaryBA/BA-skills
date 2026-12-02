# Project Context (Template for `AGENTS.md` / `CLAUDE.md`)

> Keep this file under ~60 lines. Put only project-specific facts here—never copy BA methodology, templates, or SMART/INVEST rules into this file (those live in the global `ba-*` skills).

## Product & Goal
- **Product:** `<name and 1-sentence purpose>`
- **Primary users / personas:** `<Role A>`, `<Role B>`
- **Key stakeholders:** `<Sponsor role>`, `<Domain owner role>`

## BA Docs Location
- Initiative folders live under: `docs/ba/<initiative-slug>/`
- Workflow skills: `ba-discovery` → `ba-requirements` → `ba-verify` → `ba-stories` → `ba-ai-spec` (and `ba-strategy` for strategy briefs).
- After editing BA files, run: `node path/to/validate_skills.mjs --workspace docs/ba/<initiative-slug>`

## Domain Glossary (Non-Negotiable Terms)
| Term | Meaning in this project | Avoid saying |
| :--- | :--- | :--- |
| `<Term 1>` | `<Exact project definition>` | `<Ambiguous synonym>` |
| `<Term 2>` | `<Exact project definition>` | `<Ambiguous synonym>` |

## Hard Constraints & Guardrails
- **Tech stack / architecture:** `<e.g., TypeScript/Node API, Postgres, Next.js frontend>`
- **Compliance / security:** `<e.g., PII must not appear in logs; RBAC enforced server-side>`
- **Integrations:** `<e.g., Stripe webhooks, internal SSO>`
- **Out-of-bounds areas:** `<e.g., Legacy billing tables are read-only>`
