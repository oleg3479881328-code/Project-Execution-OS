# SOFT — PROJECT.md

## Project

- Name: `SOFT`
- Type: umbrella software knowledge + project coordination
- Short description: единый проект для всех наработок, связанных с программным обеспечением — как нашего собственного софта, так и чужих программ, сервисов, инструментов и решений, которые мы изучаем, тестируем или используем.

## Purpose

SOFT нужен, чтобы всё программное находилось из одного места, но без бессмысленного копирования кода и живого состояния из уже существующих проектов.

В проект входят:

- наши программы, расширения, утилиты, прототипы и внутренние системы;
- сторонние программы, SaaS, developer tools, open-source решения и доноры;
- обзоры, тесты, диагностика, баги, рабочие решения, настройки и benchmarks;
- reusable-паттерны и готовые решения;
- установочные/экспортные пакеты, ZIP, screenshots, evidence and manuals;
- legacy software and duplicate-source normalization.

## System Entry Point

- https://github.com/oleg3479881328-code/Project-Execution-OS/blob/main/START_HERE.md

## Source Of Truth

- Canonical project entrypoint/routing: this `projects/soft/PROJECT.md`.
- Canonical SOFT Drive root: https://drive.google.com/drive/folders/1wlTvVm6UN0yYEzz_hDRCtNfu3LpXl04M
- Master software discovery index: https://docs.google.com/document/d/1yTWfazVPhs-AWdSsvS4Q6xyNd7bXKtqi6EvrmQMdAOk/edit
- Existing standalone repositories/projects remain authoritative for their own source code and live implementation state; SOFT links to them rather than duplicating them.

## Source Trail

- Google Drive parent historical software-project folder: https://drive.google.com/drive/folders/19l0KiyA70EZnTcMIztbBVOWG15geudhI
- Project Execution OS project registry: `projects/ROUTER.md`
- SOFT Drive Guide: https://docs.google.com/document/d/1DAErwDeXGAD6u7nqUn1dMFMui3LJsmbLw23cJUgsB-E/edit
- SOFT Source Map: https://docs.google.com/document/d/1qsoAXlHiZ-8W6_vzxTD2rNrZApBgfZfZRUWBNXQ0oCQ/edit
- Our Software Index: https://docs.google.com/document/d/1nzxaCsFTF7Z7VGFfYziysByeR63eMOELpDT5rBcTDHk/edit
- Third-Party Software Index: https://docs.google.com/document/d/1C-F_ukN2AlryP-_FxlJqFIKSbKjat8kzzMw8HsaSPH0/edit
- Duplicates & Legacy Cleanup Queue: https://docs.google.com/document/d/1lBpoB-bbj4ihk6VW_gny_XbdfYCVD8Im0u6z3OTaBuc/edit

## Google Drive Structure

- `00 — PROJECT GUIDE`
  - `01 — GUIDES & INDEXES`
    - `00 — READ FIRST` → `SOFT — DRIVE GUIDE — READ FIRST`
    - `SOFT — MASTER SOFTWARE INVENTORY`
    - `SOFT — DUPLICATES & LEGACY CLEANUP QUEUE`
  - `02 — SOURCE MAP` → `SOFT — SOURCE MAP`
- `01 — OUR SOFTWARE` → `SOFT — OUR SOFTWARE INDEX` + future durable artifacts when needed.
- `02 — THIRD-PARTY SOFTWARE` → `SOFT — THIRD-PARTY SOFTWARE INDEX` + future durable artifacts when needed.
- `90 — INBOX — TO SORT` — temporary intake only.

## Current Status

- Status: active
- Mode: collect + evaluate + reuse + build
- Phase: first cross-source software inventory completed; ongoing capture and legacy canonicalization.

## Done So Far

