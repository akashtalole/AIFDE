# 16-Week Syllabus: Lead AI Engineer → Lead FDE

**Format:** 13 modules over 16 weeks at 8–10 h/week, about 145 hours.
Every module has **objectives**, **topics**, **mapped vendor courses**, a **lab**, a **deliverable**, and an **assessment rubric**. Labs run on the fictional **Harbor Mutual** scenario from the [base plan](../plan/index.md#the-running-scenario-harbor-mutual). From M7 onward a second fictional customer, **Meridian Health** (hospital revenue cycle), runs at the same time, so you practise leading **concurrent engagements**.

| # | Module | Week | Hours | Skills-matrix domains |
|---|---|---|---|---|
| M0 | Self-assessment & learning contract | 0 | 4 | all |
| M1 | The FDE operating model & mindset shift | 1 | 8 | 2, 19 |
| M2 | Discovery & problem framing | 2 | 10 | 12 |
| M3 | Use-case economics: qualification, baseline, ROI | 3 | 10 | 2, 7, 13 |
| M4 | Ground: integrating inside the customer's environment | 4–5 | 20 | 1, 4, 5, 9 |
| M5 | Orchestrate: production agents under customer constraints | 6–7 | 18 | 3, 6 |
| M6 | Prove: evals, security & compliance that pass *their* review | 8–9 | 20 | 7, 8, 10, 11 |
| M7 | Engagement management & commercial awareness | 10 | 10 | 13, 14 |
| M8 | Adoption & change management | 11 | 8 | 15 |
| M9 | Executive communication & influence | 12 | 8 | 16 |
| M10 | Leading FDE pods | 13 | 10 | 18 |
| M11 | Frameworks, verticals & the product feedback loop | 14 | 8 | 17, 18 |
| M12 | Capstone: lead two engagements + panel review | 15–16 | 16 | all |

---

## M0: Self-assessment & learning contract (Week 0)

**Objectives:** know your real gaps; commit to a plan.

- Score yourself on every skill in the [Skills Matrix](skills-matrix.md); list every gap of two or more steps from the Lead column
- Get **360° input**: ask a PM, a peer and a customer-facing colleague to score you on domains 12–16 (self-scores there tend to be high)
- Write a one-page **learning contract**: target role, target employers, top 10 gaps, weekly time block, accountability partner
- Accounts: Claude Console + Claude Code, AWS with Bedrock, Anthropic Academy (+ partner academies if eligible)

**Deliverable:** scored matrix + learning contract.

---

## M1: The FDE operating model & mindset shift (Week 1)

**Objectives**

- Explain how FDE differs from product AI engineering, solutions architecture and consulting
- Describe the engagement lifecycle, gates and handoff model
- Identify your own habits to unlearn

**Topics:** origins (Palantir) and the 2026 lab/hyperscaler model; the Anthropic delivery framing (first use case → pilot → adoption); the AWS 45–90-day standard and Ground/Orchestrate/Prove; the FDE week (travel, context switching, on-site norms); burnout traps (permanent support, scope creep).

**Courses:** Anthropic: *AI capabilities and limitations*, *AI fluency for builders* (skim as a lead) · AWS: FDE pathway introductions.

**Lab:** interview two working FDEs (or read three detailed FDE write-ups) and map their week against yours.

**Deliverable:** "From Lead AI Engineer to Lead FDE" memo (2 pages): what you keep, add and unlearn, with three specific habits you will change.

| Rubric | Meets bar |
|---|---|
| Accuracy of the FDE model | Covers lifecycle, gates, handoff, adoption |
| Self-awareness | Names concrete habits, not generalities |

---

## M2: Discovery & problem framing (Week 2)

**Objectives**

- Run a stakeholder map and discovery interviews
- Turn a vague ask into a scoped, measurable problem statement
- Redirect a customer from a weak use case to a strong one

**Topics:** stakeholder types (sponsor, business owner, users, IT, InfoSec, blockers); interview technique (open questions, "show me", the five whys); contextual inquiry and process walk-throughs; jobs-to-be-done; problem statements; the "no, but…" redirect.

**Courses:** Anthropic: *Delivery Methodology* (use-case selection section).

**Lab:** Harbor Mutual discovery. Role-play four interviews with Claude playing the claims VP, the CIO, a compliance lead and a frontline adjuster. Record and critique them: talk ratio, quality of questions, assumptions you missed.

**Deliverable:** stakeholder map, interview guide, and a one-page problem statement with a measurable outcome.

| Rubric | Meets bar |
|---|---|
| Questions | Open, specific, uncover workflow and data reality |
| Problem statement | Customer's words, measurable, scoped, owner named |
| Redirect | Rejects at least one weak ask, with a reason |

---

## M3: Use-case economics: qualification, baseline, ROI (Week 3)

**Objectives**

- Score and rank a use-case portfolio
- Design a baseline measurement before building
- Build a business case leadership will accept

**Topics:** qualification scorecard (value, frequency, measurability, data, feasibility, risk, adoption); baseline methods (time-and-motion, log analysis, sampling); ROI models (hours saved × loaded cost, error reduction, revenue lift); unit economics (cost per task vs value per task); model selection as a cost lever (routing, caching, batching).

**Courses:** Anthropic: *Choosing a Claude model*; *Delivery Methodology* (baseline and pilot design).

**Lab:** score six Harbor Mutual use cases. Pick one. Design the baseline. Build a 12-month ROI model with sensitivity analysis (best, expected, worst case) and the model cost at 8k FNOLs/month across three model choices.

**Deliverable:** [qualification scorecard](../delivery/templates.md#use-case-qualification-scorecard), [baseline plan](../delivery/templates.md#baseline-measurement-plan), ROI model, one-page business case.

| Rubric | Meets bar |
|---|---|
| Scorecard | Weighted, justified, no "1" on Data or Risk for the chosen use case |
| Baseline | Measurable today, method stated |
| ROI | Assumptions explicit, sensitivity shown, model cost included |

---

## M4: Ground: integrating inside the customer's environment (Weeks 4–5)

**Objectives**

- Get productive in an unfamiliar enterprise environment within days
- Integrate with enterprise systems safely through MCP and gateways
- Enforce identity and permissions at the tool layer

**Topics:** the customer-environment checklist (accounts, VPN, VPC, proxies, private endpoints, change control, approved services); data access approvals and data-sharing agreements; permission-aware retrieval; MCP server design for enterprise systems; identity propagation (OIDC/SAML → tool calls); IaC and CI/CD in *their* toolchain; on-prem, air-gapped and sovereign patterns.

**Courses:** AWS: **Ground pathway** · Anthropic: *Intro to MCP*, *Claude Platform 101* (skim) · optional AWS Associate cert if you don't hold one.

**Lab**

- Week 4: write a "customer environment onboarding" checklist. Then deploy Harbor Mutual's MCP claims server into a **deliberately locked-down** AWS account you set up: no internet egress, private endpoints only, SSO-only access, change-approval simulated by a teammate or Claude
- Week 5: permission-aware retrieval over the policy documents. An adjuster sees only their region; the fraud team sees fraud flags. Prove it with negative tests

**Deliverable:** onboarding checklist, deployed integration, data-flow diagram, access-control test suite.

| Rubric | Meets bar |
|---|---|
| Environment | Works with no public egress; IaC reproducible |
| Access | Enforced in the tool/identity layer; negative tests pass |
| Speed | Checklist would get a new FDE productive in ≤3 days |

---

## M5: Orchestrate: production agents under customer constraints (Weeks 6–7)

**Objectives**

- Design the workflow/agent boundary for a regulated process
- Build human-in-the-loop that the business actually accepts
- Deploy on a managed runtime with reliability guarantees

**Topics:** agent patterns; approval thresholds negotiated with the business; typed state and hand-offs; retries, idempotency, checkpoint/resume; memory policy (what must *not* be remembered); managed runtimes (AgentCore Runtime, Claude Managed Agents) vs self-hosted; when multi-agent pays off.

**Courses:** AWS: **Orchestrate pathway** · Anthropic: *Claude Code in Action*, *Intro to Agent Skills*.

**Lab:** Harbor Mutual triage agent with supervisor approval for high payouts and fraud-team (SIU) referrals. Chaos-test it by killing it mid-run and resuming. Then **delegate** part of the build to a "junior FDE" (a peer, or Claude Code subagents with a written brief) and review their work. This is the first leadership rep.

**Deliverable:** design doc with an approval-threshold rationale signed off by a role-played business owner; deployed agent; review notes on the delegated work.

| Rubric | Meets bar |
|---|---|
| Boundary | Each step's autonomy is justified |
| HITL | Thresholds come from the business, not engineering |
| Delegation | Clear brief; review catches real issues |

---

## M6: Prove: evals, security & compliance that pass *their* review (Weeks 8–9)

**Objectives**

- Produce an eval and observability package that a risk team signs off
- Pass a simulated customer InfoSec review and a model-risk review
- Map the system to the relevant regulation

**Topics:**

- *Week 8, evals & ops:* golden sets, calibrated LLM judges, CI gates, online evals, tracing, incident response
- *Week 9, security & compliance:* LLM threat modelling (prompt injection, exfiltration, excessive agency), red-teaming, guardrails, PII/PHI handling, InfoSec questionnaires, model-risk documentation, EU AI Act risk tiers, GDPR/HIPAA basics, audit evidence

**Courses:** AWS: **Prove pathway** · Anthropic: eval and safety material in the Claude docs · CCDV-F "Eval, Testing & Debugging" and "Security & Safety" domains.

**Lab**

- Week 8: Proof Pack for Harbor Mutual (150+ case golden set, judge calibration, dashboard, 30-case red-team set)
- Week 9: **review simulation**. Answer a 40-question vendor security questionnaire. Present to a role-played CISO and model-risk officer (Claude, briefed to be skeptical). Write a regulatory mapping (EU AI Act tier, data residency, retention)

**Deliverable:** Proof Pack, completed questionnaire, review deck, regulatory mapping.

| Rubric | Meets bar |
|---|---|
| Evals | Judge calibrated; CI gate demonstrated |
| Security | Attack success rate measured before and after mitigation |
| Review | Answers the CISO's questions without hand-waving; residual risks stated |

---

## M7: Engagement management & commercial awareness (Week 10)

**Objectives**

- Plan and run an engagement against a statement of work
- Manage scope, risks and change requests
- Run two engagements at once

**Topics:** SOW anatomy (scope, deliverables, acceptance, assumptions); T&M vs fixed price vs consumption-linked; 45–90-day plans; RAID logs; weekly status and steering committees; change requests; production readiness reviews; handoff packages; working with account executives and partner managers.

**Courses:** Anthropic: *Delivery Methodology* (pilot design and 30-day activation).

**Lab:** **start the second engagement.** Meridian Health (fictional hospital revenue-cycle team) asks for "AI for claim denials". Write a SOW draft and a 60-day plan for it while Harbor Mutual moves to rollout. Keep one RAID log and one weekly status for each. Handle a simulated change request ("can it also do prior authorizations?").

**Deliverable:** SOW draft, two engagement plans, two RAID logs, a change-request response.

| Rubric | Meets bar |
|---|---|
| SOW | Acceptance criteria measurable; assumptions protect the team |
| Change request | Assessed for impact; options offered, not a flat yes or no |
| Parallel delivery | Both status reports are honest and current |

---

## M8: Adoption & change management (Week 11)

**Objectives**

- Design a rollout that moves users from shadow mode to automation
- Run a champion program and measure adoption
- Handle resistance

**Topics:** rollout stages and rollback triggers; champions; enablement design (role-based, in-workflow); adoption metrics (active users, assisted tasks, override rate, time saved); resistance patterns (job fears, trust, friction); ADKAR basics; finding the next workload.

**Courses:** Anthropic: **Driving Enterprise Adoption of Claude**.

**Lab:** Harbor Mutual launch plan. Write a 45-minute enablement session for adjusters, a quick-reference card, and a champion charter. Role-play a skeptical union representative or adjuster team lead. Design the adoption dashboard.

**Deliverable:** rollout plan, enablement kit, adoption dashboard spec, next-workload proposal.

| Rubric | Meets bar |
|---|---|
| Rollout | Stages and rollback triggers defined |
| Enablement | Role-specific; tested on a real person |
| Resistance | Addresses the fear, not just the feature |

---

## M9: Executive communication & influence (Week 12)

**Objectives**

- Communicate to executives in one page or ten slides
- Deliver bad news and negotiate scope
- Lead without formal authority across customer and internal teams

**Topics:** pyramid principle; exec readouts and steering-committee decks; live demos that survive real data; whiteboarding with customer architects; difficult conversations (missed dates, failed pilots); negotiation (scope, access, timelines); influencing your own product team with field evidence.

**Lab:**

- 10-slide Harbor Mutual exec readout presented to a role-played COO
- Bad-news drill: Meridian Health's data access is delayed three weeks. Write the message and run the call
- Write a product-feedback memo to the "platform team" with evidence from both engagements

**Deliverable:** readout deck + recording, bad-news message, product-feedback memo.

| Rubric | Meets bar |
|---|---|
| Readout | Answer first; metric vs baseline; a clear decision asked for |
| Bad news | Early, owned, options offered |
| Feedback memo | Evidence-based, prioritized, actionable |

---

## M10: Leading FDE pods (Week 13)

**Objectives**

- Staff and run pods across concurrent engagements
- Keep code and delivery quality high at speed
- Grow FDEs and customer engineers

**Topics:** pod design (lead + 2–4 FDEs + customer engineers); staffing by skill matrix; working agreements; fast, high-signal code review; pairing and working sessions; coaching and feedback; FDE hiring loops (decomposition, debugging, customer role-play); preventing burnout and the permanent-support trap; engagement retrospectives.

**Lab:**

- Staffing plan for Harbor Mutual (rollout) and Meridian Health (build) with four fictional FDEs of mixed skill profiles
- Design the **FDE interview loop** for your team: rounds, questions, rubrics. Run one mock interview as the interviewer
- Write career-development plans for two of the fictional FDEs using the [levels page](../career/levels.md)

**Deliverable:** staffing plan, interview loop pack, two development plans, team working agreement.

| Rubric | Meets bar |
|---|---|
| Staffing | Matches skills to engagement risk; has a backup for each critical role |
| Hiring | Rubrics test customer judgment, not only coding |
| Development | Specific, tied to level criteria |

---

## M11: Frameworks, verticals & the product feedback loop (Week 14)

**Objectives**

- Turn engagement work into reusable accelerators
- Choose and start a vertical specialism
- Make field evidence reach the product roadmap

**Topics:** what to templatize (onboarding checklists, MCP connectors, eval harnesses, IaC modules, engagement packs); measuring reuse; pattern libraries and retros; vertical deep-dive (pick one of insurance, healthcare, financial services, public sector: workflows, data standards, regulation, buyers); a routine for tracking model releases.

**Lab:** extract an "FDE starter kit" repo from both engagements (templates, IaC modules, eval harness, MCP scaffolding, engagement docs). Measure how much of Meridian Health's build it would have covered. Write a two-page vertical primer.

**Deliverable:** starter kit repo with README, reuse measurement, vertical primer.

| Rubric | Meets bar |
|---|---|
| Starter kit | A new engagement could start from it on day 1 |
| Reuse | Measured, not claimed |
| Vertical primer | Workflows, data standards, regulation, buyers |

---

## M12: Capstone: lead two engagements + panel review (Weeks 15–16)

Modelled on the **Claude Frontier Academy** format (build for a simulated enterprise, then a graded practical on a new scenario) and on AWS's **hands-on validation** approach.

**Week 15: Practical.** Someone gives you an **unseen third scenario** (e.g. a logistics dispatch center). In two working days, as lead:

1. Run discovery (role-played) and qualify a use case
2. Write a pilot charter and a staffing plan
3. Build a working, evaluated prototype from your starter kit
4. Present a 15-minute readout

**Week 16: Panel review.** Present your portfolio to a panel of 2–3 people (ideally a working FDE, an engineering leader and a customer-facing executive):

- Harbor Mutual: full lifecycle, from qualification to adoption
- Meridian Health: SOW to build, with the change request and the bad-news drill
- Third scenario: the practical
- Leadership: staffing plan, interview loop, starter kit, reuse numbers

**Final rubric (pass = "meets" on all, "exceeds" on three):**

| Dimension | Meets | Exceeds |
|---|---|---|
| Discovery & framing | Scoped, measurable problem | Redirected to a better use case with evidence |
| Technical delivery | Deployed, evaluated, secure | Reused ≥50% from the starter kit |
| Proof | Passes simulated InfoSec review | Calibrated judge; online evals; residual risk register |
| Delivery management | Plans, RAID, status kept current | Handled a change request and bad news well |
| Adoption | Rollout + enablement plan | Next-workload proposal with ROI |
| Leadership | Staffing + development plans | Interview loop run; frameworks adopted by others |
| Communication | Clear readouts | Exec asks for the next engagement |

**After the capstone:** re-score the [Skills Matrix](skills-matrix.md), update your [positioning](first-90-days.md), and apply.

## Credentials alongside the syllabus

| When | Credential | Why it matters for a lead |
|---|---|---|
| By M4 | AWS Associate (if not held) | Prerequisite for AWS FDE Validated |
| After M6 | **CCA-F** (Claude Certified Architect) | Architecture and orchestration depth, which leads are expected to have |
| After M6 | AWS **FDE Validated** (partner orgs) | Partner competency needs credentialed engineers |
| By M12 | AWS GenAI Developer – Pro → **FDE Advanced** | Strongest AWS FDE signal |
| After hire | **Claude Frontier Academy** nomination | Resident → Frontier Deployed Engineer badges |

See [Certifications](../research/certifications.md) for exam details.
