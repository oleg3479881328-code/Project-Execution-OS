# Projects Router

## Purpose

This is the specialized project registry/router for projects stored inside `Project Execution OS`.

It is a navigation node, not project state.

Enter here only after the global `START_HERE.md` and `docs/ROUTER.md` have selected project navigation, unless a narrower direct route already identifies the exact project entrypoint.

## Routing Rule

Choose the narrowest matching project and open its canonical `PROJECT.md`.

Do not read every project by default.

A project may route onward through its own routers, registries, indexes, collections, entities, or task-specific evidence. There is no fixed maximum depth.

## Registered Projects

- Google Colab / Google Cobal / Colab Pro / Media Automation / video URL to Google Drive / cloud media execution -> [canonical Drive project entrypoint](https://docs.google.com/document/d/1czVbEVqiN1fAK1_RwHkwYRDdAdT3nNiz/edit)

- AWS / AWS infrastructure / Olga Polo remote workstation -> `aws/PROJECT.md`
- Green Apple / `20260516-green-apple` -> `20260516-green-apple/PROJECT.md`
- AI Hands -> `ai-hands/PROJECT.md`
- Blender AI Production / Blender + ComfyUI + FFmpeg / AI-managed Blender production -> `blender-ai-production/PROJECT.md`
- ChatGPT Workspace Manager -> `chatgpt-workspace-manager/PROJECT.md`
- Codex -> `codex/PROJECT.md`
- ComfyUI / node-based AI image and video workflows -> [canonical Drive project entrypoint](https://docs.google.com/document/d/1_0DvJkGWfyj_n_-9zQM-r1wXU4rA_GITV_ch5J4I1Nk/edit) (project folder: [ComfyUI](https://drive.google.com/drive/folders/1EcQDeLLnJdIjMQ8V_9OxtslGH3QOSyZ2))
- Design Picker -> `design-picker/PROJECT.md`
- LocalDesign / Local Design Inspector / быстрый fingerprint 1280+390 или 1920+390 / выделение и копирование элементов -> [canonical LocalDesign PROJECT.md](https://github.com/oleg3479881328-code/LocalDesign/blob/main/PROJECT.md)
- DRAMATURG / Dramaturg / Universal Adapter / Chrome Extension / Fingerprint → Wix Studio -> [канонический START HERE проекта](https://docs.google.com/document/d/1FQl_32MxJRe6wGb_QWQA6bwaligmIBA1Inra5b0L5QQ/edit) (учебник готовых модулей: https://docs.google.com/document/d/1CT4eNiPzVMVllLmc5awTy8u3HrktwomSii-3Gp2JBOI/edit ; project folder: https://drive.google.com/drive/folders/1V7ryP0vVoarQkYQ4Uv18agXgNx8-0YuF)
- F35 / controlled execution system / executable capability library -> [F35 PROJECT.md](https://github.com/oleg3479881328-code/F35/blob/main/PROJECT.md)
- F12 / browser F12 / DevTools Network — independent project (scope not yet confirmed) -> [F12 PROJECT.md](https://github.com/oleg3479881328-code/F12/blob/main/PROJECT.md)
- FLOW / Google Flow / cinematic AI video productions and creative worlds -> [canonical Drive project entrypoint](https://docs.google.com/document/d/1Mu9CYKvVDS3NFAWOIdGTpDLfKfK63X0_CHuSdqe3NBE/edit) (project folder: [FLOW](https://drive.google.com/drive/folders/1646t32g4ADEZQbU6CcY2CRGvcCpkZIgn))
- Olga Polo / Olga Polo Weddings / Olga Polo Weddings Web -> `https://github.com/oleg3479881328-code/olga-polo-weddings-web/blob/main/PROJECT.md`
- Personal Secretary OS / personal secretary / secretary / assistant mode -> `personal-secretary-os/PROJECT.md`
- Reels Factory MVP -> `reels-factory-mvp/PROJECT.md`
- SOFT / software umbrella -> `soft/PROJECT.md`
- Showit / Showit API / Showit Universal API -> [canonical Drive project entrypoint](https://docs.google.com/document/d/1ZJZ0pE123K7z2BcafSTqKh1lQric2VSEkgsJ-favOpg/edit) (project storage: [Showit API Drive root](https://drive.google.com/drive/folders/1EZvK_GobbYYFP87PmX8hXS3LVI7ZKg5f))
- SOLANA / Crypto-Web3 umbrella -> `https://github.com/oleg3479881328-code/SOLANA/blob/main/PROJECT.md`
- TikTok Research Sorter -> `tiktok-research-sorter/PROJECT.md`
- Tusia / Tasha Hurley Weddings -> `tusia-tasha-hurley/PROJECT.md`
- Website Creator / website creation / website production / site building / создание сайтов / проект создания сайтов -> `website-creation/PROJECT.md`
- WIX STUDIO TWO / Wix Studio 2 / Origami / native Wix Studio Two production -> [универсальный учебник и проектный START HERE](https://docs.google.com/document/d/1ferA035z1_Lc7kPr-qNozCJEN2zpItLOylYs196OAmI/edit) (папка проекта: https://drive.google.com/drive/folders/19xduM5ml7zGyoVrCllJU7_OM8lhuurXC)
- Циолковский / Есенин / Лермонтов archival research -> `tsiolkovsky-yesenin-lermontov-research/PROJECT.md`
- VERCEL EDITOR / Vercel visual editor / универсальный редактор Vercel -> [canonical Drive project entrypoint](https://docs.google.com/document/d/1WFP7cdO5yu2-tG-P_UbqKSRnxTNG2ZGCnguLpgH50fA/edit) (project folder: https://drive.google.com/drive/folders/1CaxNXYXgSIZx2_-nLjuMGxW9Gr5bbhBM)
- Visitor Analytics Control Plane -> `visitor-analytics-control-plane/PROJECT.md`

## External Project Rule

A project does not need to live physically under this directory to participate in the routing tree.

When an externally stored project needs central discovery, add a short registry route to its canonical durable entrypoint or to a smaller dedicated router. Do not copy the external project's changing state into this registry.

## Child Router Rule

When one project or project collection grows large enough that direct navigation becomes noisy, create the smallest useful child router/index inside that scope.

Examples may include:

```text
project
→ weddings router
→ wedding
→ vendors router
→ vendor dossier
```

or any other hierarchy justified by the real information architecture.

Do not create empty child routers merely in anticipation of possible future scale.

## Boundary

This file stores navigation only.

Do not place detailed project status, history, implementation plans, credentials, logs, task payloads, or reusable knowledge content here.

Each project's `PROJECT.md` and linked durable artifacts remain authoritative for that project's state.

## Maintenance Rule

Add, rename, move, or retire a route when the corresponding canonical project entrypoint changes.

Verify the target exists before registering it.

## Final Rule

`START_HERE.md` is the global door.

`docs/ROUTER.md` is the projects-level map.

This file is the projects-level map.

Select one project, continue recursively as needed, and load only the minimum context required for the active work.
