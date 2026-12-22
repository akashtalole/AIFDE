# Advanced Use Cases

Twelve hard deployments, each shaped like work FDEs actually do. All organizations are generic; none describes a real customer.

Each use case follows the same template: **context → why it's hard → reference architecture → hard problems → eval strategy → controls → success metrics → FDE notes**.

| # | Use case | Industry | Level | Hardest part |
|---|---|---|---|---|
| [1](#1-autonomous-claims-adjudication) | Autonomous claims adjudication | Insurance | L4 | Moving from "assist" to "decide" with regulators watching |
| [2](#2-amlkyc-alert-investigation) | AML/KYC alert investigation | Banking | L5 | Model risk management; explainable dispositions |
| [3](#3-clinical-prior-authorization) | Clinical prior authorization | Healthcare | L5 | PHI, payer rules, clinical safety |
| [4](#4-legacy-modernization-with-agentic-coding-fleets) | Legacy modernization with agentic coding fleets | Cross-industry | L4 | Behavioural equivalence on millions of lines |
| [5](#5-computer-use-agents-on-legacy-uis) | Computer-use agents on legacy UIs | Ops-heavy enterprises | L4 | No APIs; brittle UIs; irreversible clicks |
| [6](#6-real-time-voice-agent-with-transactional-authority) | Real-time voice agent with transactional authority | Contact center | L4 | Latency, identity verification, social engineering |
| [7](#7-enterprise-agent-platform-mcp-tool-mesh) | Enterprise agent platform (MCP tool mesh) | Large enterprise | L5 | Identity delegation, multi-tenancy, governance at scale |
| [8](#8-sovereign-air-gapped-deployment) | Sovereign / air-gapped deployment | Public sector, defense | L5 | No internet, no managed services, accreditation |
| [9](#9-supply-chain-exception-management) | Supply-chain exception management | Manufacturing, retail | L4 | Multi-agent negotiation within commercial limits |
| [10](#10-due-diligence-over-massive-data-rooms) | Due diligence over massive data rooms | Legal, M&A | L4 | Citation-grade accuracy over 100k+ documents |
| [11](#11-sre-incident-response-agent-with-write-access) | SRE incident-response agent with write access | Tech, any | L5 | Acting on production at 2 a.m. without making it worse |
| [12](#12-governed-agentic-analytics) | Governed agentic analytics | Any | L3–L4 | Correct numbers from ambiguous questions |

---

## 1. Autonomous claims adjudication

**Level L4 · Insurance**

**Context.** An insurer already runs an FNOL triage assistant (the [Harbor Mutual](../plan/index.md#the-running-scenario-harbor-mutual) pattern). The business now wants **straight-through processing**: low-complexity claims decided and paid without a human.

**Why it's hard.** The system moves from *recommendation* to *decision*. Wrong denials cause regulatory complaints and possible bad-faith exposure. Wrong approvals leak money and attract fraud.

**Reference architecture**

```mermaid
flowchart LR
    I[FNOL intake] --> X[Extraction agent]
    X --> C[Coverage analyst agent<br/>policy retrieval + rules]
    X --> F[Fraud signal agent]
    C --> D{Decision policy<br/>deterministic}
    F --> D
    D -->|low risk, high confidence| P[Auto-approve & pay<br/>within limit]
    D -->|denial or edge case| H[Human adjuster queue]
    D -->|fraud signals| S[SIU queue]
    P --> A[(Audit log:<br/>evidence + rationale)]
    H --> A
```

**Hard problems**

- The final decision must be **deterministic policy over model outputs**: the model extracts and analyses, rules decide. Denials always go to a human
- Calibrating **confidence**: model self-reported confidence is unreliable, so use agreement across independent checks plus historical error rates per claim segment
- **Fraud adaptation**: once fraudsters learn there's automation, the distribution of incoming claims shifts
- **Explainability**: every automated decision needs a reason citing the policy clause and the evidence

**Eval strategy:** replay 12+ months of historical claims; measure decision agreement with final adjudicated outcomes **per segment**; separate cost curves for false approvals and false denials; red-team with synthetic fraudulent claims; shadow mode for at least one full claims cycle.

**Controls:** payout ceilings; automation limited to listed claim segments; kill switch; daily sampled human audit; drift alerts per segment.

**Success metrics:** % straight-through, cycle time, leakage rate vs baseline, complaint rate, audit pass rate.

**FDE notes:** get the **regulatory/compliance owner** into the design in week 1. Expand automation one segment at a time, each with its own go/no-go.

---

## 2. AML/KYC alert investigation

**Level L5 · Banking**

**Context.** Transaction monitoring produces thousands of alerts a day, most of them false positives. Investigators spend most of their time gathering evidence across 6–10 systems.

**Why it's hard.** This is a **regulated decision**. Banks run formal **model risk management** (e.g. US SR 11-7-style validation), and regulators expect consistent, documented, explainable dispositions. Suspicious-activity decisions carry legal weight.

**Reference architecture:** an investigation agent gathers evidence through read-only MCP tools (core banking, KYC profile, sanctions/PEP screening, adverse media, counterparty graph) and produces a **structured case narrative** with every claim cited. A deterministic policy sets the recommended disposition tier, and a human investigator signs every escalation and closure until the model risk team approves automated closure for defined low-risk segments.

**Hard problems**

- **Evidence completeness**: a missing system query produces a false "clean" narrative. The agent must prove coverage with a checklist enforced in code
- **Entity resolution** across systems with inconsistent identifiers
- **Adverse media** from the open web is an **indirect prompt injection** surface
- **Tipping-off rules**: certain information must never leave the investigation context
- **Model validation**: you need documented methodology, limitations, ongoing monitoring and challenger models

**Eval strategy:** golden set from closed historical cases (both escalated and closed); narrative factuality checked claim-by-claim against source data; coverage checklist compliance at 100%; investigator time-to-disposition A/B; independent validation by the bank's model risk team.

**Controls:** read-only tools; no customer contact capability; full lineage; human signs escalations; periodic revalidation.

**Success metrics:** investigator hours per alert, backlog age, escalation quality (fewer returns from second-line review), validation findings closed.

**FDE notes:** budget **weeks** for model-risk documentation and treat it as a deliverable. Start with "evidence pack assembly", which carries low regulatory risk, before suggesting dispositions.

---

## 3. Clinical prior authorization

**Level L5 · Healthcare**

**Context.** A provider (or payer) wants agents to assemble prior-authorization requests: read the chart, match it against payer criteria, and draft and submit the request.

**Why it's hard.** **PHI** under HIPAA-style regimes; heterogeneous EHR data (FHIR plus unstructured notes); payer criteria change often; clinical safety (a wrong denial delays care); and many submission channels (portals, fax, APIs).

**Reference architecture:** FHIR API and clinical-note retrieval inside the provider's environment → criteria-matching agent with versioned payer policy library → draft packet with citations to chart evidence → clinician or authorization specialist review → submission via API or [computer-use](#5-computer-use-agents-on-legacy-uis) on payer portals.

**Hard problems:** reasoning over negation and timelines in notes ("no history of…", "discontinued 2023"); versioning payer criteria by effective date; minimum-necessary PHI exposure; BAA-covered model hosting; portal automation without APIs.

**Eval strategy:** clinician-labeled golden set per payer and procedure; criteria-match precision and recall; citation validity (every claim points to a chart location); approval-rate and turnaround deltas in pilot; patient-safety review of every error class.

**Controls:** a human submits (at first); PHI redaction in logs; per-payer kill switch; no clinical recommendations, only documentation.

**Success metrics:** turnaround days, first-pass approval rate, staff hours per request, denial overturn rate.

---

## 4. Legacy modernization with agentic coding fleets

**Level L4 · Cross-industry**

**Context.** A company has millions of lines of COBOL/PL/I or legacy Java and wants it migrated to a modern stack. Many coding agents (e.g. Claude Code with subagents) work in parallel.

**Why it's hard.** The goal is **behavioural equivalence**, not code that compiles. Undocumented business rules sit in the code, test coverage is poor, and batch jobs interact through shared files and databases.

**Reference architecture**

```mermaid
flowchart TB
    A[Inventory & dependency graph] --> B[Characterization tests<br/>generated from prod I/O]
    B --> C[Migration work queue<br/>by module]
    C --> D1[Coding agent 1]
    C --> D2[Coding agent 2]
    C --> D3[Coding agent N]
    D1 & D2 & D3 --> E[Equivalence harness<br/>golden I/O replay + diff]
    E -->|pass| F[Human review + merge]
    E -->|fail| C
    F --> G[Parallel run in prod<br/>shadow comparison]
```

**Hard problems:** capturing **golden input/output** from production before touching code; numeric semantics (packed decimal, rounding); concurrency of agents on shared modules (lock and merge strategy); keeping agent context limited to the relevant slice; stopping agents from "fixing" bugs that downstream systems depend on.

**Eval strategy:** equivalence-harness pass rate per module; parallel-run diff rate in production; reviewer defect findings per 1k lines; agent throughput and cost per migrated module.

**Controls:** agents work in sandboxes with no production credentials; humans must review merges; parallel run before cutover; rollback by module.

**Success metrics:** modules migrated per week, equivalence pass rate, defects escaped to parallel run, cost vs a human-only baseline.

**FDE notes:** the deliverable is a **migration factory** (harness, queue, playbooks, CLAUDE.md conventions), not migrated code. The customer's team must be able to run it after you leave.

---

## 5. Computer-use agents on legacy UIs

**Level L4 · Operations-heavy enterprises**

**Context.** Core workflows run through green-screen terminals, thick clients, or vendor portals with **no APIs**. Traditional RPA breaks whenever the UI changes.

**Why it's hard.** The agent perceives screens and drives mouse and keyboard. Actions can be **irreversible**, UIs change without notice, and screens may contain untrusted text (an injection surface).

**Architecture pattern:** an isolated VM or desktop per agent session → computer-use model loop with a **constrained action set** → per-step screenshots stored as evidence → deterministic verification after each consequential action (read back the record) → human approval before irreversible submissions.

**Hard problems:** detecting "where am I?" after unexpected dialogs; idempotency when a click may or may not have registered; secrets entry without exposing credentials to the model (use vault-injected autofill); throughput and cost per transaction compared with humans and with RPA.

**Eval strategy:** a scripted replica of the target UI for regression tests; perturbation tests (moved buttons, new pop-ups, slow responses); transaction success rate and silent-error rate on real workloads; cost and latency per transaction.

**Controls:** an allow-list of applications and screens; never browse outside the target app; session recording; rate limits; verification read-back.

**FDE notes:** treat computer use as a **bridge**. In parallel, build the business case for a real API and plan to retire the bridge.

---

## 6. Real-time voice agent with transactional authority

**Level L4 · Contact center**

**Context.** A voice agent handles customer calls end to end, including **changing accounts**: updating addresses, issuing refunds, rescheduling.

**Why it's hard.** Latency budgets are under a second per turn, speech-recognition errors cascade, callers interrupt, and identity must be verified over the phone. **Social engineering** targets exactly this kind of agent.

**Hard problems:** step-up authentication before any write (OTP, knowledge factors, voice biometrics where legal); a strict state machine for transactional steps, with LLM flexibility only in conversation; handling barge-in and silence; per-call cost; warm handoff to a human with full context.

**Eval strategy:** a simulated-caller harness (LLM callers with personas, accents and adversarial social-engineering scripts); task success, containment and escalation quality; latency at p95; an authentication-bypass red-team with a zero-tolerance target.

**Controls:** refund and change limits; a cool-off and confirmation for sensitive changes; full recording; immediate human transfer on keywords or sentiment.

**Success metrics:** containment rate, CSAT, average handle time, fraud loss, cost per resolved call.

---

## 7. Enterprise agent platform (MCP tool mesh)

**Level L5 · Large enterprise**

**Context.** After several successful pilots, a central platform team wants **one governed platform**: 50–200 internal tools exposed through MCP, used by many agents and teams.

**Why it's hard.** The problem shifts from building one agent to **governance at scale**: identity, authorization, tool supply chain, observability, cost allocation and multi-tenancy.

**Reference architecture**

```mermaid
flowchart LR
    U[User / app] --> AG[Agents<br/>per team]
    AG --> GW[Agent gateway<br/>authN, policy, quotas,<br/>audit, cost tags]
    GW --> REG[(Tool registry<br/>owners, scopes,<br/>versions, risk tier)]
    GW --> T1[MCP: CRM]
    GW --> T2[MCP: ERP]
    GW --> T3[MCP: ITSM]
    GW --> T4[MCP: Data warehouse]
    IDP[Identity provider] -. on-behalf-of tokens .-> GW
    GW --> OBS[Tracing, evals,<br/>cost by team]
```

**Hard problems**

- **On-behalf-of identity**: tools must act with the *user's* permissions, not a super-user service account (the confused-deputy problem)
- **Tool supply chain**: vetting, versioning and signing MCP servers; detecting poisoned tool descriptions
- **Policy**: which agents may call which tools, with which arguments, under which risk tier
- **Multi-tenant memory**: no leakage between users or teams
- **Discoverability**: agents choosing among 200 tools (tool search or routing, rather than stuffing all tools into context)
- **Chargeback** and quota fairness

**Eval strategy:** authorization test matrix (user × tool × action → allowed/denied); tool-selection accuracy as the registry grows; injection tests through every tool's outputs; load tests on the gateway.

**Success metrics:** time for a team to onboard a new tool, % agent traffic through the gateway, authorization incidents (target 0), cost visibility per team.

**FDE notes:** this is a **product**, not a project. Push the customer to staff a platform team; your role is the reference implementation and the governance model.

---

## 8. Sovereign / air-gapped deployment

**Level L5 · Public sector, defense, critical infrastructure**

**Context.** Data cannot leave a sovereign boundary, or the network is fully air-gapped. Claude is available through on-premises and sovereign channels (e.g. AWS AI Factories and sovereign cloud regions, per late-2026 announcements).

**Why it's hard.** No internet means no SaaS tools, no external telemetry, no package registries and no hot-fixes. Accreditation processes (security authorizations) can take longer than the build.

**Hard problems:** offline dependency mirrors and SBOMs; model and version update procedures across the gap; observability that stays inside the boundary; clearance requirements for the team; cross-domain data transfer rules; reproducible builds.

**Eval strategy:** the full eval harness must run **inside** the boundary; signed eval reports become accreditation evidence; disaster-recovery and update drills.

**FDE notes:** start the **accreditation conversation on day 1**. Build a "boundary-ready" variant of your starter kit (no external calls, mirrored dependencies) before you need it.

---

## 9. Supply-chain exception management

**Level L4 · Manufacturing, retail**

**Context.** Planners handle thousands of exceptions: late shipments, shortages, demand spikes. The vision is agents that detect, diagnose and **resolve within limits**: re-route stock, expedite, or negotiate with suppliers.

**Why it's hard.** Multi-agent coordination across planning, procurement and logistics; actions have real cost; supplier-facing negotiation carries commercial and legal risk; data is spread across ERP, WMS and TMS with latency.

**Hard problems:** clear **authority limits** per agent (spend, quantities, counterparties); avoiding agents working against each other (two agents expediting the same order); simulating counterfactual impact before acting; negotiation guardrails (no commitments outside approved terms); end-of-quarter edge cases.

**Eval strategy:** a digital-twin or historical-replay simulator; cost-of-resolution vs planner baseline; constraint-violation rate (target 0); supplier-message review by procurement.

**Controls:** spend caps; a shared lock or "claim" on exceptions; human approval above thresholds; an outbound-message allow-list.

**Success metrics:** exceptions auto-resolved, fill rate, expedite cost, planner hours.

---

## 10. Due diligence over massive data rooms

**Level L4 · Legal, M&A, private equity**

**Context.** A deal team has two weeks to review 100k+ documents (contracts, financials, HR, IP) and produce a red-flag report.

**Why it's hard.** Answers must be **citation-grade**: every finding traceable to page and paragraph. Documents arrive in bad formats, in many languages, and with heavy duplication. Missing a change-of-control clause can cost millions.

**Hard problems:** recall more than precision (finding *every* relevant clause); batch extraction at scale with cost control (Batch API, caching); clause-level structured extraction against a review taxonomy; contradictions between versions; privilege and confidentiality walls between deal teams.

**Eval strategy:** a lawyer-labeled sample with a **recall target per clause type**; citation-validity checks; inter-annotator agreement as the ceiling; time-to-report vs baseline.

**Controls:** every finding linked to its source; a human lawyer signs the report; data room isolation per deal; retention policies.

**FDE notes:** sell this as **recall assurance**, not speed. Lawyers trust a system that shows what it might have missed.

---

## 11. SRE incident-response agent with write access

**Level L5 · Any tech-heavy organization**

**Context.** An on-call agent triages alerts, correlates logs, metrics and traces, proposes a remediation, and **executes runbook actions** (restart, scale, roll back, toggle feature flags).

**Why it's hard.** It writes to production during the worst moments. A wrong action can widen an outage. Logs and alerts may contain attacker-controlled text.

**Hard problems:** **blast-radius control** (allow-listed actions, scoped credentials, rate limits); verifying a hypothesis before acting; two-person rule for risky actions; time pressure vs approval latency; postmortem-quality timelines.

**Eval strategy:** a chaos-engineering environment with injected incidents; time-to-diagnosis and correct-action rate; "harm" rate (actions that worsen the incident, target ~0); comparison with human on-call baselines; red-team via crafted log lines.

**Autonomy ladder:** (1) summarize → (2) diagnose → (3) propose with one-click human approval → (4) auto-execute **reversible** runbook steps only → (5) broader autonomy per service, after a track record.

**Success metrics:** MTTA, MTTR, pages escalated to humans, harmful-action count, postmortem completeness.

---

## 12. Governed agentic analytics

**Level L3–L4 · Any**

**Context.** Executives want to ask questions in natural language ("why did margin drop in EMEA last quarter?") and get correct, governed answers with drill-down.

**Why it's hard.** Text-to-SQL on raw tables produces **plausible but wrong numbers**. Metric definitions differ between teams, and row-level security must apply.

**Hard problems:** grounding on a **semantic layer** (governed metric definitions) instead of raw schemas; clarifying ambiguous questions; multi-step root-cause analysis without p-hacking; caching and cost; showing the query and lineage.

**Eval strategy:** a golden question set with verified answers per metric; numeric exact-match on generated queries; an ambiguity-detection rate; a row-level security test matrix.

**Success metrics:** analyst tickets deflected, answer accuracy on the golden set, exec adoption, time-to-insight.

---

## Choosing which advanced use case to pursue

| Question | Favors |
|---|---|
| Does the customer have APIs for the target systems? | If not: computer use (#5) as a bridge |
| Is the decision regulated? | #1, #2, #3: plan for validation time |
| Does the agent need write access to critical systems? | #6, #9, #11: autonomy ladder required |
| Is this the third or later use case? | #7 platform: make the investment reusable |
| Is data sovereignty a hard constraint? | #8: boundary-ready stack |
| Does the value come from recall over huge corpora? | #10 |
