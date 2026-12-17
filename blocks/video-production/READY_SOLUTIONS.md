# Video Production Ready Solutions

## Purpose

Preserve maintained tools, frameworks, and donor paths so future agents check proven video-production solutions before inventing custom pipelines.

## Core Rule

Use existing tools for downloading, transcoding, transcription, captioning, editing, and AI generation before building custom replacements.

## Source Import / Download

### yt-dlp

Use for:

- downloading supported online media where rights and platform rules allow;
- selecting formats;
- downloading sections;
- obtaining metadata;
- subtitle retrieval when available.

### Google Colab + yt-dlp + Drive API — manual cloud pilot

Status: LOCAL-PROVEN for one owner-run authorized Shorts download on 2026-11-27. Colab executes yt-dlp/FFmpeg and uploads the verified MP4 directly to Drive using the authenticated Drive API; file size, checksum and destination parent are checked. No local bulk transfer or new server required. ChatGPT Drive metadata readback was successful. Automatic ChatGPT-to-Colab invocation, broader platform coverage and production reliability are not validated. Reuse the project textbook and frozen notebook; do not promote `media.download` to a packaged validated capability on this evidence alone.

Canonical project: [Google Colab — Media Automation](https://docs.google.com/document/d/1czVbEVqiN1fAK1_RwHkwYRDdAdT3nNiz/edit). Download only authorized media in compliance with platform rules.

**2026-11-28 update — owner-run PASS:** [Universal Video Downloader Auto Stop v1.1](https://colab.research.google.com/drive/1JqpDxENA-fEGC3BXNJ4MOjKf7OFbCnTD) is the current reusable manual downloader. Two editable fields (video URL including Markdown, Drive folder URL/ID); default Download video test folder. Real Shorts result [MP4](https://drive.google.com/file/d/1KlDEJfHMitcByow3knUQcP1BAowzvf29/view), 59.05 s and 36,435,037 bytes; independent Drive metadata confirmed correct size, MIME and parent. CPU only; native `runtime.unassign()` is invoked after success/error per latest owner requirement; Owner confirmed actual VM release on 2026-11-28 following the successful v1.1 run; shutdown acceptance PASS by owner observation. Compute-unit billing was not separately audited; error-path VM release was not separately observed. Autonomous invocation and wider platform coverage remain unvalidated. Reuse current [project textbook](https://drive.google.com/file/d/1Y_x-bx6NQGjOJeqfhjoELuUM_1zKqCdi/view) and [state](https://drive.google.com/file/d/1P9LlpcDmJ5Z_7yY1d5ymh8TBQVg3bsnc/view). Colab is a supporting download/oversized-media preparation resource, not the default editing engine.

### Direct Upload / Local Import

Use when:

- source files are owned locally;
- platform download is unnecessary;
- copyright control is clearer.

## Video Processing

### ffmpeg

Use for:

- cutting clips;
- transcoding;
- resizing;
- aspect-ratio conversion;
- audio extraction;
- subtitle burn-in;
- batch processing;
- concatenation;
- normalization.

### ffmpeg-skill

Repository:

`https://github.com/kajisho5/ffmpeg-skill`

Status: strong external execution donor / candidate ready solution; MIT license according to the repository.

Use when an AI agent needs a structured local FFmpeg execution layer with:

- probe-first media inspection;
- typed operations instead of ad-hoc shell/filter strings;
- lossless-first behavior when possible;
- dry-run and structured JSON results;
- output verification;
- contact-sheet inspection support;
- local/offline operation.

Correct role: media execution, finishing and validation layer. Do not treat it as the primary complex motion-design authoring engine.

### CapCut Desktop

Use for:

- manual review;
- fast desktop editing;
- captions;
- templates;
- polish;
- owner-friendly editing workflows.

### Remotion

Use when:

- videos should be generated programmatically from React code;
- template-driven rendering matters;
- exact-frame / deterministic rendering matters;
- shot-level incremental rendering is useful;
- automation and version control matter.

For the PEOS frame-addressable architecture, read:

`FRAME_ADDRESSABLE_PRODUCTION.md`

### MoviePy

Use when:

- Python-based composition or experiments are useful;
- lightweight scripted editing is enough.

## Reverse video analysis — REA-Video (candidate, 2026-11-29)

- Sources: https://github.com/JuneYaooo/rea-video ; https://www.reavideo.ai/ ; https://videomd.github.io/videomd/ . Apache-2.0; README rechecked 2026-11-29.
- Agent-oriented CLI and skill for shot-by-shot breakdown of filmed, generated, or code-rendered video; layered VIDEO.md for agents and HTML/PDF reports for humans. Documentation describes shot boundaries, pacing, beat alignment, BPM, voice/music/effects, captions, visual evidence and remake guidance. Camera, lighting, composition, color and production-method inferences require visual verification rather than assuming ground truth. Highlight extraction is advertised. It does not itself render a finished video.
- Official documented prerequisites: FFmpeg and Python 3.10+. Codex install route: `codex plugin marketplace add JuneYaooo/rea-video`, then `codex plugin add rea-video@rea-video`. Agent installs CLI on first breakdown. Claude Code has a separate documented plugin route. Offline tools-only mode first; optional Gemini or Doubao via authorized endpoint/key only with explicit consent to external media processing and costs. No paid calls or installation performed here.
- Proposed integration: reference on Drive → REA-Video → VIDEO.md and human report → ChatGPT interprets narrative and selects verified actual source scenes → FFmpeg frame-exact edit and clean-cut QA → deliver MP4, timeline and analysis to Drive. Do not replace existing workflow until comparison passes. Preserve variable shot lengths, human actions and emotions; do not blindly imitate durations or fabricate missing footage.
- Benchmark already available: [Provence reference](https://drive.google.com/file/d/1OQJbFUK9FFWnz6FVL1Ib_5vqhYQ0qKv9/view), [existing frame analysis archive](https://drive.google.com/file/d/1k-UkGRyz5ireFKWROT0H1y_dOTTJDiAK/view). Prior analysis: 968 frames, 23.976 FPS, 24 content shots and 3 outro intervals; audio beat analysis not performed. Compare exact frame/PTS boundaries (precision/recall and ±1 frame agreement), transitions, shot descriptions, rhythm, beat evidence, coverage, elapsed time and cost. Manually adjudicate differences; existing map is a baseline, not infallible ground truth. Preserve outputs on Drive. Secondary test on Allie & Cyrus source footage for Super 8 technical flashes and clean cuts only after reference test.
- Status: documentation reviewed; CANDIDATE / NOT INSTALLED / NOT BENCHMARKED. Author's accuracy metrics are not our validation. No new analyzer or service until donor feasibility checked.


### 2026-12-01 — REA-Video Colab v0.2 — OWNER-RUN TECHNICAL PASS

- Reuse [REA-Video Cloud Pilot v0.2](https://colab.research.google.com/drive/1hgEYnyjqGFWyn2HQMh-RNeJ-tPwpETOq) in [Google Colab — Media Automation](https://drive.google.com/drive/folders/15FgaVsvtw2jYAGEoq5OibdLFbWbPiMQa). v0.1 failed at system Python 3.13 `venv`; v0.2 successfully used uv-managed Python 3.12.15, official REA-Video source commit 966fe40a3ca22bb15d3fab7935f0e24727163e20 (package 0.1.0), OCR and headless OpenCV. No PC media download, no paid VLM. Source read and processing in Colab VM; Drive output. Owner ran notebook and provided execution log. Do not repeat installation discovery or rerun this exact sample without reason.
- Source: [shot_by_alice DR6on3sgsz4](https://drive.google.com/file/d/1e_s-8XZIeuPT2udr4-Q7HSGLARlJoqoy/view), 3957330 bytes, MD5 ce20707c296f0fcc45d182fc3a6604fc, 30.0 s, 1080x810, 25 fps. [Result folder](https://drive.google.com/drive/folders/1bEDYjDL7AphEBSo_NZp2q54z5ZKUnfYh). Controller independently verified six Drive outputs, including [archive](https://drive.google.com/file/d/1XgM1BvyOkN09jYzF9OzvZXlmUT3c4h2S/view) (20238248 bytes), [execution record](https://drive.google.com/file/d/1jE7oot4kutg7IcRi7YJhcrrJi4Ib15vf/view), and visually inspected [storyboard](https://drive.google.com/file/d/1-9y-n4qQbgMg4n7GVqYDmDeYmaXN8nFR/view). Notebook reports technical PASS and stop requested; actual VM release not independently confirmed. Autonomous CLI/MCP launch still unvalidated.
- 25 detected intervals; mean 1.2 s; estimated BPM 103.4, F major, no voice. Beat synchronization reported false; not independently verified. Overall classification confidence 0.537, 20/25 below 0.6. Storyboard shows camera/film cartridge handling, film leader and Super 8-style sea/travel footage; automated AI/3D/code labels are unsubstantiated and visually questionable, not accepted provenance. OCR may be reading physical printed labels rather than editing overlays. Shot boundary accuracy, music detection and exact scene semantics remain unvalidated; storyboard-only review is not frame-exact QA. Next: use existing review/apply-review path with actual shot evidence, separate measurement from inference; compare against prior Provence benchmark when needed. Status: manual cloud execution technically proven on this input; analytical accuracy and autonomous control remain candidate. No new server or analyzer needed.

## Programmatic Explainer / Frame-Production Donors

### Cinetic 2 — agent-directed motion films (2026-11-30)

Status: **external candidate / documentation reviewed / not installed / not locally benchmarked**. Priority candidate for programmatic product videos; not a validated executable capability. Preserve existing Remotion/FFmpeg architecture; do not build a competing motion library before testing this donor.

Sources (checked 2026-11-30):
- [Repository / README](https://github.com/Leonxlnx/cinetic), [SKILL.md](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic/SKILL.md), [releases](https://github.com/Leonxlnx/cinetic/releases), [MIT license](https://github.com/Leonxlnx/cinetic/blob/main/LICENSE).
- [Official Cinetic 2 launch film — direct MP4](https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-2-launch.mp4): one minute, 1920×1080, with sound, made by an agent using the skill itself, per author.
- [Comotion showcase](https://comotion.design/v/cinetic): 30-second launch film; accompanying prompt is a retrospective reconstruction, not the original prompt.
- [Ordalin demos and independent test](https://ordalin.com/skills/cinetic): New in cinetic 1.1 (30 s), Kiln launch teaser (25 s), Ledgerly feature loop (10 s), Quire vertical 9:16 social (12 s), Halden logo sting (6 s). These five author demos were made with versions 1.0/1.1, not 2.0. Independent tests dated 2026-11-11 report Fable 5.2: 15.13 s, 18 min, $6.26, three failed forensic checks and 18 warnings; Opus 5.5: 13.97 s, 18 min, $3.60, four visual flags. Historical external results, not our cost or Codex benchmark. Older setup requirements do not override v2 documentation.
- [MotionHunt Remotion gallery](https://motion-hunt.com/tools/remotion): general Remotion inspiration, not all Cinetic.
- [Remotion licensing](https://www.remotion.dev/docs/license/pricing), [FAQ](https://www.remotion.dev/docs/license/faq), [terms](https://www.remotion.dev/docs/terms).
- Discovery: owner-supplied screenshot of Sergey Pimenov Facebook post, 2026-11-30; original post URL not supplied. Reported 1511 stars is historical screenshot information, not a current metric. Primary repository confirms 192 motion pieces.

What it provides:
- Coding-agent skill plus Remotion 4 starter kit: 192 reusable motion pieces, 15 graphic worlds, typography, camera/3D, UI and pointer animation, transitions, imagery, logos/icons, sound cues; story-first direction rather than assembling generic slides.
- Workflow: scaffold with new-film.mjs → BRIEF.md → story/concept/devices/BEATS.md → one frame timeline T and sections → visual checks → motion/polish passes → licensed music/SFX → final MP4, contact sheet and CREDITS.md.
- QA: TypeScript check, 36-frame sheet, full-size stills, strips and every-frame join inspection, motion/check scripts; 20-point rubric with threshold 17, at least two motion passes and two polish passes. Automated checks do not guarantee artistic quality or absence of errors.
- Official Skills CLI: `npx skills add Leonxlnx/cinetic`; pinned Codex route `npx skills add Leonxlnx/cinetic#v2.0.0 -a codex`. Verify installation and actual version before execution. Node 22+, FFmpeg 6+ with ffprobe, Chromium (Remotion downloads headless shell); network for dependencies and fetching audio/logos, local rendering possible offline afterward. Half-size previews; one render at a time; `CINETIC_GL=swangle` if GPU unstable. No Python required by current v2 README.
- Cinetic MIT; Remotion separate license (free for qualifying individuals/teams up to 3 people, including commercial use, subject to terms). Music/SFX/marks require separate rights checks and attribution; Mixkit and CC BY 4.0 music are documented sources. No claim of zero agent/compute cost.

PEOS role and proposed pilot:
- ChatGPT brief/directorial task → Codex + Cinetic → Remotion exact-frame motion render → FFmpeg finishing/technical QA → MP4 + editable source + BRIEF/BEATS/CREDITS + contact sheet to canonical Drive destination. REA-Video remains reference-analysis candidate; FFmpeg remains media processing; Cinetic is motion-film authoring, not replacement for selecting real wedding footage.
- Strong fit: product launches, Chrome extension demos, website/app UI walkthroughs, teasers, animated educational Shorts, typography, logo intros/outros. For Olga Polo wedding Reels, use selectively for title/logo/graphics; do not impose continuous-motion or rapid-beat rules on real cinematic footage.
- First pilot: 15–30 s advertisement for an existing app/extension using real UI and brand; optional 9:16 adaptation after landscape acceptance. Use existing execution route; no new framework. Verify exact agreed duration/FPS/resolution, no clipped UI/text, smooth joins, synced music/effects, playback, rights/credits, editable source, elapsed time and agent/render costs, Drive readback. Compare with author examples; only promote after real acceptance. No installation, render, or capability status promotion authorized/performed during reference capture.

### anything2explainer

Repository:

`https://github.com/Vincentwei1021/anything2explainer`

Status: external candidate donor.

Strong donor patterns:

- topic/article -> research -> narration -> exact frame timeline -> storyboard -> Remotion scenes -> QC -> render;
- exact global frame ranges for narration and shots;
- semantic beat anchors inside shots;
- frame-driven keyframes/interpolation;
- still/preview checks before full production;
- motion-density QC.

License boundary: PolyForm Noncommercial; commercial use of the toolkit requires authorization from the author. Treat it as architecture/methodology donor unless license clearance exists.

### video-talkcraft

Repository:

`https://github.com/Vincentwei1021/video-talkcraft`

Status: external candidate donor; strongest current donor for reusable frame-production engine patterns.

Strong donor patterns:

- word-level narration alignment;
- explicit absolute / shot-local / Sequence-local time handling;
- reusable motion-card vocabulary;
- per-shot segment render cache;
- changed-shot ± neighbour re-render;
- master-audio-separate assembly;
- frame-count assertions;
- still/burst/contact-sheet review;
- editable workbench over structured project data.

License boundary: PolyForm Noncommercial; commercial use of the toolkit requires authorization from the author. Treat it as architecture/methodology donor unless license clearance exists.

Comparison and PEOS adoption decision:

`DONOR_REVIEW_2026-09-11.md`

## Transcription / Captions

### Whisper Transcribe AI — connected ChatGPT integration

Use as an Existing-Solution-First connected path when:

- a YouTube URL needs to be turned into transcript text for research or analysis;
- direct YouTube transcript access is unavailable, blocked, or throttled;
- an uploaded audio/video file needs convenient external transcription;
- timestamped transcript/subtitle data is useful inside the ChatGPT workflow.

Verified on 2026-09-05:

- connected provider accepted a YouTube URL directly;
- job processing and completed-result retrieval worked;
- returned transcript text, paragraph timestamps, subtitle entries, language field, and media duration.

Validation boundary:

- first test reported a 558-second video but returned transcript coverage only to about 60 seconds;
- always compare transcript coverage against media duration before treating the transcript as complete;
- do not summarize a partial transcript as if it represented the entire source.

Canonical integration note:

`docs/integrations/whisper-transcribe-ai/README.md`

### Whisper / Faster-Whisper

Use for:

- transcription;
- subtitles;
- language detection;
- timestamped text;
- local/private processing;
- full-control or batch workflows where a connected SaaS path is insufficient.

### Platform Captions

Use when platform-native captions are sufficient and review is manual.

## AI Voice

Evaluate:

- ElevenLabs;
- OpenAI TTS;
- cloud-provider TTS;
- local TTS when privacy or cost matters.

## AI Video / Visual Generation

Evaluate when appropriate:

- text-to-video tools;
- image-to-video tools;
- AI avatar tools;
- image generation tools;
- stock footage libraries.

## Workflow / Automation

Evaluate:

- Python scripts;
- Node.js scripts;
- n8n;
- Make;
- GitHub Actions for controlled batch jobs;
- local desktop queue tools;
- cloud render workers.

## Donor Evaluation Checklist

Before accepting a donor repo or automation:

- last meaningful update is recent;
- supported formats are clear;
- local setup is documented;
- licenses are compatible;
- source-rights assumptions are explicit;
- API secrets are not embedded;
- output quality can be reviewed;
- batch failure handling exists;
- platform-specific assumptions are documented.

## Final Rule

Do not build a custom video tool until yt-dlp, ffmpeg, connected transcription providers, local transcription tooling, template rendering, frame-addressable rendering patterns, and automation platforms have been considered.


### Prompt Motion — reference catalogue (2026-12-05)

Status: reference only / documentation verified, not an executable provider. [Prompt Motion](https://prompt-motion.com/) and [About](https://prompt-motion.com/about) report 244 examples as of November 2026. Access to prompts is free; creators retain ownership of videos and prompts. Review per-item rights; no blanket license or catalogue mirroring.

- [Shape morphing](https://prompt-motion.com/twoclipping-5cba86): deterministic time function, spring interpolation, beat-aligned states, browser frame capture and subframe motion blur; useful reference for exact-loop QA.
- [HTML demo skill](https://prompt-motion.com/mengto-a7f4679): upstream [MengTo/Skills](https://github.com/MengTo/Skills), React single-clock seekable demo; source/license review before execution.
- [Showreel](https://prompt-motion.com/templates/showreel), [photo/UI morph](https://prompt-motion.com/twoclipping-221cab), [3D scroll](https://prompt-motion.com/twoclipping-d89be5): reference patterns, not accepted implementations.

Reuse [F35 effect catalog](https://github.com/oleg3479881328-code/F35/blob/experiment/motion-design-donors-20261201/docs/motion-donors/effect-catalog.json) and [Issue #2 checkpoint](https://github.com/oleg3479881328-code/F35/issues/2#issuecomment-7447134856): 142 technically rendered implementations grouped into 94 exact slugs, not unique proven effects. Compare behavior, not names; add missing parameterized effects only after donor search, actual render, deterministic frame/temporal QA, rights and Drive persistence. Keep existing frame-addressable standard and renderer candidates. No parallel catalog/renderer, paid credits or promotion on prompt quality alone.

### C++ 3D Styles — native procedural animation (2026-12-12)

Status: bounded technical PASS / provider candidate, not production-approved. [Pinned upstream](https://github.com/petergpt/cpp-3d-styles/tree/eaf95cbd064ae80239eb92606503886857b27d9c), [F35 execution and QA checkpoint](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7660297943). Reuse the original Code to Video C++ skill and its style index, recipes, source extraction and native printer. No parallel renderer, catalogue or orchestrator.

- Original CLI `python3 styles.py find "rain soaked neon reflections"`, `show 503`, `code 503`, `extract 503 <new-directory>`; then `bash run.sh --preview 76` and `bash run.sh --width 512 --output <new-file.mp4>`. Bash/Python/clang++ C++20/FFmpeg with libx264 and ffprobe; no API credits for native rendering. Existing hosted F35 pilot [workflow](https://github.com/oleg3479881328-code/F35/blob/36fc877cc6bb24ee8efbaf6182a983e2aa225bfd/.github/workflows/cpp-3d-styles-pilot.yml) and isolated Linux local runtime proven only within this scope.
- #503 original and bounded material/route text revision both rendered silent 6s/144 frames/24fps/512x288, independent full decode and source integrity verified. Original [MP4](https://drive.google.com/file/d/1W7FbbceDHC2RE6OCCPmdfxX-2tv0GpZo/view) / [source+QA](https://drive.google.com/file/d/1119Uc7flpVmqH_PuLHqR8anIrKk-tV1e/view); revised [MP4](https://drive.google.com/file/d/1cvKxyU6fPrnTqzv59q2I4ERn66GgMB83/view) / [source+patch+QA](https://drive.google.com/file/d/1YC9pBmRmSWug9iq-h7vZLnj8E2i60Z6l/view). All Drive hashes/sizes/parents verified.
- Follow-on [Night Courier technical acceptance](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7660515464): new subject/trajectory/lights, 3 of 13 donor files changed; native 1920x1080/24fps/72-frame/3s scene, exact decoded hashes across three cached ranges, then existing FFmpeg concat with end title to 108 frames/4.5s (original 72 decoded frames exact, extracted montage replay SHA256 exact). [Final](https://drive.google.com/file/d/1DfuYsuP3GlnVSjv4IHXluVI-O6qo6YJH/view), [native scene](https://drive.google.com/file/d/1Lkx_fVkh2Ci2PuOgmk9NGhHNjQQ5rFof/view), [source/patch/replay/QA](https://drive.google.com/file/d/1nUtYlDxjBLRjvoZyRgoOnWUI-bLugAt1/view). FHD uses 1x spatial sampling, not original 2x; fixed rain projection/depth to actual scale after first failed FHD run. All three Drive hashes and parents verified. Next multi-shot story, authorized sound, 9:16 adaptation and independent moving review. No MakeMyClip execution in this pass, Windows/GPU, full artistic or production acceptance, 630-style execution, or promotion. Check pinned source/asset licenses before commercial reuse.

- [Night Courier 21s native HD master checkpoint](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7661580721) supersedes earlier mixed-resolution animatic and 3s pilot as current technical film: four new cameras rendered 384/384 unique native 1920x1080 frames, exact cached concat, 48 crossing and 72 title frames protected, AAC and PCM unchanged. 504 frames/21s, stereo48kHz, full decode and extracted assembly replay SHA256 exact. [Master](https://drive.google.com/file/d/1z3nYNZbXyNz6O8W65nOtgemPLl44bKa0/view) / [source+cache+audio+QA](https://drive.google.com/file/d/1KKMWAupU4pANnJjjquACbk-f2iOxiMpf/view); both Drive hashes verified. Existing donor renderer and FFmpeg route, not new engine. Next independent motion/audio artistic review of exact master, targeted revisions or vertical adaptation; do not repeat native FHD render absent regression. No production promotion.

### Video style extraction and reconstruction — research candidates (2026-12-14)

[MotionClone](https://github.com/blixvip/MotionClone) (MIT) is a potential native HyperFrames donor for reference-video to editable HTML/assets/timing reconstruction, synchronized comparison and MP4 export. Approximate, not recovery of original editable timeline. Upstream generation requires authorized Codex/ChatGPT session and account limits apply; no API key does not imply unlimited generation. Official Windows prerequisites include Git, Python3.11+, Node22+, FFmpeg/ffprobe, Chrome, Codex; no local installation or authenticated generation tested here.

[Claude Copy Style](https://github.com/jasonc00person/claude-copy-style/blob/main/.claude/skills/copy-video-style/SKILL.md) provides a style card and one original example. Native kit commands check/init/reference/cuts/sheet/colors/frames; pinned HyperFrames0.9.40. Free sample limits one reference minute and one example <=20s, excludes own-footage editing and automatic reusable presets. Do not bypass restrictions; check license and source before executing. Existing HyperFrames0.10.15 technical PASS does not prove this kit. No separate renderer or new pipeline.

[F35 issue #21 checkpoint](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7715706433) records actual local Node/FFmpeg availability, unavailable local Codex executable and DNS failures for package/source acquisition, no new render. Next review pinned provider source and permissions, native isolated kit test using own authorized short reference, then supported authenticated MotionClone generation if available, compare decoded frames/timing, edit text/color and rerender. Keep existing frame-addressable workflow and Drive evidence. No new runtime acceptance/production promotion.

#### 2026-12-14 — Copy Style native analysis: bounded technical PASS

Supersedes source-only status for native analysis, not MotionClone generation. [F35 #21 terminal checkpoint](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7715914753). MIT upstream pinned 82e9a04f3587c58cd98077c6ee17f72f25b3ecc5; native style.mjs blob 2b42a093562734bc1870310e94e09eab9420dddd. First hosted attempt [49407673707](https://github.com/oleg3479881328-code/F35/actions/runs/49407673707) failed before kit execution (FFmpeg missing); reused prior MakeMyClip Ubuntu prerequisite, not new pipeline. [Corrected workflow](https://github.com/oleg3479881328-code/F35/blob/30923ba80552c3bd432d525685c18d91b410b4a2/.github/workflows/video-style-analysis-pilot.yml), [run 49407772442](https://github.com/oleg3479881328-code/F35/actions/runs/49407772442) SUCCESS: official kit check with HyperFrames0.9.40/native headless browser, Node22.23.5/FFmpeg6.1.1. Synthetic original 6s/640x360/24fps/144 frames, 2 cuts exactly at 2/4s, 3 equal shots, 7 main colors+1 accent, 2 contact sheets at 6fps/36 indexed frames, 3 exact stills. Source unchanged; independent ffprobe + full decode of source/study PASS. [Drive archive](https://drive.google.com/file/d/1gyup8Lm3Y1pYrH-8tCIPWhXeC5ck9RUK/view) 59679 bytes SHA256 90b186321b30694e9d9d91c7123f818f6a8d5d736289769ee03b227db00bae35; CRC and 18/18 internal hashes, Drive parent/size/hash verified. Correct canonical video folder [Issue 21](https://drive.google.com/drive/folders/17wSRi64nKyjeI5zjwxCdrQSp0zpL_iG9); prior link with 0Lp is wrong. Optional yt-dlp absent; no URL acquisition, no original style example render, no arbitrary-reference accuracy, no MotionClone authenticated generation. Next reuse study to produce one original example via official kit and visual QA; evaluate a real authorized reference with independent ground truth and supported Codex route separately. No paid API, renderer duplication or production promotion.

#### 2026-12-14 — Resumed: original style-inspired native render and single-text revision, bounded PASS

[F35 issue #21 checkpoint](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7716487763), [workflow](https://github.com/oleg3479881328-code/F35/blob/0e95f80167beb3e6d1d9c2c71752c536e9312b0b/.github/workflows/video-style-application-pilot.yml), [run 49411901762](https://github.com/oleg3479881328-code/F35/actions/runs/49411901762) SUCCESS after first run failed due to artifact subfolder; official merge-multiple:true fixes it. Reused accepted study without reanalysis; original Copy Style/HyperFrames0.9.40 example/snap/render, palette and three 2-second beats retained; manually authored new typography/words, no original footage. Two 6s/1920x1080/24fps/144-frame H264 silent renders independently decoded, V1 FORM→V2 DESIGN only HTML change; revised contact sheet visually inspected. Decoded identical frames per shot 20/48,0/48,48/48; local YUV MAE 0.0000124582/0.5880419/0, max sample deltas 2/159/0. Full re-encode does not guarantee protected frames; use existing shot cache/FFmpeg assembly for exact preservation. [Drive archive](https://drive.google.com/file/d/18x93z0aJjbw3tATanwPTcV031VTx7TLe/view), 218446 bytes SHA256 42eae46d7b744043a747df07fd45f7a81dc0a94e48da8568240b8b41fa6cfd60, CRC/Drive hash/parent verified, 24/26 manifest files present and matching; upload default omitted two hidden .hyperframes metadata files (history-id/video-state.json), no complete editor history backup. Both MP4s, editable HTML/local GSAP and evidence present. Next verify clean restore and manifest/hidden metadata policy, complex authorized reference, supported authenticated MotionClone Codex path (not available directly in current session). No MotionClone reconstruction claim, production promotion or artistic-generalization claim.


## Universal media technical runbook — F35 (2026-12-15)

For permitted source acquisition, provider routing, Drive delivery/recovery, probe, native audio extraction, speech/music analysis, frame-addressable reference study, EDL, rendering, titles and QA, use [F35 Universal Media Operations Runbook](https://github.com/oleg3479881328-code/F35/blob/main/docs/UNIVERSAL_MEDIA_OPERATIONS_RUNBOOK.md). Readable [Drive mirror v1.0](https://docs.google.com/document/d/1JJ6dkCtO8VMIxAZd7rBaCX4kwMIp3sapg1Pa-K6NpcY/edit). Technical appendix to the existing AI VIDEO EDITING universal workflow; accepted scope and candidate boundaries remain unchanged. Reuse pinned executables and actual evidence; no universal site access or production promotion claimed.

### HappyWan — multimodal long-form generative video (2026-12-16)

Status: **external commercial provider / documentation reviewed / reference and candidate only; no paid call, install, hardware benchmark, integration or production acceptance.** Discovery: owner-supplied verified Alibaba Cloud Facebook announcement. Preserve this as one reusable tool record; not a new project.

- Primary sources: [model information](https://www.alibabacloud.com/help/en/model-studio/happywan), [official guide](https://www.alibabacloud.com/help/en/model-studio/happywan-guide), [pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing), [official demonstration](https://www.youtube.com/watch?v=-WJvhER4bxs), [launch article](https://www.alibabacloud.com/blog/from-brief-to-final-cut-happywan-is-now-available_603885). Launch reported December 8, 2026 (China date). Pricing rechecked 2026-12-16; revalidate before any purchase.
- Standard API model `happywan`: 2–45 s, 480p/720p/1080p, default 24 fps; text-to-video, first/last-frame image-to-video, reference-to-video, extension and editing. Vendor advertises consistent characters/settings across shots, clay render/shot-grid guidance, localized segment/element edits, realistic performance, synchronized dialogue, music and sound, multilingual speech and on-screen text. Up to 70 reference assets (50 images, 10 videos, 10 audio); actual input constraints depend on mode. These are provider claims/documented interfaces, not our quality or protected-frame guarantees.
- Global standard rates USD per second (input video and output video each): 480p 0.041256, 720p 0.082513, 1080p 0.165025; Singapore 0.05/0.10/0.20. Virginia supports Global model. Fee = input video seconds × input rate + output seconds × output rate. No free API quota; failed tasks not charged; audio enabled/disabled same price. For output-only 45 s: $1.86/$3.71/$7.43; 15 s: $0.62/$1.24/$2.48; 30 s: $1.24/$2.48/$4.95. 100 successful 45 s outputs: $185.65/$371.31/$742.61 before input/retakes. For standard tier with unchanged resolution and input length multiply per-run cost by successful attempts. Do not reuse this equal-rate formula for Prime.
- Additional documented variant `happywan-prime`: Global input/output $0.03816/$0.0636 at 480p, $0.076319/$0.127199 at 720p, $0.152639/$0.254399 at 1080p; 4K and 4K HDR price tiers exist. US-specific `happywan-prime-us` and Singapore rates differ; verify deployment, supported modes, actual limits and pricing before use. Rate/concurrency limits must be checked in console for intended region. No authorized account/API invocation demonstrated.
- No official downloadable HappyWan weights identified in initial research. Do not conflate this product with open Wan models. Local-first candidate donors: [Wan 2.2](https://github.com/Wan-Video/Wan2.2) (open model family), [Wan2GP](https://github.com/deepbeepmeep/Wan2GP) (memory-optimized runner), [ComfyUI](https://github.com/Comfy-Org/ComfyUI) (native workflow graphs). Verify exact model weights/license, GPU VRAM, RAM/offload, Windows/CUDA compatibility, disk, runtime and actual output quality. Owner's RTX 5060 laptop feasibility and equivalent HappyWan feature coverage are untested. Recover F35 issue #16 existing ComfyUI inventory/runner evidence first; no rediscovery of accepted steps or installation in this capture.
- Proposed architecture (not accepted implementation): ChatGPT script/storyboard → existing Blender/C++ geometry/cameras and reference images → ComfyUI/Wan local-first generative shots (optional HappyWan only with explicit budget/rights approval) → existing Remotion/HyperFrames/FFmpeg timeline, captions, audio and final QA. Keep deterministic timeline, conditioning/model/seed/settings provenance, approved keyframes and shot-level revision boundaries in [GENERATIVE_FRAME_PRODUCTION.md](GENERATIVE_FRAME_PRODUCTION.md) and [FRAME_ADDRESSABLE_PRODUCTION.md](FRAME_ADDRESSABLE_PRODUCTION.md). Do not replace native procedural rendering or create a parallel orchestration engine.
- Proposed next bounded test when owner requests execution: recover existing GPU/ComfyUI evidence, choose supported local weights/workflow, use original/authorized assets for a short 2–5 s shot and then multi-shot consistency. Verify actual identity/geometry, temporal stability, first/last anchors, selective repair vs unaffected frames, speech/audio sync where supported, duration/resolution/FPS/full decode, memory/elapsed time and rights. Preserve editable recipes, source/QA and MP4 on canonical Drive; compare measured cost/quality before expanding toward 20–45 s films. No promise of feature parity, zero compute cost or cloud access. No paid inference without separate approval.
- Project link: [F35 integrated video pilot #21](https://github.com/oleg3479881328-code/F35/issues/21). Reference capture only; prior accepted video execution and current next gates unchanged.
