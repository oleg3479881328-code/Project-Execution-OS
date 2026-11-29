# ChatGPT Plus — December 2026 usage strategy

Date: 2026-11-29
Type: workflow-lesson / cross-project operating strategy
Lifecycle: candidate — owner requested durable preservation; post-rollout measurements pending; not a mandatory standard.

## Confirmed provider facts (checked 2026-11-29)

OpenAI announces a December 2026 shared token-based allowance across ChatGPT and Codex on Plus, Pro and Business. More advanced models and complex tasks generally consume more; ordinary Instant chat does not draw from the shared allowance. Settings → Usage shows remaining combined usage and reset times. Eligible credits, upgrade or reset are options if the allowance is exhausted. Codex and Work share allowance/credits; uploads, image generation and voice can have separate limits. Do not equate Instant with unlimited agentic tool use. Exact Plus allowance, reset schedule for this account and treatment of complex connector/tool calls in Instant must be checked after rollout.

Official sources:
- https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits
- https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- https://community.openai.com/t/do-not-introduce-token-based-usage-limits-to-regular-chatgpt-conversations-in-december-2026/1418640/3

## Proposed operating strategy

Retain Plus ($20/month baseline discussed; verify current checkout prices before a purchase). Use GPT-6.2 Instant as default for ordinary conversation, project navigation, approved workflow selection, documentation, existing-solution research, bounded GitHub/Drive operations, and clear Codex handoffs. Use Medium for materially harder analysis and High for difficult diagnostics, architecture, ambiguous decisions and quality-critical work. Escalate when evidence, correctness or acceptance requires it; do not sacrifice QA to save tokens. Codex and Work execution count separately from the chat-mode workload mix but against the shared allowance.

Suggested initial workload mix by number of chat tasks (not tokens, not measured performance): Instant 80%, Medium 15%, High 5%. Not a rigid target.

Preliminary suitability estimates, not benchmarks:
- Strong: project/idea discussion, documentation, restoring project context, existing-solution search, Codex task briefs, GitHub/Drive, approved local workflows.
- Conditional: Wix, Figma, Stitch, video editing/directorial analysis; choose model according to complexity, tools and QA.
- Prefer stronger reasoning: complex debugging, new architecture, unresolved technical tradeoffs.

## Existing Project Execution OS leverage

Follow START_HERE → live router → canonical task source, then existing solution → existing tool/workflow → execution → acceptance. Reuse durable knowledge and selective context; avoid repeated analysis, giant unrelated context and re-implementing known tools. ChatGPT is the coordinator; invoke approved deterministic tools/executors for implementation when suitable. Do not claim that tool execution is necessarily exempt from plan limits.

Existing verified local execution:
- [AI-HANDS-LOCAL-EXEC-001](../verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md): bounded authorized Windows jobs from ordinary ChatGPT via GitHub Runner. Not general remote shell; verify runner readiness, task authorization and acceptance.
- [CHATGPT-BROWSER-READ-001](../verified-technical-solutions/chatgpt-browser-read-only-tab-context.md): ordinary-chat tab context, read-only, no guarantee of permanent availability.

Other existing workflows discussed: Google Colab for heavy video file processing; GitHub/Codex handoff; native connectors for GitHub and Drive; Wix/Figma/Stitch workflows. Locate the live canonical route and verify tool availability rather than assuming universal access.

## Validation: first week of December 2026

After rollout, compare representative actual work in Instant, Medium and High. Record task type, model/mode, tool route, usage before/after where visible, completion and QA result, corrections/retries, and any separate tool limit. Check Settings → Usage. In particular, test ordinary Instant plus connector reads and approved local runner workflows; distinguish plain chat from agentic actions. Measure Codex/Work impact separately when possible. If usage telemetry is aggregated, mark attribution uncertain. No current account quota or actual savings are yet established.

Remain on Plus initially; only consider paid credits or higher subscription if measured successful task throughput and sustained allowance exhaustion justify cost. Previous discussion mentioned Pro tiers at $100/$200/$500; these are historical discussion figures, not a purchase recommendation; verify current official pricing and entitlements. Reassess after real workload results. No upgrade or automated monitoring has been authorized by this capture request.

## Scope and triggers

Applies to cross-project ChatGPT Plus / Codex model selection, shared allowance and cost-efficiency discussions. Load when selecting reasoning effort, evaluating usage limits, or deciding whether to upgrade. Do not load for unrelated tasks or treat as a provider guarantee. Recheck official policy as it changes. This is a candidate strategy, not a validated performance benchmark or a mandatory system standard.

Related: [Knowledge System](../../docs/KNOWLEDGE_SYSTEM.md), [Agent Quality Scorecard](../../docs/AGENT_QUALITY_SCORECARD_STANDARD.md), [Context Assembly](../../docs/CONTEXT_ASSEMBLY_STANDARD.md).
