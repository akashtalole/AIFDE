# Anthropic vs AWS: Program Mapping

## Side by side

| Dimension | Anthropic | AWS |
|---|---|---|
| Framing | First use case → working pilot → adoption | Pilot → **production in 45–90 days** |
| Structure | 4 core + 5 building + 2 delivery courses | Ground / Orchestrate / Prove pathways |
| Length | ~9.5 h self-paced | Multi-pathway; hands-on validation activities (points-based) |
| Assessment | Course completion; Frontier Academy graded practical + residency | **Live-environment hands-on assessments** |
| Credential | No FDE cert; CCDV-F / CCA-F; Resident Engineer → Frontier Deployed Engineer badges | FDE Validated → FDE Advanced; partner FDE Competency |
| Strength | Model fluency, Claude Code, MCP, Skills, **delivery & adoption methodology** | **Production engineering**: data grounding, orchestration, evals, observability, security |
| Weakness | Light on cloud deployment, evals depth, security | Light on discovery, stakeholder work, adoption |
| Access | Partner network (some public) | Partner network |
| Scale signal | $100M, 10k engineers by end of 2027 | $1B unit; thousands of FDEs; ~22 competency partners |

## How they fit together

The two programs complement each other. Anthropic covers the **front and back of an engagement** (qualify, baseline, adopt). AWS covers the **production engineering in the middle**. This plan joins them:

```mermaid
flowchart LR
    subgraph Anthropic
      A1[Core: capabilities,<br/>model choice]
      A2[Build: Platform, Claude Code,<br/>MCP, Skills]
      A3[Delivery Methodology:<br/>qualify, baseline, pilot]
      A4[Enterprise Adoption:<br/>champions, scale]
    end
    subgraph AWS
      W1[Ground]
      W2[Orchestrate]
      W3[Prove]
    end
    A1 --> A2 --> A3 --> W1 --> W2 --> W3 --> A4
```

## Coverage matrix

✅ strong · ◐ partial · ✗ not covered · **Plan** = where this plan fills it

| Skill | Anthropic | AWS | Plan |
|---|---|---|---|
| Model capabilities & selection | ✅ | ◐ | Phase 1 |
| Prompt / context engineering | ✅ | ◐ | Phases 1–3 |
| Claude Code & agentic dev workflow | ✅ | ✗ | Phase 2 |
| MCP & tool design | ✅ | ◐ | Phases 2–3 |
| Agent Skills | ✅ | ✗ | Phase 2 |
| Enterprise data grounding / RAG | ◐ | ✅ | Phase 3 |
| Identity & access propagation | ✗ | ✅ | Phase 3 |
| Agent orchestration & recovery | ◐ | ✅ | Phase 4 |
| Managed agent runtime (AgentCore etc.) | ◐ | ✅ | Phase 4 |
| Evals (offline/online, LLM-judge) | ◐ | ✅ | Phase 5 |
| Observability / tracing | ✗ | ✅ | Phase 5 |
| Security, guardrails, policy, HITL | ◐ | ✅ | Phase 5 |
| IaC / CI/CD / cost control | ✗ | ◐ | Phases 4–5 |
| Use-case qualification & ROI | ✅ | ✗ | Phase 6 |
| Baseline measurement | ✅ | ✗ | Phase 6 |
| Pilot design → production rollout | ✅ | ✅ | Phase 6 |
| Adoption, champions, next workload | ✅ | ✗ | Phase 6 |
| Live problem decomposition (interviews) | ✗ | ✗ | Phase 7 |
| Production debugging under pressure | ✗ | ◐ | Phases 5, 7 |

## Being cloud-portable

AWS's pathways assume AWS. Customers may run on Azure, GCP, or the Claude API directly. Treat each AWS service as **one implementation of a pattern**:

| Pattern | AWS | Claude-native / portable |
|---|---|---|
| Model access | Amazon Bedrock | Claude API, Claude Platform on AWS, Vertex AI, Microsoft Foundry |
| Tool / system integration | AgentCore Gateway | MCP servers |
| Agent runtime | AgentCore Runtime; Claude Managed Agents for Bedrock | Claude Agent SDK, Managed Agents |
| Memory | AgentCore Memory | Claude memory tool / your own store |
| Evals | AgentCore Evaluations | Your own harness, Anthropic eval tooling, open-source frameworks |
| Tracing | CloudWatch / X-Ray / OTel | OpenTelemetry + any backend |
| Guardrails | Bedrock Guardrails | Classifier prompts, policy layer, Claude's built-in safety |
