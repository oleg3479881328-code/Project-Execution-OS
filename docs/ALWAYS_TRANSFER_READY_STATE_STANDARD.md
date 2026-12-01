# Always Transfer-Ready State Standard

## Purpose

This standard defines the minimum continuity model that keeps an active project transferable at any moment without requiring Oleg to remember to request a handoff.

A project should be able to move from one executor to another — Codex, ChatGPT, DeepSeek, another AI agent, or a human — without hidden explanation in chat.

This standard follows `docs/CANONICAL_LIVE_STATE_CHECKPOINT_STANDARD.md`: one live current state is primary; checkpoints are rare frozen recovery/audit artifacts; a chat boundary alone never creates a migration.

Knowledge capture and reuse follow `docs/KNOWLEDGE_SYSTEM.md`. Transfer-ready state and durable knowledge are different artifacts, but both are normal by-products of meaningful execution.

## Zero-State vs Active Execution

This standard starts after zero-state bootstrap.

Zero-state bootstrap is only:

```text
PROJECT.md
AGENTS.md    # optional for internal subprojects
```

After the first meaningful execution step, the project must become transfer-ready by adding:

```text
PROJECT_STATE.md
logs/latest.md
```

## Core Rule

Every meaningful project with an active execution layer must remain transfer-ready as a normal byproduct of work.

Transfer readiness is not a separate final handoff task.

After every meaningful work step, the executor must leave enough durable state for the next executor to continue without asking Oleg to reconstruct context from memory.

The primary mechanism is continuous maintenance of the single canonical live current state plus the current work log — not repeated migration snapshots.

At the same time, reusable knowledge must not be forced into current-state files. Verified fixes, repeatable procedures, durable decisions and reusable lessons belong in the narrowest canonical knowledge/decision/runbook artifact selected by `docs/KNOWLEDGE_SYSTEM.md`.

## Durable Interim Preservation Rule

Do not wait until the final report to preserve important current state or expensive-to-reconstruct learning.

During any long-running, multi-phase, benchmark-heavy, research-heavy, integration-heavy, or review-heavy task, preserve durable interim facts whenever the thread of work would be costly to reconstruct.

Normally this means updating the existing live state and work log when any of these occurs:

- a meaningful phase completes;
- a benchmark produces reusable partial results;
- a model comparison produces a provisional ranking;
- a blocker, fallback, or non-blocking failure changes the execution path;
- implementation is complete but validation is still running;
- validation is complete but publication or merge is still pending;
- the active branch, PR, issue, or reply surface changes;
- a reviewer posts an in-scope correction that future executors must see;
- execution remains active long enough that re-entry risk becomes material.

If the event also creates reusable knowledge — for example a verified fix, durable architecture decision, new do-not-repeat lesson, repeatable procedure, or important source/evidence trail — update the appropriate canonical knowledge artifact in the same flow instead of leaving it only in the state log.

Do not create a new frozen checkpoint for each such event. Create a checkpoint only when preserving an exact transition state has real rollback, audit, or handoff value under `docs/CANONICAL_LIVE_STATE_CHECKPOINT_STANDARD.md`.

The preserved state and knowledge must be durable and repository-visible or channel-visible. Do not leave important interim facts only in chat memory, terminal scrollback, or an executor's local workspace.

Preferred preservation order:

```text
update PROJECT_STATE.md when live state changed
-> update logs/latest.md when meaningful execution/validation occurred
-> update the narrowest existing knowledge/decision/runbook artifact when reusable truth changed
-> preserve reusable benchmark or research findings in a narrow durable file when needed
-> create a frozen checkpoint only when the checkpoint trigger is real
-> link preserved state/evidence from the active issue or PR when useful
```

If the project does not yet use `PROJECT_STATE.md` and `logs/latest.md`, use the narrowest existing durable state mechanism for that project, such as:

- a Notion `Current State` page/block and current Work Log;
- `AI_COORDINATION_STATE.md`;
- `AI_COORDINATION_LOG.md`;
- a scoped durable report in `docs/`;
- the active GitHub issue or PR comment thread.

Do not create documentation ceremony for trivial work.

## Live State Minimum Content

The canonical live current state should include only what a new executor needs to continue safely:

```text
Current Objective / Phase:
Verified Current State:
Completed:
In Progress:
Still Pending:
Known Failures / Blockers / Risks:
Current Branch / PR / Issue / Deployment:
Validated:
Not Yet Validated:
Superseded / Obsolete:
Next Safe Action:
Do-Not-Repeat Work:
Last Verified:
```

Use a compact factual style. Avoid long narrative summaries unless they reduce real re-entry cost.

## Minimal Continuity And Knowledge Loop

```text
before/re-entering work
-> search relevant project knowledge and prior verified solutions when applicable

work step
-> update PROJECT_STATE.md when current state or next action changed
-> record logs/latest.md when meaningful work or validation occurred
-> improve/capture durable knowledge during the work when reconstruction risk is material
-> create a checkpoint only for a real recovery/audit boundary
-> update PROJECT.md only if the project front door changed

before declaring meaningful work complete
-> run the final promotion/completion gate in docs/KNOWLEDGE_SYSTEM.md
```

Do not create documentation ceremony for trivial work.

Do not leave important durable state or reusable knowledge only in chat.

Do not create a migration merely because a chat ended or a new chat started.

## Active Minimum Set

For projects that already moved beyond zero-state bootstrap, the minimum transfer-ready set is:

```text
PROJECT.md
PROJECT_STATE.md
logs/latest.md
```

For Notion-first projects, use the equivalent:

