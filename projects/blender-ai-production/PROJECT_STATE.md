# Blender AI Production — PROJECT_STATE.md

## 2026-11-30 — Magazine V2 verified, V3 production refinement launched

Owner explicitly requires autonomous technical execution with visible Blender work: owner supplies goal and artistic feedback; coordinator checks access, edits scene, renders, performs QA and preserves methods without asking owner to paste code, launch commands or switch chats when existing tools support it. Existing security/approval boundaries and normal Windows foreground restrictions remain.

V2 run [46498822706](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46498822706) completed SUCCESS, foreground confirmed, 576 frames, 24 fps, 9 anchors, 144-frame 480x480 preview passed ffprobe. Archive 15415776711 SHA256 258a0fee775bbf0078412decce05797bd739b1e3e6542fa75ff47e622fbc0e59 and blend 9b5a32310da58ab8edbf50ee81ce882f0fb7a6927bb570ae1b6005c21aed7b36 independently verified; ZIP integrity PASS. Nine-anchor contact sheet visually inspected: recognizable complete journal and correct sequence of spreads, but placeholder typography/abstract art, flat open leaves, nearly straight mid-turn leaf, low contrast. Not commercial acceptance. Full independent video review pending.

Owner authorized V3. Existing exact V2 workflow reused, hash-gated copy of V2 scene, isolated new branch [V3 workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v3/.github/workflows/magazine-pageflip-v3.yml), blob 919520e708e13525a5eb6aa4e07a97e84dcb5d60 verified exact; trigger 0c29ca96e0c4171d32f82a06309d4cef389e3557. [Run 46501820109](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46501820109) IN_PROGRESS. Candidate changes: additional mid-turn curl shape key, physical thickness using Solidify with explicit reverse and rim materials, eight original 1008x1372 editorial artworks rasterized in Blender (no user photos or purchased assets), labeled replaceable image nodes, lighting and camera refinement. 576 frames at 24 fps; three 1920-square anchors plus six 960-square anchors; full 24s review MP4 at 960x960, master scene configured 1920x1920. These are targets, not confirmed outputs. Native Blender visible refinement followed by separate headless preview render using existing numbered PNG/FFmpeg path. New candidate settings chosen by controller; no full-resolution MP4 yet. Collision bounds check does not prove full page-page collision absence. Output AIHands_magazine_v3_46501820109_1 in approved BLEND root. Inspect actual logs/outputs before acceptance; no duplicate trigger. Existing Drive 403 archive blocker unresolved; owner prioritizes GitHub method preservation.

---

## 2026-11-30 — Magazine V1 runtime PASS; V2 refinement launched

V1 run [46493838349](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349), job 142113266722 SUCCESS: foreground confirmed, Blender 5.2.1 LTS, 28 objects, 3 turning leaves, 8 packed artwork images, 576 frames at 24 fps, 1920x1920 scene, seven 768x768 anchor renders. Owner reported provisional working behavior. Downloaded [artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349/artifacts/15413646498), 4983979 bytes; ZIP SHA256 01efdb39ae92f3a65bbc06770095dd91f2b8e6db3c202a855a90f935ad250907, ZIP integrity and scene hash verified, seven PNGs decoded. Scene SHA256 2025c968e302526df47b449e06c2d4268b6d3b6523cf3ec812e3d97fe5fe6828, local AIHands_magazine_pageflip_46493838349_1/magazine.blend. Contact sheet visual inspection not completed (image transport failed); not full video acceptance.

Owner approved V2. Previous assistant incorrectly claimed runner access unavailable without live probe again; fresh tool discovery, repository push permissions and V1 job verified. No change to transport or permissions. [V2 workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v2/.github/workflows/magazine-pageflip-v2.yml) blob 11be0d89381c4f70a6f48f412aedc17a75b88da4, readback exact; trigger a9a728db0d1be36eb77f7d10f4971e6be5d90129. [V2 run 46498822706](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46498822706) IN_PROGRESS. Hash-gated copy of V1, existing keyframes and original packed placeholder artwork retained. Refine curl shape geometry, material grain, three-light studio and camera; labeled image nodes and replacement guide; nine anchor PNGs; visible playback then separate 144-frame 480x480 H264 preview (6s) via proven numbered PNG/FFmpeg/ffprobe path. Full 24s scene remains editable, original V1 unchanged. No full 24s render yet. Controller chose exact lighting/curl settings; QA pending. Unique output folder AIHands_magazine_v2_46498822706_1 under approved BLEND root. Next inspect current run, no duplicate trigger, inspect anchors and video, verify hashes, archive to correct project Drive folder; previous HTTP403 archival blocker unresolved.

---

## 2026-11-30 — Magazine Page Flip prototype launched

