# Blender AI Production — latest log

## 2026-11-30 — Magazine V2 verified, V3 production refinement launched

Owner explicitly requires autonomous technical execution with visible Blender work: owner supplies goal and artistic feedback; coordinator checks access, edits scene, renders, performs QA and preserves methods without asking owner to paste code, launch commands or switch chats when existing tools support it. Existing security/approval boundaries and normal Windows foreground restrictions remain.

V2 run [46498822706](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46498822706) completed SUCCESS, foreground confirmed, 576 frames, 24 fps, 9 anchors, 144-frame 480x480 preview passed ffprobe. Archive 15415776711 SHA256 258a0fee775bbf0078412decce05797bd739b1e3e6542fa75ff47e622fbc0e59 and blend 9b5a32310da58ab8edbf50ee81ce882f0fb7a6927bb570ae1b6005c21aed7b36 independently verified; ZIP integrity PASS. Nine-anchor contact sheet visually inspected: recognizable complete journal and correct sequence of spreads, but placeholder typography/abstract art, flat open leaves, nearly straight mid-turn leaf, low contrast. Not commercial acceptance. Full independent video review pending.

Owner authorized V3. Existing exact V2 workflow reused, hash-gated copy of V2 scene, isolated new branch [V3 workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v3/.github/workflows/magazine-pageflip-v3.yml), blob 919520e708e13525a5eb6aa4e07a97e84dcb5d60 verified exact; trigger 0c29ca96e0c4171d32f82a06309d4cef389e3557. [Run 46501820109](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46501820109) IN_PROGRESS. Candidate changes: additional mid-turn curl shape key, physical thickness using Solidify with explicit reverse and rim materials, eight original 1008x1372 editorial artworks rasterized in Blender (no user photos or purchased assets), labeled replaceable image nodes, lighting and camera refinement. 576 frames at 24 fps; three 1920-square anchors plus six 960-square anchors; full 24s review MP4 at 960x960, master scene configured 1920x1920. These are targets, not confirmed outputs. Native Blender visible refinement followed by separate headless preview render using existing numbered PNG/FFmpeg path. New candidate settings chosen by controller; no full-resolution MP4 yet. Collision bounds check does not prove full page-page collision absence. Output AIHands_magazine_v3_46501820109_1 in approved BLEND root. Inspect actual logs/outputs before acceptance; no duplicate trigger. Existing Drive 403 archive blocker unresolved; owner prioritizes GitHub method preservation.

---

## 2026-11-30 — Magazine V1 runtime PASS; V2 refinement launched

V1 run [46493838349](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349), job 142113266722 SUCCESS: foreground confirmed, Blender 5.2.1 LTS, 28 objects, 3 turning leaves, 8 packed artwork images, 576 frames at 24 fps, 1920x1920 scene, seven 768x768 anchor renders. Owner reported provisional working behavior. Downloaded [artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349/artifacts/15413646498), 4983979 bytes; ZIP SHA256 01efdb39ae92f3a65bbc06770095dd91f2b8e6db3c202a855a90f935ad250907, ZIP integrity and scene hash verified, seven PNGs decoded. Scene SHA256 2025c968e302526df47b449e06c2d4268b6d3b6523cf3ec812e3d97fe5fe6828, local AIHands_magazine_pageflip_46493838349_1/magazine.blend. Contact sheet visual inspection not completed (image transport failed); not full video acceptance.

Owner approved V2. Previous assistant incorrectly claimed runner access unavailable without live probe again; fresh tool discovery, repository push permissions and V1 job verified. No change to transport or permissions. [V2 workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v2/.github/workflows/magazine-pageflip-v2.yml) blob 11be0d89381c4f70a6f48f412aedc17a75b88da4, readback exact; trigger a9a728db0d1be36eb77f7d10f4971e6be5d90129. [V2 run 46498822706](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46498822706) IN_PROGRESS. Hash-gated copy of V1, existing keyframes and original packed placeholder artwork retained. Refine curl shape geometry, material grain, three-light studio and camera; labeled image nodes and replacement guide; nine anchor PNGs; visible playback then separate 144-frame 480x480 H264 preview (6s) via proven numbered PNG/FFmpeg/ffprobe path. Full 24s scene remains editable, original V1 unchanged. No full 24s render yet. Controller chose exact lighting/curl settings; QA pending. Unique output folder AIHands_magazine_v2_46498822706_1 under approved BLEND root. Next inspect current run, no duplicate trigger, inspect anchors and video, verify hashes, archive to correct project Drive folder; previous HTTP403 archival blocker unresolved.