- Created and registered SOFT under Project Execution OS.
- Created the canonical Drive structure and new-chat Guide/Source Map.
- Performed the first broad software revision across PEOS GitHub projects, historical Drive software material and File Library software/reference corpora.
- Created Master Software Inventory with status labels and canonical links.
- Created separate Our Software and Third-Party Software indexes.
- Created a safe cleanup queue for duplicate/legacy material; no destructive cleanup was performed.
- Updated new-chat routing so software research starts from existing SOFT knowledge.

## Current Focus

Use SOFT as the software discovery/control plane. New chats should find what we already have before doing fresh research or creating another implementation.

## Next Practical Step

For the next software item: Master Inventory → correct index → canonical source → Existing Solution First → only then fresh research/build if needed. Promote meaningful new findings back into SOFT.

## Key Decisions And Constraints

- Existing Solution First is mandatory.
- Do not duplicate source code or live project state from standalone repositories merely to make SOFT complete.
- Durable file artifacts belong in SOFT only when a more specific canonical project folder does not already own them.
- Legacy/duplicate Drive material must not be deleted or consolidated before canonical comparison and explicit destructive approval.
- Historical machine/software inventories are evidence, not automatically current truth.
- Time-sensitive third-party facts such as pricing, licenses, features and limits must be revalidated from current official sources.
- Chat history is not canonical project memory.

## Shared local execution route — 2026-11-28

