# Lead AI Engineer → Lead FDE

A focused learning path for engineers who **already lead AI engineering work** (LLM apps, RAG, agents, evals) and want to move into a **Lead Forward Deployed Engineer** role.

The [24-week plan](../plan/index.md) assumes you are building AI skills from scratch. You already have most of them. This track is **16 weeks** and focuses on what changes when your "product" becomes **someone else's environment, someone else's data and someone else's people**.

| Page | What it covers |
|---|---|
| [FDE Skills Matrix](skills-matrix.md) | **Everything an FDE should be skilled in**: 19 domains, ~120 skills, with expected proficiency for FDE, Senior and Lead |
| [16-Week Syllabus](syllabus.md) | 13 modules with objectives, topics, mapped Anthropic/AWS courses, labs, deliverables and assessment rubrics |
| [Positioning & First 90 Days](first-90-days.md) | Translating your AI-engineering track record into FDE language, the Lead FDE interview, and a 30/60/90 plan once you're hired |

## What a Lead FDE does

Lead FDE postings from 2026 (EPAM, Prologis, Boeing, Lockheed Martin and AI-native startups) converge on five responsibilities:

1. **Lead customer-facing technical discovery** and translate business needs into deployable AI solutions
2. **Architect, build and troubleshoot** production AI applications, agents, retrieval systems and integrations, hands-on
3. **Raise the team's technical bar** through code reviews, pairing and working sessions, guiding architecture across **multiple concurrent engagements**
4. **Own each deployment end to end**: defined outcomes, sponsorship, architecture, milestones, production ownership and a **handoff plan**
5. **Lead without formal authority** across customer teams, internal product teams and partners

Typical requirements: 5–8+ years of engineering, 2+ years as a tech lead, LLM/agent/RAG/evals depth, customer-facing ability, comfort with ambiguity, and **25–50% travel**. Some sectors (defense, public sector) also require security clearance.

## Gap analysis: Lead AI Engineer vs Lead FDE

| Dimension | Lead AI Engineer (today) | Lead FDE (target) | Gap |
|---|---|---|---|
| **Who you serve** | Your company's product/users | A specific customer's business outcome | 🔴 Large |
| **Environment** | Your stack, your cloud, your CI | Their VPC, identity, change control, security reviews | 🔴 Large |
| **Problem definition** | PM hands you a spec | You discover and write the spec with the customer | 🔴 Large |
| **Success metric** | Feature shipped, model quality | Adoption + measured delta vs baseline, in 45–90 days | 🟠 Medium |
| **LLM / RAG / agents** | Expert | Expert | 🟢 None |
| **Evals** | Strong for own product | Defend them to a skeptical risk/compliance team | 🟠 Medium |
| **Security & compliance** | Follow internal policy | Pass *their* review (InfoSec, legal, model risk, DPO) | 🟠 Medium |
| **Stakeholders** | PM, EM, your team | Exec sponsor, business owner, IT, InfoSec, end users, your sales team | 🔴 Large |
| **Commercial awareness** | Low | Scope vs SOW, expansion, consumption, renewal | 🔴 Large |
| **Leadership** | Lead a stable team on one roadmap | Lead rotating pods across concurrent engagements; mix of your FDEs and customer engineers | 🟠 Medium |
| **Delivery cadence** | Sprints toward a roadmap | Gated engagement with go/no-go decisions | 🟠 Medium |
| **Adoption** | Someone else's job (PM, marketing) | Your job: champions, enablement, usage | 🔴 Large |
| **Feedback loop** | You own the product | You influence a product you don't own | 🟠 Medium |

**Keep:** technical depth, eval rigor, code review, mentoring.
**Add:** discovery, commercial judgment, executive communication, adoption, operating inside someone else's controls.
**Unlearn:** waiting for a spec; treating "shipped" as "done"; perfect architecture over a working pilot; assuming you control the environment.

## Track structure

```mermaid
flowchart LR
    M0[M0<br/>Assess] --> A
    subgraph A["Part A · Mindset & front end (wk 1–3)"]
      M1[M1 Operating model] --> M2[M2 Discovery] --> M3[M3 Use-case economics]
    end
    A --> B
    subgraph B["Part B · Production in their world (wk 4–9)"]
      M4[M4 Ground] --> M5[M5 Orchestrate] --> M6[M6 Prove & risk]
    end
    B --> C
    subgraph C["Part C · Delivery & people (wk 10–14)"]
      M7[M7 Engagement mgmt] --> M8[M8 Adoption] --> M9[M9 Exec influence] --> M10[M10 Leading FDEs] --> M11[M11 Frameworks & product loop]
    end
    C --> M12[M12 Capstone<br/>wk 15–16]
```

**Time budget:** 8–10 hours a week alongside your current lead role. Part B moves faster than the base plan because you already have the technical foundations; it focuses on *customer-environment* constraints, not on learning RAG or agents.

## Fast-track options

| Your situation | Adjustment |
|---|---|
| Already customer-facing (platform team with enterprise clients) | Skim M2–M3; double time on M7, M10 |
| Never worked outside your own cloud | Double time on M4 (customer VPCs, identity, change control) |
| Strong evals, weak security/compliance | Double time on M6 security & compliance half |
| Never managed people across teams | Double time on M10 |
| Internal transfer available (your company starts an FDE team) | Do M1–M3 and M7–M10, then apply; finish the rest on the job |
