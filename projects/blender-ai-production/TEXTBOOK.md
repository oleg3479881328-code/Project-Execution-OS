# Blender AI Production — HARD TECHNICAL STANDARD — NEW CHAT START HERE — 2026-11-30

## Purpose and authority

This is the project's one canonical reusable solution manual, not the execution diary. Owner explicitly requires preservation of the **method**, not just links to results or binary deliverables. Read this after PROJECT.md, then current state only as needed. Update this same file when verified methods improve. Apply [Existing Solution First](../../docs/EXISTING_SOLUTION_FIRST_STANDARD.md), [agent contract](AGENTS.md), [failure register](FAILURE_REGISTER.md) and [tool access verification gate](../../docs/HARNESS_ENGINEERING_STANDARD.md). Current run details and hashes belong in [PROJECT_STATE.md](PROJECT_STATE.md) and [logs/latest.md](logs/latest.md). Source workflows below are executable references, not merely descriptions.

## 1. Proven bounded control of local Blender from ordinary ChatGPT

Status: LOCAL-PROVEN for the fixed jobs and GUI mode below; not blanket production or arbitrary live control.

Architecture: ordinary ChatGPT coordinator → authenticated GitHub connector → private [AI-Hands-Runner](https://github.com/oleg3479881328-code/AI-Hands-Runner) → existing repository-scoped Windows self-hosted runner → installed Blender 5.2.1 LTS native Python (bpy) → structured evidence, renders and GitHub Actions results. Reuse [AI Hands verified execution method](../../knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md) and [AI Hands state](../ai-hands/PROJECT_STATE.md). No recurring Codex, Work or separate paid AI API was needed for these bounded runs. Do not install another runner, create another transport, switch chats or substitute MCP simply because an assistant claimed the tools were unavailable.

Owner-approved operating mode: owner states the goal and observes the visible Blender work; controller independently performs supported technical steps, edits saved scene copies, launches jobs, verifies evidence and iterates. Do not ask the owner to paste scripts, run commands, or switch chats if the existing authorized channel works. Normal OS focus restrictions, credentials, destructive/privileged actions and other approval boundaries remain.

Before each job:

1. Discover actual connector actions (including deferred tools); read private repository metadata and confirm permission relevant to the requested operation. Check recent runs for conflicting active jobs. Direct runner-list endpoint was unsupported; this does not establish an offline runner. Current readiness is proven by actual job acceptance/execution, not historical success.
2. Choose an existing fixed workflow. If adaptation is necessary, inspect its exact source and last accepted result. Use an isolated branch and fixed reviewed job; preserve canonical source and exact readback before creating a single trigger commit. No arbitrary script-input or general shell interface, credential discovery, privilege escalation, public runner or new persistent service.
3. Keep the established private repository/branch restriction, empty token permissions, pinned artifact action, freshness guard, timeout and existing concurrency group. No unnecessary checkout or access to unrelated files. Use approved local output root and a unique per-run directory; do not overwrite prior outputs.
4. Trigger once. Verify exact head commit, run ID, job status and final logs. Never double-trigger merely because discovery returns no immediate run. Do not report a launched job as complete.
5. If failure occurs, inspect exact existing logs and known recovery rules. Do not invent a connector outage; distinguish authentication, repository permissions, supported endpoint and executor readiness. No user action unless actually necessary.

## 2. Visible foreground Blender build

Status: LOCAL-PROVEN and owner-visible on Golden Gate and donor pilot; individual intermediate stage observation not universally verified.

Canonical reference: [Golden Gate foreground workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/golden-gate-foreground.yml), blob 0f4037583d2fb2799fa66b4c81e546fb41715fbf. Reuse this instead of the earlier GUI-only workflow that failed owner visibility.

- Start a separate Blender process in the actual interactive Windows console session, not Session 0. Use factory startup, disable autoexec, explicit approved output directory, fixed script.
- Verify window handle, visible/not minimized and actual foreground window; request normal Windows activation only. Wait for owner to select the window if required. Write the begin flag only after actual foreground gate. Abort if gate times out; do not bypass OS focus controls.
- Use bpy.app.timers to run one bounded scene-construction stage at a time, refresh VIEW_3D, log progress with object counts and elapsed time. Use deliberate inter-stage spacing so the owner can see progress. Do not use a blocking sleep inside Blender UI for the construction sequence.
- Save named, editable native objects, materials, collections, camera and scene; render preview and structured result. Keep a final viewing hold (previous successful runs 30–120s). Normal runner cleanup may close the window; no persistent desktop agent or arbitrary live scene editing proven.
- Confirm actual foreground marker, GUI runtime, scene output and owner observation separately. Screenshot proves visible final state, not necessarily every intermediate stage.

Evidence: [Golden Gate replay](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46209139555), [452-object extended build](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46491786566). For further architecture work reuse the latter [source workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-skills-live-v1/.github/workflows/golden-gate-skills-live.yml). Stylized reconstruction, not surveyed geometry or photorealism.

## 3. Selective reuse of Blender Skills

Status: LOCAL-PROVEN for ONE hard-surface skill, not the whole library.

[EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills), reviewed MIT snapshot ab601e27a247c18773924188eb580f81c561b249. Read relevant SKILL.md, source, helpers, license and tests before adopting. Use exact reviewed apply_stack.py and _bpyx.py, preserving license; do not bulk-install or give external agents access to the workstation. [Verified donor pilot workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/blender-skills-visible-v1/.github/workflows/blender-skills-visible.yml) uses original midpoly Boolean/Bevel/Weighted Normal stack, checks evaluated triangle counts and modifier order. [Extended Golden Gate workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-skills-live-v1/.github/workflows/golden-gate-skills-live.yml) uses same donor for bevel/weighted normal on 52 trim meshes; validated 52/52. Preserve editable modifiers. License and source versions are part of reuse contract. Other skills need independent validation.

## 4. Magazine / photo album page-turn template

Status: LOCAL-PROVEN V1 runtime/structural/anchor decode; owner provisional observation; independent visual/temporal acceptance not complete. V2 is LOCAL-PROVEN for hash-gated scene refinement, visible GUI runtime and six-second numbered-frame MP4 delivery. Visual review found placeholder artwork and limited paper curvature; commercial acceptance remains open.

Owner reference [Etsy listing](https://www.etsy.com/listing/4570707710/animated-magzine-video-mockup3d-page); preview video not inspected, no exact visual match claimed. No purchase, copying paid file or unreviewed addon. Existing ready approaches investigated: native double-sided material/bend animation, Flip My Page, Riggedbooks. Current proven native implementation is preferable for repeatable controlled build without additional dependencies.

Exact V1 source: [magazine-pageflip-live.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-live-v1/.github/workflows/magazine-pageflip-live.yml), blob fb596c81534f0a77e3e7a7b11f9c5a3af57e5a4c. [V1 run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46493838349). This contains the actual executable Blender Python, not pseudocode.

Reproduce or adapt the established native construction:
- Model cover, paper blocks, spine, fixed left/right spreads and separate turning leaves. Use subdivided page mesh (48 × 10 cells in V1), stable object names, UV coordinates, sufficient geometric subdivisions for bending.
- Assign two-sided print materials using Geometry Backfacing, front/back image nodes and mirrored back UV. Pack artwork; label replacement nodes REPLACE FRONT ART / REPLACE BACK ART. Use own/licensed images. V1 contains 8 original placeholder images and 3 animated leaves, not user wedding photos.
- Add Basis, Curl up and Curl down shape keys with curved mesh coordinates. Animate page Y rotation from 0 to -pi, blend curl values during the turn, vary leaf Z for stacking. Use ordinary keyframe_insert; avoid obsolete Action.fcurves internals. Preserve UVs and existing editable keyframes during lookdev refinement.
- V1 timeline: 576 frames at 24 fps, 1920 × 1920 full scene, 3 turns; turns begin at frames 49, 217, 385, each 72 frames. These are reusable defaults, not universal fixed requirements.
- Evaluate the animated mesh across the timeline; check page minimum height and horizontal bounds; render start, mid-turn, landed and end anchors. These checks do not prove complete page-page collision absence or natural paper behavior; visual/temporal checks remain required.
- For later changes, verify original scene SHA-256 and copy to an isolated output folder; open copy and save a new version rather than rebuilding or overwriting accepted baseline.
- V2 source [magazine-pageflip-v2.yml](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v2/.github/workflows/magazine-pageflip-v2.yml), blob 11be0d89381c4f70a6f48f412aedc17a75b88da4: stronger curl, procedural paper grain, lighting, artwork-slot map and replacement guide, nine anchor stills, 6s preview. Runtime and 144-frame MP4 technical checks passed; nine anchors visually reviewed, with limitations recorded in state. Use V2 as the last technically verified refinement baseline, not an accepted commercial master.
- V3 candidate [source workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/magazine-pageflip-v3/.github/workflows/magazine-pageflip-v3.yml) adds physical thickness, reverse material, mid-turn curvature and original editorial artwork, plus full-timeline 960-square review video. [Current run](https://github.com/oleg3479881328-code/AI-Hands-Runner/actions/runs/46501820109) was in progress on last check; do not promote until actual evidence passes. Production acceptance requires clean readable artwork, correct orientation, framing, page thickness and stacking, no visible interpenetration or abrupt motion at transitions, full sequence review, and an independently verified editable 1920-square scene with replaceable artwork. A full-resolution master MP4 is a separate render after review; do not label a 960-square preview the master.

## 5. Render and acceptance workflow

Status: LOCAL-PROVEN numbered-frame route in earlier animation and orbit jobs; individual artistic results require their own QA.

Reuse [orbit-render workflow](https://github.com/oleg3479881328-code/AI-Hands-Runner/blob/golden-gate-live-v1/.github/workflows/orbit-render.yml), and [frame-addressable production standard](../../blocks/video-production/FRAME_ADDRESSABLE_PRODUCTION.md). Start at lower resolution; verify camera framing, material appearance and anchor motion before expensive final rendering. Keep full-resolution editable scene separate from preview settings.

Render numbered PNGs using Blender, assemble with FFmpeg, verify with ffprobe: frame count, fps, duration, dimensions, codec, nonempty files and hash; sample consecutive frames around turns and visually inspect. If defect found, preserve accepted baseline and repair affected range only. A successful render job is not artistic acceptance. Full animation MP4 is separate from source scene. Use GUI for owner-visible build/playback; separate headless preview render only if appropriate and disclose this mode. 

## 6. Durable method preservation and continuation

Owner decision 2026-11-30: preserve the reusable method on GitHub, not merely the binary outputs. This textbook is the canonical reusable method; exact workflows, reviewed donor code, source commits and references remain in private GitHub. Record new accepted methods here in place; record run IDs, artifact hashes, blockers and provisional outcomes in state/log. Do not start over from memory or recreate solved workflows. No binary upload is requested by this method-capture decision; normal valuable-deliverable storage policy remains separate under [File Organization Standard](../../docs/FILE_ORGANIZATION_STANDARD.md). Actions artifacts expire and are not permanent archives. Existing Drive 403 blocker is documented; do not misrepresent file retention.

Acceptance boundary: these methods demonstrate a bounded working Blender pipeline. No claim of arbitrary GUI control, unrestricted local execution, commercial visual equivalence, photorealism or acceptance of the full donor library. Frozen champagne and full production pipeline remain separate unaccepted objectives.
