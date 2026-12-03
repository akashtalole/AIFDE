# Phase 2: Builder Toolkit (Weeks 4–7)

**Competencies:** C2, C3 Tooling & integration
**Anthropic:** Claude Code 101, Claude Code in Action, Intro to MCP, Intro to Agent Skills · **AWS:** Strands Agents intro

FDEs work fast in unfamiliar codebases. This phase makes **Claude Code** your main tool and **MCP** your default integration surface.

## Week 4: Claude Code as your FDE workbench

**Learn:** Claude Code 101 → Claude Code in Action

**Build**

- [ ] Write a `CLAUDE.md` for the Harbor Mutual repo: architecture, conventions, how to run evals, what not to touch
- [ ] Add **hooks**: run lint and the eval smoke test after edits; block commits that touch `data/pii/`
- [ ] Define two **subagents**: `eval-runner` and `security-reviewer`
- [ ] Practice joining an unfamiliar repo: clone an open-source project you've never seen, and use Claude Code to produce an architecture summary and a first PR in under 2 hours. Time yourself. You'll do this on every engagement

## Week 5: Tool use & MCP fundamentals

**Learn:** Introduction to Model Context Protocol; MCP spec (tools, resources, prompts, transports, auth)

**Build:** `mcp/claims-server`

- [ ] Tools: `get_claim(id)`, `search_claims(filters)`, `get_policy(policy_id)`, `create_triage_note(claim_id, note)`
- [ ] Resources: policy documents
- [ ] Input validation, pagination, helpful error messages (written for the model as reader)
- [ ] Connect it to Claude Code and to Claude Desktop; test with natural-language queries

!!! tip "Tool design rules that hold up in production"
    Few, well-named tools beat many thin ones. Return concise, model-readable output. Make write operations idempotent. Put the *why* in tool descriptions.

## Week 6: Agent Skills

**Learn:** Introduction to Agent Skills

**Build:** `skills/harbor-claims-triage/`

- [ ] `SKILL.md` with the triage procedure, severity rubric and escalation rules
- [ ] Supporting files: rubric table, example notes, a validation script
- [ ] Test: does Claude apply the rubric consistently on 20 golden cases? Add these to the eval set

## Week 7: First agent loop

**Learn:** Claude Agent SDK basics; Strands Agents intro (AWS's open-source agent SDK)

**Build**

- [ ] Write the same small agent twice, once with the **Claude Agent SDK** and once with **Strands**. Both use your MCP server to read an FNOL email, look up the policy, and draft a triage note
- [ ] Write a one-page comparison: developer experience, control, observability hooks, deployment options

## Exit criteria

| Check | Evidence |
|---|---|
| Claude Code configured as a team tool | `CLAUDE.md`, hooks, subagents in repo |
| Working MCP server with good tool design | `mcp/claims-server` + README |
| Reusable Agent Skill | `skills/harbor-claims-triage` |
| Framework-portable agent | Two implementations + comparison |
| Eval set ≥ 50 cases | `evals/golden_v1.jsonl` |