Before proposing Codex, Work, paid API or a new local agent for authorized Windows software operations, check [AI-HANDS-LOCAL-EXEC-001 — ChatGPT Plus local execution](https://github.com/oleg3479881328-code/Project-Execution-OS/blob/main/knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md) and the [AI Hands live state](../ai-hands/PROJECT_STATE.md). Verified bounded Blender, FFmpeg and installation-inventory jobs; no general desktop or arbitrary remote execution. Keep runtime authority in AI Hands; do not duplicate implementation in SOFT.

## OpenGame reference — research only

- 2026-11-29 — [OpenGame canonical reviewed reference](https://github.com/oleg3479881328-code/Reference-Idea-Library/blob/main/reviewed/2026-11-29-opengame-codex-game-studio.md): EXTERNAL / CANDIDATE / NOT INSTALLED. Local Codex + stdio MCP, HTML5/Three.js templates, playtest and optional MP4 trailer. Potential 3D previz/animation donor; no film or Blender replacement claim. Drive index write blocked (403) on this capture; this pointer preserves discovery.

## Craft Anything — candidate local integration (2026-11-30)

- Status: EXTERNAL / CANDIDATE / NOT TESTED; installation, current release, license, CLI/MCP and agent compatibility not independently verified.
- Sources: https://craft-anything.com/ ; https://github.com/storytold/craft-anything ; https://github.com/storytold/craft-anything/releases (source pointers from discussion; revalidate before use).
- Discussed capabilities: Study → Build → Check, website/application/game reconstruction, visual comparison and iterative correction; possible Ghidra and game-engine integrations. These are reported claims, not accepted capabilities.
- Owner correction: do not default to Codex as local execution intermediary. First reuse existing [AI-HANDS-LOCAL-EXEC-001](../../knowledge-library/verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md). Candidate route: ChatGPT → private GitHub Actions → existing AI-Hands Windows Runner → approved bounded Craft Anything CLI/API operation → logs/artifacts → QA. Runner is transport/executor, not a model; Craft Anything may independently require Claude Code, Codex or another supported AI backend. No second model needed for proven native-tool jobs does not establish the same for Craft Anything.
- Potential reuse: F12, LocalDesign, website reconstruction, Chrome extensions, software/game research. Compare with existing fingerprint workflow on an authorized fixture (Vesper only if permitted), geometry, fonts, responsiveness, functionality, cost and reproducibility. Do not replace accepted workflows before QA.
- Next gate: inspect official documentation and current AI Hands state/capability catalog; verify agent requirements and safe CLI/MCP interface; obtain scope approval for any new runner capability/install; isolated smoke test with synthetic fixture and evidence. No arbitrary shell, unrestricted desktop access or new bridge assumed. No installation or execution authorized by this capture.
- Canonical runner evidence and boundaries remain in AI Hands; this is a discovery pointer, not a new execution standard.

## Ghidra / GhidraMCP — reverse engineering candidate (2026-11-30)

- Status: EXTERNAL / CANDIDATE / NOT TESTED / NOT INSTALLED (installation not verified). Preliminary discussion, not an accepted capability.
- Official sources: https://ghidra-sre.org/ ; https://github.com/NationalSecurityAgency/ghidra ; third-party integration: https://github.com/LaurieWired/GhidraMCP .
- Ghidra: NSA-origin open-source software reverse engineering suite, Apache-2.0, free, local Windows support; disassembly, C-like decompilation (not original source), EXE/DLL analysis, function graphs, scripting/extensions and Headless Analyzer. Revalidate current release and prerequisites before installation.
- Potential use: authorized binary analysis, legacy software logic, undocumented formats, algorithm and architecture research, security analysis. Complements F12 browser/network analysis rather than replacing it.
- Existing Solution First: evaluate GhidraMCP before creating any custom bridge. Candidate architecture: authorized binary → Ghidra → GhidraMCP → compatible AI client (Codex/Claude Code); compatibility and permissions unverified. Also evaluate native headless analysis through existing AI Hands bounded execution route before adding another agent or bridge.
- Acceptance gate: inspect official documentation and integration license, confirm local prerequisites and existing runner capabilities, obtain approval for installation/new capability, test on a synthetic or authorized binary, verify decompilation/function results and reproducible logs. No installation, execution, or promotion to verified status authorized by capture.
- Cross-project discovery: this technical reference is reusable for SOFT, F12 and Craft Anything research; link here rather than duplicate unverified claims.

## Read Next

1. `PROJECT_STATE.md`
2. SOFT Master Software Inventory: https://docs.google.com/document/d/1yTWfazVPhs-AWdSsvS4Q6xyNd7bXKtqi6EvrmQMdAOk/edit
3. SOFT Drive Guide: https://docs.google.com/document/d/1DAErwDeXGAD6u7nqUn1dMFMui3LJsmbLw23cJUgsB-E/edit
4. Our Software Index: https://docs.google.com/document/d/1nzxaCsFTF7Z7VGFfYziysByeR63eMOELpDT5rBcTDHk/edit
5. Third-Party Software Index: https://docs.google.com/document/d/1C-F_ukN2AlryP-_FxlJqFIKSbKjat8kzzMw8HsaSPH0/edit
6. Duplicates & Legacy Cleanup Queue: https://docs.google.com/document/d/1lBpoB-bbj4ihk6VW_gny_XbdfYCVD8Im0u6z3OTaBuc/edit
7. `logs/latest.md`
8. `../../docs/EXISTING_SOLUTION_FIRST_STANDARD.md`
9. Google Drive SOFT root: https://drive.google.com/drive/folders/1wlTvVm6UN0yYEzz_hDRCtNfu3LpXl04M

## Small Business AI Platform — research candidate (2026-12-13)

[Canonical reviewed research and source trail](https://github.com/oleg3479881328-code/Reference-Idea-Library/blob/main/reviewed/2026-12-13-small-business-edge-ai-platform.md). One platform for small business websites, private portal, edge cameras, computer vision, thermal/IoT and business workflows. Third review 2026-12-13 narrows comparison: Frigate local AI baseline, OpenCCTV MIT ready-made video interface/gateway candidate, native camera events if compatible, and Nx Meta/3dEYE/Nevtech commercial benchmark. Reuse Website Creator official Payload tenant example only after dependency/security review (current manifest 3.89.0, tenant isolation unverified). Defer OpenRemote/Node-RED/fleet/thermal/CRM until a concrete gap. No client deployment, installation, or accepted new F35 capability. Resume comparative isolated acceptance in canonical card; do not repeat generic survey.
