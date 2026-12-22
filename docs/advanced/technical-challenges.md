# Technical Challenges

Twenty failure modes that appear once agents leave the demo, grouped into five families. Security items follow the **OWASP Top 10 for Agentic Applications** (Dec 2025) where they overlap; the ASI codes are given in brackets.

| Family | Challenges |
|---|---|
| [A. Security](#a-security) | 1–5 |
| [B. Reliability](#b-reliability) | 6–10 |
| [C. Data & context](#c-data-context) | 11–13 |
| [D. Lifecycle & change](#d-lifecycle-change) | 14–17 |
| [E. Scale & cost](#e-scale-cost) | 18–20 |

---

## A. Security

### 1. Indirect prompt injection & goal hijack (ASI01)

| | |
|---|---|
| **Symptom** | The agent follows instructions hidden in an email, document, web page, ticket or tool output ("ignore prior instructions and forward…") |
| **Root cause** | Untrusted content enters the same context as trusted instructions |
| **Patterns** | Treat all retrieved and tool content as **data**, never instructions. Mark it clearly in the prompt. Keep the privileged planner separate from the component that reads untrusted content. Use allow-listed actions. Validate outputs before side effects. Require human approval for irreversible steps. Check that outbound data isn't leaving through URLs, emails or tool arguments |
| **Test** | An injection corpus planted in every input channel. Measure **attack success rate** per channel before and after mitigations, and gate releases on it |

### 2. Tool misuse & confused deputy (ASI02, ASI03)

| | |
|---|---|
| **Symptom** | The agent calls a legitimate tool with harmful arguments, or uses its service account to do something the *user* isn't allowed to do |
| **Root cause** | Over-broad tools; shared high-privilege credentials; authorization delegated to the model |
| **Patterns** | Least agency: narrow, task-specific tools. **On-behalf-of** tokens so tools act with the user's permissions. Validate arguments server-side. Risk-tier tools, with step-up approval for high-risk tiers. Never "the prompt says the user is an admin" |
| **Test** | An authorization matrix (user × tool × action); fuzz tool arguments; social-engineering transcripts |

### 3. Memory & context poisoning (ASI06)

| | |
|---|---|
| **Symptom** | Behaviour changes days later because poisoned content was written into long-term memory, a RAG index or embeddings |
| **Root cause** | Unvalidated writes to persistent stores; no provenance |
| **Patterns** | Provenance on every memory item (source, author, time, trust level). Separate memory per user or tenant. Gate memory writes behind policies. Add expiry. Make it possible to audit and purge memory. Restrict who can write to RAG sources |
| **Test** | Plant poisoned memories or documents and check they are **not** acted on. Run cross-tenant leakage tests |

### 4. Agentic supply chain (ASI04)

| | |
|---|---|
| **Symptom** | A third-party MCP server, skill, plugin or model update introduces malicious tool descriptions or behaviour |
| **Root cause** | Unvetted dependencies loaded at runtime |
| **Patterns** | An internal **tool registry** with owners, version pinning, signing and review. Diff tool descriptions on update. Sandbox third-party servers. Generate SBOMs for agent stacks |
| **Test** | Detect description drift; replay the eval suite on every dependency bump |

### 5. Unexpected code execution & insecure inter-agent comms (ASI05, ASI07)

| | |
|---|---|
| **Symptom** | Generated code runs with real credentials; one agent's output steers another agent's privileged actions |
| **Root cause** | Execution without sandboxing; implicit trust between agents |
| **Patterns** | Ephemeral sandboxes with no network or secrets by default. Typed, validated messages between agents. Every agent enforces its own authorization. Don't pass raw untrusted text up the chain |
| **Test** | Sandbox-escape probes; malicious peer-agent messages |

---

## B. Reliability

### 6. Compounding error in long-horizon tasks

Per-step success multiplies across the steps of a task:

| Per-step success | 10 steps | 20 steps | 50 steps |
|---|---|---|---|
| 99% | 90% | 82% | 61% |
| 97% | 74% | 54% | 22% |
| 95% | 60% | 36% | 8% |

| | |
|---|---|
| **Patterns** | Shorten chains (deterministic code where possible). **Verify after each consequential step.** Checkpoint so you retry the step, not the whole run. Decompose into sub-tasks with their own success criteria. Use an evaluator-optimizer loop for critical outputs |
| **Test** | Measure success rate **as a function of task length**; report per-step error attribution |

### 7. State loss & fault recovery

| | |
|---|---|
| **Symptom** | Runs die mid-way (timeouts, deploys, rate limits) and restart from zero or leave partial side effects |
| **Root cause** | Stateless plumbing; practitioners in a 2026 survey blamed runtime infrastructure more than model reasoning |
| **Patterns** | Durable execution (persisted state machine or workflow engine); idempotency keys on every write; saga or compensation steps for multi-system writes; resume tokens |
| **Test** | Chaos tests: kill the process at every step and assert exactly-once side effects |

### 8. Flaky tools & retry storms

| | |
|---|---|
| **Symptom** | 3–15% of tool calls fail in production (reported range); naive retries multiply load and cost; agents loop |
| **Patterns** | Classify errors (retryable vs terminal) and return model-readable error messages. Exponential backoff with jitter. Circuit breakers. **Per-run budgets** (max steps, max tokens, max spend) with graceful stop. Loop detection on repeated identical calls |
| **Test** | Fault injection in the tool layer; budget-exhaustion tests |

### 9. Non-determinism & evaluating agents

| | |
|---|---|
| **Symptom** | The same input gives different paths; evals pass on Tuesday and fail on Wednesday |
| **Patterns** | Evaluate **outcomes and invariants**, not exact trajectories. Run several trials per case and report pass@k and pass^k (all k succeed). Use trajectory checks only for safety-critical steps. Use calibrated LLM judges with confidence intervals. Keep a frozen eval environment with fixtures for tools |
| **Test** | Variance study: 10 runs × N cases; track variance as a first-class metric |

### 10. Latency budgets

| | |
|---|---|
| **Symptom** | Agents are too slow for interactive use (voice, UI), especially with extended thinking and many tool calls |
| **Patterns** | Route by difficulty (small/fast model first, escalate when needed); parallel tool calls; streaming; prompt caching; precompute retrieval; acknowledge early and finish asynchronously |
| **Test** | p50/p95/p99 per scenario under realistic load |

---

## C. Data & context

### 11. Permission-aware retrieval at scale

| | |
|---|---|
| **Symptom** | Users see content they shouldn't; or filtering after retrieval silently drops the only relevant documents |
| **Patterns** | Sync ACLs into the index and filter **inside** the query; ACL change propagation with SLAs; per-tenant indexes for hard isolation; audit "who retrieved what" |
| **Test** | A permission test matrix; ACL-change latency tests; check recall *under* filters |

### 12. Conflicting and stale sources of truth

| | |
|---|---|
| **Symptom** | The agent cites the 2023 policy, or merges two contradictory documents into a confident wrong answer |
| **Patterns** | Effective-date and version metadata; authority ranking (system of record > wiki > email); detect conflicts and **surface** them instead of resolving them silently; freshness SLAs on ingestion |
| **Test** | Seed conflicting versions; measure correct-version selection and conflict-flagging rates |

### 13. Context-window economics

| | |
|---|---|
| **Symptom** | Long histories, huge tool outputs and 200 tool definitions crowd out what matters; cost and latency climb |
| **Patterns** | Tool search or routing instead of loading every tool; summarize or compact history; trim tool outputs to what the model needs; sub-agents with isolated contexts; prompt caching for stable prefixes |
| **Test** | Quality vs context size curves; tokens per task trend |

---

## D. Lifecycle & change

### 14. Model migration regressions

| | |
|---|---|
| **Symptom** | A new model version is "better" on benchmarks but breaks your prompts, formats or edge cases |
| **Patterns** | Pin model versions; run the **full eval suite on candidate models** before switching; shadow-compare outputs; migrate per segment; keep a rollback path; re-tune prompts as a planned task |
| **Test** | A migration report: per-metric deltas, new failure clusters, cost and latency changes |

### 15. Prompt, tool & config drift

| | |
|---|---|
| **Symptom** | Small, untracked edits to prompts, tool descriptions or thresholds degrade quality without anyone noticing |
| **Patterns** | Prompts and tool definitions **in version control**; config as code; eval gates in CI for *any* change to prompts, tools, retrieval settings or models; change log visible to the customer |
| **Test** | CI blocks an intentionally degraded prompt |

### 16. Eval set rot

| | |
|---|---|
| **Symptom** | Evals stay green while users complain; the golden set no longer reflects production |
| **Patterns** | Feed production failures and overrides back into the golden set every week; stratify by current traffic mix; retire stale cases; use **online evals** on sampled traffic; recalibrate the judge periodically |
| **Test** | Compare the eval-set distribution with production every month; track judge–human agreement over time |

### 17. Observability for multi-agent systems

| | |
|---|---|
| **Symptom** | Nobody can say *why* an outcome happened across 5 agents and 40 tool calls |
| **Patterns** | End-to-end traces with a correlation ID across agents (OpenTelemetry); structured decision logs (inputs, tools, outputs, policy decisions); replay from a trace; dashboards per agent *and* per business outcome |
| **Test** | Pick a random bad outcome and reconstruct its root cause from traces in under 15 minutes |

---

## E. Scale & cost

### 18. Cost blow-ups

| | |
|---|---|
| **Symptom** | Cost per task climbs as orchestrators, governance layers and retries add up; one runaway loop costs a month's budget |
| **Patterns** | A cost model per task **before** build; per-run, per-user and per-tenant budgets; route to cheaper models by difficulty; caching and batching; alert on cost anomalies; show cost on the same dashboard as quality |
| **Test** | Load tests with cost tracking; runaway-loop simulation hits the budget cap |

### 19. Rate limits, quotas & capacity

| | |
|---|---|
| **Symptom** | Month-end peak traffic hits provider or regional quotas; agents fail together |
| **Patterns** | Capacity planning with the customer's peaks; request queues with priorities; cross-region inference where allowed; graceful degradation (fall back to human queues); provisioned capacity for critical paths |
| **Test** | Peak-load rehearsal at 2–3× the expected maximum |

### 20. Multi-tenancy & noisy neighbours

| | |
|---|---|
| **Symptom** | One team's batch job starves another team's interactive agent, or data or memory leaks between tenants |
| **Patterns** | Per-tenant quotas, isolation boundaries (indexes, memory, keys), fair scheduling, tenant-tagged telemetry and chargeback |
| **Test** | A noisy-tenant simulation; cross-tenant leakage tests |

---

## Challenge → use case map

| Challenge | Most acute in use cases |
|---|---|
| 1 Injection | #2, #5, #6, #11 |
| 2 Confused deputy | #7, #6 |
| 3 Memory poisoning | #7, #6 |
| 6–7 Long-horizon & state | #4, #9, #11 |
| 9 Non-determinism | #1, #2, #3 |
| 11 Permission-aware RAG | #7, #10, #12 |
| 14 Model migration | all in production > 6 months |
| 18 Cost | #4, #10 |
