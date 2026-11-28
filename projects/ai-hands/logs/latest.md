# AI Hands — Latest Log

## 2026-11-28 — Central knowledge preservation

At owner's explicit request, captured and reviewed [AI-HANDS-LOCAL-EXEC-001](https://github.com/oleg3479881328-code/Project-Execution-OS/blob/main/knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md) in PEOS central knowledge library. Re-read three exact Actions run records and matching job log result markers; preserved identifiers and result data independently of transient logs. Updated entrypoint and state to distinguish verified bounded execution from unverified broad control. Binary evidence Drive transfer still unresolved. No runtime change made.

---

## 2026-11-28 — ComfyUI installation inventory

Owner requested direct read-only check on Windows via AI Hands. Fixed private workflow [inventory](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/comfyui-inventory-v1/.github/workflows/comfyui-inventory.yml), blob 0b231d68d3a52712b87237539b0bd5799a1f7d7a; trigger 6b1232c9cf48d97c460c24173ecc2457fd9caaad. [Run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46203418378), job 141160534386, completed success on AI-Hands-Windows. Verified logs: project portable directory exists, but run_nvidia_gpu.bat, ComfyUI/main.py, python_embeded/python.exe absent; standard desktop executable paths and two additional known portable paths absent; Start menu and uninstall registry NOT_FOUND; default loopback API UNAVAILABLE. No recursive disk scan, installation, download, application launch or file modification on Windows performed by inventory. This is a scoped negative finding, not proof of absence everywhere. Previous installation handoff in AI-Coordination-Hub Issue #9 had no completion report. Likely incomplete portable installation. Next decision: owner approval for official installation/recovery if needed, respecting existing project and avoiding duplicate installations or overwriting existing files. Stop temporary runner after review; stop not verified.

---

## 2026-11-28 — multi-application capability pilot

Owner authorized continuation toward a reusable ordinary-ChatGPT executor. Reused official GitHub Actions and installed native tool interfaces; no new local server, AI executor, paid API or arbitrary command interface. Private runner repository branch capability-pilot-v1: [capability catalog](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/capability-pilot-v1/CAPABILITIES.md), [workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/capability-pilot-v1/.github/workflows/capability-pilot.yml), verified workflow blob 4593ecf352cba557b797873a176b12cab6ef1f85. New branch leaves initial Blender smoke unchanged. Static trigger file contents ignored; fixed native jobs only, no checkout or user files, empty token permissions, pinned upload action, unique temporary workspace, 5-min timeout, 180-sec freshness check before app execution. The freshness guard is not an authorization boundary; private repo is not a sandbox.

Actual controller trigger commit 58a61ec871a574fd4f014a9a01e749926f7086e4. [Run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202986244), job 141159179472 on AI-Hands-Windows. Overall failure solely because ComfyUI health step blocked. FFmpeg synthetic source and clip passed actual Windows execution: source 320x240, 48 frames, 2.0 sec, 204242 bytes; output 160x120, 24 frames, 1.0 sec, 27746 bytes; MPEG-4. ffprobe verified dimensions, frames, durations; SHA256 source f339d0af19c8e17fa9df3aac7dd20e31f7849ec50b16dac1a7bae8177974c61b, clip 7aa3ff7cee46958994ce2aec34ba1710a97baaccc288416ba1a01ce8fb9b82ba. FFmpeg CLI fixture also reproduced locally in controller Linux container before launch; Windows runtime confirmed by actual job logs. ComfyUI GET http://127.0.0.1:8188/system_stats returned unavailable or unexpected response shape; precise reason not distinguished by sanitized report. No service started, no prompt submitted. Do not claim ComfyUI execution verified. [Evidence ZIP](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202986244/artifacts/15286856254) uploaded; 220139 bytes, GitHub digest sha256:dc4c2a1524a741c1b50e13fda09f27609d475b689866fd72a22adfb604c8bc52; expires after three days. Only workflow and log evidence checked, not independent video playback. Drive archival not confirmed; previous transfer failure remains outstanding.

