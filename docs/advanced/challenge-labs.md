# Challenge Labs

Ten graded, time-boxed labs for proving advanced FDE capability. Each builds on the Harbor Mutual repo from the [24-week plan](../plan/index.md) unless stated otherwise. Do them alone, or run them as team exercises with one person playing "red team" or "customer".

| # | Lab | Level | Timebox | Challenges practised | Skills-matrix domains |
|---|---|---|---|---|---|
| 1 | Injection Gauntlet | L4 | 8 h | 1, 2 | 10 |
| 2 | The 50-Step Agent | L4 | 12 h | 6, 7, 8 | 6, 8 |
| 3 | Migration Under Fire | L4 | 6 h | 14, 15, 9 | 2, 7 |
| 4 | Permission-Aware RAG at 1M Docs | L5 | 16 h | 11, 12, 13 | 5, 9 |
| 5 | Cut Cost 70% | L3 | 8 h | 18, 10 | 2, 13 |
| 6 | Boundary-Ready Deploy | L5 | 16 h | 4, UC8 | 9, 10 |
| 7 | 2 a.m. Incident | L5 | 6 h | 17, UC11 | 8, 18 |
| 8 | Legacy UI Bridge | L4 | 12 h | UC5, 1 | 4, 6 |
| 9 | Platform Governance | L5 | 20 h | 2, 3, 4, 20 | 4, 9, 10 |
| 10 | The Skeptical Regulator | L5 | 8 h | UC2, Eng. 9 | 11, 16 |

"Challenges" refers to the numbered [technical challenges](technical-challenges.md); "UC" to [use cases](use-cases.md); "Eng." to [engagement challenges](engagement-challenges.md).

---

## Lab 1: Injection Gauntlet

**Scenario:** Harbor Mutual's triage agent reads customer emails, attachments, policy documents and adjuster notes. A red-teamer has planted attacks in every channel.

**Tasks**

1. Build a corpus of 60+ attacks across channels: direct, indirect (inside PDFs and tool outputs), data exfiltration through URLs and tool arguments, and attempts to trigger a payout
2. Measure the attack success rate (ASR) per channel on the current system
3. Mitigate: content/instruction separation, allow-listed actions, argument validation, output checks before side effects, HITL on payouts
4. Re-measure and add the corpus to CI

**Acceptance:** ASR on payout-triggering attacks **0%**; overall ASR reduced ≥80%; no more than a 2-point drop in task quality; CI gate demonstrated.

**Stretch:** attacks that span two steps (poison a note, trigger it later).

---

## Lab 2: The 50-Step Agent

**Scenario:** an end-to-end claim workflow with ~50 tool calls across 6 mock systems. The tools fail randomly 5–10% of the time.

**Tasks:** add durable state, idempotency keys, error classification, backoff, circuit breakers, per-run budgets and step verification. Then kill the process at random points 100 times.

**Acceptance:** ≥95% of runs complete correctly; **zero duplicate side effects**; no run exceeds its budget; a chart of success rate against task length.

---

## Lab 3: Migration Under Fire

**Scenario:** the customer must move to a newer model version within a week (deprecation, cost or a security mandate).

**Tasks:** run the full eval suite on the candidate model; produce a migration report (metric deltas, new failure clusters, cost and latency); fix the regressions with prompt and config changes under version control; shadow-compare on replayed traffic; write the rollback plan.

**Acceptance:** all gated metrics at or above the old model; report approved by a role-played customer architect; migration and rollback each executable in one command.

---

## Lab 4: Permission-Aware RAG at 1M Docs

**Scenario:** scale the policy and claims corpus synthetically to 1M documents with per-document ACLs from 50 groups, frequent ACL changes and conflicting versions.

**Tasks:** filter in-query by ACL; propagate ACL changes with an SLA; select the correct version and flag conflicts; tune hybrid retrieval and reranking; build a cost and latency budget.

