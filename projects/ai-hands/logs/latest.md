# AI Hands — Latest Log

## 2026-11-28 — Deterministic runner route / setup handoff

Owner approved ordinary ChatGPT Plus as controller, GitHub as transport, official Windows self-hosted runner as mechanical executor, Blender CLI/bpy as first target. Codex only for one-time setup. No ongoing Work, Codex, secondary model, or paid AI API dependency; ordinary chat limits remain. Candidate, not yet validated.

- Checked public/private boundary; owner created dedicated private AI-Hands-Runner repository.
- Fixed test workflow prepared and verified by readback: https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-runner-test/.github/workflows/blender-smoke.yml. Commit 54365963d094563bd2c0cef2bd9ce418cc2e2f10; no runs at preparation time.
- Signed Codex setup handoff: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247355648; TO_EXECUTOR mailbox updated. No secrets in public records.
- Runner registration, online/idle status, version checks and real test execution are still pending at controller's last verification.
- Next action: read Codex response; after verification controller alone triggers fixed workflow, checks evidence, and records acceptance/failure. No generic remote shell, public repo runner, service, auto-start or production scene mutation.
- Full continuation and decisions: ../PROJECT_STATE.md. Owner reaffirmed continuous durable capture; update state/log after meaningful progress without a separate request.

---

Historical log below; earlier next steps are not current.

## 2026-08-02 — Project bootstrap

### Request

Create AI Hands as a full project governed by Project Execution OS. MVP 1 should make a local model execute tasks prepared by ChatGPT.

### Actions Completed

- Classified AI Hands as a real technical system project.
- Selected internal project placement under `projects/ai-hands/`.
- Preserved the parent repository as the only Git boundary; no nested repository was created.
- Created the project entrypoint and local agent instructions.
- Created the initial transfer-ready project state.
- Connected the project to its Notion registry page.
- Defined MVP scope, safety boundaries, acceptance criteria, and the first two work packages.

### Current Result

The project has a durable GitHub bootstrap on branch `project/ai-hands-bootstrap`. No runtime, local model, or executor has been selected as final because the actual machine environment has not yet been verified.

### Next Action

Perform WP-001: collect the verified local system, runtime, model, and candidate-executor inventory. Use the result to choose and smoke-test the smallest adequate existing executor.
