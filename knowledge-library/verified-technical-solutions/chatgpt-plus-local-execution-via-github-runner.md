# AI Hands — ChatGPT Plus local execution via GitHub Actions Runner

- ID: AI-HANDS-LOCAL-EXEC-001
- Date: 2026-11-28
- Type: verified-technical-solution / reusable architecture pattern
- Lifecycle: reviewed, active for discovery and reuse of the **bounded proven method only**; production/general-purpose executor remains candidate.
- Owner explicitly identified this as critical cross-project knowledge that must not be lost.
- Canonical engineering owner: [AI Hands](../../projects/ai-hands/PROJECT.md). [Current state](../../projects/ai-hands/PROJECT_STATE.md) supersedes historical runtime status.

## Core finding (RU / EN)

Обычный ChatGPT Plus способен инициировать ограниченные задания на компьютере владельца и получить проверяемый результат через подключённый GitHub и официальный self-hosted GitHub Actions Runner. Codex потребовался один раз для настройки Runner, но **не участвовал в трёх последующих проверенных запусках**. Work, дополнительная нейросеть и платный AI API для этих запусков не требовались. Это не означает неограниченный доступ к Windows, обход лимитов ChatGPT или бесплатность любых будущих операций.

Ordinary ChatGPT can initiate bounded native-tool jobs on an authorized local Windows computer and retrieve evidence through an existing GitHub connector and official repository-scoped Actions runner. The runner is a deterministic executor, not another language model.

## Reusable architecture

    Owner's natural-language goal
      -> ordinary ChatGPT: plan / select approved capability / trigger
      -> authenticated GitHub connector: private execution repo
      -> reviewed fixed Actions workflow, exact isolated branch
      -> owner-attended Windows x64 self-hosted runner
      -> installed native CLI or documented local API
      -> workflow logs + structured assertions + artifacts
      -> ChatGPT readback, QA and durable PEOS state

Reuse existing native engines (Blender bpy/CLI, FFmpeg/ffprobe, documented ComfyUI HTTP API when available). No new server or agent framework is required for the demonstrated pattern. Do not duplicate capability implementations; consult capability-library/REGISTRY.md and relevant project/domain first.

## Source evidence — three actual runs

One-time setup report: [signed COMPLETE](https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247517931). Official Windows x64 runner v2.338.2, PowerShell 7.6.9, repository scoped, visible foreground console, no service, non-admin. Runner readiness at setup is executor-reported; actual execution is independently confirmed by GitHub logs below.

| Capability | Evidence | Actual result |
|---|---|---|
| Blender fixed synthetic scene | [Run 46202455718](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718), job 141157509173, trigger e0c01131f259256705082b4d293142e1654bf484 | PASS; Blender 5.2.1 LTS, AI_HANDS_SMOKE_CUBE at (1,2,3), Cycles CPU render 320x240, scene + PNG + JSON returned; previous reviewer recorded image inspection and matched ZIP digest. Blend file not independently reopened. |
| FFmpeg fixed synthetic clip | [Run 46202986244](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202986244), job 141159179472, trigger 58a61ec871a574fd4f014a9a01e749926f7086e4 | FFmpeg step PASS; 2 s, 320x240, 48 frames -> 1 s, 160x120, 24 frames; ffprobe and hashes; overall workflow FAILURE due solely to ComfyUI health BLOCKED. Video playback not independently verified. |
| Windows bounded software inventory | [Run 46203418378](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46203418378), job 141160534386, trigger 6b1232c9cf48d97c460c24173ecc2457fd9caaad | PASS; known ComfyUI paths, Start menu, uninstall entries, loopback API checked; no complete install found in inspected locations; not proof of absence across disk. |

On 2026-11-28 ChatGPT re-read all three exact run metadata records and the corresponding job result markers. All three named runner AI-Hands-Windows; statuses and result fields match this table. This establishes cross-application execution and return of structured evidence, not general computer control.

## Implementation and continuity pointers

