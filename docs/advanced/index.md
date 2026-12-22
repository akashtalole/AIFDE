# Advanced Use Cases & Challenges

The rest of this site teaches the *standard* FDE engagement: one use case, one customer, Ground → Orchestrate → Prove. This section is for what comes after: **high-autonomy, high-stakes, multi-system deployments**, where most agentic programs stall.

| Page | What it covers |
|---|---|
| [Advanced Use Cases](use-cases.md) | 12 hard, real-world-shaped deployments: architecture, hard problems, eval strategy, controls and success metrics |
| [Technical Challenges](technical-challenges.md) | 20 failure modes of production agents (security, reliability, data, lifecycle, cost), each with symptoms, root cause, patterns and how to test |
| [Engagement Challenges](engagement-challenges.md) | 14 organizational, political and commercial situations that end engagements, with a playbook for each |
| [Challenge Labs](challenge-labs.md) | 10 graded, time-boxed labs to prove you can handle the above, plus a scoring rubric |

## Why "advanced" is where FDEs earn their keep

Industry evidence from 2025–2026 points the same way. Getting a demo working is easy; production is hard.

- Gartner predicted that **over 40% of agentic AI projects will be cancelled or fail to reach production by 2027**.
- Forrester's 2026 assessment: many companies are chasing agentic AI, but **few have it running in meaningful production** beyond chatbot-like assistants. Unclear ROI keeps them stuck in pilot mode.
- A May 2026 VentureBeat survey found practitioners blame **runtime infrastructure (state loss, fault recovery)** more than model reasoning.
- Research summarized in 2026 reports **tool calls failing roughly 3–15% of the time in production**, with reliability gains trailing capability gains.
- **OWASP's Top 10 for Agentic Applications** (Dec 2025) lists agent goal hijack, tool misuse, identity & privilege abuse, agentic supply chain, unexpected code execution, memory & context poisoning, and insecure inter-agent communication. It recommends a **"least agency"** principle.

!!! note "Read these as signals"
    Several of these figures are forecasts or second-hand summaries. Use them to frame risk, not as precise rates. See [Sources](../resources/sources.md#advanced-use-cases-challenges).

## Difficulty scale

Each use case and lab carries a level:

| Level | Label | Characteristics |
|---|---|---|
| **L3** | Hard | Multi-system integration, real users, measurable business outcome, moderate risk |
| **L4** | Expert | Agent takes consequential actions; multiple teams/regulators involved; long-horizon or multi-agent |
| **L5** | Frontier | Regulated decisions, write access to critical systems, sovereign/air-gapped, or no precedent inside the customer |

## Prerequisites

Work through these after finishing the [24-week plan](../plan/index.md), or alongside [Part B of the Lead Track](../lead-track/syllabus.md). You should already be at **W/E** in Skills Matrix domains 4–10 ([skills matrix](../lead-track/skills-matrix.md)).

## The advanced FDE mindset

1. **Autonomy is earned, not configured.** Start in shadow mode, prove it, widen scope one step at a time, and make every step reversible.
2. **Reliability compounds the wrong way.** A 20-step agent with 97% per-step success completes cleanly only about 54% of the time. Design for recovery, not for perfection.
3. **Every input is an attack surface.** That includes emails, documents, web pages, tool outputs, memory and other agents.
4. **The model is the least stable dependency.** Model versions, prompts and tools all change. Evals are what make change safe.
5. **The organization is the hardest system.** Most advanced engagements fail in steering committees, not in stack traces.
