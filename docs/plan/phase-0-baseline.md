# Phase 0: Baseline & Setup (Week 0)

**Goal:** know where you start, set up your accounts, and create the Harbor Mutual sandbox.

## Tasks

- [ ] Score yourself 0–4 on each competency in the [competency model](../role/competency-model.md) and record it in the [tracker](tracker.md)
- [ ] Accounts: Anthropic Console (API key), Claude (Pro/Max or Team) with Claude Code, AWS account with Bedrock model access enabled in one region, GitHub
- [ ] Register on **Anthropic Academy**. If your employer is a Claude Partner Network or AWS Partner Network member, also register on the partner academy and AWS Skill Builder partner portal
- [ ] Check AWS certification status. With no Associate-level cert, schedule one (e.g. Solutions Architect – Associate) for **week 8–10**. It is the prerequisite for FDE Validated
- [ ] Set an **AWS Budget** with alerts (e.g. $50/month). FDEs own cost from day one
- [ ] Create the `harbor-mutual` repo: `data/`, `agents/`, `mcp/`, `evals/`, `infra/`, `docs/engagement/`

## Build: synthetic enterprise data

Use Claude to generate realistic, **clearly fictional** data:

| Dataset | Size | Notes |
|---|---|---|
| Policy documents | 20–30 PDFs | Home, auto, commercial; include exclusions, endorsements, conflicting versions |
| Claims table | ~2,000 rows | Claim id, policy id, loss date, type, narrative, status, adjuster, payout |
| FNOL emails | ~300 | Messy free text, attachments referenced, some fraud signals, some PII |
| Ticket history | ~500 | Adjuster notes and handoffs |
| Org/roles | — | Adjusters, supervisors, SIU (fraud), compliance; used later for access control |

!!! tip "Make it messy on purpose"
    Add duplicates, missing fields, contradicting policy versions and PII. The real work in Phase 3 is handling enterprise data as it actually is.

## Exit criteria

- Baseline scores recorded
- Repo with synthetic data committed
- Budget alarm active
