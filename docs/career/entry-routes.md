# Entry Routes

Reported background mix of FDEs: about **45% software engineering, 22% solutions engineering, 15% data engineering/science**, with the rest from consulting, platform architecture and new grads. These figures are from a secondary analysis, so treat them as indicative.

Each route below lists your **head start**, your **gap**, and **how to adjust the 24-week plan**.

## Route comparison

| From | Head start | Biggest gap | Plan emphasis | Realistic timeline |
|---|---|---|---|---|
| Software engineer | Production code, systems | Customer discovery, adoption, AI evals | Phases 5–6 + role-plays | 4–6 months |
| Solutions engineer / SA | Customer-facing, translating business needs | Shipping production systems, owning ops | Phases 3–5, deploy everything | 5–7 months |
| Data scientist / ML engineer | Models, evals intuition, data | Software engineering, integration, deployment | Phases 2–4, IaC/CI | 6–8 months |
| Consultant / SI engineer | Stakeholders, delivery methodology | Hands-on depth, speed of building | Phases 1–5 at full depth | 6–9 months |
| Platform architect (Salesforce, ServiceNow…) | Enterprise systems, workflow design | LLM engineering, general-purpose code | Phases 1–2, 4 | 5–7 months |
| New grad | Speed, fresh skills | Credibility, customer exposure | Full plan + public portfolio | 6–9 months, targeting selective programs |

## From lead AI engineer

You already have the build skills. Your gaps are discovery, business acumen, engagement management, adoption, and leading across concurrent customer engagements. Follow the dedicated **[Lead AI Engineer → Lead FDE track](../lead-track/index.md)**: a 16-week syllabus aimed directly at Lead FDE roles, with a [complete FDE skills matrix](../lead-track/skills-matrix.md).

## From software engineer

- **Head start:** you can ship. Coding rounds will feel familiar.
- **Gap:** interviewers will probe customer judgment. "Walk me through turning a vague ask into a shippable system" is where SWEs fail.
- **Adjust the plan:**
    - Go quickly through Phases 1–2 (about 1.5 weeks each)
    - Spend extra time on [Phase 6](../plan/phase-6-deliver.md): do all the stakeholder role-plays and write the exec readout
    - Volunteer for customer-facing work in your current job: on-call for an enterprise customer, a migration, a partner integration
- **Story to tell:** "I already build production systems. Here's an engagement pack showing I can find the right one to build and get it adopted."

## From solutions engineer / solutions architect

- **Head start:** customer-facing work and handling ambiguity. Most candidates lack this.
- **Gap:** SAs prototype with dummy data to prove feasibility. FDEs build and own the production system. Expect production-code coding rounds.
- **Adjust the plan:**
    - Deploy every phase for real (IaC, CI/CD, tracing) and don't stop at notebooks
    - Do the [Phase 5 debugging drill](../plan/phase-5-prove.md#week-19-production-debugging-drill) twice
    - Practise LeetCode-medium-level practical coding for 2–3 h/week
- **Internal move:** at many vendors (e.g. Salesforce) SA → FDE moves happen internally. Ask your manager about a rotation.

## From data scientist / ML engineer

- **Head start:** eval intuition, data wrangling, model behavior.
- **Gap:** software engineering rigor (APIs, auth, testing, deployment) and integrating with enterprise systems.
- **Adjust the plan:**
    - Spend extra weeks on [Phase 2](../plan/phase-2-builder.md) (MCP server with tests) and [Phase 4](../plan/phase-4-orchestrate.md) (IaC, CI/CD)
    - Lead with your [Phase 5](../plan/phase-5-prove.md) eval work. It is your differentiator, and most FDE candidates are weak there
- **Direct openings:** some companies hire "Forward Deployed Data Scientists" or AI engineers. These are a good bridge role.

## From consultant / SI engineer

- **Head start:** delivery methodology, stakeholder management, executive communication. You'll find Anthropic's delivery courses familiar.
- **Gap:** hands-on build depth and speed. FDEs are hired to build, not to advise.
- **Adjust the plan:**
    - Do every build in Phases 1–5 yourself. Don't delegate them to a team
    - Time the [12-hour second-scenario sprint](../plan/phase-6-deliver.md#week-22-adoption-next-workload); it proves you can build fast
- **Best near-term target:** your own firm's AI/FDE practice. GSIs are racing to credential engineers for the AWS FDE Competency and Claude partner programs, so internal moves are the fastest route.

## From platform architect (Salesforce, ServiceNow, SAP, …)

- **Head start:** deep knowledge of systems of record, which is exactly what agents need to act on.
- **Gap:** general-purpose engineering outside the platform; LLM engineering.
- **Adjust the plan:** build the Harbor Mutual MCP server against *your* platform's APIs (sandbox org) as a second implementation. That becomes a niche advantage: an FDE who knows the system the agent writes to.

## From new grad

- **Reality:** some companies hire exceptional new grads (Palantir historically). Labs mostly want experience.
- **Adjust the plan:** run the full plan, make the [portfolio](../portfolio/index.md) public, contribute to open-source MCP servers and agent frameworks, and target FDE I/Associate roles at startups, Palantir-style programs, and GSI graduate schemes with AI practices.
- **Alternative:** spend 1–2 years as a SWE at an AI-native startup with enterprise customers, then move to FDE.

## Gap self-check

Score yourself (0–4) and focus on anything at ≤1:

| Question | Score |
|---|---|
| Have I shipped code that strangers rely on in production? | |
| Have I run a meeting with a customer exec where I had to say no? | |
| Have I built an eval set and used it to block a release? | |
| Have I deployed with IaC into a locked-down cloud account? | |
| Have I driven adoption of something I built (training, champions, metrics)? | |
