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

## Integrators, not builders — owner reaffirmation 2026-12-07

**We are integrators, not builders.** Our working presumption is that almost all technical needs already have an adequate existing solution or can be met by composing existing solutions. The owner's "99%" is an experience-based search heuristic, not a measured coverage statistic or a requirement to force unsuitable reuse.

Mandatory before proposing or implementing new software, workflows, orchestration, adapters, utilities or fixes:

1. Resolve the canonical route, existing project evidence, capability registry and F35 first. Reuse a verified operation immediately within its accepted scope; do not restart discovery.
2. If the need is not covered, look for an existing **complete solution or end-to-end workflow** before decomposing it into pieces to build. Check official/native capabilities, maintained open-source implementations, established integrations, CLI/API/MCP surfaces, examples, plugins, skills and templates. Prefer configuring a complete adequate solution over writing a new orchestration layer around individual tools.
3. When a complete solution is inadequate, compose the smallest set of existing components. Preserve their native engines and supported interfaces. Compare practical fitness, licensing, security, operating cost, maintenance, and actual execution evidence, not feature claims alone.
4. Treat new custom development as an exception: demonstrate the precise remaining gap and why existing ready-made alternatives cannot adequately fill it. Record the sources checked, rejected alternatives and the smallest proposed change. Obtain owner approval for the new approach before implementing it, unless already covered by an explicitly approved standard or execution scope. Do not treat “continue” or “do it” as blanket authority to invent a replacement workflow.
5. Once verified, preserve the invocable operation, parameters, version, tests, limitations and acceptance evidence in the existing owning implementation and registry. Reuse it on the next task. Do not clone a working provider into F35 merely to claim ownership.

**Success is the accepted end result with the least necessary custom development, not the amount of code written.** This rule governs all projects, chats and executors; it complements the DO NOT REPEAT DISCOVERY, evidence comparison, stop, and executable accumulation rules. It does not relax safety, authorization, licensing, verification or production promotion gates.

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

### Mandatory evidence-before-question gate — owner decision 2026-12-10

**No new chat is a new investigation.** This gate applies before any new or resumed project investigation, technical consultation, external research, experiment, implementation, delegation, or request to the owner or another expert/AI (including a proposed prompt that the owner would forward). It applies even when the project is new if the operation or question may already be covered by reusable system knowledge. A change of chat, executor, model, tool, donor or project name alone does not justify broad rediscovery.

Before taking that action, resolve the specific question or operation and establish a compact, source-linked reuse decision in the existing execution context (use the existing issue/state/log for meaningful work; no separate form, new file, or owner-facing ritual for a trivial task):

1. **Evidence:** actually open the applicable current project entrypoint/textbook or equivalent registry, relevant state/checkpoint, prior research/consultation, and relevant central capability/F35 entries when applicable. Use exact source pointers and inspect their contents; listing files, relying on chat memory, or merely saying “checked” does not pass.
2. **Classify each material question/operation:** answered / proven executable within scope / researched but not accepted / partially answered / genuinely missing / stale or changed / inaccessible. An answered technical question is not necessarily an accepted implementation. An accessible recorded answer must be reused even when its execution still needs targeted verification.
3. **Decision:** reuse the answer or operation as-is when applicable; resume unfinished execution at its documented checkpoint; verify only the specific changed or unproven part. If a necessary source is inaccessible, use the existing access-verification gate before escalation; absence of retrieval is not proof of absence of knowledge.
4. **Question authorization:** a proposed question to the owner, external expert, vendor assistant, or delegated agent must address an explicitly identified unresolved item, with the checked source pointers, why those records do not answer it, and the exact missing fact/schema/verification that would unblock the next step. Remove already answered items from a mixed question. If all items are answered, do not send or propose the question. Ask the owner only when the needed input/action cannot be recovered or executed through an authorized supported route. Do not disclose project context to an external consultant when a standalone technical question suffices; do not transmit restricted or unauthorized data.
5. **Resume:** the next action is the first unfinished applicable step, not a broad inventory, general research prompt, or repeat experiment. Preserve new evidence and update existing records so the next executor has the same answer and next step.

**Fail closed at the redundant action, not the whole task:** without the source-linked reuse decision, do not launch repeated discovery or propose an avoidable owner action. Retrieve the missing canonical evidence first, or proceed with independent verified work. Keep mandatory live authorization, current-resource checks, and acceptance/regression QA; record the concrete reason for any necessary repeat. Do not invent a capability or suppress fresh verification to satisfy this gate.

Regression cases for review:
- A prior technical consultation has recorded component-tree, layout, style, breakpoint and animation methods. A new chat proposes a broad prompt asking those same questions: **FAIL**. Reopen the records, reuse answers, separate known methods from actual write acceptance, and ask only a specific missing schema or behavior if the current task requires it.
- A new resource has a different measured structure, while the authoring operations are already known: reuse those operations, obtain fresh resource-specific evidence and diagnose the actual mapping gap. Repeating a general tool inventory is **FAIL**; required new-target measurement and scoped QA are **PASS**.
- Prior evidence is incomplete, inaccessible, or contradicted by a changed version: document the exact missing/changed item and retrieve or verify only that item. Claiming a fully proven solution from a consultation alone is **FAIL**.

This is a behavioral acceptance condition, not a claim that ordinary chat runtimes mechanically enforce repository instructions. A repeated violation must be treated as a system regression and corrected at the governing layer; test a fresh independent executor when available instead of treating a commit as behavioral proof.

## Mandatory discoverability and supersession gate — owner decision 2026-12-02

Applies to all projects, agents, chats and interfaces, as an extension of the DO NOT REPEAT DISCOVERY gate above.

- Before technical execution or requesting an owner action, resolve the task by operation and capability, not just the current project name. Follow the narrow domain route and consult the relevant entries in the [central capability registry](../capability-library/REGISTRY.md) and [F35 live executable-library state](https://github.com/oleg3479881328-code/F35/blob/main/PROJECT_STATE.md) for reusable executable work. Check the referenced current technical owner, accepted version, exact scope, evidence and live tool access. Do not scan all projects, and do not require the owner to name a known project or tool.
- A standard describing an older route is not proof that it is still the preferred route. Resolve explicit supersession and scoped decisions using the current authoritative source; do not treat newer dates alone as acceptance. A known candidate must not displace a validated route merely because it was copied into F35.
- The agent must acquire any supported input itself when authorized, including an already proven capture or measurement operation. Ask the owner only after checking the established route and establishing the exact missing prerequisite. A new target still requires fresh target-specific evidence and authority.
- When a verified method, capability, implementation location or decision changes, update its existing canonical record, relevant registry/index pointers, and directly affected active entrypoints or standards in the same work cycle. Mark superseded instructions historical or fallback with scope and replacement link; retain valid older evidence. Do not make a new migration document or copy a whole procedure across projects. If promotion/generalization is unfinished, expose the technical source and limits, not a false production claim.
- Acceptance before reporting completion: traverse from global START_HERE using a representative task phrased without internal project/tool names; verify that it reaches the current method, scope, exact source and next action without an obsolete owner prerequisite. Inspect directly affected routes for contradictory instructions and document any unresolved pointer/access gaps. Record the route verification in the existing state/log or review evidence. Static/documentary route checks are not proof that a new agent actually follows the route or that a runtime enforces it.

Regression: a URL-to-Wix task reached the 2026-11-15 manual Fingerprint intake although autonomous measured capture and official Origami had subsequent bounded evidence in F12. The central adapter now distinguishes active intake from legacy ZIP workflow; F35 supplies tested components only within their accepted scope. No universal unattended Wix transfer has been accepted.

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
