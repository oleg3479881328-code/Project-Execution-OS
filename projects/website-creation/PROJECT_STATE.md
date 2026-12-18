# Website Creator — PROJECT_STATE.md

## Status

- Project: `Website Creator`
- State: active
- Phase: **first shared engine runtime verified; reusable component/editor workflow validation next**
- Last updated: 2026-09-30



## 2026-12-18 — Korea AI for All isolated public landing acceptance

[Public production](https://korea-ai-for-all.vercel.app/) — Vercel Hobby, new project prj_hd2PFJYg5eIkktsJiXiKkwlNIsRq, final deployment dpl_Hv1nzr8pQBH58qLVsxXiawnGbPfr READY. [Isolated Site Instance branch and build/QA record](https://github.com/oleg3479881328-code/Project-Execution-OS/tree/site/korea-ai-for-all/projects/website-creation/instances/korea-ai-for-all). Reused existing shared component configurations and Site Model 0.1-draft, React static export, site-specific data sections. Public Playwright QA PASS 6/6, including desktop, mobile and tablet, no horizontal overflow, 500ms card hover, scroll reveal, local navigation, source links and no JS errors. Static public files byte-matched. Initial tablet overflow fixed in the same new project. No paid resources, no other site changes, no changes to shared engine, no editor/CMS/full-runtime acceptance claim. Provider research remains CANDIDATE; see [knowledge record](https://github.com/oleg3479881328-code/Project-Execution-OS/blob/main/knowledge-library/workflow-lessons/korea-ai-for-all-candidates.md).

## 2026-12-14 — Smart Business terminal private-event acceptance

[Terminal acceptance and security gate](https://github.com/oleg3479881328-code/F35/issues/23#issuecomment-7704906186). Existing engine isolated branch 452c455, run 49326406157 both jobs SUCCESS: 2/2 existing regression, private PostgreSQL seed/typecheck/build, 2/2 tenant lists/browser views and 15/15 negative access checks. [Browser evidence](https://drive.google.com/file/d/1vAsW1mIrjn51sgp6mMzPgCwabL3lh9ym/view), [audit evidence](https://drive.google.com/file/d/1qwWYOsg9LQb6Q51CJtN24lkd7EFYcaYR/view), independently verified. Production BLOCKED: 3 critical/6 high/14 moderate/1 low audit findings, Next >=16.4.1 and other fixes require targeted compatibility/advisory review. No live ingestion or complete portal/security/migration acceptance. Next remediate dependencies in isolated branch, rerun affected acceptance, then native MQTT event integration. Do not repeat earlier accepted media tests.

## 2026-12-14 — Smart Business private-event pilot

[F35 issue #23 latest checkpoint](https://github.com/oleg3479881328-code/F35/issues/23#issuecomment-7704831158). Isolated existing-engine regression [49325002738](https://github.com/oleg3479881328-code/Project-Execution-OS/actions/runs/49325002738) PASS Node22.23.5 / Payload3.96.0 install/check/build and Git-backed browser 2/2, [Drive evidence](https://drive.google.com/file/d/1Hbf9NIbfjTn2KoK0RR22D3ybctGK7IIT/view). No production database upgrade. Official tenant example [49325314639](https://github.com/oleg3479881328-code/F35/actions/runs/49325314639) PASS PostgreSQL16 + 4/4 foreign user reads/list denials; anonymous public pages 3, not private collection. [Drive archive](https://drive.google.com/file/d/1QHSNYAJ4gTeARu3Bf_XD8TkdRBCxUZ1j/view). New opt-in candidate on [development branch](https://github.com/oleg3479881328-code/Project-Execution-OS/tree/development/smart-business-payload-regression), exact commit 452c455e38fe03e736a53d5f3070cf6978e8de1b, native multi-tenant plugin, private vision-events, existing frontend layout /business. Recorded MQTT fixture one car track/three updates; B synthetic control. [Run 49326406157](https://github.com/oleg3479881328-code/Project-Execution-OS/actions/runs/49326406157) not yet accepted at checkpoint. Prior route-location error corrected; dependency audit evidence path corrected (initial Playwright cleared it). No merge or deployment. Resume terminal CI and exact blocker; do not repeat earlier accepted versions/media tests. No production tenant/security claim; no actual live ingestion or occupancy proof.

## 2026-12-13 — Smart Business research: dependency and tenant-isolation gate

[Third research review](https://github.com/oleg3479881328-code/Reference-Idea-Library/blob/6d04bdbf7902a1d4e36838d6a3388742bcf03382/reviewed/2026-12-13-small-business-edge-ai-platform.md). Current engine manifest blob 0f014791e41f4655c36881a6c10e1d22632e529b pins Payload 3.89.0; official multi-tenant plugin not declared. Upstream [September security update](https://github.com/payloadcms/payload/discussions/18210), [tenant advisories](https://github.com/payloadcms/payload/security/advisories/GHSA-p96c-xwx8-3cqj), [cross-tenant creation advisory](https://github.com/payloadcms/payload/security/advisories/GHSA-xhm9-gwgw-3q2q), and [newer advisories](https://github.com/payloadcms/payload/security/advisories) require dependency/deployment applicability review before any customer-data expansion. Existing live multi-site isolation remains unverified. Reuse [official multi-tenant example](https://github.com/payloadcms/payload/blob/main/examples/multi-tenant/README.md) only after approved patched-version migration and existing editor regressions in isolation; no separate auth engine by default. This is a research/security checkpoint, not evidence of a live exploit or installed plugin, no code or deployment changed. No production expansion or architecture approval.

## 2026-09-30 — Car Service Garage Git-backed production release evidence

- Git-backed CSG implementation is on `main`.
- Donor-derived Vercel fallback is merged and passed GitHub Actions run `36650032362`.
- Source commit: `6a11b649d8c3a8deab50d93c73cad9cacfb19656`.
- Vercel deployment: `dpl_TFQX9dJGs5kBJCcm1VBP7UfqLnf8`.
- Deployment state: `READY`; target: `production`.
- Production alias: `https://car-service-garage-ohio.vercel.app`.
- Deployment inventory: 4 total, consisting of 3 pre-existing deployments plus exactly 1 new CSG deployment.
- `/` = 200; `/health` = 200 with `persistence=github`, `database=not-required`, `media=github-repository`.
- `/assets/hero.webp` = 200 `image/webp`; public state readback = 200.
- Desktop 1440 and mobile 390 read-only QA: PASS for render, required service cards, hero image and horizontal-overflow check.
- `/editor` redirects to the CSG login gate = 200; authenticated editor round-trip remains unverified because the production password value is intentionally not recoverable into chat.
- Live acceptance is `PARTIAL`: the deployed state still exposes three 5-star testimonial cards, which violates the no-invented-reviews rule; the oil-service image is also visibly pixelated in the deployed artifact.
- No second deployment was created while recording this evidence.

## Architecture Decision

Website Creator is a **global self-contained website-production knowledge/control plane plus reusable execution capability system**.

Owner intent is explicit:

**Website Creator must be our own fast reusable system that any fresh chat/agent can enter and use without reconstructing the architecture, inventing a new stack, or silently introducing an arbitrary hosted platform.**

Canonical own-system standard:
`OWN_SYSTEM_EXECUTION_STANDARD.md`

Technical path remains `projects/website-creation/` for compatibility; visible project name is `Website Creator`.

## Canonical Core

- `PROJECT.md` — global purpose and boundaries.
- `PROJECT_STATE.md` — current state and priorities.
- `OWN_SYSTEM_EXECUTION_STANDARD.md` — own-system, speed, reuse and no-silent-platform rules.
- `ROUTER.md` — narrow task routing.
- `SOURCE_REGISTRY.md` — global standards/capability registry.
- `TOOL_DONOR_REGISTRY.md` — reusable implementation building blocks/platforms/donors.
- `SITE_MODEL_STANDARD.md` — platform-independent Site Model / Site Instance execution contract.
- `EDITOR_CREATION_STANDARD.md` — universal visual editor contract.
- `engine/` — running shared Website Creator implementation.
- `engine/README.md` — implementation/local-run entrypoint.
- `engine/STATUS.md` — latest verified engine evidence and next implementation slice.
- `reviews/SECOND_OPINION_DECISION_2026-09-13.md` — accepted/modified/rejected decisions from the independent review.
- `reviews/SPEED_SYSTEM_REVIEW_2026-09-14.md` — speed bottleneck / ready-solution review; evidence, not automatic architecture authority.
- `logs/latest.md` — latest architecture decision/change.

Drive root:
https://drive.google.com/drive/folders/15DIWML8HiLSJrNfP5r7IyZu_YkrD2GTU

## System Boundary

Target pattern:

`ONE REUSABLE WEBSITE CREATOR ENGINE → MANY SITE INSTANCES`

Website Creator owns reusable:

1. Site Model / Site Instance contract.
2. Component registry.
3. Theme/design-token model.
4. Visual editor contract and implementation binding.
5. Content/media model.
6. Renderer.
7. QA gates.
8. Release/deploy adapters.
9. Agent/fresh-chat entrypoint and routing.

Site Instances contain site-specific data/configuration/content/assets and deployment references, not new copies of generic infrastructure.

## First Engine — Verified 2026-09-14

A real shared engine now exists at `engine/`.

Current implementation binding:

- Next.js / React renderer;
- Payload CMS self-hosted backend;
- PostgreSQL;
- Puck visual editing through the MIT `@delmaredigital/payload-puck` integration;
- Playwright deterministic browser QA;
- Docker Compose local PostgreSQL;
- no Puck Cloud, Payload Cloud, Replit, Wix, Framer or other hosted-builder dependency.

Verified GitHub Actions runtime path:

`install → TypeScript check → seed Car Service Garage Site Instance into PostgreSQL/Payload → production build → start production server → HTTP root check → Playwright desktop/mobile render checks`.

All of those steps passed on Website Creator Engine workflow run `34869753523` for commit `87a7a3db5b16526f6832343df062f5d0de0e64de`.

Desktop/mobile screenshots were captured as workflow evidence. See `engine/STATUS.md`.

This validates the plumbing/runtime, not yet the final visual component system or full editor acceptance contract.

## No Silent Platform Rule

A new chat/executor must not silently introduce Replit, Wix, Framer, Webflow, a hosted CMS, a coding sandbox, a new deployment system or another external execution foundation merely because it is convenient.

External products may be:

- donors/benchmarks;
- optional replaceable adapters;
- explicitly accepted infrastructure;
- sources of mature open-source/self-hostable building blocks.

They are not allowed to redefine Website Creator architecture without an explicit architecture decision.

## Existing Solution First — Current Interpretation

"Own system" does not mean writing every primitive from scratch.

Use mature open-source/self-hostable/replaceable components when they:

- reduce total build time;
- preserve our Site Model/data ownership;
- fit behind our contracts;
- can be replaced without rebuilding all Site Instances.

Custom-build only the missing reusable layer.

## Site Model State

`SITE_MODEL_STANDARD.md` defines the platform-independent architecture boundary.

Status:
- direction accepted;
- first concrete `0.1-draft` TypeScript Site Instance shape now exists in `engine/src/site-model/types.ts`;
- Car Service Garage is represented as the first fixture/Site Instance in `engine/src/sites/car-service-garage.ts`;
- the draft model is successfully consumed by a real seed → Payload/Puck state → renderer → browser QA path;
- **v0.1 is not frozen yet**;
- next different Site Instances must determine what belongs in the universal core vs extensions;
- machine-readable JSON Schema/equivalent remains a later promotion after the shape survives more than one site.

## Universal Visual Editor State

The editor remains defined first by its client-neutral behavior/acceptance contract.

The first embedded implementation is now wired through Puck + Payload and compiles/runs inside the shared engine.

Still to prove through real editor interaction tests:

- save/reload persistence through the UI;
- explicit draft vs publish behavior from the editor;
- image replace/crop/move/zoom/size behavior;
- toolbar/inspector parity;
- editor/public-render parity after interactive changes;
- history/rollback path.

Do not build those separately in a client project. Extend the shared engine and test once.

## Car Service Garage Validation

Car Service Garage is the first validation case for the shared-engine architecture.

It is evidence/input, not the canonical engine.

Verified so far:

`Car Service Garage Site Instance → seed into canonical page state → shared renderer → production server → Playwright desktop/mobile QA`.

The current rendered evidence intentionally uses the integration's basic components; it proves reusable plumbing, not pixel-perfect parity with the earlier Car Service Garage visual design.

Next Car Service Garage slice:

`reusable generic component set → stronger visual parity → editor interaction/save/publish tests → media editing acceptance`.

## Fresh-Chat Contract

Every fresh chat working on Website Creator or a new site must start with:

1. `PROJECT.md`
2. `PROJECT_STATE.md`
3. `OWN_SYSTEM_EXECUTION_STANDARD.md`
4. `engine/STATUS.md` when implementation/runtime state matters
5. `SITE_MODEL_STANDARD.md`
6. `ROUTER.md`
7. only the narrow task standards needed

Then classify the work as exactly one of:

- `SITE INSTANCE WORK` — use existing engine capabilities;
- `WEBSITE CREATOR CORE WORK` — add a genuinely missing reusable capability.

There is no normal third path of one-off client infrastructure.

## Knowledge Promotion Rule

When useful learning appears in any external/client project:

`PROJECT-SPECIFIC FINDING → VERIFY → GENERALIZE → DE-IDENTIFY → DEFINE CONTRACT / ALGORITHM / COMPONENT / TEST → STORE IN WEBSITE CREATOR → USE WITHOUT SOURCE PROJECT`

Do not store a client-project link as a substitute for the generalized knowledge.

## Current Default Production Model

`research/evidence → Site Model draft → design/content decisions → populate shared components → shared renderer/editor binding → SEO/technical QA → responsive/visual QA → preview → release → production → live verification → measurement`

The key speed rule is reuse: do not rebuild generic infrastructure inside a site task.

## Current Priorities

### P0 — current
- build the first **generic reusable component set** inside the shared engine;
- move Car Service Garage from primitive Puck blocks to those reusable components without putting client-specific assumptions in core;
- prove editor UI `edit → save → reload → draft/publish → public render`;
- implement/test the media interaction subset required by `EDITOR_CREATION_STANDARD.md`;
- keep browser evidence for desktop/mobile after each accepted slice.

### P0 — verified
- shared engine repository path exists;
- Payload + PostgreSQL persistence path initializes;
- Car Service Garage seed succeeds;
- TypeScript check succeeds;
- production build succeeds;
- production server starts and serves canonical Site Instance content;
- Playwright verifies desktop/mobile render path.

### P1
- define a stable deployment adapter path rather than deployment probing;
- measure wall-clock time by phase;
- ensure a second Site Instance can start without rebuilding generic plumbing.

### P2
- multi-client isolation for shared live operation;
- content history/rollback requirements;
- version/hash golden references;
- revalidate current official SEO/AEO/search facts before changing canonical search rules.

## Final Boundary

Website Creator may know **what works**. It should not need to know **which client originally taught us that it works**.

And a fresh chat should not need to invent **how to build a website system** before it can build **a website**.

## 2026-09-21 — Universal Website Translator Direction

A second reusable execution path is now under active evaluation:

`source website → capture/fingerprint → normalize → universal recipe → editor adapter → automated build → verify`.

This does not replace the shared Website Creator engine. It adds a platform/editor translation path for cases where sites must be recreated or operated inside browser-based editors such as Showit or Wix.

Current execution candidate: Dramaturg / playwright-repl + Stagecraft, with native `.pw` as the default for linear UI workflows and JavaScript as an escape hatch.

Do not fork Dramaturg first. Prove one existing Showit PW operation as a parameterized Stagecraft skill against the real authenticated browser, then test a representative Wix operation set.

Canonical architecture:
`UNIVERSAL_WEBSITE_TRANSLATOR_ARCHITECTURE.md`

Detailed Drive record:
https://docs.google.com/document/d/1RmTaj0rH7J-VV3mTgOJRl_J09rs5J8UI6L0HuKH3H6k/edit

## 2026-09-21 — Universal Site Fingerprint ONE PASS V2.1 — PROVEN LIVE

Owner-run proof target:
https://aperolspritz.tonicsiteshop.com/portfolio

Accepted evidence:
- four responsive viewports completed;
- desktop-1440: 416 nodes / 2 DOM img / 45 runtime image assets / 6 runtime font assets / 72 links;
- desktop-1200: 417 nodes / 2 DOM img / 45 runtime image assets / 6 runtime font assets / 72 links;
- tablet-1024: 417 nodes / 2 DOM img / 45 runtime image assets / 6 runtime font assets / 72 links;
- mobile-390: 398 nodes / 2 DOM img / 45 runtime image assets / 6 runtime font assets / 72 links;
- eight motion samples completed;
- one 21-file ZIP built;
- ZIP bytes: 45,216,413;
- transfer chunks: 151;
- targetChanged=false;
- final marker: `UNIVERSAL SITE FINGERPRINT ONE-PASS V2.1: COMPLETE`.

Decision:
- V2.1 is now `PROVEN LIVE / CURRENT ACCEPTED`.
- Default capture workflow is `URL → one V2.1 run → one ZIP`.
- V2 remains historical proof; separate static/motion passes remain fallback/recovery knowledge rather than the default path.

Current script:
https://docs.google.com/document/d/1VfcBW28jxc5SizUqW2AMjw7LxAiei3SKN2vGaSen2Oo/edit

## 2026-09-21 — Universal Page Recipe / Adapter Layer — FIRST ARTIFACT

The missing normalization/translation layer now exists as a first real generated artifact.

Aperol Portfolio proof:
- 17 sections / 173 elements;
- source authored widths 1200 / 320;
- breakpoint 768;
- Showit adapter translation: 165 exact / 7 approximate / 1 unsupported;
- Wix adapter translation: 155 exact / 17 approximate / 1 unsupported.

Current preferred flow:
`source → ONE PASS fingerprint → Universal Page Recipe → editor adapter → build → verify`.

The old direct fingerprint→Showit plan remains compatibility/donor knowledge and should not be deleted.

Canonical artifact folder:
https://drive.google.com/drive/folders/10oR140lzuXUK7eDq2nx77-oc6yBlb3Kc

Next proof:
consume one Recipe section through the Showit adapter using only current proven PW-first/accepted Dramaturg bricks, then perform readback + visual QA. Wix remains candidate until a representative brick set is live-proven.

## Showit Exact PW Route Binding — 2026-09-21

The Universal Page Recipe → Showit adapter is now bound to the owner-supplied authoritative exact-route registry `Showit — Exact Dramaturg PW Routes — 2026-09-21`.

Execution rule: fail closed. Do not synthesize or guess selectors. Only use routes explicitly classified LIVE-PROVEN or RECORDER-PROVEN by the route registry.

Current Aperol coverage result:
- 17 recipe sections / 173 elements;
- 0 sections have complete faithful exact-route coverage yet;
- this is an execution-route gap, not a Recipe/capture gap;
- first narrow proof candidate is `hero` (one Text element);
- Hero exact blockers: Canvas background/transparent fill, PonteLight font route, text color; page-trigger behavior is deferred to a separate behavior proof.

Derived Drive binding:
https://docs.google.com/document/d/1AKzgJUh2PWCirbYDmUb6cMUT1A1EumZ17rrW4nBKHTs/edit

Bundle:
https://drive.google.com/file/d/10Bo2-qO79pGfg4pQ81Wo1dIqiQiyWRx0/view

## 2026-09-21 — Recorder-first / Inspector selector policy

- Unknown Showit UI transition: use Dramaturg Recorder first; do not infer a selector.
- If Recorder emits a broad/composite/unstable selector, use Inspector/picker on the exact physical control.
- Treat the first timeout as the blocker; later failures may be cascading.
- Promote a route to production only after live `.pw` completion.
- Explicitly forbid `click "Canvas DefaultPage DefaultNoneFadeSlideBounceRotateZoomFlipRollLight Speed" --exact`.
- Current live-proven Image Animation Fade path: `click "Animation" --exact` → `click css ".input__caret"` → `click "Fade" --exact` → Time/Delay inputs.
- Recipe→Showit compiler V1.1 now rejects forbidden selectors before emission.

## 2026-09-22 — Universal Site Fingerprint ONE PASS V2.2 — PROVEN LIVE

Owner-run proof target: https://venues.olgapoloweddings.com/

Accepted evidence:
- 4 responsive viewports completed;
- each viewport reported 59 links;
- raw anchor occurrences: 236 (=59×4);
- normalized Link Graph: 46 unique anchors;
- structured navigation items: 1;
- forms: 0;
- 8 motion samples completed;
- one 22-file ZIP built;
- ZIP bytes: 98,991,721;
- transfer chunks: 330;
- targetChanged=false;
- final marker: `UNIVERSAL SITE FINGERPRINT ONE-PASS V2.2: COMPLETE`.

Decision:
- V2.2 supersedes V2.1 as current accepted scanner.
- Links are first-class reconstruction evidence.
- Canonical package now includes `normalized/link-graph.json` in addition to raw per-viewport link evidence.
- Default translator input path: `URL → V2.2 fingerprint ZIP → Universal Page Recipe → editor adapter`.

Current V2.2 script:
https://docs.google.com/document/d/1me66NNjOsvO-0KXO7F8lgG490s-nKwWnUtMvVA-I-qk/edit


## 2026-09-22 — Universal Site Fingerprint V2.3.1 Showit Asset Pack — CURRENT ACCEPTED
- Source proof: https://venues.olgapoloweddings.com/
- Runtime: PROVEN LIVE using existing exact source tab; no newPage/goto dependency.
- Physical ZIP independently verified: 64 files; ZIP CRC PASS; manifest exact 64/64; all JSON valid.
- Image asset pack: 38/38 downloaded, 0 failed, 0 skipped, 26,155,646 bytes; 36 JPEG + 1 SVG + 1 GIF; all 36 DOM currentSrc assets covered across all four viewports.
- Link Graph: 46 unique anchors / 236 raw occurrences / 37 internal / 8 external-by-origin / 1 mailto.
- Showit handoff files embedded: 00-SHOWIT-NEW-CHAT-START-HERE.md and showit/reconstruction-contract.json.
- ZIP SHA-256: 5f9746326c3f4983079ae0f98a780acf0b5fa0ab28e1aff57cedd18f28a9913e.
- V2.3.1 supersedes V2.2 as CURRENT Showit-first portable capture package. V2.2 remains historical PROVEN LIVE.


## 2026-10-04 — Showit programmatic core consolidated

The Showit translation path has moved beyond the earlier UI-route proof stage.

Current accepted NEW PAGE path:
`Universal Site Fingerprint V2.3.1 → Fingerprint→Showit Compiler v0.2.4 → Universal Page Recipe → frozen createPage runner → whole-page save → page ETag readback → site-manifest registration/readback → reload/open → visual QA`.

Deep inventory:
https://docs.google.com/document/d/1b4mqutBnwYiOrrVUoAvmLruloFmCJNjZNwF-8G6u1As/edit

Canonical Showit root:
https://drive.google.com/drive/folders/1EZvK_GobbYYFP87PmX8hXS3LVI7ZKg5f

Compiler v0.2.4:
https://drive.google.com/file/d/1HdHPAd5kl1D5g06TI_1oNGIoQum07SIY/view

Independent compiler test on 2026-10-04: PASS.

Current routing:
- NEW PAGE from external fingerprint → current programmatic createPage path.
- EXISTING PAGE mutation → OPEN PAGE ONLY safeguards.
- page type with a healthy exact native Showit template → reuse/duplicate the healthy native page/template, then mutate.
- Dramaturg/PW UI primitives → specialized fallback, not the default new-page construction route.

Current speed contract:
Do not regenerate transport/orchestration page by page. When the capability exists, change recipe/data only; a one-block execution artifact is mechanically rendered from the frozen runner template plus recipe/invocation.

This supersedes the older project-state implication that the next Showit proof is still “create one Canvas from scratch.” Whole new pages from scratch, multiple Canvases/text elements, empty image placeholders, page/manifest ETag readback, reload/open, and repeated real page scaffolds have since been proven.


## 2026-10-04 — CURRENT PAGE LOCKED v0.2.0 promoted

Owner live proof promoted the Showit current-page execution shell to the default production route for fresh pages built from fingerprints.

Canonical runner:
https://docs.google.com/document/d/1XOJhSx-tsypF81bktmDrzpjhY-ej4t1lcSdPBEByiSI/edit

Accepted behavior:
- owner creates/opens a fresh Showit page;
- no pageId is supplied manually;
- runner performs self-refresh/preflight, so manual Ctrl+F5 is not a normal prerequisite;
- runner dynamically resolves and hard-locks the currently open page;
- only that page may be written;
- runner auto-renames that same locked page from recipe.name/slug with collision-safe suffixing;
- only the locked page's name/slug metadata may change in site manifest;
- otherPageWrites=false;
- publishWrites=false;
- strict page + manifest metadata readback;
- reload and same-page verification.

Owner live result on 2026-10-04: automatic rename to `Home-2`, strict readback PASS, editor reload PASS.

Cold-start rule for new chats:
`START HERE → CURRENT PAGE LOCKED v0.2.0 → new fingerprint → new recipe/data only → execute`.

Do not rediscover Showit endpoints, reconstruct the runner, ask for pageId, preserve "New Page", or require manual Ctrl+F5 for routine fresh-page builds.


## 2026-10-04 — Showit compiler v0.2.5 layout-safety promoted

Current compiler source:
https://drive.google.com/file/d/1muUL3jODXJ1w_QGOc2b5IR9e34otWl5b/view

v0.2.5 adds a universal Text Fit / Collision Guard before Showit execution.

It:
- estimates mapped-text height from width/font-size/line-height/letter-spacing;
- expands text boxes when mapped copy wraps beyond donor box height;
- repairs only newly introduced collisions;
- preserves source-authorized overlaps;
- treats nested ancestor/child text rectangles as sequential flow rather than intentional overlay;
- shifts downstream conflicting elements deterministically while preserving source gaps where possible;
- expands Canvas height when needed;
- fails closed if required movement exceeds safe limits.

This is compiler/recipe behavior. The LIVE-PROVEN CURRENT PAGE LOCKED v0.2.0 runner remains unchanged.

Production route is now:
`fingerprint → compiler v0.2.5 → layout-safe recipe → CURRENT PAGE LOCKED v0.2.0 → strict readback → visual QA`.

Do not repair text overlap page-by-page in the runner.
