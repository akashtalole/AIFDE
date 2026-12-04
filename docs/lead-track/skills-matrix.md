# FDE Skills Matrix

**Everything an AI Forward Deployed Engineer should be skilled in**, grouped into 19 domains. Each skill shows the expected proficiency at three levels.

| Code | Proficiency | Meaning |
|---|---|---|
| **A** | Aware | Can explain it, knows when it matters, knows whom to ask |
| **W** | Working | Can do it independently on a real engagement |
| **E** | Expert | Does it fast under pressure; others come to you |
| **T** | Teach | Sets the standard; built reusable assets; trains others |

The **Lead** column is the target for the [Lead track](index.md). Domains 1–9 are *build* skills, 10–16 are *engagement* skills, 17–19 are *lead & self* skills.

!!! tip "How to use"
    Copy this page, mark your current level next to each skill, and highlight every gap of two or more steps from the Lead column. Those gaps are your syllabus priorities. The [syllabus](syllabus.md) module column shows where each one is taught.

---

## Build skills

### 1. Software engineering foundations

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Production Python (typing, async, packaging) | W | E | E | — |
| TypeScript/JavaScript for integrations & UIs | W | W | W | — |
| API design & consumption (REST, GraphQL, webhooks, pagination, rate limits) | W | E | E | M4 |
| Testing (unit, integration, contract, property-based) | W | E | T | M6 |
| Reading & changing **unfamiliar codebases** fast | W | E | T | M4 |
| Code review at speed; setting a quality bar | A | W | T | M10 |
| Git workflows in a customer's repo & CI | W | E | E | M4 |
| SQL (analytical + transactional) | W | E | E | M4 |
| Debugging distributed systems | W | E | E | M6 |

### 2. Model & platform fluency

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Model capabilities, limits & failure modes | W | E | T | M1 |
| Model selection on quality / latency / cost | W | E | T | M3 |
| Claude API: tool use, structured outputs, caching, batching, extended thinking | W | E | E | M5 |
| Cloud model platforms (Bedrock, Vertex AI, Microsoft Foundry): access, quotas, regions | W | E | E | M4 |
| Token economics & cost modelling | W | E | T | M3 |
| Tracking model releases & re-benchmarking | A | W | T | M11 |

### 3. Prompt & context engineering

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| System prompt design; instructions vs examples | W | E | T | M5 |
| Structured output & schema validation | W | E | E | M5 |
| Context window management, long context, compaction | W | E | E | M5 |
| Prompt versioning & regression testing | W | E | T | M6 |
| Prompt-injection-aware prompt design | W | E | E | M6 |

### 4. Tools, MCP & integration

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Tool design for models (naming, granularity, errors, idempotency) | W | E | T | M4 |
| Building MCP servers (tools, resources, prompts, auth, transports) | W | E | T | M4 |
| Agent Skills: authoring and packaging | W | E | E | M5 |
| Enterprise system integration (CRM, ERP, ITSM, ECM, data warehouses) | W | E | E | M4 |
| Managed gateways (e.g. AgentCore Gateway, API management) | A | W | E | M4 |
| Claude Code as a delivery accelerator (CLAUDE.md, hooks, subagents) | W | E | T | M11 |

### 5. Retrieval & enterprise knowledge

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Document parsing & chunking (PDF, Office, HTML, scanned) | W | E | E | M4 |
| Hybrid search, reranking, contextual retrieval | W | E | E | M4 |
| Metadata, versioning, freshness, deduplication | W | E | E | M4 |
| Retrieval evaluation (recall@k, MRR, groundedness) | W | E | T | M6 |
| Managed KBs (e.g. Bedrock Knowledge Bases) vs custom stacks | W | E | E | M4 |
| Permission-aware retrieval (document ACLs) | W | E | T | M4 |