---

## 2026-11-30 — Visible Blender Skills tests completed; archive integrity verified; Drive upload blocked

Both runs completed SUCCESS. Golden Gate [run 46491786566](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566): actual logs FOREGROUND_CONFIRMED=True, Blender 5.2.1 LTS GUI, 12 stages, 452 objects, 13 materials, Eevee 1500x1100 PNG, render 0.83s, 120s final hold; original donor midpoly bevel + weighted normal on 52 architectural trim meshes. Owner screenshot confirms saved scene visible. Downloaded [Golden Gate ZIP](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566/artifacts/15411709182), 2095432 bytes, SHA256 178f7afa2ef5a4dd5dcaf7228c39f36eb5929e1a6e4fc4dd82f6795f227d76fc matches GitHub; ZIP integrity PASS, blend SHA256 b37bfb1c01ed6aa1ead5334f3ab7fc386794c63b9511ffce662a33ce403bc42a matches runner; Python sources AST parse PASS; donor-report.json independently confirms 52/52 evaluated triangle count increases and exact expected two modifiers; PNG decoded and visually inspected: full monument/base visible, stylized materials, not photorealistic. Blend not independently reopened.

Pilot [run 46486084538](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538) [ZIP](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538/artifacts/15410545880), 532081 bytes, SHA256 b9b56fa2da11666a870f054f2d2631b7593f9b77242fa1808308b1fa49e1dd8f matches GitHub; ZIP integrity PASS, blend SHA256 6192f7acb003bf8ae05fbc5d73db96843c928c9f4fb0e97a952f0ffd42728100 matches runner; Python AST parse PASS; 800x600 render decoded and visually inspected: cut/beveled cube visible, pedestal clipped at bottom, framing not production accepted. Both runs validate ONE donor skill in bounded contexts, not two different skills or the entire library.

