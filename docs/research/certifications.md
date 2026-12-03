# Certifications & Credentials

!!! danger "Check before you book"
    Exam blueprints change. Several figures below come from third-party study sites and differ between sources. Confirm against the official exam guide.

## Anthropic

### Claude Certified Developer – Foundations (CCDV-F)

**The blueprint changes on December 7, 2026.** An updated guide was reportedly published Nov 17, 2026. Reported format change: 53 → 70 questions (60 scored), 120 minutes.

| Domain | Weight through Dec 6, 2026 | Weight from Dec 7, 2026 |
|---|---|---|
| Applications and Integration | 33.1% | 20% |
| Agents and Workflows | 14.7% | 17% |
| Prompt and Context Engineering | 11.0% | 15% |
| Model Selection and Optimization | 16.8% | 12% |
| Eval, Testing, and Debugging | 2.6% | **10%** |
| Tools and MCPs | 10.6% | 10% |
| Claude Code | 3.1% | **8%** |
| Security and Safety | 8.1% | 8% |

The trend: less weight on raw integration, much more on **evals** and **Claude Code**. That matches the FDE skill set.

### Claude Certified Architect – Foundations (CCA-F)

| Domain | Weight |
|---|---|
| Agentic Architecture & Orchestration | ~27% |
| Claude Code Configuration & Workflows | 20% |
| Prompt Engineering & Structured Output | 20% |
| Tool Design & MCP Integration | 18% |
| Context Management & Reliability | 15% |

The format is reported inconsistently (60 questions / 120 min vs 65 / 90 min, 720/1000 to pass). It is scenario-based. A **Professional** level (CCA-P, ~63 questions, 7 domains, Integration the largest at ~19%) is also reported.

### Claude Frontier Academy badges

**Claude Resident Engineer** after the intensive's graded practical, then **Claude Frontier Deployed Engineer** after the 12-week residency. Nomination only. See [Anthropic path](anthropic-fde-path.md#claude-frontier-academy).

## AWS

| Credential | Role in the FDE track |
|---|---|
| Any **Associate-level** AWS cert (e.g. Solutions Architect – Associate, Developer – Associate, ML Engineer – Associate) | Prerequisite for **FDE Validated** |
| **AWS Certified Generative AI Developer – Professional** | Prerequisite for **FDE Advanced** |
| **FDE Validated** | Associate+ cert + one pathway |
| **FDE Advanced** | GenAI Dev Pro + all three pathways |

## Recommended sequence

```mermaid
flowchart LR
    A[AWS Associate cert<br/>by week 8] --> B[CCDV-F<br/>week 23]
    B --> C[CCA-F<br/>week 24 or +4 wks]
    A --> D[FDE Validated<br/>after Ground]
    D --> E[GenAI Developer – Pro<br/>week 24]
    E --> F[FDE Advanced]
    C -.nomination.-> G[Frontier Academy]
```

- **Already AWS-certified?** Go for FDE Validated as soon as you finish the Ground pathway (Phase 3).
- **Not in a partner org?** Take the CCDV-F and an AWS Associate cert anyway. They are public and show the same skills.
- Certifications support your portfolio. They don't replace it: interviewers will ask about what you have built.