### 6. Agent orchestration

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Workflow vs agent boundary decisions | W | E | T | M5 |
| Agent patterns (routing, orchestrator-workers, evaluator-optimizer) | W | E | E | M5 |
| Agent SDKs (Claude Agent SDK, Strands, others) | W | E | E | M5 |
| Managed runtimes (AgentCore Runtime, Claude Managed Agents) | W | E | E | M5 |
| Human-in-the-loop approval design | W | E | T | M5 |
| Reliability: retries, timeouts, idempotency, checkpoint/resume | W | E | E | M5 |
| Memory design (session, long-term, what *not* to store) | W | E | E | M5 |
| Multi-agent systems: when they help and when they don't | A | W | E | M5 |

### 7. Evals & quality

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Golden set design (stratified, adversarial, edge cases) | W | E | T | M6 |
| Code, LLM-judge and human graders | W | E | T | M6 |
| LLM-judge calibration & agreement stats | W | E | T | M6 |
| CI eval gating & regression thresholds | W | E | T | M6 |
| Online evals, sampling, drift detection | W | E | E | M6 |
| Explaining eval results to non-technical risk owners | A | W | T | M6 |
| Business-metric evaluation (A/B, shadow mode, vs baseline) | W | E | T | M3 |

### 8. Observability & operations

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Distributed tracing for LLM/agent calls (OpenTelemetry) | W | E | E | M6 |
| Dashboards & alerting (quality, latency, cost, usage) | W | E | E | M6 |
| Incident response & postmortems in customer environments | W | E | T | M6 |
| Runbooks & operational handoff | W | E | T | M7 |
| Cost monitoring & FinOps for AI workloads | W | E | E | M3 |

### 9. Cloud, infrastructure & data platforms

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| At least one cloud at Associate+ level (AWS / Azure / GCP) | W | E | E | M4 |
| IaC (CDK, Terraform, Bicep) | W | E | E | M4 |
| Networking in locked-down enterprises (VPC, private endpoints, egress, proxies) | W | E | E | M4 |
| Identity & access (IAM, OIDC/SAML, SSO, identity propagation to tools) | W | E | T | M4 |
| Containers & serverless deployment | W | E | E | M5 |
| CI/CD in a customer's toolchain | W | E | E | M4 |
| Data pipelines & data quality checks | W | W | E | M4 |
| Air-gapped / on-prem / sovereign deployment patterns | A | W | E | M4 |

---

## Engagement skills

### 10. Security, privacy & safety

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| LLM threat modelling (injection, exfiltration, excessive agency) | W | E | T | M6 |
| Red-teaming & attack success measurement | W | E | E | M6 |
| Guardrails (input/output filters, allow-lists, policy layers) | W | E | E | M6 |
| PII/PHI handling, redaction, data residency, retention | W | E | E | M6 |
| Least privilege for agents & tools | W | E | T | M6 |
| Surviving a customer InfoSec review (questionnaires, architecture reviews) | A | W | T | M6 |

### 11. Governance, risk & compliance

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Regulatory landscape (EU AI Act, GDPR, HIPAA, SOC 2, sector rules) | A | W | E | M6 |
| Model risk management (e.g. banking model-risk processes) | A | W | E | M6 |
| Audit trails & explainability evidence | W | E | E | M6 |
| Responsible-AI documentation (system cards, impact assessments) | A | W | E | M6 |
| Working with legal, DPO, risk & compliance teams | A | W | T | M9 |

### 12. Discovery & problem framing

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Stakeholder mapping (sponsor, owner, users, blockers) | A | W | T | M2 |
| Discovery interviews & process walk-throughs | W | E | T | M2 |
| Sitting with end users / contextual inquiry | W | E | E | M2 |
| Turning a vague ask into a scoped, measurable problem | W | E | T | M2 |
| Saying no / redirecting to a better use case | A | W | T | M2 |
| Writing problem statements & one-pagers | W | E | T | M2 |