Local saved scene paths (owner-approved BLEND root): AIHands_golden_gate_skills_live_46491786566_1/golden-gate-skills.blend and AIHands_blender_skills_visible_46486084538_1/skills-preview.blend; associated scripts, PNGs and reports produced there. Both GitHub artifacts expire 2026-12-03; not permanent archives. New intended [Drive archive folder](https://drive.google.com/drive/folders/1hIcbjF7UJYpbltlryAg42Qppa92kZ-6D) created and parent verified under Blender AI Production / 20 — EXECUTION & EVIDENCE. Mounted Drive library upload of both exact ZIP snapshots returned forbidden; direct Drive upload of Golden Gate returned HTTP 403. No permanent Drive copies verified; do not claim archival complete, do not retry same failed operation blindly. Canonical code/workflow and this record remain preserved in GitHub; local output and temporary artifacts retained. Next safe action: resolve write access to intended folder and archive verified ZIPs from existing files before expiration (or from local output if expired), verify Drive metadata. No new modeling run needed to archive. Next modeling direction only upon owner request: additional donor material/lookdev skills.

---

## 2026-11-30 — Extended Golden Gate visible Blender Skills run — in progress

Owner approved a substantial visible Golden Gate of Vladimir build. Current GitHub connector read/write permission confirmed, recent runner jobs completed; no duplicate active run found before trigger. Reused exact foreground-gated Golden Gate workflow (blob 0f4037583d2fb2799fa66b4c81e546fb41715fbf) and unchanged reviewed MIT donor scripts from the successful Blender Skills pilot (blob 72c911e643c76b5286ad1bec6de64c49af6617b0). New isolated branch [workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-skills-live-v1/.github/workflows/golden-gate-skills-live.yml), blob 20f83c8d991a2cf6f1f7d53362afa12f98343c2b, exact readback PASS; trigger 76f9afcc27a432ded4945dd7deb93d40f5458e93. [Run 46491786566](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566), job 142105998859, setup SUCCESS, visible build step IN_PROGRESS at check. 12 stages, 12s intervals, 120s final hold, expected 452 objects (404 baseline plus 48 dentils), original donor midpoly bevel/weighted-normal stack on 52 trim meshes, 1500x1100 Eevee preview. No additional donor skill or Boolean validation claimed. Fresh separate factory-startup scene, approved BLEND root unique folder AIHands_golden_gate_skills_live_46491786566_1; existing scenes untouched. Window foreground gate required before geometry. Prior geometry and camera retained, new ornaments and skill application selected by controller for meaningful test; stylized approximate reconstruction, not survey. Next: inspect existing run logs, owner visibility and actual render, donor report/scene/artifact QA, archive valuable result to existing Golden Gate Drive folder. No duplicate trigger. Runtime and visual acceptance pending; no infrastructure or permissions changed.

---

## 2026-11-28 — Foreground GUI visibility confirmed by owner screenshot

Owner reported seeing Blender on the monitor during foreground-gated run 46208867930, then requested replay. [Replay run 46209139555](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46209139555), trigger 3796ab32ef5e8b44fd9082d6931216256f9275e9, job 141178644244. Owner supplied screenshot showing actual Blender 5.2.1 LTS GUI and completed Golden Gate native model with named collections and camera view. Actual log: FOREGROUND_CONFIRMED=True, GUI runtime PASS, 404 objects, 13 materials, 1500x1100 Eevee still, staged creation, 30s final hold, scene SHA256 7ddf61b02fdd6e8171420c09f20dc14a28c1ad78aef7c80ad8265feaf285c659. User-facing window visibility accepted; whether owner observed every intermediate construction stage remains unconfirmed. Final job upload was still in progress at check. Existing approved Golden Gate scene and render already archived on Drive, no need to duplicate replay output unless materially different. Reuse [foreground-gated workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-foreground.yml), not the initial invisible GUI workflow. Normal Windows focus rules and runner cleanup remain; window can close after final hold. No general arbitrary live editing or persistent Blender control claimed.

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


## Controller smoke test — PASS (2026-11-28)

Ordinary ChatGPT directly created the approved trigger commit e0c01131f259256705082b4d293142e1654bf484. [Run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718) completed successfully; job 141157509173 ran on AI-Hands-Windows v2.338.2. No Codex, Work or additional AI model was used for this test. Actual logs: PASS, Blender 5.2.1 LTS, AI_HANDS_SMOKE_CUBE, location (1,2,3), CPU Cycles, 320x240. All steps passed. [Artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718/artifacts/15286710404) downloaded and inspected: ZIP 161817 bytes, SHA256 d5898173dc707c01b69d03e96625eaeb7d287ab60e6cc9e3b40483a5ef3ca74a matched GitHub digest. Contents: preview.png 65573 bytes, result.json 218 bytes, smoke.blend 96103 bytes; PNG decoded at 320x240 and visually inspected, showing the lit cube. Blend file present; not independently reopened. No GPU, live MCP, production or general-purpose execution verified. Drive upload rejected cross-connector reference; durable Drive archive not yet confirmed. Actions artifact expires after three days. Owner should stop temporary runner via Ctrl+C after review; stop not verified. No general remote execution or persistent service approved. Next: preserve archive durably, then review least-privilege bounded execution contract before another use.

---

## 2026-11-28 — ChatGPT Plus direct deterministic execution candidate

Owner approved no ongoing Codex/Work/API route. Reused AI Hands project; dedicated private GitHub runner repository created by owner and fixed headless Blender smoke workflow committed/read back by ChatGPT. One-time registration delegated to Codex. See [AI Hands state](../../ai-hands/PROJECT_STATE.md) for authoritative transport, exact task and QA/security boundaries. Runtime/visual proof still pending; do not claim Blender is connected. The first test uses a disposable cube, not the existing frozen-champagne project. Preserve results and lessons as they arrive.

---

## 2026-09-12 — Deep GitHub donor sweep + architecture refinement

### Owner intent

Preserve every useful finding from the deeper Blender GitHub search so future chats can continue from verified evidence rather than repeat research or inherit casual/hallucinated donor names.

### Research completed

The donor search was expanded by layer instead of looking for a single “best Blender agent.” Verified candidates now cover:

- live MCP/control;
- safe/headless/async execution;
- typed macro/assertion surfaces;
- Codex-native production skill suites;
- deterministic worker runtimes and production gates;
- model/executor benchmarking;
- Blender ↔ ComfyUI integration.

Detailed evidence and source links were appended to the canonical Drive donor audit:
https://docs.google.com/document/d/1_Ftr5qRFPhbPcjS1baNQ1kEZaYxVuohnmDQZFmklL3I/edit

### Newly elevated donors

**`ahujasid/blender-mcp`**
- very large community baseline; MIT; ~28.3k stars / 2.6k forks at the 2026-09-12 snapshot;
- use as the maturity/community comparator against official Blender Lab MCP.

**`djeada/blender-mcp-server`**
- important for our exact workflow because it combines async jobs, reusable Blender scripts, headless execution, Safe Mode, undo and explicit physics stability guidance;
- strongest current donor for safe heavy/batch/simulation execution patterns.

**`PatrykIti/blender-ai-mcp`**
- goal-first routing, compact/search-first tool surface, task-sized macros and deterministic assertions;
- strongest current donor for making a cheap executor behave as bounded “hands” rather than an autonomous architect.

**`dcc-mcp/dcc-mcp-blender`**
- 200+ typed tools, progressive skill loading, CLI/Codex path, validation/publish pipeline, headless + GUI execution and E2E/CI;
- strong full-production/escalation donor, but deliberately not selected as MVP dependency because it is broader than the first acceptance case requires.

**`ifBars/blender-agent-studio`**
- Codex plugin for reproducible Blender work;
- discovered specialist skills for MCP, modeling, animation, rendering, characters, procedural, simulation, art-direction intake, iterative refinement, asset validation and benchmarking;
- valuable idea: preserve the `.blend` and the Python that built it.

**`XliuXjianX/blender-production-skills`**
- production router + specialist skills for native modeling, GN, simulation, materials and validation;
- strong state/routing/simulation donor;
- current GitHub metadata exposes no license, so architecture can be studied but implementation must not be copied until licensing is resolved.

**`jangtrinh/design-os-3d-blender`**
- closest donor to our controller → hands runtime;
- structured `AGENT_OK` / `AGENT_FAIL`, headless passes, production gates, exact-revision evidence and explicit separation between green validator output and visual fidelity;
- establishes that many worker jobs can be deterministic headless scripts instead of long live MCP conversations.

**3DCodeBench — `gaoypeng/3dcodebench`**
- serious benchmark methodology: 212 categories, single/multi-turn/coding-agent modes, executability/image/3D scoring and token/cost logs;
- selected as methodology donor for measuring whether Luna/cheap hands actually save money while maintaining quality.

**`AIGODLIKE/ComfyUI-BlenderAI-node`**
- mature GPL Blender↔ComfyUI integration with render/viewport inputs, masks, depth, texture/material and interpolation workflows;
- useful optional integration, but deliberately not selected as an MVP requirement while simple render-pass/API handoff remains adequate.

**`Lectrov/BlenderComfyLink`**
- useful lightweight protocol idea: base render + ID/segmentation + depth + object JSON → ComfyUI;
- use primarily as data-contract inspiration, not as a preferred dependency.

### Data-hygiene correction

The prior casual conversation mentioned `RFingAdam`, `newo-ether`, and `comfyui-blender-temporal` as if they were donors. Targeted GitHub searches did not verify those exact sources.

They are now explicitly marked:

`UNVERIFIED / DO NOT USE UNTIL A REAL SOURCE IS FOUND`

This was recorded in both the detailed donor audit and current project state to stop future chats from compounding the error.

### Architecture refined

The project no longer treats “MCP” as the only executor path.

Preferred execution model is now:

```text
strong coordinator
  ↓
bounded job packet
  ↓
cheap/appropriate hands model
  ├─ LIVE PATH: MCP for inspection, screenshot, small targeted edits
  └─ HEAVY PATH: saved bpy script → separate Blender headless process
  ↓
deterministic assertions + render evidence
  ↓
beauty/depth/normal/mask/ID passes
  ↓
ComfyUI via explicit API/file contract
  ↓
FFmpeg assembly
  ↓
visual + temporal QA
```

This is a material architectural improvement: expensive simulation/bake/batch work does not need to stay inside a long conversational agent loop.

### Economics decision

Do not claim that Luna is cheaper/better merely because it receives smaller tasks.

A benchmark is now required. Measure:

- pass rate;
- retries;
- coordinator interventions;
- wall time;
- model/API cost;
- Blender simulation/render time separately;
- deterministic assertion pass rate;
- visual acceptance rate;
- replay/resume success from scripts/checkpoints.

Use a small 3DCodeBench-inspired harness plus the project’s own physics/frozen-champagne microtasks.

### Updated donor strategy

Do not install one monolithic Blender-agent solution.

Use complementary donor patterns:

- **live transport benchmark:** official Blender Lab MCP + ahujasid + one production-oriented candidate;
- **hands runtime:** design-os headless contract + djeada safety/async/headless patterns;
- **truth layer:** Patryk typed macros/assertions;
- **production skill synthesis:** RobLe3 + Xliu + Blender Agent Studio + selective arjun988 + Pat Simmons after package audit;
- **Comfy boundary:** explicit render passes/metadata first; embedded ComfyUI only if benchmarked value is clear;
- **economics benchmark:** 3DCodeBench methodology.

### Verification boundary remains

Still not verified:

- completed production-quality frozen-champagne artifact;
- final live MCP winner on the owner’s Windows/Blender environment;
- Luna as hands executor;
- measured cheap-hands economics;
- Pat Simmons skill ZIP contents;
- Windows adaptation of selected headless scripts;
- objective benefit of embedded Blender↔ComfyUI integration.

### Next action

1. Reconcile output/evidence from the neighboring practical test — do not restart it.
2. Inspect Pat Simmons `blender-production.zip` directly.
3. Define one tiny deterministic benchmark job packet.
4. Benchmark live transport and headless execution paths.
5. Run a 3DCodeBench-inspired hands-model comparison.
6. Promote only proven patterns into the compact project Blender Production Skill.
7. Continue into the frozen-champagne acceptance shot.

---

## 2026-09-12 — Project bootstrap + donor consolidation

### Owner intent

Stop treating Blender/ComfyUI work as scattered chat experiments. Make it a durable project so another chat/executor can recover the state, reuse prior research and continue without reconstructing context from memory.

### Project created

- Canonical PEOS project path: `projects/blender-ai-production/`
- Drive project folder: https://drive.google.com/drive/folders/1tynpKSjLZHbEpU1jetSiwzI9vTzDBZtZ
- Durable donor/research audit: https://docs.google.com/document/d/1_Ftr5qRFPhbPcjS1baNQ1kEZaYxVuohnmDQZFmklL3I/edit

### Existing Solution First work completed

Reused existing internal research rather than starting from scratch:

- `MCP-серверы для видеоредакторов`
- `AI Frame-by-Frame Video Generation`
- `Cinematic Subject Isolation Workflows`
- current SOFT Blender / ComfyUI inventory knowledge
- neighboring practical zero-touch Blender/ComfyUI test context

External donors reviewed or identified:

- official Blender Lab MCP Server — official baseline
- Pat Simmons / GPT-6 Astra Blender production case study
- `arjun988/blender-skills`
- `RobLe3/cc-blender-skill`
- `PatrykIti/blender-ai-mcp`
- `djeada/blender-mcp-server`
- Pat Simmons `blender-production.zip` — located but package audit still pending

### Main architecture decision

Do not copy the source video's one-large-autonomous-agent pattern as the default operating model.

Use:

```text
strong coordinator / reviewer
→ bounded executor
→ Blender MCP for live inspection/action
→ bpy/saved Python for deterministic work
→ render passes
→ ComfyUI only where AI processing adds value
→ FFmpeg deterministic assembly
→ visual/temporal QA
```

Current practical executor evidence is Codex/local agent. Luna is a candidate future low-cost hands layer, not yet a verified current executor.

### Donor patterns selected

From `arjun988/blender-skills`:

- low-res/proxy FX before expensive simulation;
- explicit timing brief;
- art-direct motion before final cache;
- cache before final render;
- controlled simulation domains / particle counts.

From `RobLe3/cc-blender-skill`:

- plan/blockout/camera/light/refine/render/composite/export order;
- stable naming and chunked bpy operations;
- numerical checks + visual screenshot/render validation;
- preserve accepted baseline and failed evidence;
- failure-classification / refinement loop instead of blind retry.

From Pat Simmons case study:

- research → PRD → fresh build context → execute → QA → correction → milestone files;
- MCP + bpy hybrid;
- single-writer discipline and checkpoints are important;
- large autonomous sessions can be very expensive and still leave substantial defects.

### First acceptance case

Frozen champagne.

A passing proof must show that, after the freeze point:

- the background is stable;
- champagne splash/droplets stay at stable coordinates and shape;
- approved foreground subject/action may continue moving;
- occlusion and temporal continuity are acceptable;
- failed frame ranges can be regenerated without rebuilding accepted ranges.

### Verification boundary

Do not yet claim:

- production-ready Blender ↔ ComfyUI ↔ FFmpeg pipeline;
- finished frozen-champagne output;
- Luna validated as hands executor;
- Pat Simmons skill package audited;
- final choice of Blender MCP server.

### Next action

Reconcile durable evidence from the already-running neighboring practical test, then inspect the Pat Simmons package and benchmark the official Blender MCP against the strongest community alternative on a tiny deterministic scene. Do not restart the current test.
