# Website Creator — TOOL_DONOR_REGISTRY.md

## Purpose

Global website-specific view of reusable internal tools, external platforms, libraries and design/process donors.

This registry is client-agnostic. Time-sensitive third-party facts must be revalidated against current official documentation at adoption time.

## Validation Rule

For any adoption decision that depends on current pricing, API behavior, licensing, export, ownership, permissions, hosting or product features:

- record the source/date of the validation in the decision artifact;
- revalidate when the decision is actually executed or materially revisited;
- do not promote a research claim directly into a permanent default.

Status meanings:
- `ADOPTED / PROVEN` — successfully used/validated in our production methodology.
- `INTERNAL / ACTIVE` — our reusable capability/project.
- `STRONG DONOR / CANDIDATE` — researched and promising, not a universal default.
- `EXTERNAL / CONDITIONAL` — choose project-by-project.
- `RESEARCH CANDIDATE` — added to a comparison set; current official capabilities still require direct validation before adoption.

## Internal Capabilities

### PEOS Design Block — ADOPTED / PROVEN
Canonical: `../../blocks/design/BLOCK.md`
Role: single website-design orchestration authority for donor research, page strategy, sections/components, responsive/motion standards, implementation handoff and design QA.

### Design Picker — INTERNAL / ACTIVE
Canonical: https://github.com/oleg3479881328-code/Project-Execution-OS/tree/main/projects/design-picker
Role: collect/import visual references, select reusable patterns, produce design direction/brief.

### Universal Site Design Extractor — INTERNAL / ACTIVE PROTOTYPE
Role: extract site structure/design evidence into reusable artifacts such as design notes/tokens/evidence exports. Use after donor selection and normalize results into the target design system. Do not assume pixel-perfect cloning or universal animation/framework extraction unless current tests prove it.

### Website Intelligence / Site Baseline Scanner — INTERNAL / EXISTING
Role: inspect/qualify an existing website and capture a baseline before redesign/replacement. Standalone packaging remains subject to normalization.

### Visitor Analytics Control Plane — INTERNAL / ACTIVE
Canonical: https://github.com/oleg3479881328-code/Project-Execution-OS/tree/main/projects/visitor-analytics-control-plane
Role: reusable analytics/control layer; current internal direction favors a lightweight default with deeper product analytics only when justified.

## Visual Editor / CMS Technologies

The Universal Visual Editor contract is canonical. Tool choice is an implementation decision.

Before major new implementation-specific editor infrastructure, compare the strongest internal and external options against the same `EDITOR_CREATION_STANDARD.md` acceptance criteria.

### Puck — PROVEN IMPLEMENTATION OPTION / DEFAULT DECISION PENDING
Role: structured React page/block authoring surface suitable for bounded visual editing. It is a proven implementation option that can satisfy parts of `EDITOR_CREATION_STANDARD.md`, but it is not a universal default until build-vs-buy/adapt comparison is recorded.

### react-easy-crop — PROVEN IMPLEMENTATION OPTION
Role: visual, non-destructive crop/move/zoom interaction in an isolated overlay/modal. Preferred over custom pointer-coordinate crop math when using compatible React stacks.

### react-moveable — PROVEN IMPLEMENTATION OPTION
Role: direct resize handles for supported visual blocks; persist semantic percentage/layout values rather than editor-only pixels.

### Storyblok — RESEARCH CANDIDATE
Role: external visual/headless CMS candidate for the editor build-vs-buy comparison. Validate current visual editing, structured content, permissions, versioning, image handling, export/ownership, pricing and integration behavior from official sources before scoring.

### Sanity Visual Editing — RESEARCH CANDIDATE
Role: external structured-content + visual editing candidate. Validate current visual editing workflow, schema ownership, preview/editor integration, permissions, versioning, media and pricing from official sources before scoring.

### Builder.io — RESEARCH CANDIDATE
Role: external visual builder/CMS candidate, especially relevant where high-volume marketing/page composition matters. Validate current framework integration, content model, permissions, export/ownership, experimentation and pricing before scoring.

### WordPress — EXTERNAL / CONDITIONAL
Role: mature CMS/ownership ecosystem where WordPress editing/plugin/deployment requirements fit the project.

## Design / Style / Component Donors

### AI-assisted design resource catalogue — RESEARCH CANDIDATES (2026-11-29)

