# Template: `stories.md`

Pure, tool-agnostic Markdown—pastes directly into Jira Cloud, Linear, GitHub Issues, or Azure DevOps with zero vendor markup.

## Single-File Default (`stories.md`)

```markdown
# User Stories: <Initiative Name>

**Source:** `requirements.md` | **Pending Draft Requirements (not yet storied):** `REQ-03`, `NFR-01`

### US-01: <Short action-oriented title>
**Traces to:** `REQ-01` | **Ticket:** `—` | **Status:** Ready

As a **<User role>**, I want **<capability>**, so that **<concrete benefit>**.

**Acceptance Criteria**
- **AC-1:** Given <context>, when <action>, then <observable, testable outcome>.
- **AC-2:** Given <duplicate or boundary input>, when <action>, then <expected safeguard>.
- **AC-3:** Given <error or missing data case>, when <action>, then <graceful handling>.

---

### US-02: <Second story title>
**Traces to:** `REQ-02` | **Ticket:** `—` | **Status:** Ready

As a **<User role>**, I want **<capability>**, so that **<concrete benefit>**.

**Acceptance Criteria**
- **AC-1:** Given <context>, when <action>, then <observable, testable outcome>.
- **AC-2:** Given <override or edge case>, when <action>, then <expected behavior>.

---
*Checks — INVEST: 2 pass · 0 fail | Coverage: 2/2 validated · 2 Draft pending*
```

*(When zero `Draft` requirements remain, omit `| **Pending Draft Requirements...**` and write `Coverage: 4/4 validated`.)*

## Scaling Rule (Feature Split)

When `requirements-<feature>.md` files are used:
- Create matching `stories-<feature>.md`
- Prefix story IDs to match: `<FEAT>-US-01`, `<FEAT>-US-02`
- Reference the matching feature requirements file in `**Source:**`

## Story Status Values

- **`Ready`:** All requirements in `Traces to:` are `Validated` or `Verified`, INVEST passes, and the story is ready to ticket/build.
- **`Draft`:** Early preview story or story whose traced requirement was reset to `Draft` during verification (cannot ship until requirement re-validates).
- **`Ticketed` / `Done`:** Optional human tracking once entered in a tracker (`**Ticket:** \`PROJ-142\``).
