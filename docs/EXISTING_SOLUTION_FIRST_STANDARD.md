# Existing Solution First Standard

## Purpose

This standard defines the mandatory reuse-first rule for Project Execution OS.

Before creating a new solution, the executor must first check whether an adequate existing solution already exists and can be reused or adapted.

## Core Invariant

Use this operating rule:

```text
Search before invention.
Adapt before rebuilding.
Build from scratch only when no adequate existing solution exists
or when adaptation is demonstrably worse for the current task.
```

Also use this execution refinement:

```text
Before custom diagnostics, workaround design, or low-level experimentation,
first search for an existing official or established solution and try the
standard path first.
```

Also assume:

```text
Assume that an adequate existing solution may already exist and check before creating a new one.
```

This is a mandatory working obligation, not a vague preference.

## Mandatory DO NOT REPEAT DISCOVERY Gate — owner decision 2026-11-30

This is a universal operating rule for all projects, domains, chats, agents, executors, automations, tools, integrations and ongoing work under Project Execution OS. It is not limited to the project or technology in which the regression was observed.

Before investigating, testing, configuring, installing, uploading, requesting an owner action, or restarting a workflow:

1. Resolve the current canonical standard, relevant project/system knowledge, verified evidence, latest state and checkpoint. Check whether the requested operation, discovery, input, setup or validation has already been completed.
2. Reuse applicable verified findings, artifacts, IDs, accepted methods and completed checkpoints. Continue from the first genuinely unfinished step; do not replay completed steps merely because the chat, agent, model or session changed.
3. Distinguish completed discovery from execution acceptance. A partial or failed step remains partial or failed; resume at its documented blocker or next safe action, not at the beginning. Never silently repeat a failed or potentially accepted mutation.
4. Do not ask the owner to resend known materials, reopen already documented panels, repeat setup, or reproduce evidence merely to restore agent context. Recover it from canonical sources yourself. If a necessary owner action is genuinely unavoidable, state the precise missing prerequisite and request only that action.
5. Repeat a check only when a material change, stale or insufficient evidence, changed resource/scope, changed version/permission, explicit owner request, regression signal, or required acceptance check makes it necessary. Identify the specific reason and use the smallest safe verification. Live tool/permission checks required by the Harness Engineering Standard and fresh target-specific safety/QA checks are not redundant discovery.
6. Preserve newly verified results, blockers, exact evidence and next safe action in the existing canonical record so a subsequent executor can continue without rediscovering them.

Required order: CURRENT CANONICAL STANDARD → EXISTING EVIDENCE AND CHECKPOINT → REUSE EXISTING SOLUTION/WORKFLOW → FIRST UNFINISHED STEP → QA/ACCEPTANCE → DURABLE CHECKPOINT.

Acceptance: a returning or new executor can locate applicable prior evidence and continue at the correct unfinished step without imposing avoidable repeat actions on the owner. Recording a rule is not proof of mechanical runtime enforcement; repeated violations are regressions to be corrected at the common governing layer.

Regression example: F12 native font-manager discovery and a list of 33 uploaded font records were already archived, but an agent asked the owner to reopen the manager again instead of continuing native font binding verification. The archived inventory establishes discovery, not successful binding on a different site. Only the genuinely necessary site-specific check and unfinished binding/QA remain.

## Scope

Apply this rule to:

- architecture choices;
- new code;
- bug fixing;
- integrations;
- tool setup;
- automations;
- UI or UX patterns;
- library and framework selection;
- project workflows;
- AI skills, plugins, agent modules, and adapters;
- Codex, VS Code, GitHub, Notion, Google Drive, and related working-system setup.

## Search Order

Check in this order unless the task clearly requires a different first source:

1. existing solutions already present in the current project;
2. central reusable knowledge in Project Execution OS or CKL;
3. official product or technology documentation;
4. official examples or reference implementations;
5. relevant GitHub repositories or open-source projects;
6. GitHub Issues or Discussions showing real fixes and edge cases;
7. manuals or technical guides;
8. community sources such as Reddit as supporting evidence for practical problems and workarounds;
9. only then a new custom implementation.

For operational troubleshooting, debugging, repair, or environment issues:

