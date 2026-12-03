# What an AI FDE Does

## Mission

> Take a customer from a vague AI ambition to a **measured, production system that people actually use**, then leave behind something the customer can run.

Anthropic's FDE path states its goal as taking a customer *"from a first use case to a working pilot, on site."* AWS goes further. Its FDE Competency expects engagements to reach **production in 45–90 days**.

## Core responsibilities

```mermaid
flowchart LR
    A[Discover &<br/>qualify use case] --> B[Capture<br/>baseline]
    B --> C[Ground:<br/>data & context]
    C --> D[Orchestrate:<br/>agents & workflows]
    D --> E[Prove:<br/>evals, observability,<br/>security]
    E --> F[Pilot →<br/>production]
    F --> G[Drive adoption<br/>& find next workload]
    G -.-> A
```

| Area | What you actually do |
|---|---|
| **Discovery** | Interview stakeholders, map the workflow, find where time and money go, and turn vague asks into a scoped problem with a measurable outcome. |
| **Qualification** | Score use cases on value, feasibility, data readiness and risk. Say no to the bad ones. |
| **Baseline** | Measure the current process (time per task, error rate, cost) *before* building, so the pilot's ROI can be proven. |
| **Build (Ground)** | Connect models to enterprise systems: data stores, APIs, documents, identity, through MCP servers, connectors, and retrieval. |
| **Build (Orchestrate)** | Design agents and workflows with tools, memory, retries, recovery, and human-in-the-loop. |
| **Prove** | Build eval suites, tracing and observability, guardrails, security reviews, and audit trails that a risk team will sign off on. |
| **Ship** | Deploy into the customer's cloud with IaC, CI/CD, cost controls and runbooks. |
| **Adoption** | Train champions, run the launch, measure usage, and fix friction. Then find the next workload. |
| **Feedback** | Feed product gaps back to the platform team (lab or hyperscaler). |

## A typical week on an engagement

| Day | Typical activities |
|---|---|
| Mon | Stakeholder standup; review eval results from the weekend run; triage failure cases |
| Tue | Pair with the customer's engineers on an integration (e.g. an MCP server for an internal API) |
| Wed | Security/risk review session; update the threat model and data-flow diagram |
| Thu | Ship an iteration; run the regression evals; demo to the business owner |
| Fri | Champion enablement session; write the weekly status (metric vs baseline, risks, asks) |

## How it differs from adjacent roles

| Role | Primary output | Time horizon | Owns production? | Owns adoption? |
|---|---|---|---|---|
| Sales/Solutions Engineer | Winning demo, technical win | Weeks | No | No |
| Solutions Architect | Reference architecture, guidance | Weeks–months | Advises | No |
| ML / AI Engineer (product team) | Model or feature in own product | Ongoing | Yes (own product) | Indirectly |
| **AI Forward Deployed Engineer** | **Working system in the customer's environment + measured outcome** | **45–90 days per workload** | **Yes, with the customer** | **Yes** |
| Consultant | Strategy, roadmap | Months | No | Sometimes |

## Traits that matter

- **High agency in ambiguity.** There is no spec. You write it.
- **Customer empathy plus technical spine.** You can push back on a VP and still ship on time.
- **Product judgment.** You know what to cut so the pilot works.
- **Evidence over vibes.** Baselines and evals, not demos.
- **Writing.** Status reports, design docs and handoff runbooks are a large part of the job.
