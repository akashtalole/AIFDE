# Phase 3: Ground (Weeks 8–11)

**Competencies:** C3, C4 Enterprise grounding
**AWS:** **Ground pathway** · **Anthropic:** MCP, context engineering
**Milestone:** sit the **AWS Associate-level exam** this phase if you need it for FDE Validated

> *Ground*: connect agents to trusted enterprise data, systems, and business context.

## Week 8: Data reality & retrieval design

**Learn:** AWS Ground pathway modules; Bedrock Knowledge Bases; contextual retrieval; chunking strategies

**Build**

- [ ] **Data audit** of Harbor Mutual sources: owner, freshness, quality, sensitivity (PII), access rules. Use the [data readiness template](../delivery/templates.md#data-readiness-assessment)
- [ ] Ingestion pipeline for policy PDFs: parse, chunk by section, attach metadata (product, version, effective date)

## Week 9: Retrieval that works

**Build**

- [ ] Retrieval over policies two ways: (a) Bedrock Knowledge Base, (b) your own vector store + hybrid (BM25 + embeddings) + reranking
- [ ] **Retrieval eval**: 40 questions with known source sections. Measure recall@k and MRR. Fix the version-conflict problem (an old policy version returning above the current one)
- [ ] Add contextual chunk headers and measure the improvement

## Week 10: Systems, not just documents

**Build**

- [ ] Put the claims DB behind your MCP server with **read-only, parameterized** queries, never raw SQL from the model
- [ ] Expose it through a managed gateway (e.g. **AgentCore Gateway**) and compare with running the MCP server directly
- [ ] Add a **business-context layer**: glossary (what "reserve" or "subrogation" mean at Harbor Mutual), org rules, SLA targets, loaded as resources

## Week 11: Identity & access

**Build**

- [ ] **Per-user access control**: adjusters see only their region's claims, SIU sees fraud flags, nobody sees raw SSNs. Propagate the user's identity through the agent to the tool layer. Don't rely on the prompt to enforce access
- [ ] PII redaction before content enters logs or the model, where policy requires it
- [ ] Write an **architecture & data-flow diagram** that a security reviewer could sign off on

## Exit criteria

| Check | Evidence |
|---|---|
| Data readiness assessed | Filled template |
| Retrieval quality measured | Retrieval eval report (recall@k, MRR, before/after) |
| Systems integrated safely | MCP server with parameterized, read-only DB access |
| Identity enforced in the tool layer | Test cases showing denied access |
| AWS Associate cert (if needed) | Passed |
| **Optional:** AWS FDE Validated | Ground pathway validations complete (partner orgs) |
