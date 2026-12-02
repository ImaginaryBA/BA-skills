# Installing BA-Skills

Every skill lives as a self-contained folder under [`skills/`](skills/ba-discovery/SKILL.md) with a standard `SKILL.md` and its own `references/`. Copy or symlink the 6 folders into your agent tool's skills directory.

## Tool Paths

| Tool | Global (all projects) | Project-local (single repo) |
| :--- | :--- | :--- |
| **Antigravity** | `~/.agents/skills/` *(or `~/.gemini/config/skills/`)* | `<repo>/.agents/skills/` |
| **Claude Code** | `~/.claude/skills/` | `<repo>/.claude/skills/` |
| **Codex** | `~/.codex/skills/` | `<repo>/.agents/skills/` |
| **Cursor** | `~/.cursor/skills/` | `<repo>/.cursor/skills/` |

## Install Commands

### macOS / Linux

```bash
# Example: global install for Claude Code
mkdir -p ~/.claude/skills
cp -R skills/ba-* ~/.claude/skills/

# Example: global install for Antigravity
mkdir -p ~/.agents/skills
cp -R skills/ba-* ~/.agents/skills/
```

### Windows (PowerShell)

```powershell
# Example: global install for Antigravity
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse -Force ".\skills\ba-*" "$HOME\.agents\skills\"

# Example: global install for Claude Code
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force ".\skills\ba-*" "$HOME\.claude\skills\"
```

*(Tip: use symlinks instead of copying if you want local edits to this repo to take effect immediately across projects.)*

## Optional: Per-Project Context (`AGENTS.md` / `CLAUDE.md`)

Keep your BA methodology in these global skills and keep per-project files thin (< 60 lines). Copy [`templates/project-AGENTS.md`](templates/project-AGENTS.md) into a project repo to define only its domain glossary, personas, technical/compliance guardrails, and where its BA docs live.

## Verify Installation

1. Run the structural check in this repo:

   ```bash
   node scripts/validate_skills.mjs
   ```

2. Open any project folder in your agent tool and invoke a skill (e.g., *"Use `ba-discovery` to clarify this stakeholder request..."*).
