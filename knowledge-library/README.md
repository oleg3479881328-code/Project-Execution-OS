# Central Knowledge Library

## Purpose

This is the central reusable knowledge library for `Project Execution OS`.

It stores reviewed knowledge that has value beyond one project and is useful for future work.

Layer selection follows `docs/PROJECT_LIFECYCLE_MODEL.md` and knowledge promotion follows `docs/KNOWLEDGE_SYSTEM.md`.

## Project-Specific vs Central Knowledge

Project-specific knowledge stays in the durable layer the project actually uses:

- Notion-managed projects may keep local decisions and lessons in their Notion project space;
- GitHub-backed technical projects may keep technical lessons beside their versioned artifacts;
- Google Drive-backed asset collections may be referenced from the project's management layer.

Do not create a GitHub repository or local library folder merely because one note exists.

For a GitHub-backed project that genuinely benefits from a local library, `project-library/` is an available pattern, not a requirement.

Central reusable knowledge lives here in `knowledge-library/` only after there is evidence that it is worth reuse across projects.

## Review Before Active Reuse

A central knowledge entry becomes active only after review.

Before review, useful material may be kept as a `candidate` when preserving it prevents rediscovery or supports later validation.

A candidate is not an active system rule.

## Useful Entry Categories

Create category folders only when an accepted or useful candidate entry needs them. Categories may include:

- `patterns/`;
- `anti-patterns/`;
- `workflow-lessons/`;
- `research-methods/`;
- `architecture-decisions/`;
- `execution-standards/`;
- `verified-technical-solutions/`.

## Entry Content

A reusable entry should include only what helps later reuse:

- type and review status;
- source and evidence;
- problem addressed;
- reusable pattern or lesson;
- when to use and when not to use;
- adaptation notes;
- risks and validation still required.

For a narrow verified technical fix, use the compact format defined in `docs/KNOWLEDGE_SYSTEM.md`: `Problem / Investigation / Solution / Verification`.

## Anti-Dump Rule

Do not store random chat fragments, speculative active rules, project-only noise, secrets, duplicated entries or empty templates here.

Do not promote a historical claim as an active solution until current evidence supports it.

## Reviewed cross-project solutions

- [AI-HANDS-LOCAL-EXEC-001 — Ordinary ChatGPT Plus local execution via GitHub Runner](verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md): three verified bounded Windows jobs; reuse for authorized local operations without recurring Codex/Work/API. Not a general-purpose remote shell or production executor.
- [CHATGPT-BROWSER-READ-001 — Read-only live browser tab context](verified-technical-solutions/chatgpt-browser-read-only-tab-context.md): verified ordinary-chat tab listing and textual page inspection; reuse before requesting screenshots when sufficient. No browser control or permanent availability established.

- [WIX-ORIGAMI-CLOUD-SAVE-001 — Guarded cloud Origami save and stale workspace recovery](verified-technical-solutions/wix-studio-two-origami-guarded-save.md): verified native text editor save rev60, complete fresh export and 106/106 protected files; distinguish code commit, editor save and publication. Bounded reuse; main-site refusal remains separate.

## Candidate strategies pending validation

- [OpenAI official agent tooling — integration candidates](workflow-lessons/openai-official-agent-tooling-candidates.md): ten official repositories; Symphony, Codex execution surfaces, MCP Extensions, review/security and integration donors; source-checked candidate, not accepted runtime or production architecture.

- [ChatGPT Plus — December 2026 usage strategy](workflow-lessons/chatgpt-plus-december-2026-usage-strategy.md): Instant-first coordination, selective reasoning escalation, shared Codex/Work allowance, first-week validation; not an active mandatory rule.

- [ChatGPT Wix — multiple selectable account connections](workflow-lessons/chatgpt-wix-multiple-account-connections.md): read-only dual-connection selection verified in F12; account isolation and Origami writes pending; candidate for broader reuse.