Owner reference: https://www.etsy.com/listing/4570707710/animated-magzine-video-mockup3d-page . Listing confirms customizable Blender page-turn mockup, 1920x1920, 24 seconds. Preview video could not be inspected; no exact motion/visual match claimed. Existing solutions checked: Flip My Page add-on (https://5minblender.gumroad.com/l/flip-my-page), Riggedbooks, native double-sided page material and bend animation tutorial (https://www.blendernation.com/2011/06/15/tutorial-double-sided-material-page-flip-animation/). No paid purchase or unreviewed add-on installation. Used native mesh, UV, double-sided material, packed original graphic placeholder artwork, shape-key curl and rotation keys; no legacy Action.fcurves. Reused prior visible foreground gated runner. [Workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-live-v1/.github/workflows/magazine-pageflip-live.yml), blob fb596c81534f0a77e3e7a7b11f9c5a3af57e5a4c readback exact, trigger 830c7080d6e261157e7457163a8927d51a3cc933. [Run 46493838349](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349) IN_PROGRESS. Target 576 frames at 24 fps, 3 turning leaves, 8 packed images, 7 anchor PNGs at 768x768, full resolution scene 1920x1920. Prototype only, no full MP4 yet. Existing scenes untouched. Next: check actual run and owner visibility, anchor visual/temporal QA, then full sequence render only after acceptance; preserve result under canonical project storage (prior Drive write blocker unresolved). No duplicate trigger.

---

## 2026-11-30 — Visible Blender Skills tests completed; archive integrity verified; Drive upload blocked

Both runs completed SUCCESS. Golden Gate [run 46491786566](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566): actual logs FOREGROUND_CONFIRMED=True, Blender 5.2.1 LTS GUI, 12 stages, 452 objects, 13 materials, Eevee 1500x1100 PNG, render 0.83s, 120s final hold; original donor midpoly bevel + weighted normal on 52 architectural trim meshes. Owner screenshot confirms saved scene visible. Downloaded [Golden Gate ZIP](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566/artifacts/15411709182), 2095432 bytes, SHA256 178f7afa2ef5a4dd5dcaf7228c39f36eb5929e1a6e4fc4dd82f6795f227d76fc matches GitHub; ZIP integrity PASS, blend SHA256 b37bfb1c01ed6aa1ead5334f3ab7fc386794c63b9511ffce662a33ce403bc42a matches runner; Python sources AST parse PASS; donor-report.json independently confirms 52/52 evaluated triangle count increases and exact expected two modifiers; PNG decoded and visually inspected: full monument/base visible, stylized materials, not photorealistic. Blend not independently reopened.

Pilot [run 46486084538](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538) [ZIP](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538/artifacts/15410545880), 532081 bytes, SHA256 b9b56fa2da11666a870f054f2d2631b7593f9b77242fa1808308b1fa49e1dd8f matches GitHub; ZIP integrity PASS, blend SHA256 6192f7acb003bf8ae05fbc5d73db96843c928c9f4fb0e97a952f0ffd42728100 matches runner; Python AST parse PASS; 800x600 render decoded and visually inspected: cut/beveled cube visible, pedestal clipped at bottom, framing not production accepted. Both runs validate ONE donor skill in bounded contexts, not two different skills or the entire library.

