# AWS: Forward Deployed Engineering

AWS's FDE effort has three layers: an internal **$1B FDE unit**, free **partner training pathways** with credentials, and a partner **FDE Competency**.

## Timeline

| Date (2026) | Event |
|---|---|
| **Jun 30** | AWS commits **$1B** to a new Forward Deployed Engineering unit, seeded with "thousands" of FDEs working in **pods of 5–6 engineers** embedded at customers. Named customers include Cox Automotive, the NBA and the NFL. (The figure is described as internal resources, not an external investment.) |
| **Oct 1** | Three free FDE pathways for partners on **AWS Skill Builder** (**Ground, Orchestrate, Prove**) and two credentials (**FDE Validated**, **FDE Advanced**) |
| **~Nov 29** | **AWS Forward Deployed Engineering Competency** launches with ~22 partners ahead of re:Invent |
| **re:Invent (Dec)** | Partner keynote positions FDE as the way to move agentic AI pilots to production. Claude Managed Agents for Amazon Bedrock and on-prem Claude via AWS AI Factories are also announced |

## The three pathways

| Pathway | Focus (AWS wording, paraphrased) | Typical skills & services | Plan phase |
|---|---|---|---|
| **Ground** | Connect agents to **trusted enterprise data, systems and business context** | Data access patterns, retrieval / Bedrock Knowledge Bases, connectors, MCP/AgentCore Gateway, identity propagation, data governance | [Phase 3](../plan/phase-3-ground.md) |
| **Orchestrate** | Make **agents, tools, workflows, identity and recovery** dependable | Agent frameworks (e.g. Strands Agents), AgentCore Runtime / Memory / Identity, Step Functions, multi-agent patterns, retries and checkpoints | [Phase 4](../plan/phase-4-orchestrate.md) |
| **Prove** | **Evaluation, observability, security, policy and human control** | AgentCore Evaluations & Observability, CloudWatch / OpenTelemetry tracing, Bedrock Guardrails, IAM / policy, human approval steps | [Phase 5](../plan/phase-5-prove.md) |

Each pathway ends in **hands-on assessments in a live AWS environment**, not just a multiple-choice quiz.

!!! warning "Unverified detail"
    The official Skill Builder catalog is partner-gated. The service lists above are from practitioner write-ups (for example AgentCore Evaluations and Observability labs in Prove) and from the pathway descriptions. They are not an official syllabus.

## Credentials

| Credential | Requirements | Points (one guide's figures) |
|---|---|---|
| **FDE Validated** | Active **Associate- or Professional-level** AWS Certification + every required validation activity in **at least one** pathway + required total points | ~600 |
| **FDE Advanced** | Active **AWS Certified Generative AI Developer – Professional** + published requirements across **all three** pathways | ~1,000 |

Badges are issued through Credly ("AWS Partner: Forward Deployed Engineer (FDE) – Validated / Advanced").

## FDE Competency (for partner firms)

| Attribute | Detail |
|---|---|
| Eligibility | **Advanced or Premier** tier APN partners that already hold the **AWS AI Competency** *and* **AWS Data Competency** |
| Assessed on | Individual engineers' qualifications (FDE credentials), **previous customer deployments**, **ability to reuse engineering frameworks across engagements** |
| Delivery standard | Engagements expected to reach **production in 45–90 days**, the same standard as AWS's own FDE teams. How that is measured hasn't been disclosed |
| Benefits | Marketing funds, financial incentives, AWS technical expertise, early visibility into roadmaps |
| Launch partners (sample) | Accenture, Caylent, Deloitte, IBM, NTT DATA, Presidio, PwC, Slalom, SoftwareOne |

## What this means for the plan

- **Use Ground → Orchestrate → Prove as the build order.** It is the clearest production-readiness model either vendor publishes.
- **Hands-on validation is the standard**, so every phase ends in a working, deployed artifact.
- **Reusable frameworks are graded.** Build each artifact as a template you could take to the next customer.
- **Have an Associate-level AWS cert by Phase 3** (e.g. Solutions Architect – Associate) if you plan to go for FDE Validated, and schedule the **GenAI Developer – Professional** for Phase 7.