```text
START HERE / Project Entrypoint
Current State
Current Work Log
```

Optional knowledge artifacts may exist when justified, but they must not replace the single live state.

## Maintenance Rule

Update the live current state and current work log after every meaningful step that changes one of these:

- current state;
- next action;
- implementation result;
- verification result;
- known blocker or risk;
- active file set;
- constraint or do-not-break rule;
- measured interim result;
- active branch, PR, issue, deployment, or reply surface;
- do-not-repeat completed work;
- an obsolete route or decision that could mislead a future executor.

Separately, update canonical durable knowledge when real work creates or changes reusable truth. Do not duplicate reusable knowledge into state files merely to satisfy continuity.

Update the project entrypoint only when the project front door would otherwise mislead a new executor.

## Completion Rule

Meaningful work is not fully transfer-ready merely because the implementation or answer exists.

Before reporting meaningful work as complete, verify both:

1. current state/next action is durably recoverable when it changed;
2. the knowledge promotion gate has been handled and no important reusable fix, decision, lesson or evidence remains only in temporary context.

If preservation cannot be completed, report that limitation explicitly instead of claiming full completion.

## Automatic New-Chat Continuation — owner reaffirmation 2026-11-29

The owner must never need to request a routine chat migration, handoff summary, or reminder to preserve active project work. This is mandatory across all projects and executors, not a project-specific preference.

**During execution:** after each meaningful change, including a partial run, failed test, new artifact, decision or blocker, update the existing canonical live state and relevant log/knowledge records proactively. Preserve valuable files according to `docs/FILE_ORGANIZATION_STANDARD.md`. Record exact recoverable artifact links/versions, validation scope, outstanding gaps, next safe action and do-not-repeat constraints. Verify the saved records and artifact accessibility; a successful write alone is insufficient. If persistence or access fails, record and disclose the precise blocker and which results remain unverified. Do not present an incomplete checkpoint as transfer-ready.

**At the first actionable message in a new chat or executor session:** when project identity is available from the active project context or request, autonomously enter via global `START_HERE.md` and the live router, then read the canonical project entrypoint, current state, and only the relevant current log, decisions, operation registry and source artifacts. Restore the actual current phase and continue the requested work without waiting for a special migration command, asking for already recoverable information, or repeating verified experiments. Use incremental re-entry where applicable; never let a stale chat summary override durable truth. If identity or necessary access genuinely cannot be resolved, disclose the narrow gap rather than guess.

**Completion gate:** before returning a meaningful work result, confirm that another authorized executor with no prior chat transcript can identify the current project, verified results, exact existing implementation/artifacts, open limitations, and next safe action via the canonical route. The ordinary response should identify any preservation blocker; no separate owner-requested documentation task is required. This is a documentation/readback acceptance gate, not permission to claim a live cross-chat test that was not performed.

Do not create a separate migration document, duplicate live state, or new automation for ordinary chat continuation. Use existing canonical sources and the normal first-message startup route. Automatic continuation means the executor restores context when invoked with the necessary access; it does not require an agent to run in an unopened chat.

**Owner reaffirmation — 2026-12-01 (universal):** ordinary new-chat continuation is a system obligation, not a service the owner must request. A project must not depend on a migration message, a pasted transcript, an owner-maintained handoff file, or recollection of previous work. At the completion gate, follow the actual stable entrypoint to the one current state and verify that its pointers, status and next action agree; if an entrypoint, branch or older handoff still presents a superseded next step as current, repair or explicitly mark it historical before claiming transfer readiness. Apply this to every project, agent and supported working interface, including F35, not just the project where the regression was observed. Distinguish documentary route verification from an independent fresh-session execution test; do not claim the latter unless performed.

## Transfer Test

An active repository-first project passes the transfer test if a new executor can read:

1. `PROJECT.md`
2. `PROJECT_STATE.md`
3. `logs/latest.md`

and then identify the next safe action without asking Oleg for missing context, while task-relevant reusable knowledge is discoverable through the project's normal routing/knowledge paths.

A Notion-first project passes when the executor can read:

1. `START HERE` / Project Entrypoint
2. canonical live `Current State`
3. current Work Log or latest relevant checkpoint

and continue safely.

Historical migrations are not default reading. They are consulted only when the live state points to one for recovery, audit, or transition evidence.

## Anti-Bureaucracy Rule

The goal is continuity and reuse, not paperwork.

Do not require five documents when one current state file and one latest log are enough.

Do not write long narrative summaries unless they reduce real re-entry cost.

Do not create empty folders or placeholder files just to satisfy ceremony.

Do not create chat-by-chat migration pages.

Do not create a new knowledge file when an existing canonical artifact can be improved.

## Related Standards

- `docs/KNOWLEDGE_SYSTEM.md`
- `docs/CANONICAL_LIVE_STATE_CHECKPOINT_STANDARD.md`
- `docs/PROJECT_MEMORY_STANDARD.md`
- `docs/PROJECT_BOOTSTRAP_STANDARD.md`
- `docs/PROJECT_LIFECYCLE_MODEL.md`
- `docs/PROJECT_ENTRYPOINT_STANDARD.md`
- `docs/PROJECT_STRUCTURE_STANDARD.md`
- `docs/CODEX_HANDOFF_STANDARD.md`
- `docs/EXECUTOR_CHANNEL_ACK_AND_PUBLISH_STANDARD.md`

## Final Rule

Keep the project continuously transfer-ready, capture reusable knowledge in the flow of meaningful work, and never make the owner reconstruct important state or lessons from chat history.