Current status: two bounded native application smoke tests PASS (Blender and FFmpeg); ComfyUI health BLOCKED; no arbitrary project-file execution, production readiness, or unrestricted remote shell. Next safe action: confirm owner starts existing ComfyUI instance (not install a new one); verify its actual loopback endpoint; then separately run reviewed fixed native API health check and a known approved workflow before promoting ComfyUI. Do not repeat Blender/FFmpeg research. Temporary runner must be stopped with Ctrl+C after test review; stop not verified. For broader use, first establish independent workflow mutation/access controls and isolated execution account/VM; do not enable general-purpose remote execution, arbitrary code or unattended persistence. Preserve evidence in canonical storage and record every validation.

---

## Controller smoke test — PASS (2026-11-28)

Ordinary ChatGPT directly created the approved trigger commit e0c01131f259256705082b4d293142e1654bf484. [Run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718) completed successfully; job 141157509173 ran on AI-Hands-Windows v2.338.2. No Codex, Work or additional AI model was used for this test. Actual logs: PASS, Blender 5.2.1 LTS, AI_HANDS_SMOKE_CUBE, location (1,2,3), CPU Cycles, 320x240. All steps passed. [Artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718/artifacts/15286710404) downloaded and inspected: ZIP 161817 bytes, SHA256 d5898173dc707c01b69d03e96625eaeb7d287ab60e6cc9e3b40483a5ef3ca74a matched GitHub digest. Contents: preview.png 65573 bytes, result.json 218 bytes, smoke.blend 96103 bytes; PNG decoded at 320x240 and visually inspected, showing the lit cube. Blend file present; not independently reopened. No GPU, live MCP, production or general-purpose execution verified. Drive upload rejected cross-connector reference; durable Drive archive not yet confirmed. Actions artifact expires after three days. Owner should stop temporary runner via Ctrl+C after review; stop not verified. No general remote execution or persistent service approved. Next: preserve archive durably, then review least-privilege bounded execution contract before another use.

---

## 2026-11-28 — Codex runner setup complete

Owner-approved one-time runner activation is complete for the private `AI-Hands-Runner` repository.

- Exact handoff: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247355648
- Signed ACK: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247396801
- Progress heartbeat: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247513086
- Signed COMPLETE report: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247517931
- Official runner v2.338.2 package SHA-256 verified: `a1f17aa987fc8158bc7521d284912267a0d01b7c2c4684b33c86783b5e8221cc`.
- `AI-Hands-Windows` is online and idle with labels `self-hosted`, `Windows`, `X64`, `ai-hands-blender`; visible listener diagnostics show `Listening for Jobs`.
- Verified Windows x64, non-administrator process, PowerShell 7.6.9, Blender 5.2.1 LTS, private owner-only target repository, no service, unchanged workflow blob `4926d343f65eeaa8b65edb9897ceb7a7969d7841`, no trigger file, and zero workflow runs.
- Runner console remains open for the controller-triggered fixed Blender smoke test. No end-to-end test was run by Codex.

---

Historical log below; earlier next steps are not current.

## 2026-08-02 — Project bootstrap

### Request

Create AI Hands as a full project governed by Project Execution OS. MVP 1 should make a local model execute tasks prepared by ChatGPT.

### Actions Completed

- Classified AI Hands as a full technical system project.
- Selected internal project placement under `projects/ai-hands/`.
- Preserved the parent `Project-Execution-OS` repository as the only Git boundary; no nested repository was created.
- Created the project entrypoint and local agent instructions.
- Created the initial transfer-ready project state.
- Connected the project to its Notion registry page.
- Defined MVP scope, safety boundaries, acceptance criteria, and the first two work packages.

### Current Result

The project has a durable GitHub bootstrap on branch `project/ai-hands-bootstrap`. No runtime, local model, or executor has been selected as final because the actual machine environment has not yet been verified.

### Next Action

Perform WP-001: collect the verified local system, runtime, model, and candidate-executor inventory. Use the result to choose and smoke-test the smallest adequate existing executor.
