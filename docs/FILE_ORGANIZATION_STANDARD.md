# File Organization Standard

## Purpose

This is the global file-placement rule for all durable work performed through Project Execution OS.

Its purpose is simple: do not create a mess. Every persistent artifact must be placed deliberately and cleanly.

## Scope

This standard applies whenever work creates, saves, imports, uploads, exports, copies, or updates a durable artifact in any storage layer, including:

- Google Drive;
- local folders;
- Git repositories and GitHub;
- Notion attachments or linked files;
- generated documents, spreadsheets, presentations, PDFs, images, archives, exports, and backups.

It applies to project work and to non-project work.

## Core Rule

Before creating a durable file, determine its correct destination.

Do not create persistent files in:

- the root of Google Drive;
- the root of a computer or workspace;
- random folders;
- unrelated project folders;
- temporary locations that are later mistaken for canonical storage.

Use the narrowest correct existing folder. If no suitable folder exists, create a logical subfolder inside the correct parent location before creating the file.

## Central Storage Architecture — Owner Decision 2026-10-17

Google Drive is the central durable storage and organizational home of Project Execution OS: project catalogue, project memory, project entrypoints, current state, decisions, reusable working knowledge, documents and assets. This is a system-wide owner decision, not an optional assets-only configuration.

GitHub remains the canonical engineering layer for source code, commits, pull requests, tests, versioned technical execution and code-adjacent artifacts. Notion may remain a connected coordination/view layer but must not create an independent competing source of truth. Link canonical records instead of cloning them.

Existing GitHub-resident standards and technical artifacts retain their current file-level authority until each is deliberately migrated, cross-linked and acceptance-checked. Central Drive storage does not authorize guessing which of several Drive copies is canonical. Preserve stable bootstrap access during migration.

## Global Google Drive Persistence Rule

Chat, model memory, temporary runtime storage, and local session folders are not durable file storage.

Whenever work produces a file or package that has continuing value and another human or AI executor may need later, preserve a durable copy in Google Drive before treating the work as safely retained.

This rule applies globally across Project Execution OS, not only to a specific project.

Examples include:

- ZIP archives and export packages;
- design extracts and evidence packages;
- generated documents, spreadsheets, presentations, PDFs, images, audio, and video;
- technical specifications and migration packages when a file copy matters;
- source bundles, backups, snapshots, and reproducibility artifacts;
- uploaded reference files that become important to ongoing work.

Storage routing:

1. Project-specific durable files belong inside that project's Google Drive folder tree.
2. Cross-project, reusable, infrastructure, or system-wide artifacts belong under the global `System Artifacts` folder.
3. The global `System Artifacts` folder is: `https://drive.google.com/drive/folders/17HCaGyRQsauU5f5r9HwnCksOr4IlV4t_`.
4. Do not duplicate a file into both locations without a real reason. Prefer one canonical Drive copy plus durable links from Notion, GitHub, or project entrypoints.
5. Text or code whose canonical source is GitHub or Notion may remain canonical there, but any valuable generated/downloadable file artifact must not exist only in chat or temporary runtime storage.

The executor should perform this persistence step proactively. The owner should not need to say “save this to Drive” each time.

## Google Drive First — Owner reaffirmation 2026-11-28

Mandatory across new chats, agents and projects: save all valuable deliverables and working materials needed for future reuse to the correct Google Drive folder proactively. For media this includes final videos, full-quality masters, useful derivative clips, editable timelines, manifests, QA reports and reproducibility packages. ChatGPT file storage and runtime workspaces are temporary processing/staging only, not the delivery or archive destination. Do not substitute a sandbox download link for durable Drive delivery. Before reporting delivery complete, verify Drive file ID, destination parent, size and available integrity evidence; provide a direct Drive link. After verified persistence, release temporary runtime resources and clean up regenerable working copies when safe and supported; do not delete original user files or unverified unique outputs. GitHub canonical source code and standards retain their existing authority.

For oversized outputs, check the actual input and output connector limits separately before rendering/upload. On 2026-11-28, a 218,939,536-byte master could not be uploaded in one file through the ChatGPT Drive connector (100 MiB outgoing limit) or the mounted file library. Do not silently reduce quality or call a smaller preview the master. Use an existing supported cloud route for intact delivery where available; if blocked, explicitly report the limitation and preserve a recoverable byte-exact archive with ordered parts and checksum manifest when appropriate, clearly distinguishing it from a playable single MP4. Do not repeatedly retry a confirmed size-limit failure. For video-specific delivery and QA follow [AI VIDEO EDITING — UNIVERSAL WORKFLOW](https://docs.google.com/document/d/1cwHf8H7_f9OrZYoAyWjkZ-Dv_aKw2ijREIIH_VgqQIA/edit).

## Canonical Placement Rules

1. Keep all files belonging to one project inside that project's folder tree.
2. Use descriptive folder names and descriptive file names.
3. Keep one canonical working version of each document.
4. Store temporary files separately from canonical files.
5. Store exports separately from editable source files.
6. Store backups separately from active working files.
7. Do not create duplicate copies merely for convenience when a link to the canonical file is sufficient.
8. When a file has already been misplaced, move it into the correct folder before continuing normal work.

## Non-Project Work

When a durable artifact does not belong to an existing project:

1. identify the correct general-purpose parent folder;
2. use or create a clearly named subfolder;
3. route reusable or system-wide artifacts under the global `System Artifacts` folder;
4. if the correct destination is still unclear, ask the owner before creating a persistent file;
5. do not silently fall back to the root of Drive or another random location.

## Tool Limitation Rule

If the available connector or tool cannot create or move a file into the correct destination:

1. do not silently scatter the file elsewhere;
2. state the limitation clearly;
3. ask the owner for the minimum manual action required, or provide a temporary local artifact explicitly marked as temporary;
4. continue only after the canonical destination is clear.

## Temporary Workspace Rule

A runtime workspace such as `/mnt/data` may be used for temporary generation, validation, conversion, or download delivery.

Files in a temporary runtime workspace are not canonical storage. When a durable copy is needed, place it into the correct persistent Google Drive folder before treating the artifact as safely preserved, or explicitly tell the owner that only a temporary copy exists because persistence was technically blocked.

## Final Rule

Create deliberately. Store canonically. Persist valuable file artifacts to Google Drive. Keep folders clean. Do not spread files around.