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
| `.github/copilot-instructions.md` | GitHub Copilot repository instructions | Short rules + direction to AGENTS.md | Created and read back through GitHub API; runtime loading not tested |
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

### Figma — CUSTOM SKILL CREATED; RUNTIME NOT VERIFIED
- The connected Figma identity was inspected before setup. The selected plan was `Muqtada Diaa's team` (`team::1705067454932985714`); the account reported role `admin`, although its seat/tier fields showed `View` / `starter`. The create operation itself is the authoritative evidence that this save was accepted.
- After the complete skill name, description, and instructions were shown and explicitly approved, the personal Custom Skill `matudi-design-engineering` was created successfully.
- Returned Skill ID: `196405`; canonical resource URI: `skill://figma/196405/matudi-design-engineering/SKILL.md`.
- The creation response returned a successful saved-skill receipt. Runtime invocation inside the Figma product has not yet been tested.
- Sharing or publishing the skill is separate and was not performed.

### Notion — PARTIALLY VERIFIED
- Setup guidance was available.
- Workspace Custom Agent enumeration was not available under the inspected account capability.
- A basic keyword search did not locate MATUDI-specific content; no Notion pages or agent settings were changed.
- Do not infer absence of all Notion AI features from this limited check.

## User-approved design collaboration preference

When the user asks for design work or says “Design”, do not silently choose a single visual direction. First present two or more materially distinct, clearly explained design directions (or a concise set of options when appropriate), then wait for the user's selection before committing to a direction. This preference applies to design decisions, not routine technical execution. Continue to use engineering judgment for implementation details, while preserving user approval for consequential visual direction choices.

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
- In Figma, invoke `matudi-design-engineering` on a harmless design task and verify that the saved skill's guidance is applied.
- For Research AI products without persistent context files, evaluate per-tool project instructions, saved system prompts, or manual reference attachment; do not assume GitHub URL ingestion.

## Follow-up verification — 2026-12-10

### Lovable — CONFIGURATION READ-BACK VERIFIED
- Re-read Workspace Knowledge through the connected API: 2,471 characters returned; it contains the Engineering Library reference and MATUDI PES guidance.
- Re-read the complete `matudi-engineering-workflow` Workspace Skill: 3,777 characters returned; it contains task decomposition, design-before-implementation, the 14 MATUDI PES readiness layers, QA gates, and design guidance.
- Re-listed the workspace: exactly 10 projects were returned, with no additional page.
- Read Project Knowledge for all 10 projects. Every project returned empty content (0 characters). Therefore the MATUDI rules currently live at workspace scope, not project scope.
- The project list showed nine projects with `is_published=false` and one existing project, `Matudi Christmas`, with `is_published=true`. This is an observed project state, not a publish action performed in this audit.
- No project knowledge was changed and no project was edited or published during this follow-up.
- Agent runtime behavior remains unverified. A real agent prompt may consume build credits, so no agent task was started.

### Figma — CREATION RECEIPT VERIFIED; RUNTIME STILL PENDING
- The successful create response confirms the personal Custom Skill was saved. The available connected Figma tool surface does not expose a Custom Skill list/read/invoke operation in this session.
- Therefore no independent read-back or runtime invocation could be performed through the current connector. Verify invocation in the signed-in Figma UI before treating runtime adoption as confirmed.

## Known limitations

This audit used connected account APIs and tool descriptions. It did not execute Claude Code, Gemini CLI, GitHub Copilot, or Lovable's coding agent in their native user interfaces. Therefore, repository adapter creation/read-back, Lovable workspace configuration read-back, and Figma Skill creation are verified. End-to-end runtime compliance remains unverified; Lovable project-level knowledge is empty across all 10 inspected projects.