Local saved scene paths (owner-approved BLEND root): AIHands_golden_gate_skills_live_46491786566_1/golden-gate-skills.blend and AIHands_blender_skills_visible_46486084538_1/skills-preview.blend; associated scripts, PNGs and reports produced there. Both GitHub artifacts expire 2026-12-03; not permanent archives. New intended [Drive archive folder](https://drive.google.com/drive/folders/1hIcbjF7UJYpbltlryAg42Qppa92kZ-6D) created and parent verified under Blender AI Production / 20 — EXECUTION & EVIDENCE. Mounted Drive library upload of both exact ZIP snapshots returned forbidden; direct Drive upload of Golden Gate returned HTTP 403. No permanent Drive copies verified; do not claim archival complete, do not retry same failed operation blindly. Canonical code/workflow and this record remain preserved in GitHub; local output and temporary artifacts retained. Next safe action: resolve write access to intended folder and archive verified ZIPs from existing files before expiration (or from local output if expired), verify Drive metadata. No new modeling run needed to archive. Next modeling direction only upon owner request: additional donor material/lookdev skills.

---

## 2026-11-30 — Extended Golden Gate visible Blender Skills run — in progress

Owner approved a substantial visible Golden Gate of Vladimir build. Current GitHub connector read/write permission confirmed, recent runner jobs completed; no duplicate active run found before trigger. Reused exact foreground-gated Golden Gate workflow (blob 0f4037583d2fb2799fa66b4c81e546fb41715fbf) and unchanged reviewed MIT donor scripts from the successful Blender Skills pilot (blob 72c911e643c76b5286ad1bec6de64c49af6617b0). New isolated branch [workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-skills-live-v1/.github/workflows/golden-gate-skills-live.yml), blob 20f83c8d991a2cf6f1f7d53362afa12f98343c2b, exact readback PASS; trigger 76f9afcc27a432ded4945dd7deb93d40f5458e93. [Run 46491786566](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566), job 142105998859, setup SUCCESS, visible build step IN_PROGRESS at check. 12 stages, 12s intervals, 120s final hold, expected 452 objects (404 baseline plus 48 dentils), original donor midpoly bevel/weighted-normal stack on 52 trim meshes, 1500x1100 Eevee preview. No additional donor skill or Boolean validation claimed. Fresh separate factory-startup scene, approved BLEND root unique folder AIHands_golden_gate_skills_live_46491786566_1; existing scenes untouched. Window foreground gate required before geometry. Prior geometry and camera retained, new ornaments and skill application selected by controller for meaningful test; stylized approximate reconstruction, not survey. Next: inspect existing run logs, owner visibility and actual render, donor report/scene/artifact QA, archive valuable result to existing Golden Gate Drive folder. No duplicate trigger. Runtime and visual acceptance pending; no infrastructure or permissions changed.


Owner screenshot received: visible Blender 5.2.1 LTS with saved golden-gate-skills.blend in unique run folder and recognizable complete architectural model, new dentils visible under church cornice, whole monument/base inside camera viewport. Owner-facing final GUI visibility confirmed; not evidence of viewing all intermediate stages or final render. Job still in progress on check; donor report, final artifact and Drive archive pending. No duplicate trigger.

---

## 2026-11-30 — Blender Skills visible donor pilot — owner screenshot confirms GUI and geometry

Owner approved testing only with visible foreground Blender construction. Reused existing private AI Hands Runner foreground-gated staged timer workflow, no new transport, no bulk install. Donor [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills), pinned tree ab601e27a247c18773924188eb580f81c561b249, MIT. Read exact upstream hard-surface SKILL.md, apply_stack.py, _bpyx.py, LICENSE and test_modeling.py. Selected original midpoly boolean/bevel/weighted-normal test fixture; unchanged donor scripts embedded with license in fixed [workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-skills-visible-v1/.github/workflows/blender-skills-visible.yml), blob 72c911e643c76b5286ad1bec6de64c49af6617b0; trigger b178de4d22f7f8e1dbab06ccce91be15e22defd7; [run 46486084538](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538), job 142085903667. Owner supplied screenshot showing Blender 5.2.1 LTS, saved skills-preview.blend, visible teal cube with recessed square boolean cut and beveled edges, separate cutter and pedestal. Foreground visibility and final viewport geometry owner-evidenced; individual stages not separately confirmed. At check, job in progress, log download 404 BlobNotFound, final render/artifact/structural QA and Drive archive pending. No claim that other 27 skills work. No existing scenes changed; output under approved BLEND root in AIHands_blender_skills_visible_46486084538_1. Next: inspect existing run/logs and actual artifact; no duplicate trigger. Archive useful result to canonical Drive project folder and promote only verified scope.


Final follow-up: run completed SUCCESS, all four job steps passed. Actual logs: FOREGROUND_REQUEST=False then FOREGROUND_CONFIRMED=True; staged setup/blockout/cutter/donor_stack/finish; Blender 5.2.1 LTS, background=false, windows=1, 6 objects, original donor result ok=true, bevel_width=0.02, base 12 triangles, evaluated 412, stack HS_Bool_Cut / HS_Bevel / HS_WeightedNormal, no modifiers applied. Scene SHA256 6192f7acb003bf8ae05fbc5d73db96843c928c9f4fb0e97a952f0ffd42728100. 60s final hold. [Artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46486084538/artifacts/15410545880), 532081 bytes, digest sha256:b9b56fa2da11666a870f054f2d2631b7593f9b77242fa1808308b1fa49e1dd8f, expires 2026-12-03. Runtime/structural/owner viewport PASS for this single midpoly fixture. Independent artifact decode/render visual QA and Drive archive not yet completed. Camera viewport screenshot suggests pedestal extends below camera frame; do not call production framing accepted. No other skills validated.

---

## 2026-11-28 — Golden Gate 360 orbit — anchor gate PASS, render launched

Owner requested short 360-degree flyaround of the existing visible Golden Gate model. Selected 8 seconds, 24fps, 192 frames, 1280x960 H264, no audio. Exact source from owner-visible replay 46209139555, hash 7ddf61b02fdd6e8171420c09f20dc14a28c1ad78aef7c80ad8265feaf285c659, preserved unchanged. [Anchor run 46212050223](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46212050223) success, 193 dense location keys (192 output frames plus closure), fixed upright Track To, no animation internals, 404 source objects, one additional target, all camera radius/up checks passed, framing checks at 1,49,97,145,192,193 passed. Independently downloaded and checked ZIP SHA256 62ba7f0b0e990c815301a37aa7f21b28bc4a2e4ea54f53645f6f27e2536434a5, tested ZIP, matched animated scene hash 32af00df9beadb1d35034ce31a9c86ed8518061e8ada0936a66af9e2dd0b8549, decoded all four 1280x960 anchors, visually inspected contact sheet: no clipping or camera roll. [Render run 46212168105](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46212168105), workflow blob 6b728336a762e9c442b888e706e5a4918743ddbb, trigger 34d01eb538d109f82d7cf03a0832ba1c9a1a0faa, in progress. Reused numbered PNG -> FFmpeg -> ffprobe proven workflow, exact scene hash gate. Next: download actual artifact, verify final MP4 192 frames and 8s, inspect sampled frames/motion, archive separate video and reusable source/evidence in Golden Gate Drive project folder. Do not retrigger while active.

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


## 2026-11-28 — Golden Gate of Vladimir live GUI pilot

Owner requests visible construction in separate Blender window, static scene, no Codex/Work. Verified private Runner access; reused exact existing transport and documented Blender 5.2 bpy.app.timers main-thread callback, not new server/add-on. Reference: https://docs.blender.org/api/5.2/bpy.app.timers.html ; monument visual reference https://www.culture.ru/institutes/13818/zolotye-vorota. [Fixed workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-live.yml), blob 4d5c9bf47f0fb0fcb1e9754a8283f96adec3b69f, trigger 3880d15bd80b680c402c0eeb581a2e8333cdbcb3. [Run 46208220716](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46208220716), job 141175716808 accepted, in progress at checkpoint. GUI launched with factory startup, no background flag, interactive Windows session check, unique approved BLEND subfolder, no existing scene mutation. Native stages on 3s timer (setup, base, true arch, round buttresses, chapel and gilded dome, details, save/render); report verifies non-background, window count and Windows HWND, progress and outputs. Standard runner cleanup may close GUI after job, no persistent service or cleanup bypass. Do not repeat trigger; inspect final logs, artifact and visual quality, archive PNG+ZIP in Drive project evidence. Owner observation of actual on-screen build is distinct from technical GUI proof.

---


## 2026-11-28 — Red Square static diorama completed and delivered

[Run 46205318479](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46205318479), job 141166546923 completed success. Blender 5.2.1 LTS, Eevee, 656 objects (652 meshes), 24 materials, 1500x1100, render 3.4 sec, eight surrounding chapels and central tent, no animation. Owner delegated artistic choice: original stylized miniature, not accurate geographic/survey model; no external asset or reference image was incorporated. Downloaded ZIP 2982067 bytes, SHA256 verified 638f3ee2936c1ff5861bee619d673cf74633d7a44853988b109236c318a71281; blend SHA256 verified 4a192ea847234b9e4213b2454b8d2428222f7512dcbb679df4de3afa85ff5c16; Python AST parses; PNG decoded at 1500x1100 and visually inspected (recognizable cathedral and tower, stylized simplified shapes, clear composition, no apparent render failure). Blend file not independently reopened. Drive delivery verified IDs, MIME, sizes and parent: [PNG 2109907 bytes](https://drive.google.com/file/d/1p0dMV_ogPqvQKGyPFbbjQmOgnKhzPvJ4/view), [editable scene/source/report ZIP](https://drive.google.com/file/d/1QUNa_ae_DoAGYrb499IaQd-wlOCLeZIa/view), [folder](https://drive.google.com/drive/folders/1kfCGoYoSS4HVXcVmYuwMGOf316ygrRZS). Drive checksum unavailable; source ZIP and blend hashes verified. No Codex, Work, ComfyUI, API or user scene changes. Reusable fixed workflow source: [red-square.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/red-square-diorama-v1/.github/workflows/red-square.yml). Next: only if owner requests, refine architecture or camera or add animation; do not overwrite accepted scene.

---


## 2026-11-28 — Red Square architectural diorama (static, owner delegated artistic choice)

User requested a static scene of Moscow Red Square, not animation. Original stylized architectural miniature inspired by photographs of St Basil's Cathedral and Spasskaya Tower; not survey accurate. Reused proven animation-build workflow transport, native bpy, explicit shader nodes, Eevee. Fixed reviewed branch [red-square-diorama-v1](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/red-square-diorama-v1/.github/workflows/red-square.yml), workflow blob 3f85d1818466e44ef98b98daeab08a6c148d7c88, trigger 740dde8be6429e1a6c3ebd75965e4ba03f3019fb; [run 46205318479](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46205318479), job 141166546923 accepted by runner, in progress at checkpoint. Isolated new output folder under approved BLEND root, no animation, no external assets or downloads, no existing user scene mutation. Native editable geometry includes cathedral tent roof/eight surrounding chapels, patterned domes, arched windows, Kremlin wall, clock tower, paving stones, lights, camera, plinth. 1500x1100 still. Next: retrieve exact artifact and inspect actual image; verify output and upload separate PNG and complete ZIP to project Drive execution evidence folder. Do not repeat trigger while job active.

---


## 2026-11-28 — Animation pilot completed; Google Drive delivery verified

[Render run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204516793), job 141163989526, completed success on AI-Hands-Windows. AI_HANDS_VIDEO reports exact reviewed scene SHA256 115ec392030a4fa44a7f0dfb517c303a144eb2a3460f12074d6c76cdddf2043a, Eevee, 96 distinct frames, 640x360, 24 fps, 4.0 seconds, H.264 yuv420p, render 21.05 sec, MP4 181329 bytes, SHA256 5a7b13eaa94fcee20d7de981441899f2a2f3bb2ca4ab5612131995658ca70707. Downloaded complete [artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204516793/artifacts/15286648237), ZIP 2516766 bytes SHA256 1ec621d6d71d1a892be90be4bb7b5ea7b8aaf727ce0efa53ab5496ed30452382. Independently extracted exact MP4 (matching hash) and confirmed duration, codec, dimensions, fps and 96 decoded frames with ffprobe. Still visual gate already passed; full independent temporal visual review not performed in this delivery turn.

Drive delivery: [playable MP4](https://drive.google.com/file/d/11Z5ij4_EUa7ghBP6tATAojHzKDmhFah3/view?usp=drivesdk) and [complete editable source/evidence ZIP](https://drive.google.com/file/d/112wNtpTMPU2qpAG2EyGM-GJMn97GBFZ4/view?usp=drivesdk), both verified via Drive metadata ID, MIME, exact sizes and parent folder 1fEJ2alXrECPAa5KaOcdxf49HbMP77hna, in Blender AI Production / 20 — EXECUTION & EVIDENCE / 2026-11-28 AI Hands Animation Pilot. Drive metadata did not return checksums; source MP4 hash independently matched. This resolves the earlier cross-connector delivery blocker for this package: use the mounted Google Drive Library file upload route with exact existing destination path, source file ref for exported ZIP, extracted container file for MP4; verify through live Drive metadata. No new Blender execution or runtime changes in this delivery turn. Earlier smoke/pilot archives remain separate outstanding archival items.

---


## 2026-11-28 — Animation still gate PASS / render launched

Build run 46204347743 succeeded. Actual Blender 5.2.1 LTS EEVEE 16 samples; scene 640x360, frame 1–96, 24fps; all four animation actions present, camera upright (up.z ~0.927) at frames 1,24,48,72,96, camera orbit 40 degrees; sphere x -0.52 to +0.52, cube z 0 to 2pi. Scene SHA256 115ec392030a4fa44a7f0dfb517c303a144eb2a3460f12074d6c76cdddf2043a. Downloaded [still evidence](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204347743/artifacts/15286293773), verified ZIP digest 3fd3d0b6d81ef4a1b362c1ec93b862658d59659984b2b90abc70d80559461189, Python syntax, scene hash, and visually inspected actual PNG: red cube, glossy blue sphere, gold torus visible, no washed-out scene, minor soft shadow noise acceptable for pilot. Approved still gate for test preview, not production quality. Persistent local output new folder AIHands_animation_pilot_46204347743_1 under approved BLEND root. Render workflow [animation-render.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-animation-pilot-v1/.github/workflows/animation-render.yml) blob 55fd9c74d78f1be3acbb77a1fb51ef37af73dcc3, trigger 5e06a45793625eafbcf8d66449ea25353113b8ad, [render run 46204516793](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204516793) in progress. Exact scene hash gate; numbered PNGs; FFmpeg H264 and ffprobe. Do not duplicate trigger. Final QA and Drive persistence pending.

---


## 2026-11-28 — Animation pilot, build/still gate in progress

Owner paused ComfyUI and approved a four-second, 96-frame, 24fps 640x360 animation pilot using ordinary ChatGPT and the existing AI Hands runner. Fixed workflow branch [blender-animation-pilot-v1](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-animation-pilot-v1/.github/workflows/animation-build.yml), workflow blob 9f45f4d8d8f455d5eb366bfb6b5321f9b7cca150; trigger 3a825b8becb41eae4d46eb771dcc7b26d4fca6d7. [Build run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46204347743), job 141163456163, accepted by Runner and still in progress at checkpoint. Scope: synthetic red cube, blue sphere, gold torus, explicit Principled materials, stage, Sun/Area, upright camera Track To, ordinary keyframe_insert, EEVEE 16 samples. Unique new subfolder in approved BLEND root, no existing scene mutation; fresh trigger only. First gate: inspect returned actual PNG, verify animation structural assertions and scene hash. Only after visual gate pass, create bounded render job for that exact saved scene/hash; render 96 numbered PNGs and assemble with FFmpeg, ffprobe and visual/temporal QA. ComfyUI not involved. No runtime or full-video acceptance claimed yet.

---


## Controller smoke test — PASS (2026-11-28)

Ordinary ChatGPT directly created the approved trigger commit e0c01131f259256705082b4d293142e1654bf484. [Run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718) completed successfully; job 141157509173 ran on AI-Hands-Windows v2.338.2. No Codex, Work or additional AI model was used for this test. Actual logs: PASS, Blender 5.2.1 LTS, AI_HANDS_SMOKE_CUBE, location (1,2,3), CPU Cycles, 320x240. All steps passed. [Artifact](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46202455718/artifacts/15286710404) downloaded and inspected: ZIP 161817 bytes, SHA256 d5898173dc707c01b69d03e96625eaeb7d287ab60e6cc9e3b40483a5ef3ca74a matched GitHub digest. Contents: preview.png 65573 bytes, result.json 218 bytes, smoke.blend 96103 bytes; PNG decoded at 320x240 and visually inspected, showing the lit cube. Blend file present; not independently reopened. No GPU, live MCP, production or general-purpose execution verified. Drive upload rejected cross-connector reference; durable Drive archive not yet confirmed. Actions artifact expires after three days. Owner should stop temporary runner via Ctrl+C after review; stop not verified. No general remote execution or persistent service approved. Next: preserve archive durably, then review least-privilege bounded execution contract before another use.

---

## Current execution priority — 2026-11-28

Owner requested Blender control by ordinary ChatGPT Plus, without ongoing Codex, Work or paid AI API. Selected candidate is existing GitHub transport + official private-repo Windows self-hosted runner + native headless Blender CLI/bpy. No extra AI model required for deterministic execution. Codex is used only once for registration. This is not yet verified, and does not prove live MCP or production VFX capabilities.

Canonical runner decisions, security limits, test acceptance and exact next action: [AI Hands current state](../ai-hands/PROJECT_STATE.md). Fixed test workflow already saved and verified in private repo. Exact setup packet: https://github.com/oleg3479881328-code/Project-Execution-OS/issues/97#issuecomment-7247355648. Pending: receive online/idle evidence, controller-triggered synthetic cube test, inspect JSON/PNG/.blend, stop temporary runner and record result. No user scene changes. Preserve previous Blender research below; do not restart donor comparison for this task. Frozen-champagne production acceptance remains unchanged.

The September status and plans below are prior research; follow the current priority above before continuing that work.

## Status

- Project: `Blender AI Production`
- State: active
- Phase: deep donor consolidation + practical pipeline validation
- Updated: 2026-09-12

## Current Objective

Converge the already-started Blender/ComfyUI experiment and the verified donor landscape into one repeatable, economical, verifiable AI-assisted 3D/VFX production pipeline.

First acceptance case: frozen champagne — foreground subject moves while the background and champagne splash/droplets remain temporally frozen at stable coordinates.

## Current Architecture

The current preferred architecture is layered rather than one giant autonomous agent:

```text
Strong coordinator / planner / reviewer
        ↓
Bounded executor jobs
        ↓
Typed/macros when possible + saved bpy/Python when deterministic work is better
        ↓
LIVE PATH: Blender MCP for inspect / screenshot / targeted edits
HEAVY PATH: Blender headless process for simulation / bake / batch / long render
        ↓
Geometry / camera / physics / frozen FX / beauty-depth-normal-mask-ID passes
        ↓
ComfyUI for AI isolation/look processing where useful
        ↓
FFmpeg deterministic assembly
        ↓
Deterministic + visual + temporal QA
```

Current practical executor evidence: Codex/local agent in the neighboring test.

Candidate future cost optimization: evaluate a cheaper executor model such as Luna for narrow hands-only jobs after the control/verification contract is stable. This is a candidate, not a verified production fact. Acceptance criteria must remain unchanged regardless of executor price.

## Major Architecture Decision — Deep GitHub Sweep 2026-09-12

Do **not** select one repository as “the Blender agent.” The strongest existing solutions specialize by layer. Our best path is to reuse a small set of complementary donor contracts and build only thin project-specific glue.

### Layer A — Live Blender control / MCP

**Official baseline**
- Blender Lab MCP Server — official reference path; benchmark first.
- https://www.blender.org/lab/mcp-server/

**Maturity/community comparator**
- `ahujasid/blender-mcp` — MIT; approximately 28.3k GitHub stars / 2.6k forks at the 2026-09-12 snapshot.
- https://github.com/ahujasid/blender-mcp
- Treat popularity as maturity evidence, not proof that it best fits our safety/physics requirements.

**Safety/headless/async donor**
- `djeada/blender-mcp-server` — MIT.
- https://github.com/djeada/blender-mcp-server
- Important patterns: async jobs, polling/cancel, saved script library, headless transport for heavy Blender jobs, Safe Mode, approved roots, inline-code toggle, module blocklist, undo push, explicit fluid/physics stability guidance.

**Typed truth-first donor**
- `PatrykIti/blender-ai-mcp` — Apache-2.0.
- https://github.com/PatrykIti/blender-ai-mcp
- Important patterns: goal-first routing, compact tool surface, task-sized macros/workflows, deterministic measurements/assertions, scene snapshots/compare, relation/view diagnostics; vision is advisory rather than the final truth source.

**Full production ecosystem / escalation donor**
- `dcc-mcp/dcc-mcp-blender` — MIT; active 2026-09.
- https://github.com/dcc-mcp/dcc-mcp-blender
- 200+ typed tools, progressive skill loading, validation/publish pipeline, CLI/Codex integration, GUI main-thread + headless execution and E2E/CI infrastructure.
- Strong future candidate, but too broad to make the first MVP depend on it without evidence.

**Secondary Codex donor**
- `webita/blender-codex-mcp` — Codex-focused live workflow reference; useful inspect → one change → screenshot → refine discipline, but currently secondary to stronger/general control layers.

**Commercial/lazy-loading donor**
- `youichi-uda/blender-mcp-pro` — public addon/docs, proprietary MCP server.
- Main reusable idea for now: lazy/progressive tool loading to avoid flooding the executor with a giant surface.

### Layer B — Blender production skills / orchestration

**`ifBars/blender-agent-studio`**
- MIT; new project, active 2026-09.
- https://github.com/ifBars/blender-agent-studio
- Codex plugin with reproducible Blender workflows and specialist skills for MCP, modeling, animation, rendering, character, procedural, simulation, art direction, iterative refinement, validation and agent benchmarking.
- Strong idea: preserve both `.blend` and the Python that built it.
- Use as a skill/router/benchmark donor, not yet as proven infrastructure by popularity.

**`XliuXjianX/blender-production-skills`**
- https://github.com/XliuXjianX/blender-production-skills
- Production router + skills for native modeling, Geometry Nodes, simulation, material surfacing and geometry validation.
- Strong patterns: one router/state entrypoint, native Blender systems before unnecessary GN complexity, explicit phase/state/scoring artifacts, read-only third-party asset handling.
- GitHub metadata currently shows no license: study architecture, but do not copy implementation until licensing is resolved.

**`RobLe3/cc-blender-skill`**
- Keep as a core donor for professional assembly order, stable naming, chunked bpy execution, visual QA and `quality-refinement-autoloop`.

**`arjun988/blender-skills`**
- Keep as a selective donor for FX timing brief, proxy/low-resolution simulation, art-directed motion, bounded domains/particle counts and cache-before-final discipline.

**Pat Simmons `blender-production.zip`**
- Source verified: https://fallingwater-astra.vercel.app/blender-production.zip
- Package contents remain unaudited. Do not describe internals as confirmed until directly inspected.

### Layer C — Deterministic hands runtime / validation / benchmarking

**`jangtrinh/design-os-3d-blender`**
- MIT; created 2026-09-06; ~68 stars / 17 forks at current snapshot.
- https://github.com/jangtrinh/design-os-3d-blender
- Closest donor to our controller → hands architecture.
- Important patterns: verified bpy knowledge, structured `AGENT_OK` / `AGENT_FAIL`, deterministic headless passes, production gates, exact-revision evidence, explicit warning that a green validator does not equal visual fidelity.
- Important implication: the executor does not need a long live MCP conversation for every task. Many jobs can be written as bounded scripts, run headless, and return structured evidence.
- Documented shell path is macOS/Linux oriented; Windows adaptation must be tested.

**3DCodeBench — `gaoypeng/3dcodebench`**
- Apache-2.0; ~96 stars; paper released 2026-06.
- https://github.com/gaoypeng/3dcodebench
- 212 procedural Blender categories; single-shot, multi-turn and coding-agent settings; scoring includes executability, image similarity, 3D-shape distance and LLM judge; released raw logs include token/cost/status data and agent transcripts.
- This is now the preferred methodology donor for testing the economics hypothesis. Instead of assuming Luna is sufficient, adapt a tiny benchmark and measure executor pass rate, retries, wall time and cost.

**Agentic Blender Donut Benchmark — `erkantaylan/agentic-blender-donut-benchmark`**
- https://github.com/erkantaylan/agentic-blender-donut-benchmark
- Supporting qualitative evidence: self-reports can be wrong; visual checks are mandatory; long agents lose work without per-phase save discipline; durable journals/renders transfer knowledge between fresh agents; deterministic geometry can sometimes beat heavier physics.
- Use the failure lessons, not the literal ten-agent workflow.

### Layer D — Blender ↔ ComfyUI

**`AIGODLIKE/ComfyUI-BlenderAI-node`**
- GPL-3.0; ~1.5k stars / 104 forks at current snapshot.
- https://github.com/AIGODLIKE/ComfyUI-BlenderAI-node
- Deep Blender/ComfyUI integration: ComfyUI nodes inside Blender, local/remote ComfyUI, render/viewport input, projected masks, depth, texture/material workflows, image exchange, AI mesh import/replace, interpolation/style-transfer examples.
- Strong optional integration donor, but large/complex. Do not make MVP depend on it while the explicit render-pass/API/file handoff remains adequate.
- GPL boundary matters if code is incorporated rather than simply used as an external tool.

**`Lectrov/BlenderComfyLink`**
- https://github.com/Lectrov/BlenderComfyLink
- Simple donor for beauty + ID/segmentation + depth + JSON metadata → ComfyUI.
- README says MIT but repository metadata did not surface a license; verify before code reuse.
- Old/small project; use as protocol/data-shape inspiration, not a preferred dependency.

## Data Hygiene Correction

Do not carry forward unverified donor names from chat as if they were sources.

Targeted GitHub searches did **not** verify the previously mentioned names:

- `RFingAdam`
- `newo-ether`
- `comfyui-blender-temporal`

Until an actual source is found, these are **UNVERIFIED / DO NOT USE**. Real verified alternatives are documented above.

## Current Donor Priority By Job

### Live connection benchmark

1. Official Blender Lab MCP — official baseline.
2. `ahujasid/blender-mcp` — ecosystem/maturity baseline.
3. `djeada/blender-mcp-server` — production safety/headless/async candidate.
4. `PatrykIti/blender-ai-mcp` — typed/macros/truth-first candidate.
5. `dcc-mcp/dcc-mcp-blender` — full-feature escalation option.

This is a benchmark queue, not a declared winner order.

### Hands runtime contract

Primary donor patterns:

1. `design-os-3d-blender` — headless + structured outcomes + evidence gates.
2. `djeada/blender-mcp-server` — async/headless scripts + safety controls.
3. `PatrykIti/blender-ai-mcp` — typed macros/assertions to reduce executor improvisation.

### Production skill synthesis

Build a **small internal production skill only after benchmark evidence**, selectively using:

- RobLe3 quality/refinement/orchestration;
- Xliu routing/state/simulation/validation patterns;
- Blender Agent Studio reproducibility + specialist routing + benchmark patterns;
- arjun988 FX/simulation discipline;
- Pat Simmons package after direct audit.

Do not copy whole libraries into the project.

### Blender → ComfyUI contract

MVP baseline remains explicit deterministic passes:

```text
beauty
+ depth
+ normal
+ mask / ID
+ structured object/shot metadata
→ ComfyUI API/file workflow
```

Only benchmark embedded integration after the current simple contract works reliably.

## Existing Work Reused

### Internal research

- Blender MCP and editor-control research:
  https://docs.google.com/document/d/1NDScqwJL9V5j2Pyh_WijYh-aDay3aSMaWUfj-qyeEj8/edit
- Frame-by-frame / Blender → ComfyUI research:
  https://docs.google.com/document/d/1ws9EXpciQxrF1_A-p8UVB6BchxKgs8cli-qBtId41Us/edit
- Subject-isolation / compositing research:
  https://docs.google.com/document/d/1Slck3DEFjxywm7iZ0vmSz9V0JoPcwOhopduC0wT-2s4/edit
- Detailed donor audit:
  https://docs.google.com/document/d/1_Ftr5qRFPhbPcjS1baNQ1kEZaYxVuohnmDQZFmklL3I/edit

### Practical test already underway

Known neighboring-chat test shape:

```text
Codex dispatcher
→ Blender scene build/render
→ Depth / Normal / Mask passes
→ ComfyUI via API
→ FFmpeg final MP4
```

This is active practical evidence, but the project has not yet received enough durable output evidence to mark the full chain verified. Reconcile results rather than restart.

## Frozen Champagne MVP — Acceptance Contract

A passing proof must demonstrate control, not merely aesthetics.

Required behavior:

1. foreground subject/action may move;
2. background must remain still after the freeze point;
3. champagne splash/droplets must retain stable coordinates and shape after the freeze point;
4. foreground/background/liquid occlusion must be plausible;
5. frame-to-frame continuity must be acceptable;
6. final sequence must be assembled reproducibly;
7. failed ranges should be replaceable without rebuilding accepted ranges.

Likely production path:

```text
source / subject isolation if needed
→ camera match / scene blockout
→ champagne FX low-res prototype
→ approve desired splash state
→ bake/freeze/convert accepted state to deterministic geometry or fixed particles
→ foreground action through frozen scene
→ beauty/depth/normal/mask/ID passes
→ optional ComfyUI processing
→ FFmpeg assembly
→ deterministic + visual + temporal QA
```

## Model / Economics Benchmark Requirement

The central hypothesis is now explicit:

> strong coordinator + cheaper bounded hands may outperform one expensive autonomous model economically without lowering output quality.

This is **not yet proven**.

Required measurements before making Luna the default hands model:

- task success/pass rate;
- number of retries;
- coordinator interventions/escalations;
- wall-clock time;
- model/API token cost;
- Blender simulation/render time separated from model time;
- correctness against deterministic assertions;
- visual acceptance rate;
- ability to resume/replay from saved scripts/checkpoints.

Adapt 3DCodeBench methodology plus our own Blender/physics tasks rather than relying on anecdotal impressions.

## Verification Ledger

### Confirmed / sufficiently researched

- Blender has mature Python automation and multiple MCP control options.
- Official Blender Lab MCP exists and should be benchmarked as the official baseline.
- `ahujasid/blender-mcp` is a very large/mature community comparator.
- `djeada/blender-mcp-server` provides directly relevant headless/async/safety patterns.
- `PatrykIti/blender-ai-mcp` provides directly relevant goal-first/macro/assertion patterns.
- DCC-MCP provides a broad typed production ecosystem and validates progressive skill loading / validation / headless ideas.
- `design-os-3d-blender` directly validates structured headless worker + evidence-gate architecture.
- 3DCodeBench provides a serious benchmark methodology for executor/model economics.
- Real Blender↔ComfyUI donors exist; AIGODLIKE is mature but embedded integration is optional for MVP.
- Prior internal research covers Blender/ComfyUI frame workflows and SAM2/BiRefNet-style subject isolation.
- A neighboring practical test is already exercising a Codex → Blender → passes → ComfyUI → FFmpeg architecture.

### Not yet verified in this project

- completed production-quality frozen-champagne video;
- completed end-to-end Blender ↔ ComfyUI ↔ FFmpeg run with preserved evidence;
- Luna as the actual executor in the current test;
- measured Luna vs stronger-executor quality/time/cost on our task contract;
- Pat Simmons package contents / compatibility / safety;
- best live MCP layer for the actual Windows + Blender environment;
- Windows adaptation of selected headless donor patterns;
- whether embedded Blender↔ComfyUI integration provides enough value to justify added complexity.

## Do Not Repeat

- Do not start a new general Blender-agent framework before benchmarking existing solutions.
- Do not bulk-install entire skill collections.
- Do not restart the current neighboring practical experiment from zero.
- Do not let multiple agents mutate the same `.blend` simultaneously.
- Do not spend on high-res FX/cache before low-res motion is accepted.
- Do not treat successful code execution or agent self-report as visual success.
- Do not hide physics/geometry defects with AI stylization.
- Do not expose a cheap executor to a giant unrestricted 100+ tool surface unless progressive discovery proves necessary.
- Do not make ComfyUI embedding a requirement while explicit pass/API handoff works.
- Do not carry unverified donor names from chat into architecture decisions.
- Do not claim production readiness without a concrete final artifact + QA evidence.

## Next Safe Actions

1. Pull durable evidence/results from the already-running neighboring practical test into this project state/log.
2. Inspect the actual Pat Simmons `blender-production.zip` donor package.
3. Define one tiny deterministic benchmark job packet with expected scene truth + proof render.
4. Benchmark the live path: official Blender Lab MCP vs `ahujasid/blender-mcp` and one production-oriented candidate.
5. Benchmark the deterministic/headless path using saved scripts + structured success/failure/evidence.
6. Add a small 3DCodeBench-inspired executor comparison for the hands slot; include Luna only if it is technically available in the chosen execution surface.
7. Promote only the winning/relevant donor patterns into our compact Blender Production Skill.
8. Run/finish the frozen-champagne MVP and record timing, cost, defects and selective-rerender behavior.

## Durable Locations

- Project entrypoint: `projects/blender-ai-production/PROJECT.md`
- Agent/executor contract: `projects/blender-ai-production/AGENTS.md`
- Current log: `projects/blender-ai-production/logs/latest.md`
- Drive folder: https://drive.google.com/drive/folders/1tynpKSjLZHbEpU1jetSiwzI9vTzDBZtZ
- Detailed research / donor audit: https://docs.google.com/document/d/1_Ftr5qRFPhbPcjS1baNQ1kEZaYxVuohnmDQZFmklL3I/edit
