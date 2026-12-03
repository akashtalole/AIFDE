# Phase 1: Model & Platform Foundations (Weeks 1–3)

**Competencies:** C1 Model & platform fluency, C2 Prompt & context engineering
**Anthropic:** the four core FDE-path courses + Claude Platform 101 · **AWS:** Bedrock fundamentals

## Week 1: Capabilities, limits, fluency

**Learn**

- Anthropic core courses: *AI capabilities and limitations*, *AI fluency for builders*
- Read the Claude models overview and the prompt engineering guide in the Claude docs

**Build**

- [ ] Run 30 Harbor Mutual FNOL emails through Claude with a naive prompt. Write down every failure: hallucinated policy numbers, missed PII, wrong claim type
- [ ] Start `evals/golden_v0.jsonl`: 30 labeled examples (input → expected claim type, severity, required fields)

## Week 2: Platform & model choice

**Learn**

- *Claude platform & model foundations*, *Choosing a Claude model*
- Claude Platform 101: Messages API, system prompts, tool use, **structured outputs**, prompt caching, Batch API
- Amazon Bedrock basics: model access, `Converse` API, cross-region inference, pricing

**Build**

- [ ] Write an extraction pipeline that turns FNOL email into a validated JSON schema
- [ ] Run it on **three Claude models**, via both the Claude API and Bedrock. Measure accuracy on `golden_v0`, p50/p95 latency, and cost per 1k claims
- [ ] Add prompt caching for the long system prompt and measure the cost difference

## Week 3: Context engineering & the memo

**Learn**

- Long-context patterns, few-shot vs instructions, extended thinking (when it helps and what it costs)
- Context window management: what goes in system vs user vs retrieved context

**Build**

- [ ] Improve extraction accuracy by at least 15 points over the week-1 naive prompt. Keep a versioned prompt changelog
- [ ] Write the **Model-Selection Memo** (2 pages): recommendation, benchmark table, cost at Harbor Mutual volume (~8k FNOLs/month), risks

## Exit criteria

| Check | Evidence |
|---|---|
| Can explain when *not* to use an LLM | Section in memo |
| Can choose a model on quality/latency/cost data | Benchmark table |
| Structured output with schema validation | Code + tests |
| Eval set exists and is versioned | `golden_v0.jsonl` (≥30 cases) |

!!! question "Self-check"
    A Harbor Mutual VP asks: "Why not just use the biggest model for everything?" Answer in two sentences with numbers from your memo.