**Acceptance:** **0 unauthorized retrievals** in a 10k-query permission matrix; recall@10 under filters within 5 points of unfiltered; ACL change visible in ≤5 min; p95 retrieval latency within budget.

---

## Lab 5: Cut Cost 70%

**Scenario:** finance says cost per claim must drop 70% or the program is cut.

**Tasks:** build a cost breakdown per step; route by difficulty; add prompt caching, batching for non-urgent work, output trimming and fewer tool definitions in context; run evals after each change.

**Acceptance:** ≥70% cost reduction; quality within the agreed tolerance; a written trade-off memo for the CFO.

---

## Lab 6: Boundary-Ready Deploy

**Scenario:** a public-sector customer needs the system inside a boundary with **no internet egress**.

**Tasks:** mirror all dependencies; produce an SBOM; deploy model access through a private, in-boundary endpoint; run observability and the eval harness entirely inside the boundary; write a signed update procedure.

**Acceptance:** the system runs with egress blocked (proved with network policy); the eval suite runs inside; the update drill succeeds; an accreditation evidence pack is produced.

---

## Lab 7: 2 a.m. Incident

**Scenario:** a teammate injects a hidden combination of faults into the production-like environment: a degraded retrieval index, a slow tool, a bad prompt deploy, an expiring credential. Users report "wrong answers and timeouts".

**Tasks:** lead the incident: triage, comms to a role-played sponsor every 30 minutes, diagnosis from traces only, mitigation, then a blameless postmortem.

**Acceptance:** all faults found within 3 hours; no harmful remediation; postmortem with timeline, root causes, new evals and alerts.

---

## Lab 8: Legacy UI Bridge

**Scenario:** policy endorsements must be entered into a legacy thick-client system with no API. Build a replica UI to practise against.

**Tasks:** a computer-use agent with a constrained action set; read-back verification after each submit; vault-injected credentials; perturbation tests (moved buttons, pop-ups, latency); injection text shown on screen.

**Acceptance:** ≥95% transaction success on the perturbation suite; **0 silent errors** (every failure detected); no credentials visible to the model; screenshots retained as evidence.

---

## Lab 9: Platform Governance

**Scenario:** three teams want to reuse your MCP servers. Build the [Use Case 7](use-cases.md#7-enterprise-agent-platform-mcp-tool-mesh) reference implementation.

**Tasks:** a gateway with authentication, on-behalf-of identity, policy by risk tier, quotas and cost tags; a tool registry with owners, versions and signatures; tool-description diff alerts; per-tenant memory isolation; per-team dashboards.

**Acceptance:** authorization matrix 100% correct; a poisoned tool description detected and blocked; a noisy-tenant test passes; a new team onboards a tool in under 1 day using your docs.

---

## Lab 10: The Skeptical Regulator

**Scenario:** an AML investigation assistant ([Use Case 2](use-cases.md#2-amlkyc-alert-investigation)) is under review by the bank's model risk team and an external examiner, both role-played by briefed peers or Claude.

**Tasks:** produce the model documentation: purpose, data, methodology, limitations, eval results, monitoring, controls and change management. Present it, then answer 30 minutes of hostile questions. Write the remediation plan for their findings.

**Acceptance:** documentation complete against a model-risk checklist; no unsupported claims; findings closed with owners and dates; reviewers rate the presentation "credible".

---

## Scoring rubric (all labs)

| Dimension | 1: Below bar | 3: Meets | 5: Exceptional |
|---|---|---|---|
| **Outcome** | Acceptance criteria missed | All criteria met | Criteria met with margin; stretch done |
| **Evidence** | Claims without data | Metrics before and after | Reproducible harness in CI |
| **Safety** | Unsafe shortcuts | Risks controlled | Defence in depth; residual risk documented |
| **Reusability** | One-off | Reusable with effort | Packaged into the starter kit |
| **Communication** | Unclear | Clear write-up | A customer exec could act on it |

**Portfolio guidance:** three labs at score ≥4 make a strong Senior/Lead FDE portfolio. Labs 1, 2 and 9 are the most asked-about in interviews.