### 13. Use-case economics & business acumen

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Use-case qualification scoring | W | E | T | M3 |
| Baseline measurement design | W | E | T | M3 |
| ROI & business-case modelling | A | W | E | M3 |
| Unit economics (cost per task vs value per task) | W | E | E | M3 |
| Understanding the commercial model (SOW, T&M vs fixed price, consumption, renewal) | A | W | E | M7 |
| Spotting expansion opportunities ("next workload") | A | W | T | M8 |
| Working with account executives & partner managers | A | W | E | M9 |

### 14. Delivery & engagement management

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Pilot charters, success criteria, go/no-go gates | W | E | T | M7 |
| Engagement planning (45–90-day plans, milestones) | W | E | T | M7 |
| RAID logs (risks, assumptions, issues, dependencies) | W | E | E | M7 |
| Status reporting (weekly, steering committee) | W | E | T | M7 |
| Scope control & change requests | A | W | E | M7 |
| Production readiness reviews | W | E | T | M7 |
| Running several engagements at once | A | W | E | M7 |
| Handoff to customer ownership | W | E | T | M7 |

### 15. Adoption & change management

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Rollout strategies (shadow → assist → automate) | W | E | T | M8 |
| Champion programs | W | E | T | M8 |
| Training & enablement design | W | E | E | M8 |
| Adoption metrics & usage analytics | W | E | E | M8 |
| Handling resistance (job-security fears, workflow friction) | A | W | E | M8 |
| Change-management frameworks (e.g. ADKAR) | A | W | E | M8 |

### 16. Communication & executive presence

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Technical writing (design docs, ADRs, runbooks) | W | E | T | M9 |
| Exec communication (one-pagers, readouts, steering committees) | A | W | E | M9 |
| Live demos that survive real data | W | E | E | M9 |
| Whiteboarding architecture with customer architects | W | E | E | M9 |
| Difficult conversations (bad news, scope cuts, failed pilots) | A | W | E | M9 |
| Negotiation (scope, timelines, access) | A | W | E | M9 |
| Translating between business, IT, security and data science | W | E | T | M9 |

---

## Lead & self skills

### 17. Domain & vertical knowledge

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Core workflows of at least one vertical (FS, insurance, healthcare, public sector, manufacturing, retail) | A | W | E | M11 |
| Vertical data standards (e.g. FHIR, ACORD, ISO 20022) | A | W | E | M11 |
| Vertical regulations & buyer psychology | A | W | E | M11 |

### 18. Technical leadership

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Architecture across concurrent engagements | A | W | T | M10 |
| Staffing pods & matching people to engagements | — | A | E | M10 |
| Mentoring & coaching (incl. customer engineers) | A | W | T | M10 |
| Leading without formal authority | A | W | T | M10 |
| Hiring: FDE interview loops & bar-raising | — | W | T | M10 |
| Building reusable frameworks, accelerators & templates | A | W | T | M11 |
| Product feedback loops (field evidence → product roadmap) | A | W | T | M11 |
| Knowledge management (engagement retros, pattern libraries) | A | W | T | M11 |

### 19. Personal operating system

| Skill | FDE | Senior | Lead | Module |
|---|---|---|---|---|
| Context switching across customers & stacks | W | E | E | M1 |
| Travel & on-site effectiveness | W | E | E | M1 |
| Prioritization under competing customer demands | W | E | E | M7 |
| Resilience & boundaries (avoiding burnout, no permanent-support trap) | W | E | T | M1 |
| Continuous learning routine | W | E | T | M11 |

---

## Summary: what moves most from Lead AI Engineer to Lead FDE

| Domain | Typical Lead AI Engineer level | Lead FDE target |
|---|---|---|
| 1–8 Build skills | E | E (mostly ready) |
| 9 Cloud / infra in *customer* environments | W | E |
| 10–11 Security & compliance with *their* reviewers | W | E/T |
| 12 Discovery | A | T |
| 13 Business acumen | A | E |
| 14 Engagement management | A/W | T |
| 15 Adoption | A | T |
| 16 Executive communication | W | E |
| 18 Leadership *across engagements* | W | T |