Source: [Mozg | Нейросети, 21 design resources](https://www.facebook.com/61584545097682/posts/122151571953151503/), six legible category cards supplied by the owner; all 21 names and category assignments captured. The Facebook post itself was not accessible in the earlier session. The following is a reusable selection guide, not a new architecture or proof of successful integration. Links are official project entrypoints supplied by the source or identified in the discussion. Pricing, license details, MCP/CLI availability and specific terms are time-sensitive; verify against official current docs and the actual selected component/asset before adoption. No installation, runtime integration or acceptance test has been performed as part of this capture.

| # | Resource / official entry | Role / reuse path | Proposed priority | License/access notes to verify |
|---|---|---|---|---|
| 1 | [Motion](https://motion.dev/) | React/JS animation runtime; transitions, scroll and gallery reveals; package/docs and agent skill candidate | High | Open-source core; paid extras may exist; check version/license |
| 2 | [Anime.js](https://animejs.com/) | General JS animation engine; npm/docs; alternative to Motion where stack fits | High | Check repository license and version |
| 3 | [Motion Primitives](https://motion-primitives.com/) | Copyable animated React components; registry/CLI where supported | High | Check component license and dependencies |
| 4 | [React Bits](https://reactbits.dev/) | Animated text, backgrounds, image effects; component code/CLI where documented | High | Earlier discussion noted MIT + Commons Clause; verify exact current license and redistribution restrictions |
| 5 | [Open Peeps](https://openpeeps.com/) | Editable drawn people/illustrations; import assets into design | Conditional | Source states CC0; verify asset scope |
| 6 | [3dicons](https://3dicons.co/) | 3D icon assets for product/SaaS interfaces | Conditional | Earlier discussion noted CC0 for V1 and separate Pro offering; verify edition |
| 7 | [unDraw](https://undraw.co/) | Recolorable SVG illustrations; download selected assets | Conditional | Custom license; commercial use subject to restrictions on redistribution, competing libraries/integrations; verify current terms |
| 8 | [21st.dev / Magic MCP](https://21st.dev/) | Search existing React sections/components, retrieve code; MCP candidate for Codex; normalize to site tokens | Very high | Access quotas, API keys and individual component rights may vary; verify current docs |
| 9 | [shadcn/ui](https://ui.shadcn.com/) | Source-owned React components, CLI/registry and MCP discovery; candidate base for compatible renderer | Very high | Check core and third-party registry licenses separately |
| 10 | [Aceternity UI](https://ui.aceternity.com/) | Animated hero/landing sections, backgrounds and cards; registry/copy route | High | Free and premium offerings; verify selected item |
| 11 | [Magic UI](https://magicui.design/) | Animated React/shadcn components; registry and MCP candidate | High | Verify current OSS/Pro boundaries and selected item |
| 12 | [getdesign.md](https://getdesign.md/) | Ready DESIGN.md files; CLI and agent/MCP candidate | Very high | Check current installation, source licenses and usage limits |
| 13 | [Refero Styles / Refero MCP](https://styles.refero.design/) ([MCP](https://refero.design/mcp)) | Real product design languages/tokens, screens and flows; adapt design references into project DESIGN.md | Very high | Verify access/pricing/limits and reference rights; not permission to clone brands |
| 14 | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | Open collection of DESIGN.md files; use selected Markdown as research input | High | Verify repo license plus underlying brand/asset rights |
| 15 | [Mobbin](https://mobbin.com/) | Real application screens and flows; research catalog, MCP candidate | Conditional/high for SaaS | Full access generally paid; verify current access and terms |
| 16 | [Httpster](https://httpster.net/) | Curated website donors, especially editorial/portfolio/creative design | High | Reference only; donor artwork and site code are not automatically licensed |
| 17 | [Land-book](https://land-book.com/) | Landing-page and section discovery by style/industry | High | Verify free/paid access; reference only |
| 18 | [Component Gallery](https://component.gallery/) | Examples of UI components from actual design systems; follow original system docs | High | Reference only; verify original system/code license |
| 19 | [Spline](https://spline.design/) | Interactive 3D scenes for web; supported export/embed/runtime route when needed | Conditional | Verify plan, export/runtime rights, performance and ownership |
| 20 | [mapcn](https://mapcn.dev/) | MapLibre/React/shadcn maps, markers and routes; CLI/agent skill candidate | Conditional/high for map-heavy sites | Verify package license and separate tile/geocoding/routing provider terms and costs |
| 21 | [Uiverse](https://uiverse.io/) | Community buttons, loaders, toggles and CSS/React microinteractions; copy selected code | Conditional | Source states MIT; verify selected snippet and dependencies |

Categories: animation 1–4; illustration/icons 5–7; landing components 8–11; agent style files 12–14; real-design inspiration 15–18; special details 19–21.

#### Proposed use within the existing Website Creator / PEOS Design Block

- **Research/design direction:** reuse existing Design Picker and donor research; consult Httpster/Land-book for websites, Mobbin for product flows, Component Gallery for proven UI states.
- **Design specification:** adapt a suitable DESIGN.md from Refero Styles, getdesign.md or awesome-design-md to the accepted project style/tokens. A style file is input, not an override of existing specifications, Site Model, approved brand choices or exact donor geometry.
- **Code implementation:** inspect current shared engine/component registry first, then search shadcn registry or 21st.dev; consider Magic UI/Aceternity for specific missing patterns. Use the supported CLI/MCP/docs path; review fetched source, license, dependencies and permissions before adding anything.
- **Motion:** choose native CSS or one appropriate runtime (Motion or Anime.js); reuse Motion Primitives/React Bits only where required. Respect reduced motion, mobile performance and existing design QA. Avoid duplicate animation runtimes and decorative effects without a user purpose.
- **Optional assets:** use Open Peeps, 3dicons, unDraw, Spline, mapcn or Uiverse only where product needs warrant them. Do not install the entire catalogue by default.
- **Wix Studio 2 / visual builders:** React code is not a native Wix component. Treat these as donors unless an existing verified adapter can map the design to supported native elements. Preserve the target project's native-element/global-style constraints; use no custom code when those constraints forbid it.
- **Figma:** asset imports or visual references are not equivalent to editable native Figma layers; verify the specific export/adapter.
- **Architecture boundary:** preserve Website Creator's own Site Model/renderer/component registry and replaceable integrations. No hosted dependency becomes the default based on this catalogue.

#### Acceptance before adoption

1. Select a representative test page and compare against the same existing stack and accepted design spec.
2. Verify current official docs, source license (including redistribution and commercial rights), pricing/limits, security and supported Codex MCP/CLI access; record source/date/version. Prefer official CLI or direct code reuse when sufficient.
3. Prove discovery and installation of one relevant component via the supported path, normalize to project tokens, retain provenance and dependency lock.
4. Run build/type/lint checks and existing Playwright responsive/accessibility/interaction QA; run the existing [Impeccable design QA gate](../../blocks/design/IMPECCABLE_DESIGN_QA_GATE.md) when applicable.
5. Record actual success/failure, runtime costs and reuse limits before changing candidate status to adopted/proven. Never report MCP as connected or a page as completed without actual evidence.

Proposed first test: shadcn/ui + a selected 21st.dev component + a selected DESIGN.md reference + Motion only if needed; optional effects after baseline acceptance. No blanket installation or adoption approved. Existing Refero and 21st.dev strong-donor/candidate status remains unchanged.

### Design learning and visual taste — RESEARCH CANDIDATES (2026-12-07)

Scope: platform-independent design craft, reference retrieval, reusable design language and critique; not a new platform, not Wix transfer execution. Existing Design Block remains candidate_v4; Knowledge System v4 already governs cross-project accumulation. Preserve these findings as research candidates, not adopted capabilities.

| Source | Reuse candidate / evidence |
|---|---|
| [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable style, industry, typography, UX datasets and CLI; upstream reports 80 searchable styles (51 active), 194 product profiles, 74 font pairings, 141 UX guidelines. Test against editorial as well as product briefs; database recommendations are not proof of taste. |
| [Anthropic frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | Art direction and anti-generic guidance; compare with existing Taste rather than stacking conflicting prescriptive skills. |
| [Emil Kowalski skills](https://github.com/emilkowalski/skills) | Motion craft, animation review and vocabulary; use within existing motion standard. |
| [Design Intelligence](https://github.com/andrewheldy/design-intelligence) | Existing curated skills registry, evaluation records, selective single design-opinion skill, motion routing and pinned consumer contract. Process donor only; do not introduce a second PEOS. |
| [One Page Love MCP](https://onepagelove.com/mcp) | Documented search of curated websites and section screenshots, style/color/category/typeface filters, ChatGPT/Codex setup; free beta, no key, rate limits, query logging. No source-code or asset-reuse permission. Live access not tested. |
| [Lapa Ninja](https://www.lapa.ninja/about/) / [Siteinspire](https://www.siteinspire.com/) / [Awwwards](https://www.awwwards.com/) / [Typewolf](https://www.typewolf.com/) | Curated visual examples, editorial craft and type research. Existing donor analysis and Fingerprint can provide measured evidence, not automatic proof of quality. |
| [Google DESIGN.md spec and CLI](https://github.com/google-labs-code/design.md) | Structured persistent design identity, lint/export; evaluate as existing interchange format before creating another schema. [First-party collection](https://github.com/VoltAgent/official-design-md) complements existing awesome-design-md/getdesign.md entries. |
| [Refactoring UI](https://refactoringui.com/), [Practical UI](https://www.practical-ui.com/), [Web Typography](https://book.webtypography.net/) | Professional teaching sources for hierarchy, layout, type and accessibility; use lawful access and original generalized notes, not wholesale copying. |
| [Apple designer-feedback research](https://pr-mlr-shield-prod.apple.com/research/designer-feedback) (Jan 2026) | Study with 21 designers and ~1500 annotations: actionable comments/sketches/direct manipulation informed fine-tuning and outperformed simple ranking in reported evaluation. Transfer feedback principle to external knowledge, not a claim of changing ChatGPT weights. |
| [UIClip](https://uimodeling.github.io/uiclip/) | Academic screenshot/text quality scoring and retrieval, 2.3M+ examples mostly synthetic, human-rated subset. Candidate auxiliary critic; calibrate on our held-out examples, not aesthetic authority. |
| [Frontier Design Benchmark](https://contralabs.com/research/which-ai-model-should-build-your-website) (2026-12-03) | 22 models, 33 real briefs, 50 professional designers; human-vs-AI pairs reveal AI judge bias toward AI output (designers chose human 75%, AI judges 32% on average). Use blinded comparison and owner/qualified designer feedback, not self-grading alone. |

Proposed next bounded evaluation (not executed): reuse current Design Block, Design Picker, donor analysis, existing Taste/Impeccable and Fingerprint. Compare baseline vs one selected design skill with identical briefs, then reference-grounded variant, using separate reference and held-out test cases across editorial/portfolio, service landing and product UI. Record concrete before/after feedback (what, why, correction, context), objective accessibility/responsive checks, source links, design choices and negative examples. Preserve reviewed reusable lessons via Knowledge System; executable improvements via F35 only after verified regression and scoped acceptance. Test original work rather than pixel-copying donors. Keep user aesthetic preferences contextual and distinguish art direction from technical QA. No new schema, orchestrator, model fine-tuning, paid service, install, or production promotion approved or performed. Verify licenses, actual access, compatibility and costs before adoption.

#### Design learning pilot — PARTIAL, 2026-12-07

Owner approved the comparative pass. Source review: [UI/UX Pro Max skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md) documents BM25 retrieval, design-system generation, persistence without overwrite, preview and DTCG/CSS export. [Anthropic frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) emphasizes subject-specific aesthetic direction. [Design Intelligence](https://github.com/andrewheldy/design-intelligence) selects one design-opinion skill and separates motion/review, already aligned with bounded Taste profiles. [Google DESIGN.md](https://github.com/google-labs-code/design.md) is explicitly alpha; do not replace canonical design contracts. [One Page Love MCP](https://onepagelove.com/mcp) is documented free beta, max 10 references per search, logs query/metadata, no code or asset-use permission. Plugin discovery did not find the exact One Page Love MCP. No live connection claimed.

Actual experimental artifact: [three briefs × three variants, self-contained HTML](https://drive.google.com/file/d/1dIPN599DPBelMsSltkBjluPpmsqFWOh5/view?usp=drivesdk), in [System Artifacts / Design Learning — Benchmark](https://drive.google.com/drive/folders/1Knz2IRdPn8wiTCatPIPt6mysGXAj5bco). Drive metadata verified parent, 10757 bytes and exact SHA256 9ef4dfdb9fcaeee8b9e8e171704291da62c351028df0fb5979bc3a138f341168. Briefs: fictional editorial studio, interior design service, operations-product marketing surface. A conventional layout, B manually adapted craft principles, C manually adapted principles plus catalog descriptions (not screenshot-reviewed donor capture). Identical copy and original geometric/SVG artwork per brief; no real client assets. Catalog source examples [Office Commun](https://onepagelove.com/office-commun), [Manna](https://onepagelove.com/manna), [HYLE](https://onepagelove.com/hyle), [Tegra](https://onepagelove.com/tegra), [Pairio](https://onepagelove.com/pairio), [Resurf](https://onepagelove.com/resurf). No isolated AI runs, no upstream-generated variants, no blinded ratings; cannot establish skill effectiveness. Product example is a landing page, not a functional dashboard. Art direction remains unvalidated.

Actual static QA: Node 22.16.0 --check PASS on JS; 27/27 authored color-token contrast calculations >=4.5:1 (three pairs per variant, lowest 6.31:1). These are not browser-computed accessibility or full WCAG checks. Chromium Playwright launch succeeded but file:// navigation returned net::ERR_BLOCKED_BY_ADMINISTRATOR before first render; no responsive, click, screenshot or visual QA passed, no bypass. Git ls-remote upstream returned Could not resolve host github.com; public source read via connector/web succeeded but ZIP retrieval inaccessible; no actual UI/UX Pro Max CLI, Impeccable detector or DESIGN.md linter executed. Existing Design Block remains candidate_v4; no production promotion or Wix changes.

Next unfinished work: use the existing authorized execution route to run the upstream pinned CLI and detector on isolated fixtures; independently render at 1280/390/320, compare against real screenshot-reviewed donors and conduct blinded human review or independent qualified review. Preserve successful and negative findings, not generic prompt additions. Do not repeat source discovery or regenerate these fixtures unnecessarily. No new orchestrator or parallel standard.

#### Design learning pilot — run 2: upstream execution verified, design acceptance PARTIAL (2026-12-07)

Owner requested continuation from run 1. Reused F35's existing isolated GitHub-hosted Actions pattern from Forma; no changes to Wix, user sites, local PC, production workflows or permissions. Development only [draft PR #18](https://github.com/oleg3479881328-code/F35/pull/18).
- Official UI/UX Pro Max source pinned `ad81b313fe9708039bde40a286605540bab736e9`, MIT; [exact workflow](https://github.com/oleg3479881328-code/F35/blob/1e35361277596904b43bdf3ec49f8fd0e53305b6/.github/workflows/design-learning-pilot.yml), [run 47868362985](https://github.com/oleg3479881328-code/F35/actions/runs/47868362985), job 146800724742 SUCCESS. Three design-system queries and two targeted typography/UX searches returned output. No upstream install on owner PC. [Exact archive on Drive](https://drive.google.com/file/d/1qu54qvYfMtQUdjryEuOh898eGQxvFeAM/view?usp=drivesdk), 10343 bytes, SHA256 312b2fcbcb5caf2b4579b534f71ff7b72c5ddd303e445204f53fcde12b4fb0c3, 8/8 internal hashes verified and matching Drive metadata. Editorial query requested serif/luxury but generated Motion-Driven/Archivo + Space Grotesk; targeted typography separately returned Playfair Display + Source Serif 4 among alternatives. Interior query returned Liquid Glass and feature cards with Cinzel + Josefin Sans; application-focused style is not grounded in interior-services goal. Product query explicitly dashboard-oriented and generated Flat Design, Plus Jakarta Sans and an app shell; plausible for dashboard, not marketing landing. Keep exact brief type fixed in comparisons. Use this tool as a retrieval/reference specialist; recommendations require contextual art direction and rejection of mismatches, not automatic design authority.
- Impeccable official engine 0.1.36+engine, Apache-2.0 repo; Linux binary SHA256 ddf12b4e6fedd14689ae53de1d3ec1f2eb8026cad4a5cf4b72b04046c983d860 matched official release and checksum manifest. [Exact workflow](https://github.com/oleg3479881328-code/F35/blob/0f793790606825808ff7cd4d3facec683e1b3197/.github/workflows/design-learning-detector.yml), [run 47868835030](https://github.com/oleg3479881328-code/F35/actions/runs/47868835030), job 146802397127 SUCCESS, sparse read-only checkout and no retained git credentials; DO_NOT_TRACK=1. Original 10757-byte run-1 HTML hash exactly matched Drive. Both scans returned valid JSON and exit 2 (findings). Original: one overused-font warning (Arial). Deliberately flawed static control: overused-font plus low-contrast (3.9:1 vs 4.5:1); other planted patterns not reported. UI/UX Pro Max proposes fonts (Space Grotesk, Plus Jakarta Sans) that Impeccable's rule description discourages as overused; contextual review rather than automatic overriding. One scan of dynamic HTML source is not nine independently rendered variant audits. No claimed browser, responsive or art-direction acceptance; prior file:// navigation policy denial not retried or bypassed. [Exact detector evidence](https://drive.google.com/file/d/1ILUViLLjeJnD5NiH8Y01Ql2zWZ3vs-2h/view?usp=drivesdk), 14601 bytes SHA256 6ce78982b5b129e94f487f64843e17cee541646b79a248595141e7f4fc486153, 10/10 internal hashes and Drive metadata verified.
- Status: official CLI retrieval and static scan proven on bounded synthetic fixtures only. Fixed CI recipes retained in F35; parameterized capability, production promotion, independent visual judgment and comparative efficacy remain unaccepted. Existing Design Block remains candidate_v4. Next: use existing supported independent visual review route when authorized; verify separate static or rendered variants (not another shared template score), compare context-correct briefs and human/qualified blinded feedback; add scoped deterministic regressions before promoting. Do not repeat passed smoke tests absent change or use generic aesthetic rule as universal law. Google DESIGN.md linter and One Page Love MCP runtime not tested here. No new platform or skill stacking.

### Framer — STRONG DONOR / CANDIDATE
Role: premium visual website builder, rapid demo surface, layout/motion/interaction donor and possible execution platform. Evaluate lock-in, export/ownership, CMS, hosting and cost per project.

### UX-UI Agent Skills — STRONG DONOR / CANDIDATE
Official: https://github.com/plugin87/ux-ui-agent-skills
Useful concepts:
- image/screenshot → inferred design language → tokens → components → rendered comparison;
- Primitive → Semantic → Component token architecture;
- aesthetic translation rather than brand pixel cloning;
- deterministic contrast/a11y/state/responsive QA;
- redesign sequence `Scan → Diagnose → Direct → Apply → Verify`;
- framework adapters;
- selective loading of only needed design knowledge.

Use as a specialist layer under PEOS/Website Creator orchestration, not as the master project authority.

### Impeccable — CANDIDATE FRONTEND QA
Canonical PEOS gate: `../../blocks/design/IMPECCABLE_DESIGN_QA_GATE.md`
Role: downstream visible frontend/design critique and polish. Complements deterministic QA.

### Humanizer — CANDIDATE TEXT QA
Role: optional editorial pass for public-facing/client-tone copy. Do not frame as guaranteed detector bypass.

### Conditional component/motion donors
Research has included ecosystems such as coss ui, Beautiful UI, beUI, Rare UI and Transitions.dev. Evaluate compatibility, license, accessibility and performance before use.

## Hosting / Deployment / Site Platforms

### Vercel — ADOPTED / PROVEN OPTION
Role: code-based preview/production deployment, immutable deployments and rollback-friendly workflow. Use when compatible with the chosen stack.

### Netlify — EXTERNAL / CONDITIONAL
Role: deployment/CDN/functions alternative. Revalidate current pricing/features before adoption.

### Showit — EXTERNAL / CONDITIONAL
Role: high-control visual website platform; useful where its visual workflow and CMS model match the project. Not a universal backend.

### Duda — HIGH-PRIORITY FACTORY CANDIDATE
Role: factory execution candidate for generated/template sites, client editing/permissions, preview/provisioning and white-label workflows where current capabilities satisfy requirements. Revalidate current API/MCP/pricing/export/ownership/permission behavior from official sources before testing.

### 10Web — HIGH-PRIORITY FACTORY CANDIDATE
Role: managed AI/WordPress site generation and white-label/reseller/client infrastructure where an ownership-friendly WordPress path is useful. Revalidate current APIs/terms/pricing before testing.

### B12 — RESEARCH FACTORY CANDIDATE
Role: additional service-business/factory comparison candidate surfaced by the 2026-09-13 independent review. Do not assume fit or current capabilities; verify official product, ownership/editor/automation/pricing behavior before inclusion in an identical-input test.

### FieldLaunch — STRONG PROCESS DONOR
Role: end-to-end acquisition-to-preview process patterns such as Hunt → Enrich → Generate → Deploy → Outreach.

### LeadX — STRONG ACQUISITION DONOR
Role: prospect discovery, no-site/weak-site scoring and CRM/webhook acquisition-control patterns.

### Devonz — EXTERNAL / DONOR
Role: full-stack AI/vibe-coding platform reference; not a default.

### Bolt.diy / Bolt.new family — EXTERNAL / DONOR
Role: AI web-app/site generation references; not canonical production infrastructure.

## Research / Extraction / Implementation Support

### Firecrawl — RECOMMENDED ON-DEMAND EXTRACTION LAYER
Role: external site search/scrape/crawl/extract when normal web access or known evidence is insufficient. Select CLI/agent skill/MCP based on task/runtime efficiency.

### Playwright CLI / MCP — ADOPTED DEFAULT QA-BROWSER LAYER
Role: deterministic live UI verification, forms, interaction flows, regressions, responsive checks and accessibility-snapshot automation. Use the lightest interface that meets the task.

This is the default browser automation direction for Website Creator QA where browser-level validation is applicable; it does not replace human visual/taste review.

### Percy — EXTERNAL / CONDITIONAL VISUAL REGRESSION CANDIDATE
Role: screenshot-baseline/diff workflow when a project needs managed visual regression. Validate current integration/pricing before adoption.

### Chromatic — EXTERNAL / CONDITIONAL VISUAL REGRESSION CANDIDATE
Role: component/story-based visual regression and review when a component catalogue/workflow justifies it. Validate current integration/pricing before adoption.

### Context7 — RECOMMENDED CURRENT-DOCS LAYER
Role: current/version-specific framework/library/API documentation to reduce stale implementation assumptions.

### Codex — ADOPTED EXECUTION TOOL
Role: code implementation/review after Website Creator has established requirements and acceptance criteria. Executor, not product/design authority.

## Analytics / Validation

### Google Search Console — ADOPTED / PROVEN
Role: indexing, canonical diagnostics, query/page/impression/click validation.

### GA4 / GTM — EXTERNAL / CONDITIONAL
Role: conversion/event attribution when the project requires it.

### Umami — SELECTED LIGHTWEIGHT INTERNAL DIRECTION
Role: privacy-conscious analytics core for reusable cross-project analytics where deployed.

### PostHog — ESCALATION OPTION
Role: deeper product analytics/experimentation only when justified.

## Editor Comparison Rule

For a real editor build-vs-buy/adapt spike, use one representative site/page set and score each option against at least:

1. Website Creator behavioral editor acceptance contract;
2. structured content/Site Model compatibility;
3. image crop/move/zoom and media handling;
4. draft/version/history/rollback;
5. permissions/client isolation;
6. preview/public-render parity;
7. SEO/control surface;
8. integration/API quality;
9. ownership/export/lock-in;
10. implementation and recurring cost;
11. migration/recovery risk.

Do not select a winner from documentation alone.

## Factory Comparison Rule

Use the same verified business dossier/Site Model input across candidate platforms where possible.

Record:
- output quality;
- generation/provisioning time;
- editor usability;
- permissions;
- ownership/export/domain transfer;
- hosting/deployment behavior;
- API/automation surface;
- per-preview/per-live-site cost;
- support/maintenance burden;
- lock-in and recovery path.

No platform is the Website Factory default until real evidence is captured.

## Selection Rule

Do not ask “which website builder is best?” without a project contract.

Evaluate tools/platforms against:

1. business/user goal;
2. design quality/control;
3. structured content/data requirements;
4. editing/permission model;
5. SEO/schema/canonical control;
6. preview/release/rollback workflow;
7. ownership/export/domain transfer;
8. API/integration quality;
9. performance/accessibility;
10. cost and time per delivered site;
11. maintenance and lock-in.

Prefer integration over rebuilding solved infrastructure. Custom-build only the demonstrated gap.

## Final Rule

Tools serve Website Creator standards. A tool or external donor does not become the architecture merely because it is convenient, fashionable, already known, or recommended by a review.

### Dramaturg / playwright-repl + Stagecraft — STRONG DONOR / ACTIVE EVALUATION
Official: https://github.com/stevez/playwright-repl

Role: primary current candidate for real authenticated-Chrome automation and reusable browser/editor skills.

Relevant current capabilities include Playwright execution in the real browser session, `.pw` keyword scripts, JavaScript fallback, recorder, picker, snapshot, run/step/editor surfaces, relay/MCP/HTTP paths, and Stagecraft reusable `SKILL.md` + `.pw`/`.js` skills with variables and replay.

Website Creator decision 2026-09-21:
- prefer PW-first automation for linear editor work;
- use Stagecraft before inventing a custom brick runtime;
- do not fork/rebuild the browser engine first;
- build only the missing capture/normalization/editor-adapter/control layer after a real proof.

Architecture:
`UNIVERSAL_WEBSITE_TRANSLATOR_ARCHITECTURE.md`

Detailed durable note:
https://docs.google.com/document/d/1RmTaj0rH7J-VV3mTgOJRl_J09rs5J8UI6L0HuKH3H6k/edit

### Style extraction interoperability — research candidates / pilot PARTIAL (2026-12-14)

Owner-supplied [eight-repository collection](https://www.facebook.com/pimenov/posts/pfbid02WrYEzA8WXGVr8umVCsyjt4bkMSYfiJLh36NqjRQLLcfRSEg36iGmVi14CX8sGPosl). Reuse existing design learning pilot, Site Model, Fingerprint and design QA; no new style platform or schema. Existing awesome-design-md and Google DESIGN.md entries remain active candidates. Newly checked official sources:
- [Dembrandt](https://github.com/dembrandt/dembrandt): source manifest 0.47.0 MIT; Node/Playwright CLI, MCP, observed token/motion summary, native DESIGN.md, DTCG, CSS and DOM YAML export. Use alongside Fingerprint, not as replacement for geometry/behavior. No hosted subscription/key needed for local extraction per upstream docs; no live MCP connection verified.
- [Google DESIGN.md](https://github.com/google-labs-code/design.md): source manifest 0.5.0 Apache-2.0; alpha. Official lint/export to DTCG/Tailwind JSON/CSS. Dembrandt source explicitly tests against 0.4.0, selected as first bounded compatibility pair. Do not substitute for Site Model or approved global styles.
- [Handraw Style](https://github.com/yang0/handraw-style), [Writing DNA](https://github.com/larashero3-dotcom/writing-dna-skill), [GPT Image2 PPT](https://github.com/JuneYaooo/gpt-image2-ppt-skills): reference links from owner collection, retained as secondary discovery candidates, no new runtime or license validation. [Awesome Design MD](https://github.com/VoltAgent/awesome-design-md) already catalogued; no repeat installation.
- [MotionClone](https://github.com/blixvip/MotionClone) and [Claude Copy Style](https://github.com/jasonc00person/claude-copy-style): see [video domain candidate record](../../blocks/video-production/READY_SOLUTIONS.md) and [F35 issue #21](https://github.com/oleg3479881328-code/F35/issues/21#issuecomment-7715706433).
- Actual local access check: Node22.16.0/npm10.9.2 available, npm ping EAI_AGAIN and git ls-remote github.com DNS failure. No package install/extract locally. Existing hosted design branch [pinned test](https://github.com/oleg3479881328-code/F35/blob/ad220bf4671102f600c836d8be40a971f4e90014/.github/workflows/design-style-interop-pilot.yml) and [run 49406454259](https://github.com/oleg3479881328-code/F35/actions/runs/49406454259) observed in progress. [PR #18 checkpoint](https://github.com/oleg3479881328-code/F35/pull/18#issuecomment-7715705555) owns execution evidence and first unfinished step. No acceptance claim yet. Next terminal result, hashes/Drive evidence, same-fixture Fingerprint comparison, then bounded Site Model mapping if warranted. No Wix/production/PC changes.

#### 2026-12-14 — Two bounded style-extraction execution passes: PASS, design adoption PARTIAL

Supersedes the in-progress status above. [F35 PR #18 terminal evidence](https://github.com/oleg3479881328-code/F35/pull/18#issuecomment-7715893035). [Run 49406454259](https://github.com/oleg3479881328-code/F35/actions/runs/49406454259) native Dembrandt0.47.0 / Google DESIGN.md0.4.0 interoperability SUCCESS: 9 colors,24 CSS variables,46 text styles,20 spacing values,7 radii,6 button variants,9 hover/focus colors,1 breakpoint; actual DESIGN.md and DTCG JSON and Tailwind CSS exports. Google lint 0 errors/1 warning (observed button white on white,1:1); raw meta fontsReady=false (two pending fallback fonts). Native DTCG 43 leaf tokens vs Google export 64 with distinct categories; not lossless interchange or visual acceptance. [Archive](https://drive.google.com/file/d/15dbN1bFX5Y626UFa5GNTt7vWTxa1RUrg/view) 64570 bytes, SHA256 4dfc2f94c17e122704ffb0b6bbabbf6a02424e26db5127ddf4878189d19b5729; independently 13/13 internal hashes, CRC and Drive metadata verified.

[Run 49407568679](https://github.com/oleg3479881328-code/F35/actions/runs/49407568679) SUCCESS: same URL/1920x1080 independent browser sessions, existing pinned F35 run-audit.mjs 706df95fdbea47d03e0e3bd9bc66a7e82677b2f9 captured 1634 DOM nodes/420 styles/40 scroll samples/47 animation records, reached end, framesNotProbed=0, settledDocumentAnimations=false. No F35 hover/navigation probe, no exact trigger inference, not a full LocalDesign ZIP. Dembrandt complements rather than replaces measured geometry/behavior. [Archive](https://drive.google.com/file/d/1Y0_Uv_6P40iZ5_qVeGzZsmRThbd1MjGv/view) 115552 bytes, SHA256 71c37214458eefd97c2643116591f8f6adb8c4f501a7d5f07c46791661855ead, 7/7 internal hashes, CRC and Drive metadata verified. Reuse exact existing test workflows; next known-token controlled fixture/font-readiness and contrast gate, bounded existing Site Model role mapping and responsive rendering QA. No production promotion, no user-site mutation, no replacement scanner/schema.

#### 2026-12-14 — Resumed: exact known-theme role verification, bounded PASS

[Design PR #18 checkpoint](https://github.com/oleg3479881328-code/F35/pull/18#issuecomment-7716486996). Controlled original fixture [run 49411857748](https://github.com/oleg3479881328-code/F35/actions/runs/49411857748) failed the strict aggregate-palette gate: exact background #f5f3f0 was omitted from palette despite remaining in raw cssVariables, occurrences and semantic background. Native extraction/export succeeded, fontsReady=true, Google lint 0 errors/0 warnings, 15/15 browser color observations at 1280/390/320, no overflow, contrast 14.711/7.005/9.064. [Exact archive](https://drive.google.com/file/d/1cVz_Fdf56M2mChnj3tv8FpxP-hbFkRT6/view) 115498 bytes, SHA256 a7832e20539e92ea0ba0034320fe59c319b31e737304563229b178ab841fb8ae, CRC/13 of 13 hashes/Drive readback verified. Do not trust aggregate palette as source of truth; require explicit role binding, root variable, matching painted occurrence and browser corroboration. Existing SiteTheme.colors has background/surface/text/muted/accent. Local [fixture verifier](https://github.com/oleg3479881328-code/F35/blob/ba2cf566d6865947488b14c0f500bed302fc9612/workflows/design-learning-pilot/verify_known_theme.py) and [QA report](https://github.com/oleg3479881328-code/F35/blob/dac5fd782474c1f1957881093ae67ae3e761543a/workflows/design-learning-pilot/known-theme-qa.json) exact Git blob readback match tested local files; 5/5 roles accepted, 5/5 invalid controls rejected. Fixed fixture only; no automatic semantic inference or actual engine import. Next existing Puck theme binding, isolated independent Site Instance, render/editor/restore QA. No new schema or production writes.
