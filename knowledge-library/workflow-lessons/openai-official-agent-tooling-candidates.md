# OpenAI official agent tooling — integration candidates

Date: 2026-12-15
Type: workflow-lesson / donor comparison
Lifecycle: candidate (source-checked; not active or executable acceptance)
Scope: Project Execution OS, F35, cross-project agent execution, review and interface integration.

## Sources

Original reference: Sergey Pimenov, 2026-12-14, [collection](https://t.me/ai_rostov/2247). The ten official repository landing pages below were independently opened on 2026-12-15. Original post is an intake reference, not authority for runtime claims.

| Official source | Potential use | Preliminary priority |
| --- | --- | --- |
| [openai/codex](https://github.com/openai/codex) | Coding executor; noninteractive CLI, SDK and app-server routes | Very high |
| [openai/plugins](https://github.com/openai/plugins) | Reuse existing Codex skills/integrations before creating adapters | High |
| [openai/codex-plugin-cc](https://github.com/openai/codex-plugin-cc) | Codex from Claude Code for review, adversarial review, rescue/delegation; check actual host and auth | High |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | Official implementation recipes and examples | High |
| [openai/openai-agents-python](https://github.com/openai/openai-agents-python) | Agent handoffs, guardrails, tracing, Python workflows | High |
| [openai/openai-agents-js](https://github.com/openai/openai-agents-js) | TypeScript/JavaScript agent workflows and voice agents | High |
| [openai/codex-security](https://github.com/openai/codex-security) | CLI/SDK security finding, validation and remediation | Very high |
| [openai/symphony](https://github.com/openai/symphony) | Isolated task-driven implementation runs and orchestration | Very high |
| [openai/mcp-extensions](https://github.com/openai/mcp-extensions) | Native-feeling ChatGPT plugin UI and resource interactions | High |
| [openai/openai-cli](https://github.com/openai/openai-cli) | API calls, structured outputs, image/speech and command-line workflows | Medium |

Additional technical source pointers: [Codex docs](https://developers.openai.com/codex/), [Codex SDK](https://developers.openai.com/codex/sdk/), [Codex app-server](https://github.com/openai/codex/tree/main/codex-rs/app-server), [Sign in with ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source). Verify current version, licensing, authentication and entitlements before implementation.

## Reuse decision and architectural hypotheses

- Keep Project Execution OS authoritative for policy, routing, project memory, approvals and acceptance. Keep existing F35 operations and accepted execution routes as-is. No new orchestrator or adapter is authorized by capture.
- First inspect Symphony's native task-tracker and workspace lifecycle. Its Linear demonstration alone did not establish native GitHub Issues support; subsequent official Elixir README confirms a built-in GitHub Issues adapter, but live acceptance and Notion support remain unverified. Candidate for isolated orchestration; do not assume it can dispatch GitHub Actions or arbitrary executors without adaptation.
- Codex exec for bounded jobs, SDK for programmable agent calls, app-server for session/event/approval lifecycle and potential dashboard integration. Prefer official surfaces over custom shell transport. Subscription-backed auth is a candidate only for supported integrations; never assume API usage or unattended runs are included in ChatGPT Plus.
- MCP Extensions is a candidate for ChatGPT-native Project Execution OS interface (sidebar, file views, mentions and forms), alongside the existing external dashboard concept. Actual host availability and plugin deployment permissions remain unverified.
- Review and Security are candidate executors under existing Review Standard, not replacements for deterministic tests, human approval or security gates. Code review is not independent assurance merely because a second agent runs it.
- Agents SDKs are optional when a single agent or deterministic workflow is insufficient. Cookbook and official plugin catalogue are discovery donors, not mandatory dependencies. Exact catalogue count from the post (64) was not independently counted.

## Costs and risks

Public source access does not imply free inference, unlimited usage, subscription eligibility or free hosting. The earlier review noted an API-key-based Codex Security GitHub Actions example with an indicative $5 scan budget; treat as an example, not a cap or current pricing commitment, and recheck upstream before any spend. No API calls, installations, deployments or paid actions performed for this capture. Verify each license, permission boundary, secret handling, isolation, cancellation, idempotency and evidence retention before a pilot. Do not grant broad repository/PC permissions to a candidate.

## First unfinished step (only on explicit continuation)

1. Recover existing executor/orchestration checkpoints, relevant capability registry and F35 implementation. Compare by specific operation, reuse already accepted paths, and avoid repeating prior tests.
2. Read pinned Symphony spec/reference and Codex native exec/SDK/app-server docs; determine minimum supported task-tracker route, authentication and compatibility with existing GitHub/Notion coordination. No custom bridge until gap proven.
3. Check current supported subscription auth versus API billing, with explicit cost and approval limits; inspect MCP Extensions and existing Plugin Creator route.
4. Compare existing Review Standard with official review/security tools; run only authorized isolated fixtures, testing actual outputs, negative permission cases, failure recovery and cancellation. No live project changes.
5. Record versioned invocation, evidence and limitations in the existing owning artifact. Promote only after accepted end-to-end QA; keep candidates separate until then.

## Related canonical nodes

- [Harness Engineering Standard](../../docs/HARNESS_ENGINEERING_STANDARD.md)
- [Existing Solution First](../../docs/EXISTING_SOLUTION_FIRST_STANDARD.md)
- [Review Standard](../../docs/REVIEW_STANDARD.md)
- [Agent Quality Scorecard](../../docs/AGENT_QUALITY_SCORECARD_STANDARD.md)
- [Capability registry](../../capability-library/REGISTRY.md)
- [F35 current engineering state](https://github.com/oleg3479881328-code/F35/blob/main/PROJECT_STATE.md)
- [Existing verified local execution route](../verified-technical-solutions/chatgpt-plus-local-execution-via-github-runner.md)

## Triggers / do not load

Load when selecting agent execution, task orchestration, Codex programmatic integration, official plugin donors, independent review/security or ChatGPT-native interfaces. Do not load for unrelated tasks or treat as permission to implement. Source verification is not integration QA; no production promotion, approved architecture change or completed functional test.

## Symphony pilot — 2026-12-15

Owner authorized bounded testing. [Current official Elixir README](https://github.com/openai/symphony/blob/main/elixir/README.md) documents native GitHub Issues/Jira/Asana/GitLab adapters, required-label filtering, host-side tracker tools and Phoenix dashboard/API. GitHub scope config: tracker.kind github, provider.repo owner/repo, explicit open/closed states; native github_api authority is limited by token permissions, not only configured repo. Blocked map is in-memory and clears on restart. [SPEC](https://github.com/openai/symphony/blob/main/SPEC.md) and [nightly source pin](https://github.com/openai/symphony/commit/be10a1b79df723d6d7612b5651c8522704dafb2e). Official Linux executable contains runtime; requires Codex and tracker auth for live work. Local ChatGPT probe: git present, elixir/mix/mise/codex/docker not found on PATH; git ls-remote failed DNS. Existing F35 hosted pilot path reused: [isolated workflow](https://github.com/oleg3479881328-code/F35/blob/ee045f2a4702137995821bbd1ede961935ee5a75/.github/workflows/symphony-native-pilot.yml) checks official nightly digest/source identity and native missing-workflow rejection; no tracker/AI token, no live issue execution. Push commit ee045f2a4702137995821bbd1ede961935ee5a75. [Hosted run 49645847952](https://github.com/oleg3479881328-code/F35/actions/runs/49645847952), job 152904983077, terminal FAILURE, overall PARTIAL. Ubuntu 24.04.5 downloaded official release id 389513981 asset symphony-nightly-linux_x86_64; digest independently matched release metadata SHA256 08d7aac26747fdc14022ade870cf7e530a6343ab92a040f39a4294b27a0cd5af. Native CLI launched, printed engineering-preview warning requiring explicit acknowledgement of absent usual guardrails, exited 1. Missing-workflow validation was not reached; smoke assertion expecting missing-path text failed. The startup safety warning is confirmed, not successful service boot. No model invocation or tracker credential. Do not repeat accepted download or claim missing-workflow guard PASS. Next use isolated no-credential invalid-workflow test with explicit preview acknowledgement only if safe; actual agent test requires separately verified sandbox, least-privilege disposable repository and supported Codex auth. Official native GitHub live E2E is documented in elixir/README.md. No production merge, no custom tracker adapter, no changes on owner PC.
