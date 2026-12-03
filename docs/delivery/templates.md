# Templates

Copy these into your engagement repo (`docs/engagement/`).

## Use-Case Qualification Scorecard

Score each 1–5. Weighted total out of 5. Qualify at **≥3.5 with no "1" on Data or Risk**.

| Criterion | Weight | Question | Score |
|---|---|---|---|
| Business value | 25% | Cost/time/revenue at stake per year? Exec cares? | |
| Frequency | 15% | How often does this task happen? (Daily, high volume is best) | |
| Measurability | 15% | Can we baseline it today with real numbers? | |
| Data readiness | 15% | Is the data accessible, of usable quality, and permitted? | |
| Technical feasibility | 10% | Within current model capability? Clear right answer? | |
| Risk & reversibility | 10% | Cost of an error? Can a human review before impact? | |
| Adoption readiness | 10% | Willing users? A champion? Fits the existing workflow? | |

## Baseline Measurement Plan

| Field | Example (Harbor Mutual FNOL) |
|---|---|
| Process | First notice of loss intake → triage → assignment |
| Unit of work | One FNOL |
| Volume | ~8,000/month |
| Metrics | Handle time per FNOL; misroute rate; time to first contact; data-entry error rate |
| Method | Time-and-motion sample of 50 FNOLs; 3 months of ticket logs |
| Current values | *(record before building)* |
| Target | e.g. −40% handle time, −50% misroutes |

## Pilot Charter

```markdown
# Pilot Charter: <use case>
**Sponsor:** <exec>  **Business owner:** <name>  **FDE lead:** <you>
**Problem:** <one paragraph, in the customer's words>
**Scope (in):** ...   **Scope (out):** ...
**Users:** <who, how many>   **Duration:** <weeks>
**Success metrics vs baseline:** <metric: baseline → target>
**Guardrails:** <must-not-happen list>
**Go/No-go criteria & decision owner:** ...
**Risks & mitigations:** ...
**Timeline:** week-by-week milestones (Ground / Orchestrate / Prove / Rollout)
```

## Data Readiness Assessment

| Source | Owner | Format / system | Volume | Freshness | Quality issues | Sensitivity (PII/PHI/PCI) | Access method | Approved? |
|---|---|---|---|---|---|---|---|---|
| Policy docs | Underwriting | PDF in S3 | 2k docs | Monthly | Version conflicts | Low | KB / MCP resource | ☐ |
| Claims DB | Claims Ops | Postgres | 1.2M rows | Real-time | Missing fields | High (PII) | Read-only MCP tool | ☐ |

## Production Readiness Review

- [ ] **Evals:** golden set ≥150, metrics meet the charter targets, CI gate active
- [ ] **Judge calibration:** LLM-judge agreement with humans documented
- [ ] **Observability:** tracing, dashboard and alerts live; on-call knows them
- [ ] **Security:** threat model reviewed; red-team attack success rate below the agreed threshold; least-privilege IAM
- [ ] **Data:** PII handling approved; retention and audit logging configured
- [ ] **Human control:** HITL on irreversible or high-value actions; override path exists
- [ ] **Reliability:** retries, timeouts, idempotency, resume-on-failure tested
- [ ] **Cost:** cost per unit known; budget alarms set
- [ ] **Rollback:** triggers and procedure documented and rehearsed
- [ ] **Ownership:** named customer owners for system, evals, cost and on-call

## Weekly Status Report

```markdown
# <Customer> – <Use case> – Week N
**Status:** 🟢/🟡/🔴
**Headline metric:** <metric> = X (baseline Y, target Z)
**Done this week:** ...
**Next week:** ...
**Risks / blockers (owner, date):** ...
**Decisions needed from customer:** ...
```

## Handoff Package

| Item | Contents |
|---|---|
| Architecture | Diagram, data flow, components, IaC location |
| Runbooks | One per failure class (from the Phase 5 drill) |
| Eval ownership | How to add cases, run the suite, interpret results |
| Ownership matrix | System, evals, prompts, cost, on-call: named people |
| Roadmap | Known limitations, backlog, next workload proposal |