- [Dedicated private execution repository](https://github.com/oleg3479881328-code/AI-Hands-Runner) (access required).
- [Fixed Blender workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-runner-test/.github/workflows/blender-smoke.yml), blob 4926d343f65eeaa8b65edb9897ceb7a7969d7841.
- [Capability pilot catalog](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/capability-pilot-v1/CAPABILITIES.md).
- [Fixed capability pilot workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/capability-pilot-v1/.github/workflows/capability-pilot.yml), blob 4593ecf352cba557b797873a176b12cab6ef1f85.
- [Fixed read-only inventory workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/comfyui-inventory-v1/.github/workflows/comfyui-inventory.yml), blob 0b231d68d3a52712b87237539b0bd5799a1f7d7a.
- [AI Hands live state](../../projects/ai-hands/PROJECT_STATE.md) and [work log](../../projects/ai-hands/logs/latest.md).
- Official sources: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners ; https://docs.github.com/en/actions/reference/security/secure-use .

The run IDs, trigger commits, workflow blobs and result fields are preserved in this durable record independently of expiring Actions logs/artifacts. Binary evidence archives have three-day retention; attempted Drive transfer was blocked, so durable binary preservation remains unresolved. Do not claim those binaries are permanently archived.

## Reuse and safety boundary

Load this record whenever a project needs an authorized local application operation, file-processing job, native tool smoke test or scoped installation inventory, especially when the owner wants ordinary ChatGPT rather than Codex/Work/API. Check the live state and capability catalog before choosing another executor. Use an already approved workflow if it covers the request; otherwise define the smallest bounded change and validate it before use.

Private repo visibility is NOT a sandbox; workflows execute with the runner account's permissions. Keep execution restricted to an approved owner-controlled private repo, reviewed fixed jobs, exact branches, explicit operation scope, no arbitrary shell/code input, no secrets or user content in logs, no public-repo runner, no service or persistent unattended agent. Recheck current runtime and repository state before any job. Do not queue stale jobs; fixed pilots include freshness and timeout checks (freshness is not authorization). Preserve original files, avoid overwrites, use synthetic fixtures first, and verify actual output rather than green status alone. Stop foreground runner with Ctrl+C after the approved testing window. For further expansion establish independently enforced workflow mutation/access controls and a separate low-privilege account or VM. No blanket approval for installing software, accessing private files, privileged actions or unrestricted execution.

Not established: full desktop/mouse/keyboard control; arbitrary file management; arbitrary Blender scenes; GPU rendering; ComfyUI inference; installation automation; persistent unattended execution; production-level security/isolation; no-cost operation under all plans. Each new capability requires its own evidence and scope approval. No recurring AI API cost was used in the demonstrated runs; ordinary ChatGPT/GitHub usage limits and local computing costs still apply.

## Do not repeat

Do not restart the Cline/Ollama local-model approach for this no-secondary-model task merely because an old project section says MVP 1. Do not assume Codex is needed for every local operation. Do not treat Work or custom MCP as mandatory when a reviewed native workflow is adequate. Preserve prior experiments; use the narrow proven mechanism and the current canonical state.

## Verified runner restart — 2026-12-07

Owner screenshots confirm the existing registered Windows runner installation at `%LOCALAPPDATA%\AI-Hands-Runner` (on the current machine, `C:\Users\oleg3\AppData\Local\AI-Hands-Runner`). Existing `run.cmd`, `.runner`, `bin` and `_work` are present. Do not search the entire disk or re-register/reinstall for routine restart. Run the existing `%LOCALAPPDATA%\AI-Hands-Runner\run.cmd` in a visible non-elevated foreground console, then verify `Connected to GitHub` and `Listening for Jobs` (owner screenshot at 2026-12-07 22:21:37 UTC, runner v2.338.2). Keep console open only during authorized jobs; Ctrl+C to stop after review. Do not access or disclose credential files. Fresh status is required in later sessions; this is a verified path and startup procedure, not a permanent online guarantee. ComfyUI inference remains separately gated. See [F35 #16](https://github.com/oleg3479881328-code/F35/issues/16) for live inventory and generation checkpoints.