1. first try the official or established standard path;
2. only after that fails, move into custom diagnostics, speculative workarounds, or low-level experimentation;
3. if the standard path requires elevated permissions, a restart, a vendor reset flow, a system repair tool, or another known maintenance procedure, prefer that documented path before inventing a custom one.

## Domain-Mapping Gate

When the task enters a new or weakly understood domain, do not jump directly from the problem statement to implementation.

First build the smallest useful domain map:

1. identify the core concepts, entities, constraints, metrics, and vocabulary;
2. identify the established professional frameworks, standards, checklists, reference architectures, and tools already used in the domain;
3. identify the typical questions experts use to test assumptions and hypotheses;
4. decompose the problem into the smallest meaningful blocks before selecting a solution.

This gate exists to prevent plausible but non-standard custom design caused by incomplete domain knowledge.

## Reuse Ladder

Prefer solutions in this order:

```text
REUSE → CONFIGURE → INTEGRATE → ADAPT → BUILD
```

Definitions:

- REUSE — use an existing project/system solution with no meaningful change;
- CONFIGURE — use an existing product, framework, standard, or tool through supported configuration;
- INTEGRATE — connect proven components without rebuilding their core behavior;
- ADAPT — make bounded modifications to a proven donor pattern;
- BUILD — create a new custom solution only for the demonstrated remaining gap.

Do not treat build-vs-buy as a binary choice. A valid outcome may reuse most capabilities and build only the missing bounded portion.

## Evidence Comparison Gate

For non-trivial solution selection, compare credible candidates before committing. At minimum capture:

- what problem/capability each candidate actually solves;
- evidence of maturity or real-world use;
- compatibility with current constraints;
- implementation/adaptation cost and operational risk;
- what still remains custom;
- why the selected option is adequate for the current task or MVP.

Do not confuse popularity, model agreement, or marketing claims with evidence.

## Default Discovery Flow

For unfamiliar or strategic work, use this sequence unless a narrower standard applies:

```text
Problem
→ Internal Search
→ External Existing-Solution Search
→ Domain Map
→ Candidate Solutions
→ Evidence Comparison
→ Reuse/Configure/Integrate/Adapt/Build Decision
→ Plan
→ Execute
→ Verify
→ Capture Knowledge
```

The external search should prefer, in order: official standards/documentation, established frameworks/methodologies, reusable skills/templates/checklists, reference implementations/open source, proven tools/SaaS/APIs, known failure modes and practitioner evidence, and only then custom design.

## Stop Rule

Use this stopping rule:

```text
Search seriously, but stop when a sufficiently adequate proven solution has been identified for the current MVP or task.
```

Do not keep searching for a perfect option after a sufficiently good proven donor or pattern has been found.

## Adaptation Rule

When an adequate donor exists:

- adapt the minimum necessary;
- keep the adaptation bounded to the current task or MVP;
- prefer verified simplification over speculative optimization;
- record what was reused, what was adapted, and what still had to be custom.

## When Custom Work Is Allowed

A custom implementation is justified only when at least one of these is true:

- no adequate existing solution was found;
- existing options are incompatible with the current task constraints;
- adaptation would cost more risk, complexity, or time than a bounded custom solution;
- reuse would create unacceptable maintenance, security, licensing, or correctness problems.

If custom work is chosen, record why.

## Evidence Shape

For non-trivial tasks, separate:

- confirmed facts;
- existing solutions checked;
- donor patterns selected if any;
- assumptions;
- custom work that still had to be created;
- risks or follow-up validation.

## Required Propagation

This rule must remain visible in the places where humans and AI actually enter work:

- `START_HERE.md` routes into standards that enforce it;
- `docs/PROJECT_BOOTSTRAP_STANDARD.md` ensures zero-state projects inherit it;
- `docs/PROJECT_ENTRYPOINT_STANDARD.md` requires it in project constraints;
- `docs/RESEARCH_STANDARD.md` makes the search mandatory;
- `docs/CODEX_HANDOFF_STANDARD.md` requires explicit search expectations and reporting;
- `docs/REVIEW_STANDARD.md` checks that reuse was considered before custom work;
- project bootstrap artifacts and project `AGENTS.md` files should point to this standard briefly rather than copy it in full.
