# 24-Week Plan

**Time budget:** ~10–12 hours/week, about 260 hours total, while working full time. To go full time, compress it to 8–10 weeks by doing about three plan-weeks per week.

## Structure

```mermaid
flowchart LR
    P0["Wk 0<br/>Baseline"] --> P1["Wk 1–3<br/>Foundations"] --> P2["Wk 4–7<br/>Builder toolkit"]
    P2 --> P3["Wk 8–11<br/><b>Ground</b>"] --> P4["Wk 12–15<br/><b>Orchestrate</b>"] --> P5["Wk 16–19<br/><b>Prove</b>"]
    P5 --> P6["Wk 20–22<br/>Deliver<br/>(capstone)"] --> P7["Wk 23–24<br/>Certify &<br/>interview"]
```

| Phase | Weeks | Competencies | Anthropic | AWS | Exit artifact |
|---|---|---|---|---|---|
| [0 Baseline](phase-0-baseline.md) | 0 | all | — | — | Self-assessment, accounts, repo |
| [1 Foundations](phase-1-foundations.md) | 1–3 | C1, C2 | Core ×4, Claude Platform 101 | Bedrock basics | Model-selection memo + eval set v0 |
| [2 Builder](phase-2-builder.md) | 4–7 | C2, C3 | Claude Code 101/in Action, MCP, Agent Skills | Strands Agents intro | MCP server + Skill + Claude Code workflow |
| [3 Ground](phase-3-ground.md) | 8–11 | C3, C4 | MCP, context eng. | **Ground** | Grounded, access-controlled agent |
| [4 Orchestrate](phase-4-orchestrate.md) | 12–15 | C5 | Agents & workflows | **Orchestrate** | Deployed multi-step agent with HITL |
| [5 Prove](phase-5-prove.md) | 16–19 | C6 | Evals, safety | **Prove** | Eval harness, tracing, threat model |
| [6 Deliver](phase-6-deliver.md) | 20–22 | C7, C8 | Delivery Methodology, Enterprise Adoption | 45–90-day model | Full simulated engagement pack |
| [7 Certify](phase-7-certify.md) | 23–24 | all | CCDV-F / CCA-F | FDE Validated/Advanced, GenAI Dev Pro | Credentials + mock loops |

## The running scenario: "Harbor Mutual"

Every build in this plan targets **one fictional customer**, so the artifacts add up to a single capstone instead of disconnected demos. It mirrors the Frontier Academy format of building for a *simulated enterprise*.

!!! example "Harbor Mutual (fictional)"
    A mid-size property & casualty insurer. 1,200 employees, AWS shop, a ServiceNow-style ticketing system, a claims database (Postgres), a policy document store (PDFs in S3), and a strict compliance team.

    **Ambition (vague, as real asks are):** "Use AI to speed up claims."

    **Your job across 24 weeks:** qualify the right use case (likely *first-notice-of-loss intake & triage*), baseline it, ground an agent in policy docs and claims data, orchestrate triage with human approval, prove it with evals and security review, and plan the rollout and adoption.

Build the synthetic data in Phase 0. Every phase after that adds to the same repo.

## Weekly rhythm (10–12 h)

| Block | Hours | Activity |
|---|---|---|
| Learn | 3–4 | Courses, docs, reading |
| Build | 5–6 | Harbor Mutual increment |
| Write | 1 | Weekly engagement-style status note (see [templates](../delivery/templates.md#weekly-status-report)) |
| Review | 1 | Re-score competencies; update [tracker](tracker.md) |

## Principles

1. **Artifacts over certificates.** Every week produces something committed to the repo.
2. **Baseline before build.** Measure first, then build, then prove the delta.
3. **Evals from day one.** Start a tiny eval set in Phase 1 and grow it every phase.
4. **Templates, not one-offs.** Build each artifact so it could go to the next customer.
5. **Write like an FDE.** Status notes, design docs and handoff runbooks are part of the deliverable.
