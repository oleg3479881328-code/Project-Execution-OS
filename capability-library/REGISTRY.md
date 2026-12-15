# Capability Block Registry

## Purpose

This registry is the source of truth for reusable executable capabilities recognized by `Project Execution OS`.

For executable reuse also consult [F35 current engineering state](https://github.com/oleg3479881328-code/F35/blob/main/PROJECT_STATE.md) and its [migration inventory](https://github.com/oleg3479881328-code/F35/blob/main/docs/migration/INVENTORY.md) by operation. F35 holds reviewed source copies and staged capabilities; this registry remains authoritative for lifecycle status and existing canonical implementation locations until explicit accepted cutover. Do not interpret a copied candidate as a production tool. Domain routes (for example [native Wix transfer](../projects/website-creation/adapters/wix/NATIVE_GEOMETRY_TRANSFER_STANDARD.md)) select the applicable current technical owner and scope. For native Wix full-bleed geometry, entrance/scroll animation and control paint/transform repairs, use the bounded operations indexed in the [F12 native operations registry](https://github.com/oleg3479881328-code/F12/blob/main/docs/WIX_STUDIO_TWO_NATIVE_OPERATIONS.json) via that domain route; these are not F35 production capabilities.

A row records architectural intent and implementation status. It must not imply that code exists when status is only `idea`.

**Real-donor reuse (2026-12-03):** for native media galleries, video backgrounds, and responsive Showit entrances, follow the existing [Wix domain route](../projects/website-creation/adapters/wix/NATIVE_GEOMETRY_TRANSFER_STANDARD.md), [F12 operations](https://github.com/oleg3479881328-code/F12/blob/main/docs/WIX_STUDIO_TWO_NATIVE_OPERATIONS.json), and [checksummed archive](https://github.com/oleg3479881328-code/F12/blob/0166249c8c98e85a75c3528b96b12622ab3706d3/evidence/2026-12-03-vesper-target23-archive-index.json). F35's existing development workflow has reusable responsive transition metadata, pure Builder.Video data and measured native tiled gallery candidate operations ([18/18 affected tests](https://github.com/oleg3479881328-code/F35/blob/development/universal-native-transfer-v1/workflows/wix-native-transfer/evidence/2026-12-03-vesper-real-donor-reuse-report.json)). Historical real-donor bounded saves do not confer production authority or establish universal native transfer. Do not create a parallel scanner/writer, replay old target IDs, or promote these candidates before complete regression and real generic saved-model/render acceptance.

**F12 native Wix reuse (2026-12-09, rev86–88):** [F35 workflow v0.4.12-dev](https://github.com/oleg3479881328-code/F35/blob/f3dc3b4706aa0a850e3607b3ff1fa76bd56790ed/workflows/wix-native-transfer/manifest.json#L1) indexes 20 exact executable/evidence fixture copies, historical 55 saved typography corrections, native pinned Education Header, stock menu and five FastGallery load QA. Use existing operations first; retain F12 as technical owner pending parameterized replay and acceptance on another site. Never run historical fixture IDs against unrelated sites, invent custom menu/gallery widgets, or interpret saved bounded evidence as universal or production acceptance. No new runtime regression or production promotion in this preservation pass.

**Native navigation/gallery parameterization (2026-12-09):** [F35 v0.4.13-dev](https://github.com/oleg3479881328-code/F35/blob/2b22ed3e6b0310e25c1f6ef08ef1ad740bf7eab7/workflows/wix-native-transfer/manifest.json) extends existing workflow with explicit fresh bundle/ID/hash-bound native Header pin, stock Menu appearance/layout and existing FastGallery style candidates, plus parameterized saved Header and gallery QA. [Test evidence](https://github.com/oleg3479881328-code/F35/blob/9cbe72d905b8cc410ccbdb00ef403297f278f57d/workflows/wix-native-transfer/evidence/2026-12-09-parameterized-native-navigation-gallery-regression.json): 12/12 units, 29/29 actual export read-only candidate checks, 30/30 saved Vesper browser checks. Candidate only; no new site save, universal donor acceptance, transparent contrast or gallery behavior parity. Use existing operation before adapting. No production authority.

**Cloud Wix save reuse (2026-12-11):** [WIX-ORIGAMI-CLOUD-SAVE-001](../knowledge-library/verified-technical-solutions/wix-studio-two-origami-guarded-save.md) is the reviewed bounded save/recovery method. Native text save rev60 passed actual guarded import and independent readback plus owner visual confirmation; fixture script pinned in F12. Do not create a parallel importer, replay fixture IDs or infer universal production readiness. Parameterized executable integration remains pending.

## Status Definitions

- `idea` — need and contract direction recorded; implementation not yet created.
- `candidate` — implementation exists and minimum tests pass.
- `validated` — integrated successfully into at least one real application workflow.
- `production` — operational evidence, regression protection, and maintenance ownership exist.
- `deprecated` — replacement exists or new use is discouraged.
- `retired` — no longer supported.

## Registry

| Block ID | Status | Version | Implementation location | Initial providers | Inputs | Outputs | Validation targets | Known limitations |
|---|---|---:|---|---|---|---|---|---|
| `ui.layout_editor` | idea | — | not created; [shared Drive contract](https://docs.google.com/document/d/18BFODWd5d93-yECF8p_quUmnO7HHhC3k9FJPxB78PdY/edit) | SortableJS (sidepanel MVP); GridStack conditional | app-specific component registry and versioned UI profile JSON | validated per-app UI layout JSON, editor UI, import/export | Dramaturg first pilot, second independent Chrome extension required for universal validation | concept only; package, working Drive sync, and production integration do not yet exist |
| `media.download` | candidate | v0.12 parameterized Reel bounded live acceptance 2026-12-14; v0.11 and exact approved source baseline retained | [F35 v0.11 workflow](https://github.com/oleg3479881328-code/F35/blob/4c0980fed8bdfbc9cebb4618286e86fd075c59a9/.github/workflows/url-analysis-cross-platform.yml); [prior checkpoint](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7535580022); [exact verified Reel acquisition code](https://github.com/oleg3479881328-code/F35/blob/82158858e627c916f4c31eda0789b8681c1512cc/.github/workflows/captae-release-pilot.yml); [v0.12 executor and invocation contract](https://github.com/oleg3479881328-code/F35/blob/9c5ae3f0236ce2204c2c2f4bb141bb8f367cc4b0/capabilities/media-download/README.md); [exact-source acceptance](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7716892625) | pinned yt-dlp 2026.11.23, FFmpeg/ffprobe, native HTTP/DASH, existing GitHub-hosted artifact to Google Drive route | two fixed authorized audio-test sources, prior bounded social video fixtures, exact owner-confirmed permitted Instagram Reel Dewy_sYBKFT; YouTube Music identity validate only | original media artifact with verified Drive delivery | direct OGG download, byte/decode PASS, unchanged marker skip PASS; prior DASH 572.501s zero video PASS; [actual Reel run 49415286236](https://github.com/oleg3479881328-code/F35/actions/runs/49415286236) PASS: 1296x918 VP9, AAC stereo, 1091 frames, 3825223 bytes, full decode, exact Drive SHA256/size/parent verified ([MP4](https://drive.google.com/file/d/1HozzVUHy_pKfugUlG1eH5dV_mxTDPvlO/view), [QA archive](https://drive.google.com/file/d/1SPNWRICeD9lVxrvk5GFilVwkKxIuZMMx/view)) | **Reuse this proven exact-link hosted route first**, with fresh input identity, rights/platform permission, duplicate preflight, best video+audio, source geometry and full decode plus Drive readback. No browser/extension, personal computer, paid API or credentials needed on verified source. Do not replay delivered fixture or repeat exhausted discovery. v0.12 existing owner-guarded PR7 mode reel-download; parameterized author/source/geometry/folder and executable preparation from complete fresh Drive listing (existing IDs skipped, permission required), atomic create-only artifact. [Hosted regression PASS](https://github.com/oleg3479881328-code/F35/actions/runs/49417673467): 25 new intake checks, prior regression counters and 5 fingerprint cases; [local code + regression archive](https://drive.google.com/file/d/1p9ginYau3x21tn4OOc0BhKj5lVcz3p6_/view): 6 preparation groups and 10 executor cases PASS with local fixture stub and real FFmpeg, reproduced overwrite defect fixed. [Distinct source DfSlUSUPBPu live v0.12 PASS](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7717630737), unchanged executor + saved planner, original 1296x918 VP9/AAC stereo, 62.159002s, 5800764 bytes, full decode twice, exact Drive parent/size/SHA verified ([MP4](https://drive.google.com/file/d/1kdP340HiaJeiwy36XTGKAhg8pzSoPn7t/view), [QA](https://drive.google.com/file/d/1uBlFGNXevzl4WG6BqjwEfwgKmUq535x3/view)); actual post-delivery duplicate planner returned ALREADY_PRESENT_VERIFY without dispatch. Use v0.12 for fresh permitted exact-link acquisition with coordinator-managed Drive delivery. Native batch fixture acceptance: [tested config](https://github.com/oleg3479881328-code/F35/blob/9776548d10a7e073a589308ba9c366856b2f370c/capabilities/media-download/native-batch.conf), [run 49422627804](https://github.com/oleg3479881328-code/F35/actions/runs/49422627804) 3/3 batches, 3/3 decoded synthetic originals, duplicate/archive replay preserved bytes/mtime, incremental added one; [QA](https://drive.google.com/file/d/18k9rQVEMJuQkn5pMl2cOJ3QZ-m-eBX7w/view); actual existing Drive planner skip 3/3. Use native batch-file/archive rather than inventing downloader, keep per-source approval and QA/Drive readback (staging archive not delivery ledger). Independent collector direction: keep self-owned F35, no mandatory Meta API or paid provider; [FreshRSS public profile MIT parser donor](https://github.com/shcheglovnd/FreshRSS-xExtension-InstagramProfiles/tree/18d99165909122247a619fdbf715665e78bcfa0b), [hosted offline 129/129 PASS](https://github.com/oleg3479881328-code/F35/actions/runs/49423657083), [exact source/QA ZIP](https://drive.google.com/file/d/1FS1j2vuTIawNeK_XoHxSs0WP9a-586Lp/view), PHP8.3.6 and native preview on permitted saved embed. [Independent profile-discovery v0.1 executable](https://github.com/oleg3479881328-code/F35/blob/e65633aac36ae65c1b1eb278facee8b36e72c11b/capabilities/media-download/bin/discover_profile.py) with unchanged parser/planner; [live run 49425344440](https://github.com/oleg3479881328-code/F35/actions/runs/49425344440) PASS 7/7 tests, public summ_shine preview six videos of reported 357, 2 existing Drive matches and 4 new links; [four exact metadata validations PASS](https://github.com/oleg3479881328-code/F35/actions/runs/49425497776); [source+QA](https://drive.google.com/file/d/1fHDh2mAj1Bdf92e0xuozWMCPb_W7egRW/view) and [formats](https://drive.google.com/file/d/10bGksVuQ79fSpl2neI65cRAOtTHBjac2/view). Recent-window only, not full history; no automatic approvals, private endpoints, redirects or media download. Optional official profile discovery candidate: Meta Business Discovery cursor pages from authorized professional account, existing MIT instagram-mcp-ai 0.8.0 reader fb-login tool, documented in contract; no authorized token or live profile query verified, respect omitted media_url/disabled downloads. [Offline publication catalog v0.1](https://github.com/oleg3479881328-code/F35/blob/d9f455c8fb9f92f964917a583a0feafbbafc2502/capabilities/media-download/bin/import_catalog.py) consumes existing Instagram preview and TikTok Research Sorter 0.6.2 JSON exports, dedup platform/ID and observation hash, preserve ambiguous metrics/updates, account sample median; 7/7 local tests and CLI PASS on 6 real prior IG + 3 synthetic TT, replay9 unique; [source+QA](https://drive.google.com/file/d/16sT_Kw5BN4bNK2NzrWQcSJ_ZJll4iV1P/view), no real TikTok export/live collection or persistent DB acceptance. [Live latest-five serial delivery PASS](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7718755319), unchanged executor four new Drive MP4 and one existing, all five verified. [Executable latest-N planner](https://github.com/oleg3479881328-code/F35/blob/c73bcf78099c094cddde5dbb4ee6a8d170c10e08/capabilities/media-download/bin/plan_latest.py) reuses prepare_request, selects N by timestamp within visible window and explicit exact approvals, 8/8 tests before/after actual inventories (4 READY+1 existing then 5 existing/no dispatch), [runnable QA kit](https://drive.google.com/file/d/1nLGIt-1Ot_9VOgGYkgtyy6Hj-IlN56er/view). Coordinator-operated serial route accepted; one-command autonomous batch delivery, full historical profile discovery, unattended batch, concurrency-safe global deduplication and production promotion remain unaccepted; no arbitrary URL authorization or access-control bypass. Earlier audio limitations remain.  **v0.13 bounded batch candidate recovered 2026-12-15:** [current executable contract](https://github.com/oleg3479881328-code/F35/blob/9c3437bd07d058f3616ceff4b2f28a63659bda17/capabilities/media-download/README.md#v013-bounded-batch-composition--recovered-and-independently-audited-2026-12-15), [batch module](https://github.com/oleg3479881328-code/F35/blob/e8ba0c971a5c3693b8935cdf9c46f4a78b9cc4f0/capabilities/media-download/bin/batch_reels.py), max five approved READY items, existing executor unchanged. Archived 16/16 local regression (8 batch + 8 planner), four original MP4 offline replay, no-op existing-only; [local kit](https://drive.google.com/file/d/1ZJ4MDKb6Z-P4fTXI4ZR3jSsFlsRW0L_J/view) CRC/hash/source blobs independently verified. [Hosted run](https://github.com/oleg3479881328-code/F35/actions/runs/49434508787) 118 intake checks incl.16 batch + five fingerprint cases; [preserved hosted QA](https://drive.google.com/file/d/1aau-V11VcYs5uddgM9vkIVVuiFeMZIlW/view) exact hash/size/parent readback. No live batch acquisition or autonomous delivery acceptance; v0.12 remains accepted exact-link route. Next: fresh permitted batch + per-item Drive QA; no replay of historical approvals.  Cross-capability operational reference: [F35 Universal Media Operations Runbook](https://github.com/oleg3479881328-code/F35/blob/main/docs/UNIVERSAL_MEDIA_OPERATIONS_RUNBOOK.md) (acquisition, Drive, audio, analysis, edit, QA and recovery; documentation only, no new capability promotion). |
| `web.capture_structure` | candidate | 0.1.0 | `capabilities/web-capture-structure/` | Chrome CDP DOMSnapshot; DOM evaluate fallback | live Playwright-compatible page | compact `peos.web_structure.v1` JSON | real Dramaturg capture passed on thefamilylab.com; owner unchanged-page confirmation remains; second independent site next | current-viewport visual structure only by default; fallback cannot fully flatten cross-origin iframes/closed shadow roots |
| `media.probe` | candidate | 0.1.0 | `capabilities/media-probe/` | ffprobe | one local media artifact | original artifact enriched with normalized probe metadata | short-video workflow, QuizLight | automated Windows and Block Studio integration passed; owner target-machine confirmation still required |
| `media.extract_audio` | candidate | native stream-copy pilot 2026-12-08 | [F35 pinned script](https://github.com/oleg3479881328-code/F35/blob/8a214b90d9855f1e702e7f50e6e0aded03a6401e/capabilities/media-extract-audio/bin/extract_audio.py); [regression](https://github.com/oleg3479881328-code/F35/blob/e99c90014b2a8e2d6ff7c434a0c8c7562c6df696/capabilities/media-extract-audio/bin/test_extract_audio.py); [checkpoint](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7534756340) | FFmpeg/ffprobe 7.1.5 native copy | trusted local authorized media artifact, optional zero-based track | MKA native copy (AAC/Opus tested) or single AAC M4A | F35 30s animatic actual Drive-to-audio-to-Drive checksum PASS; 12/12 regression PASS | bounded script only, no package/manifest or production merge; Linux tested; codec/container generalization, normalized audio policy, untrusted input isolation and Windows pending; direct YouTube/Music acquisition not accepted |
| `media.transcribe` | candidate | offline attachment pilot b5907 | [F35 pinned candidate script](https://github.com/oleg3479881328-code/F35/blob/5edd7578e1f314d289c3e301a898e1ad8a8c662c/capabilities/media-transcribe/bin/transcribe-attachment.sh); [durable offline kit](https://drive.google.com/file/d/1-KaftR4oDbIO8MW0uIMyYSrO9GD3PpjK/view); [execution checkpoint](https://github.com/oleg3479881328-code/F35/issues/5#issuecomment-7492796551) | Whisper.cpp b5907 Linux x86_64 multilingual base-q5_1, existing Faster-Whisper URL pilot, optional cloud adapters | accessible local audio/video file plus language; URL intake remains existing PR #7 | raw TXT/SRT/JSON and coverage QA | 2026-12-07 real RU 209.37s attached audio processed to end, 32 timestamp segments, replay SRT byte-identical, overwrite guard PASS; independent fixtures and fresh-chat kit restore pending | bounded candidate, not production: transcript requires accuracy review, final 2.11s not speech-verified; Whisper Transcribe AI completed-but-truncated ~60s tests on 558s and 209s inputs must not be used as full-file evidence; no automatic installation or persistent runtime assumed |
| `media.clip` | idea | — | not created | ffmpeg | media artifact plus time ranges | one or more clip artifacts | Reels factory, QuizLight phrase clips | exact-cut versus stream-copy behavior needs fixtures |
| `media.generate_captions` | idea | — | not created | transcript formatter, ffmpeg/libass optional | transcript artifact | SRT/VTT/ASS caption artifacts | short-video workflow | styling contract not yet defined |
| `media.render_vertical` | idea | — | not created | ffmpeg | media, captions, layout parameters | vertical video artifact | Reels/Shorts/TikTok factory | layout presets not yet defined |
| `analytics.track` | idea | — | not created | Umami v3 default; PostHog optional escalation | pageview/event plus normalized project context | provider event/session record | Olga Polo web surfaces, then a second independent site | contract exists only in `projects/visitor-analytics-control-plane/ARCHITECTURE.md`; no executable adapter yet |
| `analytics.query` | idea | — | not created | Umami REST API default | project/date/session/event filters | normalized analytics result | private cross-project operator console | provider-normalization contract not yet implemented |

## Implementation Sequence

```text
1. media.probe          candidate 0.1.0
2. media.clip           next
3. media.extract_audio
4. media.transcribe
5. media.download
```

Analytics sequence is tracked separately under:

```text
projects/visitor-analytics-control-plane/
```

Current analytics order:

```text
central Umami deployment
-> analytics.track candidate
-> Olga pilot
-> analytics.track validated
-> analytics.query candidate
-> global private admin MVP
-> second-project validation
```

Reasoning:

- begin with deterministic local ffmpeg/ffprobe operations;
- establish artifact and result contracts before network and model-provider complexity;
- validate composition locally;
- add download permissions and transcription provider routing after the core media contract is stable.

## Candidate Evidence — media.probe 0.1.0

Implementation:

```text
capabilities/media-probe/
```

Manifest:

```text
capabilities/media-probe/manifest.yaml
```

Package entry points:

```text
project_execution_os.capabilities -> media_probe
peos-media-probe CLI
```

Local verification on 2026-07-15:

```text
Python 3.13.5
pytest 9.0.2
ffprobe 7.1.3
6 tests passed
manual CLI smoke test passed on generated WAV input
```

Application integration evidence:

```text
apps/block-studio/
real upload endpoint execution passed
real H.264/AAC MP4 smoke test passed
preview and temporary execution cleanup passed
GitHub Actions passed on Ubuntu and Windows with Python 3.13
```

Durable evidence:

```text
capabilities/media-probe/VALIDATION.md
apps/block-studio/VALIDATION.md
.github/workflows/media-probe-tests.yml
.github/workflows/block-studio-tests.yml
```

Promotion boundary:

`media.probe` remains `candidate`, not `validated`, until the owner runs Block Studio on the target Windows computer with a real user-owned media file and confirms the result.

## Candidate Evidence — web.capture_structure 0.1.0

Implementation:

```text
capabilities/web-capture-structure/
```

Provider strategy:

```text
preferred: Playwright newCDPSession(page) -> Chrome DOMSnapshot.captureSnapshot
fallback: page.evaluate() DOM walk
```

Local verification on 2026-10-05:

```text
Node.js 22.16.0
4 tests passed
0 failed
generated Dramaturg one-block adapter
```

Boundary:

`web.capture_structure` is deliberately separate from Universal Site Fingerprint. It captures runtime page structure/layout/style into one compact JSON and does not download assets, take screenshots, sample motion, crawl pages, or build a ZIP.

Promotion boundary:

Real Dramaturg execution evidence recorded on 2026-10-05 for `https://thefamilylab.com/`:

```text
provider: dom-evaluate-fallback
artifact: page-structure-thefamilylab.com-1791206140733.json
size: 159,192 bytes
nodes: 214
unique styles: 155
missing parent refs: 0
invalid style refs: 0
```

Artifact creation and representative structure checks pass. Remain `candidate` until the owner confirms the target page remained operational and visually unchanged after execution; then validate on a second independent site before any production-critical reconstruction dependency.

## Promotion Evidence

Before promoting any entry from `idea` to `candidate`, record:

- implementation path;
- package version;
- manifest;
- contract tests;
- smoke-test command and result;
- known limitations.

Before promoting from `candidate` to `validated`, record:

- application and workflow used;
- representative input;
- produced artifact evidence;
- integration problems discovered;
- contract changes required;
- version used.

## Final Rule

The registry reports reality, not aspiration.

Do not mark a block ready until executable code and verification evidence exist.

**Native capped viewport/stretch reuse (2026-12-12):** [F35 v0.4.14-dev](https://github.com/oleg3479881328-code/F35/blob/d689be289ac687a80d7e33ed7390233a3b91a0ba/workflows/wix-native-transfer/manifest.json) extends the existing viewport-relative layout helper with parameterized measured stretch and bottom docking, preserves scaling cap and mobile override. 8/8 affected units, 1/1 actual F12 rev164→166 byte-exact read-only replay; saved 13/13 geometry and 4/4 motion. [Exact replay fixture and protected manifest](https://github.com/oleg3479881328-code/F12/blob/96422c0c7efe942289f2dcfb91d466c600a5f556/evidence/2026-12-12-vesper-rev166-sliding-replay-fixture.json). Use this candidate operation before writing a new layout adapter. Do not uncap the existing native scaling canvas or treat vertical acceptance as horizontal docking/gesture parity. Full regression, second donor and production promotion pending.

## Visual feedback — research candidate (2026-12-13)

[AI Hands canonical evidence and exact reproducible CPU fixture](../projects/ai-hands/PROJECT_STATE.md#2026-12-13--visual-feedback-candidates-and-bounded-cpu-smoke). Prefer native API/DOM/CDP, then official Windows UI Automation for exposed desktop controls; Microsoft OmniParser for screenshot semantics, OpenEye for general vision, existing OpenCV for bounded known-template visual QA. OpenCV 4/4 synthetic tests PASS on ChatGPT CPU; OpenEye package resolution blocked in current index; no live Windows vision, CLI/REST/MCP inference, new remote host or F35 executable acceptance. Research pointer only, not active capability or authority expansion. Resume upstream package/weights/license and isolated native CLI/UIA acceptance; do not repeat the exact template smoke absent change.
