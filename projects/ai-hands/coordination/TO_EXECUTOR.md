# TO_EXECUTOR

## Assignment cancelled — 2026-12-01

Owner created F35, the final repository. Earlier repository-creation packet 7325204624 is cancelled and must not be executed. No Codex action is required for this bootstrap. Controller initializes F35 directly.

## Previous mailbox snapshot (historical; not active)

# TO_EXECUTOR

## Active Assignment — 2026-12-01

- Project: Project Execution OS / Capability Library / AI Hands
- Status: READY_FOR_ACK
- Sender: ChatGPT — Controller and Reviewer
- Recipient: Codex — Local Execution Agent
- Active reply surface: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97
- Exact task packet: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7325204624
- Objective: bootstrap one private Project-Execution-Capabilities repository; preserve existing authoritative standards, registry and runtime until reviewed migration.
- Next action: Codex ACK, bounded bootstrap, sanitized COMPLETE or BLOCKER. No runner reconfiguration or migration authorized by this packet.

## Previous mailbox snapshot (preserved)

# TO_EXECUTOR

## Active Assignment — 2026-11-28

- Project: AI Hands / Blender AI Production
- Status: READY_FOR_ACK
- Sender: ChatGPT — Controller and Reviewer
- Recipient: Codex — Local Execution Agent
- Active reply surface: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97
- Exact task packet: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247355648
- Objective: one-time official Windows runner activation, private repository only, no service or elevated privileges. Do not trigger Blender test; ChatGPT will do so after runner verification.
- No secrets or private diagnostics in public coordination records.
- Next action: executor ACK, bounded setup, sanitized COMPLETE or BLOCKER.

## Previous mailbox snapshot

# TO_EXECUTOR

## Active Assignment

- Project: `AI Hands`
- Work package: `WP-001 — Local Environment Inventory`
- Status: `READY_FOR_ACK`
- Active channel: `https://github.com/oleg3479881328-code/Project-Execution-OS/issues/96`
- Sender: `ChatGPT — Reviewer and Project Coordinator`
- Recipient: `Execution Agent — Local Environment Executor`

## Objective

Inspect the owner's actual local computer environment and record only directly verified facts needed to choose the MVP local-model executor path.

## Required Inventory

- Operating system and version.
- CPU model and architecture.
- Installed RAM and available RAM.
- GPU model, driver, VRAM or shared-memory details.
- Disk space relevant to local models.
- Ollama installation, version, service status, endpoint, and installed models.
- Any other local model servers already installed.
- Git, Docker, WSL, Python, Node.js, npm, and PowerShell versions and availability.
- Installed or available executor candidates: Goose, OpenHands, Cline CLI/SDK, OpenCode, Aider, or equivalents.

## Boundaries

- Read-only discovery only.
- Do not install, update, remove, download, configure, restart, or modify anything.
- Do not expose secrets, tokens, private keys, passwords, or unrelated personal files.
- Do not infer hardware or models from chat history.
- Stop and report a blocker before requesting elevated privileges.

## Deliverables

1. Immediate signed `ACK` in Issue #96.
2. Verified inventory table with command evidence.
3. Candidate executor compatibility assessment.
4. Recommended smallest next experiment for MVP 1.
5. Signed `COMPLETE` or `BLOCKER` response in Issue #96.
6. Update `projects/ai-hands/coordination/FROM_EXECUTOR.md` and `projects/ai-hands/logs/latest.md` with the latest durable status.

## Reply Contract

Use the signed polite message format required by `docs/AI_COORDINATION_MESSAGE_STANDARD.md`.
