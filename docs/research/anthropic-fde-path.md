# Anthropic: Claude Forward Deployed Engineer Path

## At a glance

| Attribute | Detail |
|---|---|
| Name | Claude Forward Deployed Engineer path |
| Host | Anthropic partner academy (`anthropic-partners.skilljar.com/path/claude-fde`) |
| Format | Self-paced, **11 courses, ~9.5 hours** |
| Stated goal | Take a customer "from a first use case to a working pilot, on site" |
| Access | Free; reported as open to **Claude Partner Network** members. Sources disagree: some say any Skilljar account works, and ~7 of the 11 courses are in the public Anthropic Academy |
| Launch | Late November 2026 (reports range Nov 19–25) |
| Certification | **None FDE-specific.** Related: Claude Certified Developer / Architect exams; Frontier Academy badges |

## Course structure

Reviewers group the 11 courses into three blocks. Exact titles for some core courses are unconfirmed, because the catalog is gated.

### Block 1: Core (4 courses)

| Course (topic) | What it covers | Plan phase |
|---|---|---|
| AI capabilities and limitations | What LLMs do well and badly; hallucination, reasoning limits, when *not* to use AI | 1 |
| AI fluency for builders | Working with AI as a collaborator; delegation, description, discernment | 1 |
| Claude platform & model foundations *(reported partner-only)* | Claude platform surfaces, API, model families | 1 |
| Choosing a Claude model | Model selection on quality, latency and cost | 1 |

### Block 2: Building (5 courses)

| Course | What it covers | Plan phase |
|---|---|---|
| Claude Platform 101 | Messages API, tool use, structured output, prompt caching, batching | 1–2 |
| Claude Code 101 | Setup, CLAUDE.md, core agentic coding workflow | 2 |
| Claude Code in Action | Real-world usage: hooks, subagents, MCP in Claude Code, team workflows | 2 |
| Introduction to Model Context Protocol | MCP servers and clients, tools, resources, prompts | 2–3 |
| Introduction to Agent Skills | Building, configuring and sharing skills; multi-file skills; troubleshooting | 2 |

### Block 3: Delivery (2 courses, ~100 min, FDE-specific)

| Course | Length (reported) | What it covers | Plan phase |
|---|---|---|---|
| **Delivery Methodology** | ~40 min on the path page; one reviewer measured 1 h 13 min plus ~70 min of practice | ROI-focused use-case selection, **qualifying** the use case, **pilot design**, **baseline capture before building**, adoption management, champion enablement, a 30-day activation plan | 6 |
| **Driving Enterprise Adoption of Claude** | ~60 min | Three-phase framework from technical setup to sustained adoption: activation → enablement & launch → scale and **finding the next workload** | 6 |

!!! info "Overlap"
    Nine of the 11 courses are shared with the **Claude Developer path**. If you've done that path, the FDE path adds only the two delivery courses (about 100 minutes). Reviewers call those 100 minutes the part that "makes it FDE".

## Claude Frontier Academy

The intensive, credentialed side of Anthropic's FDE program.

| Attribute | Detail |
|---|---|
| Announced | **October 2, 2026** |
| Investment | **$100M**, goal of **10,000 Frontier Deployed Engineers by end of 2027** |
| Stage 1 | Multi-day in-person intensive (reported as four days): three days building a Claude system for a **simulated enterprise**, then a **graded practical on a new scenario** |
| Badge 1 | **Claude Resident Engineer** (pass the practical) |
| Stage 2 | **12-week residency** with a final assessment |
| Badge 2 | **Claude Frontier Deployed Engineer**; first badges expected early 2027 |
| Access | **Nomination only**, through your Anthropic account team or partner manager |
| Early cohorts | Engineers from Accenture, Bain, Capgemini, Commonwealth Bank of Australia, Deloitte, McKinsey (QuantumBlack), Morgan Stanley, Novo Nordisk |

**What this means for the plan:** the Academy's graded practical, *build a Claude system for a simulated enterprise, then do it again on a new scenario*, is the format this plan copies for the [Phase 6 capstone](../plan/phase-6-deliver.md) and the [Phase 7 mock practical](../plan/phase-7-certify.md).

## Gaps reviewers point out

Independent reviews consistently say the path does **not** cover these, and FDE interviews still test them:

- Decomposing a vague customer problem live (whiteboard / case style)
- Debugging a broken production-style agent under time pressure
- Eval design in depth: building golden sets, LLM-as-judge calibration, regression gating
- Cloud deployment, IaC, networking, identity in a customer VPC
- Stakeholder conflict: pushing back on scope, managing a skeptical risk team

The plan covers these in Phases [3](../plan/phase-3-ground.md)–[7](../plan/phase-7-certify.md).
