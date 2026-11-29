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

## Programmatic Explainer / Frame-Production Donors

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
