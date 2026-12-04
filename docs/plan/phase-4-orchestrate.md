# Phase 4: Orchestrate (Weeks 12–15)

**Competency:** C5 Agent orchestration
**AWS:** **Orchestrate pathway**, AgentCore, Strands · **Anthropic:** agents & workflows; CCA-F "Agentic Architecture & Orchestration" (its largest domain)

> *Orchestrate*: make agents, tools, workflows, identity, and recovery dependable.

## Week 12: Workflow vs agent

**Learn:** Orchestrate pathway modules; "building effective agents" patterns (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer)

**Build**

- [ ] Design the FNOL triage flow. Decide **which steps are deterministic workflow and which need agent autonomy**, and justify each
- [ ] Write it up as a design doc: state machine, tools per step, failure modes, where a human approves

## Week 13: Build the triage agent

**Build**

- [ ] Steps: intake → extract (Phase 1) → policy lookup (Phase 3) → coverage check → severity score (Skill) → fraud signal check → route + draft note
- [ ] **Human-in-the-loop**: payouts above a threshold and SIU referrals require supervisor approval. The agent pauses and resumes
- [ ] Structured hand-offs between steps (typed state, not free text)

## Week 14: Reliability & recovery

**Build**

- [ ] Retries with backoff, timeouts, idempotency keys on write tools
- [ ] Checkpointing so a crashed run resumes and doesn't start over
- [ ] **Memory**: per-claim session memory and longer-term adjuster preferences (AgentCore Memory or your own store). Decide what must *not* be remembered
- [ ] Multi-agent variant: an orchestrator plus a specialist "coverage analyst" subagent. Measure whether it actually beats a single agent on your evals. Often it doesn't, and that is a useful finding

## Week 15: Deploy

**Build**

- [ ] Deploy to a managed runtime: **AgentCore Runtime** (or Claude Managed Agents on Bedrock, or a container on ECS/Lambda)
- [ ] **IaC** (CDK or Terraform) for everything: runtime, gateway, KB, IAM roles, budget alarms
- [ ] CI/CD: on PR, run unit tests + eval smoke suite; on merge, deploy to staging
- [ ] Cost model: tokens per claim, cost per claim, monthly projection at Harbor Mutual volume

## Exit criteria

| Check | Evidence |
|---|---|
| Justified workflow/agent boundary | Design doc |
| HITL approval works end to end | Demo recording |
| Survives failures | Chaos test: kill mid-run, resume |
| Deployed via IaC with CI/CD | `infra/` + pipeline |
| Cost per claim known | Cost model sheet |
