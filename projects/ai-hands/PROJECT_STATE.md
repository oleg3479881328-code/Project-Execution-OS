# AI Hands — Project State

## 2026-12-13 — Visual feedback candidates and bounded CPU smoke

Owner requested large review and durable capture after https://aiopenviewer.com/. Existing AI Hands fixed private GitHub Runner/native API and foreground-window evidence retained; no new remote access or unrestricted execution. Existing central registry and F35 state inspected; GitHub code search for OpenEye/OpenViewer/OmniParser returned no matching files (not proof of absence everywhere).

**Research candidates, not accepted providers:** [OpenViewer](https://aiopenviewer.com/) / [release repo](https://github.com/sonnvntu/openviewer-releases): remote access plus AI camera/inference, free and paid packs; whole-product source/license and programmatic interface not established. Do not install a remote-access host merely to add vision. [OpenEye](https://github.com/aw3-technology/openeye.sh) / [installation](https://openeye.sh/docs/installation) / [quickstart](https://openeye.sh/docs/quickstart): MIT core, documented Python >=3.12, local CLI and stdio MCP, REST/WebSocket, models have separate licenses; hosted API paid credits and not selected. Site identifies v0.3.1, PyPI search surfaced 0.1.0 wheel, exact current installable version not established. [OmniParser](https://github.com/microsoft/OmniParser) / [model license](https://huggingface.co/microsoft/OmniParser-v2.0): screen-specific structured parsing, v3 detector + icon_caption MIT per upstream; old detectors AGPL. [Windows UI Automation / winapp CLI](https://learn.microsoft.com/en-us/windows/apps/dev-tools/winapp-cli/ui-automation): official semantic inspection candidate; native app API and DOM/CDP first, UIA for exposed desktop controls, screenshot vision only as supplemental visual evidence or fallback. No clicking requirement or desktop monitoring introduced.

**Actual isolated ChatGPT Linux CPU probe:** Python 3.13.5, OpenCV 4.13.0, torch 2.10.0+cpu, CUDA False. PIL, FFmpeg present; openeye, mcp, ultralytics, transformers, onnxruntime, mss absent. `python -m pip index versions openeye-sh --timeout 3 --retries 0` -> No matching distribution found in current index; do not infer package nonexistent globally. No install, model download, Windows changes, desktop capture, or private screenshot transfer. Existing OpenCV native template matching synthetic fixture: exact positions at 640x360 (30,40), 1280x720 (900,500), 1920x1080 (1430,850); scores 1.000000, 1.000000, 0.999999; times 63.92, 249.68, 463.43 ms (single run, not throughput benchmark); negative uniform image score 0.0. 4/4 PASS, exact template only; no semantic or general GUI recognition accepted. Reproduction of actual probe:

```python
import cv2,numpy as np,torch,time
print('opencv',cv2.__version__,'torch',torch.__version__,'cuda',torch.cuda.is_available())
ref=np.full((48,120,3),230,np.uint8); cv2.rectangle(ref,(2,2),(117,45),(170,100,20),-1); cv2.putText(ref,'TEST',(20,32),cv2.FONT_HERSHEY_SIMPLEX,.85,(255,255,255),2)
for w,h,x,y in [(640,360,30,40),(1280,720,900,500),(1920,1080,1430,850)]:
    a=np.full((h,w,3),245,np.uint8); a[y:y+48,x:x+120]=ref
    t=time.perf_counter(); _,score,_,pos=cv2.minMaxLoc(cv2.matchTemplate(a,ref,cv2.TM_CCOEFF_NORMED)); ms=(time.perf_counter()-t)*1000
    print(f'{w}x{h}: expected={(x,y)} found={pos} score={score:.6f} elapsed_ms={ms:.2f} PASS={pos==(x,y) and score>.99}')
neg=np.full((360,640,3),245,np.uint8); score=cv2.minMaxLoc(cv2.matchTemplate(neg,ref,cv2.TM_CCOEFF_NORMED))[1]; print('negative',score,'PASS',score<.9)
```

**Next unfinished gate:** resolve actual upstream package/version/weights and license; use isolated approved runtime with documented install; run native CLI inference on public/synthetic fixture, compare structured JSON across CLI/REST/MCP, measure CPU/GPU on actual host separately. For GUI QA first test official UIA on a disposable app window (read-only); compare OmniParser against known elements if needed. No capture of owner desktop or persistent remote access without specific scope/approval. No new custom engine, accepted F35 operation, or production promotion. This entry is exact test evidence and candidate research, not a standalone production provider.

---


## 2026-11-28 — Foreground GUI visibility confirmed by owner screenshot

Owner reported seeing Blender on the monitor during foreground-gated run 46208867930, then requested replay. [Replay run 46209139555](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46209139555), trigger 3796ab32ef5e8b44fd9082d6931216256f9275e9, job 141178644244. Owner supplied screenshot showing actual Blender 5.2.1 LTS GUI and completed Golden Gate native model with named collections and camera view. Actual log: FOREGROUND_CONFIRMED=True, GUI runtime PASS, 404 objects, 13 materials, 1500x1100 Eevee still, staged creation, 30s final hold, scene SHA256 7ddf61b02fdd6e8171420c09f20dc14a28c1ad78aef7c80ad8265feaf285c659. User-facing window visibility accepted; whether owner observed every intermediate construction stage remains unconfirmed. Final job upload was still in progress at check. Existing approved Golden Gate scene and render already archived on Drive, no need to duplicate replay output unless materially different. Reuse [foreground-gated workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-foreground.yml), not the initial invisible GUI workflow. Normal Windows focus rules and runner cleanup remain; window can close after final hold. No general arbitrary live editing or persistent Blender control claimed.

---


## 2026-11-28 — Desktop diagnosis PASS; foreground-gated retry in progress

Read-only desktop [diagnostic run 46208771826](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46208771826), job 141177490643, succeeded: runner session=1, active console=1, same_console=true, interactive=true, thread and input desktops both Default, Explorer in same session, foreground window exists, no remaining Blender processes. Session mismatch ruled out at diagnostic time. Prior nonvisibility root cause not proven; lack of foreground activation and brief lifetime/normal cleanup are likely. Reused exact GUI builder, added normal Win32 ShowWindowAsync(maximize) and one SetForegroundWindow request only; no OS focus bypass. Geometry timer gated on active foreground visible non-minimized window, with 65s deadline; 7s stage intervals and 30s final hold, corrected camera framing. [Workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-foreground.yml), blob 0f4037583d2fb2799fa66b4c81e546fb41715fbf, trigger b0aa86e082daef61fdf0347964e1b0daae478063; [retry run 46208867930](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46208867930), job 141177796075 in progress. Told owner to observe or select new Blender window via taskbar/Alt+Tab if normal foreground request blocked. Owner observation remains acceptance criterion. No repeat triggers or new installations.

---


## 2026-11-28 — Live visibility acceptance FAILED (owner observation)

Owner explicitly reported not seeing Blender or the Golden Gate construction on the monitor. The previous GUI runtime, window-handle and staged construction checks remain valid, but do NOT establish visible foreground UI. Owner-facing live mode is NOT accepted. Preserve successful scene and Drive deliverables; diagnose desktop/session/visibility before any further construction. Added a read-only fixed probe [desktop-visibility.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/desktop-visibility.yml), blob 2e87faa732ca57e01395fd090736754bbef89a5e, trigger 978077a63309f6bf89668d32761e60b0f8980c90. Probe checks active console session, input desktop, window visibility/minimization, and whether Explorer is in the runner session; no screenshot capture, window changes or persistent services. If same interactive desktop, investigate normal foreground-window activation and job cleanup; otherwise diagnose session mismatch, do not cross session boundaries or bypass OS controls. Owner observation mandatory before marking Live PASS.

---


## 2026-11-28 — Golden Gate of Vladimir: live GUI construction PASS, owner visibility pending

[Live run 46208220716](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46208220716), job 141175716808 completed success. Ordinary ChatGPT -> existing private GitHub Runner -> Blender 5.2.1 GUI (no --background). Interactive session guard passed; Windows MainWindowHandle observed True, bpy.app.background=false, windows=1. Actual timer progress: setup 4 objects / 2.31s; foundation 10 / 5.31s; main_walls 132 / 8.32s; buttresses 232 / 11.33s; chapel 302 / 14.33s; detailing 404 / 17.33s; finish 404 / 21.5s. Native bpy.app.timers staged geometry with UI redraw, not animation. 13 materials, 1500x1100 Eevee still, render 0.93s. Original ZIP SHA256 verified 3cfbc3007821a674042d04e93625c1432b301ee442535d7cdcc6f63c39c01cfc; original blend hash 9bd2801829db857112eacb732228c5dcc35387104bd68dc5056847fc32a48a42. GUI process may close under normal runner cleanup; actual owner seeing the window is not yet confirmed. No persistent service, custom server, Codex, Work, or existing scene mutation. [Workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-live.yml).

Visual review found clipped cross/base in first image; preserved original; [framing correction run 46208407517](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46208407517) succeeded, exact original scene hash gate, headless camera-only correction to orthographic scale 24 and target z=5.4, separate new folder; 404 objects retained. Corrected ZIP SHA256 verified a12247769e1d8ad01edea48818fa45d88cfd62e4f4795873a0c1fc979a8e088e; corrected blend SHA256 221f7f99cab651e02c22065bbb9ca59931465727af1e1f2b5b791d1b99ad32bf; PNG 1500x1100 visually inspected, full cross and base in frame. Both scripts parse; final blend was reopened by Blender for framing from verified original, corrected file not independently reopened. Stylized architectural miniature, not surveyed replica. [Original GUI scene and progress ZIP](https://drive.google.com/file/d/1pXocOUhG9CAZhsO06yAcQ04GMuykA4Ch/view), [corrected PNG](https://drive.google.com/file/d/1896X0Anz6ronpNfLsldBfcay3gJR9-uf/view), [corrected scene ZIP](https://drive.google.com/file/d/1JvhQh1RPjeq9HR_H_VvzaZq0jqT6FTvK/view), [Drive folder](https://drive.google.com/drive/folders/1Oy0whTQkhunZxRrn4Sdgl8Tdk4-D8sK0). Drive IDs, MIME, exact sizes and parent verified; Drive checksums unavailable. Next: ask owner whether actual visual build was seen; no need to switch chats or repeat installation. Reuse fixed GUI timer workflow for future visible construction, preserving headless route for rendering. General interactive arbitrary editor control not yet validated.

---


## 2026-11-28 — Red Square static diorama completed and delivered

[Run 46205318479](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46205318479), job 141166546923 completed success. Blender 5.2.1 LTS, Eevee, 656 objects (652 meshes), 24 materials, 1500x1100, render 3.4 sec, eight surrounding chapels and central tent, no animation. Owner delegated artistic choice: original stylized miniature, not accurate geographic/survey model; no external asset or reference image was incorporated. Downloaded ZIP 2982067 bytes, SHA256 verified 638f3ee2936c1ff5861bee619d673cf74633d7a44853988b109236c318a71281; blend SHA256 verified 4a192ea847234b9e4213b2454b8d2428222f7512dcbb679df4de3afa85ff5c16; Python AST parses; PNG decoded at 1500x1100 and visually inspected (recognizable cathedral and tower, stylized simplified shapes, clear composition, no apparent render failure). Blend file not independently reopened. Drive delivery verified IDs, MIME, sizes and parent: [PNG 2109907 bytes](https://drive.google.com/file/d/1p0dMV_ogPqvQKGyPFbbjQmOgnKhzPvJ4/view), [editable scene/source/report ZIP](https://drive.google.com/file/d/1QUNa_ae_DoAGYrb499IaQd-wlOCLeZIa/view), [folder](https://drive.google.com/drive/folders/1kfCGoYoSS4HVXcVmYuwMGOf316ygrRZS). Drive checksum unavailable; source ZIP and blend hashes verified. No Codex, Work, ComfyUI, API or user scene changes. Reusable fixed workflow source: [red-square.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/red-square-diorama-v1/.github/workflows/red-square.yml). Next: only if owner requests, refine architecture or camera or add animation; do not overwrite accepted scene.

---


## 2026-11-28 — Animation pilot completed; Google Drive delivery verified

[Render run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204516793), job 141163989526, completed success on AI-Hands-Windows. AI_HANDS_VIDEO reports exact reviewed scene SHA256 115ec392030a4fa44a7f0dfb517c303a144eb2a3460f12074d6c76cdddf2043a, Eevee, 96 distinct frames, 640x360, 24 fps, 4.0 seconds, H.264 yuv420p, render 21.05 sec, MP4 181329 bytes, SHA256 5a7b13eaa94fcee20d7de981441899f2a2f3bb2ca4ab5612131995658ca70707. Downloaded complete [artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204516793/artifacts/15286648237), ZIP 2516766 bytes SHA256 1ec621d6d71d1a892be90be4bb7b5ea7b8aaf727ce0efa53ab5496ed30452382. Independently extracted exact MP4 (matching hash) and confirmed duration, codec, dimensions, fps and 96 decoded frames with ffprobe. Still visual gate already passed; full independent temporal visual review not performed in this delivery turn.

Drive delivery: [playable MP4](https://drive.google.com/file/d/11Z5ij4_EUa7ghBP6tATAojHzKDmhFah3/view?usp=drivesdk) and [complete editable source/evidence ZIP](https://drive.google.com/file/d/112wNtpTMPU2qpAG2EyGM-GJMn97GBFZ4/view?usp=drivesdk), both verified via Drive metadata ID, MIME, exact sizes and parent folder 1fEJ2alXrECPAa5KaOcdxf49HbMP77hna, in Blender AI Production / 20 — EXECUTION & EVIDENCE / 2026-11-28 AI Hands Animation Pilot. Drive metadata did not return checksums; source MP4 hash independently matched. This resolves the earlier cross-connector delivery blocker for this package: use the mounted Google Drive Library file upload route with exact existing destination path, source file ref for exported ZIP, extracted container file for MP4; verify through live Drive metadata. No new Blender execution or runtime changes in this delivery turn. Earlier smoke/pilot archives remain separate outstanding archival items.

---


## Critical verified knowledge — 2026-11-28

Owner explicitly requested permanent preservation of the discovery that ordinary ChatGPT Plus can initiate bounded local Windows jobs through GitHub Runner without recurring Codex, Work or paid AI API. Central reviewed record: [AI-HANDS-LOCAL-EXEC-001](https://github.com/oleg3479881328-code/Project-Execution-OS/blob/main/knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md). All three run records and actual result markers were re-read by ChatGPT during capture. The proven scope is Blender synthetic scene/render, FFmpeg synthetic clip and Windows read-only software inventory. ComfyUI generation and general desktop/file/software control remain unverified. Reuse this method instead of rediscovering it; scope and security restrictions remain in force. No new Windows job was issued for this preservation request.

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

## State Snapshot

- Updated: 2026-11-28
- Status: active; current workstream: ordinary ChatGPT-controlled deterministic local execution.
- Phase: Blender and FFmpeg bounded smoke tests passed; ComfyUI health blocked; archive persistence and runner stop pending.
- Health: two bounded native application tests passed; ComfyUI not verified; no production acceptance.

## Owner-approved decision — 2026-11-28

Use **ordinary ChatGPT Plus chat** as the reasoning/controller layer, GitHub as the existing transport, official GitHub Actions self-hosted Runner on Windows as the mechanical executor, and Blender's native background CLI / bpy as the first application. No ongoing Codex, Work, additional model, or paid OpenAI API dependency. Ordinary chat usage limits still apply. Codex is authorized for one-time local setup only. This is a candidate architecture, not yet a verified reusable execution service.

The approach is intended to be reusable for other tools (FFmpeg, ComfyUI, etc.) only after separate scoped validation and approval; no unrestricted remote shell or general command execution is approved. The existing AI Hands local-model experiment is preserved as prior work, not a prerequisite for this route.

## Verified current state

- Parent Project Execution OS and AI-Handoff-Builder are public; never attach a personal Windows runner to them.
- Dedicated private execution repository: https://github.com/oleg3479881328-code/AI-Hands-Runner — owner created it; ChatGPT connector verified private visibility and write access.
- Default branch main remains untouched by the runner workflow; test branch: blender-runner-test.
- Fixed workflow: https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-runner-test/.github/workflows/blender-smoke.yml
- Workflow commit: 54365963d094563bd2c0cef2bd9ce418cc2e2f10; blob SHA: 4926d343f65eeaa8b65edb9897ceb7a7969d7841.
- Initial inactive template: https://github.com/oleg3479881328-code/Project-Execution-OS/blob/ai-hands/blender-runner-smoke/projects/ai-hands/templates/blender-smoke.yml
- ChatGPT verified the workflow readback and found no runs at preparation time. No claim of runtime validation.
- Controller-to-Codex exact installation packet: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247355648
- Named response surface: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97 . The exact task comment disambiguates it from historical assignments. Only sanitized status belongs in public records.
- Owner chose to delegate one-time registration to Codex instead of manually running PowerShell.

## Runner setup result — 2026-11-28

- Codex completed the owner-approved one-time setup and published the signed report: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247517931
- Official `actions/runner` Windows x64 v2.338.2 package was SHA-256 verified before extraction: `a1f17aa987fc8158bc7521d284912267a0d01b7c2c4684b33c86783b5e8221cc`.
- Repository-level runner `AI-Hands-Windows` is online and idle with `self-hosted`, `Windows`, `X64`, and `ai-hands-blender`; visible foreground listener is active and diagnostics show `Listening for Jobs`.
- PowerShell 7.6.9 and Blender 5.2.1 LTS were verified; no service was installed; no trigger file or workflow run exists; the fixed workflow blob remains `4926d343f65eeaa8b65edb9897ceb7a7969d7841`.
- This proves runner readiness only. The controller must create the single fixed trigger and verify the Blender workflow and artifacts; do not mark the architecture reusable or end-to-end accepted yet.

## Bounded first test contract

- Official GitHub runner only, repository scope, Windows x64, runner name AI-Hands-Windows; default labels self-hosted, Windows, X64 plus ai-hands-blender.
- Dedicated per-user installation; standard non-elevated visible foreground console; no service, no auto-start, no inbound ports; verify official package checksum and use a fresh short-lived registration token without logging it.
- Fixed workflow uses a private-repository/branch gate, empty GitHub token permissions, no checkout, 10-minute timeout, and a pinned artifact action. It uses a new isolated factory-startup Blender scene; does not open user scenes.
- The controller, NOT Codex, must create jobs/blender-smoke-trigger.txt on the exact test branch after runner online/idle verification. This push is the existing workflow trigger. Do not assume workflow_dispatch is available when workflow is not present on default branch.
- Blender script must create/rename factory cube AI_HANDS_SMOKE_CUBE at (1, 2, 3), save smoke.blend, render preview.png at 320x240 with CPU Cycles and return result.json with assertions and version. Expected evidence: successful workflow, matching JSON, nonempty blend and PNG, visual inspection where accessible.
- Check exact Actions run and evidence from ordinary ChatGPT; if connector cannot retrieve binary artifacts, state this blocker rather than asserting visual QA. Synthetic artifacts retained only three days; preserve meaningful accepted evidence durably under the file organization standard.
- No GPU rendering, live MCP interaction, general bpy task submission, production scene mutation or universal execution is accepted by this test.

## Security / stop boundaries

A self-hosted runner executes repository workflows with its local account permissions. Private visibility is not a sandbox. Keep this first test temporary, dedicated and fixed-command. Do not connect public repos, expose a generic remote shell, accept arbitrary script inputs, enable persistence, change account permissions, use admin or disclose secrets. Use fresh registration token, not the exposed screenshot token. Before further jobs, review local isolation, repository access and workflow mutation controls. Stop the foreground runner with Ctrl+C when test/review is complete. No unrestricted remote execution is authorized.

## Previous work / do not restart

- WP-001 environment inventory: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/96 — prior Windows environment evidence; reconfirm current Blender and pwsh during setup.
- Prior local-model smoke run and unit/guardrail tests were reported by Codex in https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-5161363020 (qwen3:4b, 9/9 unit tests, 3/3 guardrail checks, validation passed; EOF newline normalization noted). This is historical executor-reported evidence, not a new controller acceptance and not needed for the no-second-model path.
- Existing research and Blender production architecture: ../blender-ai-production/PROJECT.md and PROJECT_STATE.md.
- Do not recreate repo, workflow, template, or repeat donor research without a concrete blocker. GitHub workflow code is canonical in private execution repo; this state is the canonical continuation pointer.

## Controller-triggered test — 2026-11-28

- Ordinary ChatGPT created the sole fixed trigger file on the approved branch: commit `e0c01131f259256705082b4d293142e1654bf484`.
- Actions run: https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718 ; job `141157509173`.
- Controller readback confirmed private repository, exact workflow blob, and initial branch diff limited to fixed workflow; runner online/idle was reported by Codex, not independently queried (runner-list endpoint unavailable through connector).
- GitHub reported run in progress, setup completed successfully, fixed Blender step running. Acceptance still pending.

## Historical pre-completion actions (superseded by PASS above)

1. Trigger already created; do not create a duplicate. Inspect the existing run linked above.
2. Verify the resulting fixed workflow run, exact run URL, `result.json`, nonempty `smoke.blend` and `preview.png`, and visual output where the connector permits; report binary-artifact limitations honestly.
3. Record acceptance or the specific failure, then stop the temporary foreground runner with `Ctrl+C` after review.
4. Preserve accepted evidence and only then consider a separate bounded reusable mechanism under Existing Solution First.

## Preservation rule

Owner reaffirmed on 2026-11-28: preserve every meaningful decision, reusable method, verified result, failure, constraint and next action during work, not only at handoff. Follow ../../docs/ALWAYS_TRANSFER_READY_STATE_STANDARD.md and ../../docs/KNOWLEDGE_SYSTEM.md. Update state/log and narrow canonical decision records as facts change; do not restart from chat memory. Promote cross-project method centrally only after evidence and review. Existing system standards remain authoritative.

## 2026-12-07 — Windows runner restart and corrected ComfyUI inventory PASS
Owner supplied screenshots confirming `%LOCALAPPDATA%\AI-Hands-Runner\run.cmd` (current machine `C:\Users\oleg3\AppData\Local\AI-Hands-Runner\run.cmd`), v2.338.2 connected and listening 22:21:37 UTC. [Canonical restart procedure](../../knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md#verified-runner-restart--2026-12-07). Existing fixed read-only inventory workflow blob 9c7b268ce71bf880cb1fabfe11d51518baae0362, trigger a7f5811f9e300a764063c85a9ad03642f4cf5b28, [run 47933358788](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/47933358788), job 147027376981 completed SUCCESS. Actual log AI_HANDS_RESULT confirms legacy portable launcher, main.py, embedded Python, both prior workflows, AnimateDiff MP4 and execution report present. Exact portable root `%USERPROFILE%\Documents\ComfyUI-video-matting\ComfyUI_windows_portable\ComfyUI_windows_portable`; launcher `run_nvidia_gpu.bat`. Model inventory: DreamShaper_8_pruned.safetensors (2132625894 bytes), dynavisionXLAllInOneStylized_releaseV0610Bakedvae.safetensors (6938041130), AnimateLCM_sd15_i2v.ckpt (2120362083), mm_sd_v15_v2.ckpt (1817888431), AnimateLCM_sd15_i2v_lora.safetensors (134621556, both lora folders). No Wan weights observed in bounded legacy scan. Default loopback API UNAVAILABLE; no launch or inference performed. Earlier negative inventory superseded for this exact nested path. Do not repeat disk search or reinstall existing portable; next start existing launcher normally, validate API and existing native I2V workflow compatibility before any generation or new model download. Current owner request: three-second landscape cinematic robot archer clip from screenshot, no output yet. No paid service, arbitrary runner scope or service changes. [F35 #16](https://github.com/oleg3479881328-code/F35/issues/16).

## 2026-12-07 — ComfyUI local server API READY
Owner screenshots confirm ComfyUI 0.31.0, frontend 1.48.7, native GUI at `http://127.0.0.1:8188`, AnimateDiff-Evolved, IPAdapter Plus and VideoHelperSuite loaded. RMBG SAM3 triton missing did not prevent server startup; no repair needed for current bounded video test. [Read-only API verification run 47937494850](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/47937494850), job 147041923822 SUCCESS, trigger a637b4c1004dc37ac39e128e8d3a6d79abb965ee; actual result default_api READY. Reuse existing installation and models, no reinstall. Next inspect exact existing graph compatibility and only then native bounded generation. [F35 #16 live checkpoint](https://github.com/oleg3479881328-code/F35/issues/16#issuecomment-7498570976). No inference yet.

## 2026-12-07 — native ComfyUI generation and exact private binary transfer validated
[Run 47938239553](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/47938239553) generated native T2V MP4 (3.000s, 18 frames, 768x432, H264). Independent decode and Drive persistence passed; artistic QA failed (two robots, absent bow). I2V initial run 47940296192 stopped before inference because Drive G: mount not accessible at the known path. Do not repeat that route. Existing native provider APIs now supply an exact reference without Drive mount: authorized Drive file raw base64 → private repository GitHub Git Blob → read-only repository token fetch inside the fixed reviewed Windows job → SHA256 and byte-count check → unique ComfyUI input. [Run 47943794206](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/47943794206) proves exact PNG transfer (358481 bytes, SHA256 72a10c474eafd5317907a8f25c395da4c32314f3990d4f209e0597c1dbf7abdd) and native AnimateLCM I2V invocation; technical MP4 PASS but all18 frames colored noise, artistic FAIL. [F35 #16 evidence](https://github.com/oleg3479881328-code/F35/issues/16#issuecomment-7499400065). Canonical assets and QA in [Drive project folder](https://drive.google.com/drive/folders/1sPoopZHILmetLKUWBSQjhw7fpN2oa_gI). Never promote the failed model recipe. Current image-guided correction uses original proven AnimateDiff v2 sampler and native VAEEncode + RepeatLatentBatch, denoise 0.48, 16 steps; exact [workflow commit](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/52da3da787fb682205fcd4479546078ef53400d7/.github/workflows/comfyui-robot-i2v.yml), trigger 5e19a73e1b563aa0b17df2270fcec9af21aff7c8, [run 47944277719](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/47944277719) observed in progress; inspect result before any further generation. Owner requires automatic execution, no manual GUI clicks; server-console progress was observed by owner on T2V, live graph highlighting not independently accepted. No model downloads, reinstall, public access, persistent services or broad runner authority.
