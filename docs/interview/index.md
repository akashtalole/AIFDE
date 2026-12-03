# Interview Prep

2026 FDE loops typically take **3–6 weeks** and have about five stages. Interviewers at Anthropic, OpenAI, Palantir and the hyperscalers are widely reported to have **moved beyond pure algorithm puzzles** toward technical depth, customer judgment, and reasoning through a production-style agent.

## Typical loop

| Round | What it tests | Prepare with |
|---|---|---|
| Recruiter / HM screen | Motivation, customer-facing history, why FDE | Your 2-minute Harbor Mutual story |
| Coding | Practical coding: APIs, data wrangling, async, often with an LLM call | Phases 1–2 builds; timed repo-onboarding drills |
| **Decomposition / case** | "Customer says *X*. What do you do?" Turning vague asks into a scoped, measurable plan | [Qualification scorecard](../delivery/templates.md#use-case-qualification-scorecard), [lifecycle](../delivery/lifecycle.md) |
| **AI system design** | Design an agent/RAG system for an enterprise: data, orchestration, evals, security, cost | Phases 3–5 design docs |
| **Debug a production agent** | Find why an agent is failing, using logs, traces, eval output | Phase 5 debugging drill |
| Customer role-play / behavioral | Managing a skeptical stakeholder, pushing back on scope, a pilot that failed | Phase 6 role-plays; STAR stories |

## Question bank

**Decomposition**

1. A bank's COO says "we want AI agents everywhere." You have 90 days. Walk me through the first two weeks.
2. Turn a vague customer problem into a shippable solution. Use a real example.
3. The customer's champion wants a chatbot; the data says the value is in back-office extraction. What do you do?

**AI system design**

4. Design a claims-triage agent for an insurer with PII constraints and a 90-day production deadline.
5. How would you evaluate an agent whose "right answer" is subjective?
6. When would you choose a deterministic workflow over an autonomous agent?
7. Design per-user access control for an agent that queries a CRM through MCP.
8. The customer wants to cut cost per task by 60% without losing quality. What levers do you have?

**Debugging**

9. Eval scores dropped 8 points after a "harmless" prompt change. How do you find out why?
10. The agent works in staging and loops forever in production. Where do you look?
11. Users say "it's wrong a lot" but your evals are green. What's going on?

**Customer & behavioral**

12. The compliance team blocks your launch two days before go-live. What do you do?
13. Tell me about a time you said no to a customer.
14. Your pilot hit its metrics but nobody uses it. What happened, and what now?

## Answer framework for case questions

```text
1. Clarify    – who is the user, what is the outcome, how is it measured today?
2. Qualify    – value × frequency × data × risk; pick ONE narrow first use case
3. Baseline   – what will we measure before building?
4. Design     – Ground → Orchestrate → Prove (data, agent/workflow, evals/security)
5. Deliver    – pilot plan, rollout stages, rollback triggers
6. Adopt      – champions, metrics, next workload
```

## Mock loop schedule (week 24)

- [ ] Mock 1: decomposition + system design (90 min)
- [ ] Mock 2: debug-a-broken-agent (60 min). Have a peer break your Harbor Mutual system
- [ ] Mock 3: customer role-play with a skeptical risk lead (45 min)
- [ ] Mock practical: unseen scenario, one working day, present at the end
