# MATUDI AI Agent Onboarding & Context Bridges

**Status:** PARTIALLY VERIFIED  
**Audit date:** 2026-12-10  
**Scope:** Repository-level coding-agent instructions and connected-platform onboarding. This note records only checks and writes performed in this audit.

## Objective

Keep one canonical MATUDI engineering rule set in GitHub, then provide thin, tool-native adapters so compatible agents load the same rules without maintaining divergent copies.

Canonical sources:
- [AGENTS.md](../AGENTS.md)
- [MATUDI AI Collaboration Profile](../profiles/MATUDI-AI-COLLABORATION-PROFILE.md)
- [Library README](../README.md)

## Repository adapters created

| File | Target | Implementation | Verification |
|---|---|---|---|
| `AGENTS.md` | Codex and AGENTS-compatible agents | Canonical rules and profile links | Existing file read back |
| `.github/copilot-instructions.md` | GitHub Copilot repository instructions | Short rules + direction to AGENTS.md | Created; read-back pending |
| `CLAUDE.md` | Claude Code | Imports `@AGENTS.md` to avoid duplicated rules | Created; runtime load not tested |
| `GEMINI.md` | Gemini CLI | Imports `@./AGENTS.md` | Created; runtime load not tested |

Official references:
- OpenAI Codex AGENTS.md: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- GitHub Copilot repository instructions: https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/configure-custom-instructions/add-repository-instructions-in-your-ide
- GitHub Copilot supported instruction types: https://docs.github.com/en/copilot/reference/custom-instructions-support
- Gemini CLI GEMINI.md and imports: https://github.com/google-gemini/gemini-cli/blob/main/docs/cli/gemini-md.md
- Claude Code AGENTS.md interoperability: https://claude.com/changelog/claude-code-reads-agents-md

## Connected platform results

### Lovable — VERIFIED WRITE + READ-BACK
Workspace: owner access confirmed.
- Workspace Knowledge was empty before setup; MATUDI operating context was added.
- Workspace Skills was empty before setup; `matudi-engineering-workflow` was created.
- Workspace Knowledge and the complete Skill content were read back successfully.
- Ten existing project-level knowledge entries were checked; all were empty at audit time.
- The workspace settings were changed, but no Lovable project was edited or published.
- Actual agent behavior on a fresh project task has not yet been tested.

### Railway — PARTIALLY VERIFIED
- Two MATUDI-related projects/workspaces were discoverable.
- Cloud Agent task listing returned no previous tasks in the inspected environments.
- No new agent task was run; model availability does not prove a task was executed.
- No project configuration was changed.

### Vercel — PARTIALLY VERIFIED
- Team `Mat Only` was discoverable.
- Agent Runs query for the previous 30 days returned no projects with observed agent-run data.
- This does not prove that Vercel has no agent capability; it only records no matching telemetry in that query.

### Figma — CAPABILITY FOUND; NOT CONFIGURED
- The connected tool surface exposes personal Custom Skill creation.
- Figma's workflow requires the selected writable plan, exact skill name, description, and full instructions to be shown to the user, followed by explicit confirmation before creation.
- No Figma Custom Skill was created. Sharing/publishing is a separate Figma UI action.

### Notion — PARTIALLY VERIFIED
- Setup guidance was available.
- Workspace Custom Agent enumeration was not available under the inspected account capability.
- A basic keyword search did not locate MATUDI-specific content; no Notion pages or agent settings were changed.
- Do not infer absence of all Notion AI features from this limited check.

## Safety and implementation rules

1. GitHub remains the canonical source of truth; adapters should import or point to canonical instructions where supported.
2. Do not assume a URL in Workspace Knowledge means an agent has fetched or read the linked repository file.
3. Verify runtime loading inside each product (for example, Claude `/context`, Gemini `/memory show`, Copilot References).
4. Never claim cross-platform synchronization. Each tool has its own context-loading mechanism and permissions.
5. Avoid paid or credit-consuming agent runs unless the user explicitly approves the cost.
6. Keep the eventual general-purpose Master Prompt separate from these persistent instruction files. This note is a technical record, not that prompt.

## Next verification gates

- Read back all newly created repository adapter files.
- Confirm README links to each adapter.
- In a real Claude Code session, confirm `AGENTS.md` is imported by `CLAUDE.md`.
- In Gemini CLI, run `/memory show` and confirm the import.
- In Copilot, verify the instruction file appears in a response's References.
- In Lovable, run a harmless read-only task in a project and inspect whether the agent follows Workspace Knowledge and the skill.
- Before Figma setup, present the complete candidate Custom Skill and obtain the required explicit confirmation.
- For Research AI products without persistent context files, evaluate per-tool project instructions, saved system prompts, or manual reference attachment; do not assume GitHub URL ingestion.

## Known limitations

This audit used connected account APIs and tool descriptions. It did not execute Claude Code, Gemini CLI, GitHub Copilot, or Lovable's coding agent in their native user interfaces. Therefore, adapter creation and configuration read-back are verified, but end-to-end agent compliance remains unverified.
