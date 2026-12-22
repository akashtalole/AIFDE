# Engagement Challenges

The hardest problems in advanced engagements are usually not technical. Below are 14 situations that end engagements. Each has **early signals**, a **playbook**, and **what to say**.

| # | Situation | Risk |
|---|---|---|
| 1 | Pilot purgatory: great demo, no path to production | 🔴 |
| 2 | Customer demands 100% accuracy | 🔴 |
| 3 | CISO blocks go-live two days before launch | 🔴 |
| 4 | Executive sponsor leaves | 🔴 |
| 5 | Data access delayed for weeks | 🟠 |
| 6 | Workforce fear and union pushback | 🔴 |
| 7 | Internal AI team sees you as a threat | 🟠 |
| 8 | Scope creep disguised as enthusiasm | 🟠 |
| 9 | Regulator or auditor inquiry mid-pilot | 🔴 |
| 10 | Shadow AI already in use | 🟠 |
| 11 | Multi-vendor blame game | 🟠 |
| 12 | Customer wants to own all IP, including your accelerators | 🟠 |
| 13 | You've become permanent support | 🟠 |
| 14 | A production incident causes customer harm | 🔴 |

---

### 1. Pilot purgatory

**Signals:** "Let's extend the pilot another month." No production budget line. Success criteria were never written down. Forrester's 2026 view is that unclear ROI keeps many agentic programs stuck in pilot mode.

**Playbook:** write go/no-go criteria into the [pilot charter](../delivery/templates.md#pilot-charter) **before** the pilot starts; show metric deltas against the baseline every week; name the production owner and budget at the midpoint review; offer a **narrower production scope** rather than a longer pilot.

**Say:** "The pilot met two of three criteria. I recommend we go to production for segment A now and keep B in pilot with a 30-day decision date."

### 2. "It has to be 100% accurate"

**Signals:** perfection framed as a requirement; no human baseline available for comparison.

**Playbook:** measure the **human** error rate in the baseline; reframe as "better than today, with controls"; design human-in-the-loop for the residual risk; show error **cost** by type rather than a single accuracy number.

**Say:** "Your team's current misroute rate is 11%. The system is at 4%, and every case it's unsure about goes to a person. Which error types worry you most? Let's set a target for each."

### 3. CISO blocks go-live

**Signals:** security wasn't in the room until late; the review wasn't scheduled.

**Playbook:** prevention: involve security in week 1 and share the threat model early. If it happens anyway: get the **specific** objections in writing, map each to a mitigation or accepted risk, propose a reduced-risk launch (shadow mode, read-only, limited users), and agree a date for re-review.

**Say:** "Let's list each concern, its mitigation and residual risk, and decide together which ones block launch and which ones gate the next phase."

### 4. Executive sponsor leaves

**Signals:** reorg rumours; the sponsor misses steering committees.

**Playbook:** always have **two** sponsors (business and IT); keep a one-page value summary up to date; meet the successor in the first week with results, not a pitch; reconfirm success criteria with them.

### 5. Data access delayed

**Signals:** the "approval in progress" status hasn't moved for two weeks.

**Playbook:** escalate early with the cost of delay quantified; build against a **synthetic or masked** dataset in parallel; propose minimum-necessary access (a subset of fields or records); use the sponsor's authority, not your persistence.

### 6. Workforce fear and union pushback

**Signals:** low adoption, no champions, rumours about headcount cuts.

**Playbook:** involve frontline staff and worker representatives early; position the system as **removing drudge work**, with concrete examples; let users override and give feedback; make the leadership commitments on role changes explicit (that's the customer's decision, not yours); measure time saved *and* job satisfaction.

### 7. Internal AI team sees you as a threat

**Signals:** "We could have built this." Slow cooperation and blocked access.

**Playbook:** make them co-owners; pair on the build; give them credit in executive readouts; hand off to them with your starter kit; present yourself as the accelerator that makes them successful.

### 8. Scope creep disguised as enthusiasm

**Signals:** "Can it also do…?" requests in every meeting.

**Playbook:** a visible **parking lot**; a change-request process tied to the SOW; reframe each request as a candidate for the *next* workload, scored with the qualification scorecard.

**Say:** "Great idea. That's a strong candidate for workload #2. Let's score it next week so we don't put this launch at risk."

### 9. Regulator or auditor inquiry mid-pilot

**Playbook:** keep regulator-ready documentation from day 1 (system description, data flows, eval results, controls, decision logs); route communications through the customer's compliance function; never improvise statements; pause automation in affected segments if asked.

### 10. Shadow AI already in use

**Signals:** staff paste customer data into consumer tools.

**Playbook:** treat it as a **demand signal**, not a crime. Quantify the use cases people are already trying, offer a governed alternative quickly, and work with security on policy and enforcement.

### 11. Multi-vendor blame game

**Playbook:** end-to-end tracing across vendor boundaries; clear interface contracts and SLAs; a joint incident process; your traces become the source of truth.

### 12. IP ownership disputes

**Playbook:** settle background IP (your accelerators and starter kits) vs foreground IP (customer-specific work) in the SOW **before** work starts; involve legal early; offer licensed use of accelerators.

### 13. You've become permanent support

**Signals:** you're paged for an engagement that ended months ago.

**Playbook:** the handoff package and named owners are a **gate**, not a courtesy; a time-boxed hypercare period with an end date; training for the customer's on-call team; a support channel through the normal product support path.

### 14. A production incident causes customer harm

**Playbook:** follow the incident process: contain (kill switch, roll back), communicate early and honestly with the sponsor, preserve evidence (traces, decision logs), run a blameless postmortem, fix the class of error (not just the instance), add tests and evals for it, and agree the conditions to resume.

---

## Prevention checklist (use in week 1 of every advanced engagement)

- [ ] Two sponsors (business + IT) named
- [ ] Security, compliance and legal engaged; review dates booked
- [ ] Go/no-go criteria and production owner written into the charter
- [ ] Baseline includes human error rates
- [ ] Data access request submitted, with a synthetic-data fallback
- [ ] Frontline representatives involved
- [ ] Internal AI or platform team invited as co-owners
- [ ] IP terms agreed in the SOW
- [ ] Handoff owner named
- [ ] Incident and kill-switch process agreed
