# Portfolio

FDE hiring managers want to see **shipped systems and how you reasoned**, not certificates alone. Publish the Harbor Mutual work as a portfolio.

## Structure

```text
harbor-mutual/
├── README.md                 # 1-page engagement summary: problem → baseline → result
├── docs/engagement/          # scorecard, charter, baseline, readiness review, readout deck
├── data/                     # synthetic data generators (never real data)
├── mcp/claims-server/        # Phase 2–3
├── skills/harbor-claims-triage/
├── agents/triage/            # Phase 4
├── evals/                    # golden sets, graders, judge calibration, red-team set
├── infra/                    # IaC
└── runbooks/
```

## Portfolio pieces

| # | Piece | Shows | Phase |
|---|---|---|---|
| 1 | Model-selection memo | Judgment backed by data | 1 |
| 2 | MCP server + Agent Skill | Integration craft | 2 |
| 3 | Grounded agent with access control + retrieval eval | Enterprise reality | 3 |
| 4 | Deployed agent with HITL, IaC, CI/CD | Production engineering | 4 |
| 5 | Proof Pack (evals, tracing, threat model, red-team) | Trustworthiness | 5 |
| 6 | Engagement pack + exec readout | Delivery & influence | 6 |
| 7 | Second-scenario sprint (≤12 h, reuse %) | Speed and reusable frameworks | 6 |
| 8 | Mock-practical recording | Performance under pressure | 7 |

## Write-up format (per piece)

1. **Context**: the customer problem in one paragraph
2. **Constraints**: data, security, time, budget
3. **Decisions**: 3–5 key decisions, with the alternatives you rejected
4. **Evidence**: metrics vs baseline, eval results
5. **What I'd do next**

!!! warning
    Use only synthetic or public data. Never publish customer or employer data, and avoid using real company names or branding in practice scenarios.
