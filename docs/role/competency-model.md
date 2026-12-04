# Competency Model

This plan trains eight competencies. They combine Anthropic's FDE path, AWS's Ground/Orchestrate/Prove pathways, the Claude certification blueprints, and what FDE interview loops test.

| # | Competency | Anthropic source | AWS source | Trained in |
|---|---|---|---|---|
| C1 | **Model & platform fluency**: capabilities, limits, model selection, cost/latency trade-offs | Core courses (AI capabilities & limits, AI fluency for builders, platform & model foundations, choosing a Claude model) | Bedrock model catalog | [Phase 1](../plan/phase-1-foundations.md) |
| C2 | **Prompt & context engineering**: structured output, long context, caching, context management | Claude Platform 101; CCDV-F "Prompt and Context Engineering"; CCA-F "Context Management & Reliability" | — | Phases [1](../plan/phase-1-foundations.md)–[3](../plan/phase-3-ground.md) |
| C3 | **Tooling & integration**: tool design, MCP, Agent Skills, Claude Code | Claude Code 101 / in Action, Intro to MCP, Intro to Agent Skills | Ground pathway | Phases [2](../plan/phase-2-builder.md)–[3](../plan/phase-3-ground.md) |
| C4 | **Enterprise grounding**: data access, retrieval, identity, business context | MCP, context engineering | **Ground** | [Phase 3](../plan/phase-3-ground.md) |
| C5 | **Agent orchestration**: workflows, multi-agent, memory, recovery, HITL | CCA-F "Agentic Architecture & Orchestration" (largest domain) | **Orchestrate**, AgentCore, Strands | [Phase 4](../plan/phase-4-orchestrate.md) |
| C6 | **Proof**: evals, observability, security, guardrails, policy | CCDV-F "Eval, Testing & Debugging", "Security & Safety" | **Prove** | [Phase 5](../plan/phase-5-prove.md) |
| C7 | **Delivery**: discovery, qualification, baseline, pilot design, production rollout | Delivery Methodology | 45–90-day production model | [Phase 6](../plan/phase-6-deliver.md) |
| C8 | **Adoption & influence**: champions, enablement, stakeholder management, finding the next workload | Driving Enterprise Adoption of Claude | Competency's "reusable frameworks" criterion | [Phase 6](../plan/phase-6-deliver.md) |

## Self-assessment rubric

Score yourself 0–4 on each competency in [Phase 0](../plan/phase-0-baseline.md), and again at the end of each phase.

| Level | Description |
|---|---|
| **0: Unaware** | Haven't used it. |
| **1: Aware** | Can explain the concept; followed a tutorial. |
| **2: Practitioner** | Built it myself on a toy problem; know the common failure modes. |
| **3: Deployer** | Built it against realistic constraints (real data, auth, evals, cost limits) and could defend the design to a customer's architect. |
| **4: Multiplier** | Have a reusable template/framework for it; can teach it; have done it more than once. |

**Target by week 24:** at least **3** on every competency and **4** on at least two. AWS's FDE Competency explicitly assesses partners on "the ability to reuse engineering frameworks across engagements", so level 4 is what partners are graded on.

## Evidence per competency

Each competency needs a **portfolio artifact** as evidence, not just a course certificate:

| Competency | Evidence |
|---|---|
| C1 | Model-selection memo with benchmark table (quality / latency / cost) on your own eval set |
| C2 | Prompt library with versioned prompts + structured-output schemas + regression tests |
| C3 | Published MCP server + an Agent Skill + Claude Code workflow (CLAUDE.md, hooks, subagents) |
| C4 | Grounded agent over a realistic enterprise dataset with per-user access control |
| C5 | Multi-step agent deployed on a managed runtime with retries, checkpoints and human approval |
| C6 | Eval harness (offline + online), tracing dashboard, threat model, guardrail config |
| C7 | Filled-in [engagement templates](../delivery/templates.md) for a simulated customer |
| C8 | Enablement deck + adoption metrics plan + "next workload" proposal |
