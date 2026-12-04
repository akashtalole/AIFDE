# Engagement Lifecycle

A 90-day reference engagement. Compress it to 45 days for a well-scoped use case with ready data.

```mermaid
flowchart TB
    D0["Days 0–10<br/><b>Discover & Qualify</b>"] --> G1{Gate 1:<br/>Use case<br/>qualified?}
    G1 -- no --> D0
    G1 -- yes --> D1["Days 10–15<br/><b>Baseline & Charter</b>"]
    D1 --> D2["Days 15–35<br/><b>Ground</b>"]
    D2 --> D3["Days 30–55<br/><b>Orchestrate</b>"]
    D3 --> D4["Days 40–65<br/><b>Prove</b>"]
    D4 --> G2{Gate 2:<br/>Production<br/>ready?}
    G2 -- no --> D3
    G2 -- yes --> D5["Days 60–80<br/><b>Rollout</b><br/>shadow → assist → automate"]
    D5 --> D6["Days 75–90<br/><b>Adopt & Hand off</b>"]
    D6 --> G3{Gate 3:<br/>Value proven?}
    G3 -- yes --> N[Next workload]
```

## Phase detail

| Phase | Key activities | Outputs | Gate / owner |
|---|---|---|---|
| **Discover & Qualify** | Stakeholder interviews, process walk-throughs, sit with end users, list use cases, score them | Stakeholder map, use-case portfolio, [qualification scorecard](templates.md#use-case-qualification-scorecard) | **Gate 1**: exec sponsor agrees on the use case |
| **Baseline & Charter** | Measure the current process; agree on success metrics and go/no-go | [Baseline](templates.md#baseline-measurement-plan), [pilot charter](templates.md#pilot-charter) | Sponsor signs charter |
| **Ground** | Data audit, access, retrieval, MCP/gateway integrations, identity | [Data readiness](templates.md#data-readiness-assessment), integration design | Data owner signs off |
| **Orchestrate** | Workflow/agent design, HITL, reliability, deployment, IaC | Design doc, deployed staging system | Tech lead review |
| **Prove** | Evals, observability, threat model, red-teaming, guardrails | Proof Pack | **Gate 2**: [production readiness review](templates.md#production-readiness-review) (security, risk, ops) |
| **Rollout** | Shadow mode → assist mode → partial automation; monitor | Rollout log, metric deltas vs baseline | Rollback triggers defined |
| **Adopt & Hand off** | Champions, enablement, launch comms, ownership transfer | [Handoff package](templates.md#handoff-package), exec readout | **Gate 3**: value proven vs baseline |

## Anthropic's adoption framework, in practice

| Stage | Focus | FDE actions |
|---|---|---|
| **Activation** | Get the first real users to value fast (30-day activation plan) | Pick 5–10 pilot users, do white-glove onboarding, check in daily |
| **Enablement & launch** | Make it usable without you | Champions, training, quick-reference cards, office hours, internal launch comms |
| **Scale** | Expand use and find the next workload | Usage reviews, share success stories, propose use case #2 from the portfolio |

## Anti-patterns to avoid

| Anti-pattern | Fix |
|---|---|
| Building before measuring a baseline | No build until the baseline is captured |
| "Boil the ocean" first use case | Pick a narrow, high-frequency, measurable workflow |
| Demo-driven development | Evals gate every change |
| Prompt-enforced security | Enforce access in the tool/identity layer |
| FDE as permanent ops | Plan the handoff from day one; the customer owns the run |
| Declaring success at deploy | Success = adoption + metric delta vs baseline |
