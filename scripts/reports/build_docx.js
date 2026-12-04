const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, HeadingLevel,
  AlignmentType, WidthType, ShadingType, LevelFormat, PageBreak, Footer, Header,
  PageNumber, TableOfContents, BorderStyle,
} = require('docx');

const OUT = process.argv[2];
const ACCENT = 'D9480F', DARK = '1F2937', LIGHT = 'FDEDE4', GREY = 'F3F4F6';
const CONTENT_W = 9360; // US Letter, 1" margins

// ---------- helpers ----------
function runs(text, base = {}) {
  // **bold** support
  return text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(s =>
    s.startsWith('**') ? new TextRun({ ...base, text: s.slice(2, -2), bold: true }) : new TextRun({ ...base, text: s }));
}
const P = (t, o = {}) => new Paragraph({ children: runs(t), spacing: { after: 120 }, ...o });
const H1 = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)], pageBreakBefore: true });
const H1n = t => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = t => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const H3 = t => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(t)] });
const B = (t, level = 0) => new Paragraph({ numbering: { reference: 'bullets', level }, children: runs(t), spacing: { after: 60 } });
let numInst = 0; const newList = () => { numInst++; };
const N = t => new Paragraph({ numbering: { reference: 'numbers', level: 0, instance: numInst }, children: runs(t), spacing: { after: 60 } });
const callout = (title, text) => new Paragraph({
  children: [new TextRun({ text: title + '  ', bold: true, color: ACCENT }), ...runs(text)],
  shading: { type: ShadingType.CLEAR, fill: LIGHT, color: 'auto' },
  border: { left: { style: BorderStyle.SINGLE, size: 24, color: ACCENT, space: 8 } },
  spacing: { before: 120, after: 200 }, indent: { left: 200, right: 200 },
});

function table(header, rows, widths) {
  const total = widths.reduce((a, b) => a + b, 0);
  const scale = CONTENT_W / total;
  const w = widths.map(x => Math.floor(x * scale));
  w[w.length - 1] += CONTENT_W - w.reduce((a, b) => a + b, 0);
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'D1D5DB' };
  const borders = { top: border, bottom: border, left: border, right: border };
  const cell = (text, i, isHead, zebra) => new TableCell({
    width: { size: w[i], type: WidthType.DXA }, borders,
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: isHead ? DARK : (zebra ? GREY : 'FFFFFF') },
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({ children: runs(String(text), { size: 18, color: isHead ? 'FFFFFF' : '111827', bold: isHead || undefined }) })],
  });
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: w,
    rows: [
      new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, i, true)) }),
      ...rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, i, false, ri % 2 === 1)) })),
    ],
  });
}
const gap = () => new Paragraph({ children: [], spacing: { after: 120 } });

// ---------- content ----------
const c = [];

// Title page
c.push(
  new Paragraph({ spacing: { before: 2400 }, children: [new TextRun({ text: 'AI FORWARD DEPLOYED ENGINEER', color: ACCENT, bold: true, size: 28, font: 'Arial' })] }),
  new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: 'Role, Research, 24-Week Plan & Career Path', bold: true, size: 56, font: 'Arial', color: DARK })] }),
  new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: ACCENT, space: 4 } }, children: [] }),
  new Paragraph({ spacing: { before: 240, after: 120 }, children: [new TextRun({ text: 'A research-backed plan built from Anthropic’s Claude FDE learning path and Claude Frontier Academy, and AWS’s Forward Deployed Engineering pathways (Ground, Orchestrate, Prove), credentials and partner competency.', size: 24, color: '4B5563' })] }),
  new Paragraph({ spacing: { before: 1800 }, children: [new TextRun({ text: 'Research date: December 2026', size: 22, color: '6B7280' })] }),
  new Paragraph({ children: [new TextRun({ text: 'Companion site: https://akashtalole.github.io/AIFDE/', size: 22, color: '6B7280' })] }),
);

// TOC
c.push(H1('Contents'));
[['1.', 'Executive Summary'], ['2.', 'The Role'], ['3.', 'Research: Vendor FDE Programs'], ['', '3.1 Anthropic \u2014 Claude FDE path & Frontier Academy'], ['', '3.2 AWS \u2014 Forward Deployed Engineering'], ['', '3.3 Certifications'], ['', '3.4 How the two programs fit together'], ['4.', 'The 24-Week Plan'], ['5.', 'Delivery Playbook'], ['6.', 'Career Path'], ['7.', 'Interview Readiness'], ['8.', 'Caveats & Next Steps'], ['9.', 'Key Sources']]
  .forEach(([n, t]) => c.push(new Paragraph({ spacing: { after: 100 }, indent: { left: n ? 0 : 480 },
    children: [new TextRun({ text: (n ? n + '  ' : '') + t, bold: !!n, size: n ? 24 : 21, color: n ? DARK : '4B5563' })] })));

// 1 Executive summary
c.push(H1('1. Executive Summary'));
c.push(P('An **AI Forward Deployed Engineer (FDE)** is a software engineer who works alongside a customer to get an AI system into production in their environment, with their data, security rules, workflows and people. In the second half of 2026 both Anthropic and AWS launched FDE programs, which turned FDE from a niche role into a credentialed delivery standard.'));
c.push(H2('Key findings'));
[
  '**Both vendors define FDE as “production + adoption”, not “prototype”.** Anthropic’s delivery courses cover use-case qualification, baselines and adoption. AWS sets a 45–90-day-to-production target and assesses partners against it.',
  '**Anthropic’s path is about 9.5 hours over 11 courses, and only about 100 minutes of it is FDE-specific.** Nine courses are shared with the Claude Developer path. The intensive, credentialed training is the nomination-only Claude Frontier Academy ($100M; 10,000 engineers by end of 2027).',
  '**AWS organizes FDE skills by production concern:** Ground (enterprise data and context), Orchestrate (dependable agents), Prove (evals, observability, security, human control). Each pathway ends in hands-on validation in live AWS environments.',
  '**Credentials are layered.** AWS FDE Validated requires an Associate-level AWS cert plus one pathway. FDE Advanced requires the AWS Certified Generative AI Developer – Professional plus all three pathways. Anthropic has no FDE certification; the Claude Certified Developer/Architect exams and the Frontier Academy badges come closest.',
  '**Evals are the most under-trained skill.** Evaluation was 2.6% of the Claude Certified Developer exam (10% from Dec 7, 2026), yet AWS gives it a whole pathway. This plan gives evals four weeks.',
  '**Demand is surging.** FDE job postings grew more than 1,000% year on year by one measure (Lightcast, Jan–Aug 2026), and Indian postings grew about 19×. The AWS ($1B) and Anthropic ($100M) investments point to thousands of roles, most of them at partners and systems integrators.',
].forEach(t => c.push(B(t)));
c.push(H2('The plan in brief'));
c.push(P('A **24-week plan** at 10–12 hours a week (about 260 hours). Every phase builds on the same fictional customer (“Harbor Mutual”, an insurer) so the work adds up to a single capstone project.'));
c.push(table(['Phase', 'Weeks', 'Focus', 'Exit artifact'], [
  ['0 Baseline', '0', 'Self-assessment, accounts, synthetic data', 'Scores + sandbox repo'],
  ['1 Foundations', '1–3', 'Model & platform fluency, prompting', 'Model-selection memo + eval set'],
  ['2 Builder', '4–7', 'Claude Code, MCP, Agent Skills, agent SDKs', 'MCP server + Skill'],
  ['3 Ground', '8–11', 'Enterprise data, retrieval, identity', 'Grounded, access-controlled agent'],
  ['4 Orchestrate', '12–15', 'Workflows, HITL, reliability, deploy', 'Deployed agent with IaC'],
  ['5 Prove', '16–19', 'Evals, observability, security', 'Proof Pack'],
  ['6 Deliver', '20–22', 'Qualify, baseline, pilot, adoption', 'Engagement pack + 2nd scenario'],
  ['7 Certify', '23–24', 'Certifications, mock interviews', 'Credentials + mock practical'],
], [18, 10, 40, 32]));
c.push(callout('Bottom line:', 'Courses and certifications are needed but not enough. Hiring managers want evidence that you can take a vague customer ask to a measured production result. Every phase of this plan ends with a deployable artifact for that reason.'));

// 2 Role
c.push(H1('2. The Role'));
c.push(H2('Mission'));
c.push(P('Take a customer from a vague AI ambition to a **measured production system that people actually use**, and leave behind something the customer can run. Anthropic’s FDE path aims to take a customer “from a first use case to a working pilot, on site”. AWS expects production within 45–90 days.'));
c.push(H2('Core responsibilities'));
c.push(table(['Area', 'What the FDE does'], [
  ['Discovery', 'Interview stakeholders, map the workflow, and turn vague asks into a scoped problem with a measurable outcome'],
  ['Qualification', 'Score use cases on value, feasibility, data readiness and risk. Say no to bad ones'],
  ['Baseline', 'Measure the current process before building, so ROI can be proven'],
  ['Ground', 'Connect models to enterprise data, APIs, documents and identity (MCP, connectors, retrieval)'],
  ['Orchestrate', 'Design agents and workflows with tools, memory, retries, recovery and human-in-the-loop'],
  ['Prove', 'Evals, tracing, guardrails, security reviews and audit trails a risk team will sign off'],
  ['Ship', 'Deploy into the customer’s cloud with IaC, CI/CD, cost controls and runbooks'],
  ['Adoption', 'Train champions, run the launch, measure usage, find the next workload'],
], [22, 78]));
c.push(gap());
c.push(H2('How it differs from adjacent roles'));
c.push(table(['Role', 'Primary output', 'Owns production?', 'Owns adoption?'], [
  ['Sales / Solutions Engineer', 'Winning demo, technical win', 'No', 'No'],
  ['Solutions Architect', 'Reference architecture, guidance', 'Advises', 'No'],
  ['ML / AI Engineer (product)', 'Model or feature in own product', 'Yes (own product)', 'Indirectly'],
  ['**AI Forward Deployed Engineer**', '**Working system at the customer + measured outcome**', '**Yes, with the customer**', '**Yes**'],
  ['Consultant', 'Strategy, roadmap', 'No', 'Sometimes'],
], [26, 38, 18, 18]));
c.push(gap());
c.push(H2('Competency model'));
c.push(P('The plan trains eight competencies. Score each 0–4 (0 Unaware, 1 Aware, 2 Practitioner, 3 Deployer, 4 Multiplier). The target by week 24 is at least 3 everywhere and 4 in at least two.'));
c.push(table(['#', 'Competency', 'Anthropic source', 'AWS source'], [
  ['C1', 'Model & platform fluency', 'Core courses; choosing a model', 'Bedrock'],
  ['C2', 'Prompt & context engineering', 'Claude Platform 101; CCDV-F', '—'],
  ['C3', 'Tooling & integration (MCP, Skills, Claude Code)', 'Building courses', 'Ground'],
  ['C4', 'Enterprise grounding', 'MCP, context engineering', 'Ground'],
  ['C5', 'Agent orchestration', 'CCA-F (27% of exam)', 'Orchestrate'],
  ['C6', 'Proof: evals, observability, security', 'CCDV-F eval & safety', 'Prove'],
  ['C7', 'Delivery', 'Delivery Methodology', '45–90-day model'],
  ['C8', 'Adoption & influence', 'Driving Enterprise Adoption', 'Reusable frameworks'],
], [6, 38, 32, 24]));

// 3 Research
c.push(H1('3. Research: Vendor FDE Programs'));
c.push(H2('3.1 Anthropic: Claude Forward Deployed Engineer path'));
c.push(table(['Attribute', 'Detail'], [
  ['Format', '11 self-paced courses, about 9.5 hours, on the Anthropic partner academy'],
  ['Goal', 'Take a customer from a first use case to a working pilot, on site'],
  ['Access', 'Free; reported as open to Claude Partner Network members. About 7 of the 11 courses are also in the public Anthropic Academy (sources differ)'],
  ['Launch', 'Late November 2026'],
  ['Certification', 'None FDE-specific'],
], [22, 78]));
c.push(gap());
c.push(table(['Block', 'Courses', 'Covers'], [
  ['Core (4)', 'AI capabilities & limitations; AI fluency for builders; Claude platform & model foundations; Choosing a Claude model', 'What LLMs do well and badly, when not to use AI, model selection on quality, latency and cost'],
  ['Building (5)', 'Claude Platform 101; Claude Code 101; Claude Code in Action; Intro to MCP; Intro to Agent Skills', 'API, tool use, structured output, caching; agentic coding; MCP servers; reusable skills'],
  ['Delivery (2, ~100 min)', 'Delivery Methodology; Driving Enterprise Adoption of Claude', 'Use-case qualification, pilot design, baseline before build, 30-day activation; activation → enablement → scale, finding the next workload'],
], [18, 42, 40]));
c.push(gap());
c.push(H3('Claude Frontier Academy'));
[
  'Announced **October 2, 2026**: **$100M** to train **10,000 Frontier Deployed Engineers by end of 2027**.',
  'Stage 1: a multi-day in-person intensive (reported as four days). Participants spend three days building a Claude system for a simulated enterprise, then take a **graded practical on a new scenario**. Passing earns the **Claude Resident Engineer** badge.',
  'Stage 2: a **12-week residency** with a final assessment. Passing earns the **Claude Frontier Deployed Engineer** badge; first badges are expected in early 2027.',
  'Nomination only, through an Anthropic account team or partner manager. Early cohorts include Accenture, Bain, Capgemini, CBA, Deloitte, McKinsey, Morgan Stanley and Novo Nordisk.',
].forEach(t => c.push(B(t)));
c.push(H3('Gaps reviewers identify'));
['Live decomposition of vague customer problems', 'Debugging a production-style agent under time pressure', 'In-depth eval design (golden sets, LLM-judge calibration, regression gating)', 'Cloud deployment, IaC, identity in a customer VPC', 'Stakeholder conflict and pushing back on scope'].forEach(t => c.push(B(t)));

c.push(H2('3.2 AWS: Forward Deployed Engineering'));
c.push(table(['Date (2026)', 'Event'], [
  ['Jun 30', 'AWS commits $1B to a new FDE unit with “thousands” of FDEs in pods of 5–6 embedded at customers'],
  ['Oct 1', 'Three free partner pathways on AWS Skill Builder (Ground, Orchestrate, Prove) plus FDE Validated and FDE Advanced credentials'],
  ['~Nov 29', 'AWS FDE Competency launches with ~22 partners ahead of re:Invent'],
  ['re:Invent', 'FDE positioned as the way to move agentic pilots to production; Claude Managed Agents for Bedrock announced'],
], [18, 82]));
c.push(gap());
c.push(table(['Pathway', 'Focus', 'Typical skills & services'], [
  ['Ground', 'Trusted enterprise data, systems and business context', 'Retrieval / Bedrock Knowledge Bases, connectors, MCP / AgentCore Gateway, identity propagation, data governance'],
  ['Orchestrate', 'Dependable agents, tools, workflows, identity and recovery', 'Strands Agents, AgentCore Runtime / Memory / Identity, Step Functions, multi-agent, retries & checkpoints'],
  ['Prove', 'Evaluation, observability, security, policy and human control', 'AgentCore Evaluations & Observability, OpenTelemetry/CloudWatch, Bedrock Guardrails, IAM, human approval'],
], [16, 34, 50]));
c.push(gap());
c.push(table(['Credential', 'Requirements'], [
  ['FDE Validated', 'Active Associate- or Professional-level AWS cert + all required validations in at least one pathway + points (one guide says ~600)'],
  ['FDE Advanced', 'Active AWS Certified Generative AI Developer – Professional + requirements across all three pathways (one guide says ~1,000 points)'],
  ['FDE Competency (firms)', 'Advanced/Premier APN tier with AI and Data Competencies. Assessed on engineer credentials, past deployments and reusable frameworks. Target: production in 45–90 days'],
], [24, 76]));

c.push(H2('3.3 Certifications'));
c.push(P('**Claude Certified Developer – Foundations (CCDV-F)**: the blueprint changes on **December 7, 2026**. The exam reportedly goes from 53 to 70 questions in 120 minutes.'));
c.push(table(['Domain', 'Through Dec 6', 'From Dec 7'], [
  ['Applications and Integration', '33.1%', '20%'], ['Agents and Workflows', '14.7%', '17%'],
  ['Prompt and Context Engineering', '11.0%', '15%'], ['Model Selection and Optimization', '16.8%', '12%'],
  ['Eval, Testing, and Debugging', '2.6%', '**10%**'], ['Tools and MCPs', '10.6%', '10%'],
  ['Claude Code', '3.1%', '**8%**'], ['Security and Safety', '8.1%', '8%'],
], [56, 22, 22]));
c.push(gap());
c.push(P('**Claude Certified Architect – Foundations (CCA-F)**: Agentic Architecture & Orchestration ~27%, Claude Code Configuration & Workflows 20%, Prompt Engineering & Structured Output 20%, Tool Design & MCP Integration 18%, Context Management & Reliability 15%. A Professional level (CCA-P) is also reported.'));
c.push(P('**AWS:** any Associate cert (prerequisite for FDE Validated) → AWS Certified Generative AI Developer – Professional (prerequisite for FDE Advanced).'));

c.push(H2('3.4 How the two programs fit together'));
c.push(P('Anthropic is strongest at the **front and back** of an engagement: model fluency, Claude Code, MCP and Skills, then qualification, baselines and adoption. AWS is strongest in the **production middle**: data grounding, orchestration, evals, observability and security. This plan runs them in sequence: Anthropic core and build → Anthropic delivery (qualify, baseline) → AWS Ground → Orchestrate → Prove → Anthropic adoption.'));
c.push(table(['Skill', 'Anthropic', 'AWS', 'Plan phase'], [
  ['Model capabilities & selection', 'Strong', 'Partial', '1'], ['Claude Code & agentic dev', 'Strong', 'None', '2'],
  ['MCP & tool design', 'Strong', 'Partial', '2–3'], ['Enterprise grounding / RAG', 'Partial', 'Strong', '3'],
  ['Identity & access', 'None', 'Strong', '3'], ['Agent orchestration & recovery', 'Partial', 'Strong', '4'],
  ['Evals & observability', 'Partial', 'Strong', '5'], ['Security, guardrails, HITL', 'Partial', 'Strong', '5'],
  ['Qualification, baseline, adoption', 'Strong', 'None', '6'], ['Interview-style decomposition', 'None', 'None', '7'],
], [44, 18, 18, 20]));

// 4 Plan
c.push(H1('4. The 24-Week Plan'));
c.push(P('**Time budget:** 10–12 hours a week while working full time: 3–4 h learning, 5–6 h building, 1 h writing a status note, 1 h reviewing scores. Full-time learners can compress it to 8–10 weeks.'));
c.push(callout('Running scenario: Harbor Mutual (fictional).', 'A mid-size property & casualty insurer (1,200 employees, AWS shop, Postgres claims DB, policy PDFs in S3, strict compliance team). The ask, deliberately vague: “Use AI to speed up claims.” Every phase adds to the same repo.'));
const phases = [
  ['Phase 0 — Baseline (Week 0)', 'Score competencies; set up the Anthropic Console, Claude Code, AWS with Bedrock, and budget alarms. Check AWS cert status (an Associate cert is the prerequisite for FDE Validated).', ['Generate messy synthetic data: 20–30 policy PDFs, ~2,000 claims, ~300 first-notice-of-loss (FNOL) emails, ~500 ticket notes, org roles']],
  ['Phase 1 — Foundations (Weeks 1–3)', 'Anthropic core courses + Claude Platform 101; Bedrock basics.', ['Naive FNOL extraction; log the failures; start golden_v0 (30 cases)', 'Schema-validated extraction across three models via the Claude API and Bedrock: accuracy, p50/p95 latency, cost per 1k', 'Prompt caching; at least +15 points accuracy; two-page Model-Selection Memo']],
  ['Phase 2 — Builder Toolkit (Weeks 4–7)', 'Claude Code 101 / in Action, Intro to MCP, Intro to Agent Skills, Strands intro.', ['CLAUDE.md, hooks and subagents; under-2-hour unfamiliar-repo drill', 'Claims MCP server (get/search claims, get policy, create note) with good tool design', 'harbor-claims-triage Agent Skill; the same agent in the Claude Agent SDK and in Strands, compared']],
  ['Phase 3 — Ground (Weeks 8–11)', 'AWS Ground pathway; Bedrock Knowledge Bases; contextual retrieval. Sit the AWS Associate exam.', ['Data readiness audit; versioned policy ingestion', 'Retrieval eval (recall@k, MRR): KB vs hybrid + rerank; fix version conflicts', 'Read-only parameterized DB tools behind a gateway; business glossary; per-user access enforced in the tool layer; PII redaction']],
  ['Phase 4 — Orchestrate (Weeks 12–15)', 'AWS Orchestrate pathway; agent design patterns; AgentCore.', ['Workflow-vs-agent design doc', 'Triage agent with human approval for high payouts and fraud-team (SIU) referrals; typed state', 'Retries, idempotency, checkpoint/resume, memory; test whether multi-agent beats single-agent', 'Deploy on a managed runtime with IaC, CI/CD and a cost-per-claim model']],
  ['Phase 5 — Prove (Weeks 16–19)', 'AWS Prove pathway; eval design; security.', ['Golden set of 150+ cases; code, LLM-judge and human graders; judge calibration; CI gate', 'End-to-end tracing, dashboard, online evals, feedback loop', 'Threat model, 30-case red-team set, guardrails, least-privilege IAM, audit log', 'Five-fault debugging drill → runbooks → Proof Pack']],
  ['Phase 6 — Deliver (Weeks 20–22)', 'Delivery Methodology; Driving Enterprise Adoption.', ['Stakeholder role-plays; score 6 use cases; baseline; pilot charter', '45–90-day plan, production readiness review, rollout (shadow → assist → automate), handoff package', 'Champion program, adoption metrics, 10-slide exec readout, next-workload proposal', '12-hour sprint on a second scenario; measure template reuse']],
  ['Phase 7 — Certify & Interview (Weeks 23–24)', 'CCDV-F (Dec 7 blueprint), AWS FDE Validated, book GenAI Developer – Pro.', ['One-day mock practical (Frontier Academy format)', 'Mock loops: decomposition, system design, debugging, customer role-play', 'Publish the portfolio; CCA-F; Frontier Academy nomination if at a partner']],
];
phases.forEach(([t, learn, builds]) => {
  c.push(H2(t)); c.push(P('**Learn:** ' + learn)); c.push(P('**Build:**', { spacing: { after: 60 } }));
  builds.forEach(b => c.push(B(b)));
});

// 5 Delivery
c.push(H1('5. Delivery Playbook'));
c.push(P('A 90-day reference engagement, which can be compressed to 45 days when the use case is well scoped and the data is ready. It has three gates.'));
c.push(table(['Days', 'Phase', 'Outputs', 'Gate'], [
  ['0–10', 'Discover & Qualify', 'Stakeholder map, use-case portfolio, qualification scorecard', 'Gate 1: sponsor agrees on the use case'],
  ['10–15', 'Baseline & Charter', 'Baseline measurements, pilot charter', 'Sponsor signs charter'],
  ['15–35', 'Ground', 'Data readiness, integration design', 'Data owner sign-off'],
  ['30–55', 'Orchestrate', 'Design doc, staging system', 'Tech lead review'],
  ['40–65', 'Prove', 'Proof Pack', 'Gate 2: production readiness review'],
  ['60–80', 'Rollout', 'Shadow → assist → automate; metric deltas', 'Rollback triggers'],
  ['75–90', 'Adopt & Hand off', 'Handoff package, exec readout', 'Gate 3: value proven vs baseline'],
], [10, 20, 40, 30]));
c.push(gap());
c.push(H2('Use-case qualification scorecard'));
c.push(P('Score each criterion 1–5. Qualify at a weighted total of 3.5 or more, with no 1 on Data or Risk.'));
c.push(table(['Criterion', 'Weight', 'Question'], [
  ['Business value', '25%', 'Annual cost/time/revenue at stake? Does an exec care?'], ['Frequency', '15%', 'How often does the task happen?'],
  ['Measurability', '15%', 'Can we baseline it today?'], ['Data readiness', '15%', 'Accessible, usable quality, permitted?'],
  ['Technical feasibility', '10%', 'Within model capability? Clear right answer?'], ['Risk & reversibility', '10%', 'Cost of an error? Can a human review first?'],
  ['Adoption readiness', '10%', 'Willing users, a champion, fits the workflow?'],
], [28, 12, 60]));
c.push(gap());
c.push(H2('Production readiness checklist'));
['Evals: golden set of 150+, targets met, CI gate active; LLM judge calibrated', 'Observability: tracing, dashboard and alerts live', 'Security: threat model, red-team attack success rate below threshold, least-privilege IAM', 'Data: PII handling approved; retention and audit logging configured', 'Human control: approval on irreversible or high-value actions; override path exists', 'Reliability: retries, timeouts, idempotency, resume tested', 'Cost: unit cost known; budget alarms', 'Rollback rehearsed; named customer owners for system, evals, cost and on-call'].forEach(t => c.push(B(t)));
c.push(H2('Anti-patterns'));
c.push(table(['Anti-pattern', 'Fix'], [
  ['Building before measuring a baseline', 'No build until the baseline is captured'], ['“Boil the ocean” first use case', 'Narrow, high-frequency, measurable workflow'],
  ['Demo-driven development', 'Evals gate every change'], ['Prompt-enforced security', 'Enforce access in the tool/identity layer'],
  ['FDE as permanent ops', 'Plan the handoff from day one'], ['Declaring success at deploy', 'Success = adoption + metric delta vs baseline'],
], [40, 60]));

// 6 Career
c.push(H1('6. Career Path'));
c.push(H2('6.1 Market & demand'));
c.push(table(['Signal', 'Figure'], [
  ['Global postings (Lightcast via Fortune)', '>1,000% growth Jan–Aug 2026 vs 2025; overall tech postings +13%'],
  ['Indeed', '5,330 postings in Apr 2026 vs 643 in Apr 2025 (+729%)'],
  ['India', '~19× year-on-year postings (Jun 2026); ~60% of Indian firms plan to hire'],
  ['Advertised median salary', '~$188K vs ~$145K for a traditional SWE'],
  ['Vendor investment', 'AWS $1B FDE unit; Anthropic $100M for 10,000 FDEs'],
], [36, 64]));
c.push(P('Postings are not hires, and growth estimates range from +350% to +1,165% depending on the base year. Plan around the skills, which will last even if the title doesn’t.', { spacing: { before: 120, after: 120 } }));
c.push(H2('6.2 Levels & progression'));
c.push(table(['Level', 'Yrs', '≈ SWE', 'Scope', 'Promotion signal'], [
  ['FDE I / Associate', '0–2', 'L3', 'A workstream in one engagement', 'Owned one use case to production with light supervision'],
  ['FDE II', '2–5', 'L4', 'One use case end to end', 'Led 2+ workloads; a reusable artifact teammates adopted'],
  ['Senior FDE', '5–8', 'L5', 'Leads an engagement; directors & risk leads', 'Multiple deployments with ROI; team-wide framework; mentored 2+'],
  ['Staff FDE', '8–12', 'L6', 'Strategic accounts or a horizontal framework; VP/C-level', 'Company-level impact on time-to-production or revenue'],
  ['Principal / Head of Deployment', '12+', 'L7+', 'Deployment strategy for a segment or company', '—'],
], [20, 8, 9, 31, 32]));
c.push(P('Management track (parallel from Senior): FDE Manager → Director → VP Forward Deployed Engineering. Promotion depends more on scope of customer impact than on tenure.', { spacing: { before: 120 } }));
c.push(H2('6.3 Compensation (indicative, US, late 2026)'));
c.push(table(['Benchmark / employer', 'Figure', 'Notes'], [
  ['US median total comp (all FDEs)', '~$225K', 'Middle half $170K–$300K (Levels.fyi)'],
  ['Anthropic — Staff FDE base', '$280K–$320K', 'Highest posted floor; equity extra'],
  ['OpenAI — FDE base', '~$185K–$325K', 'One req posted at $170K–$400K'],
  ['Palantir — FD SWE base', '~$135K–$200K', 'Total comp ~$215K–$590K'],
], [38, 22, 40]));
c.push(P('Sources disagree widely on total compensation and equity. Check live postings and Levels.fyi. When negotiating, anchor on level rather than salary, ask about travel and variable pay, and use credentials as leverage at partners.', { spacing: { before: 120 } }));
c.push(H2('6.4 Entry routes'));
c.push(table(['From', 'Head start', 'Biggest gap', 'Plan emphasis', 'Timeline'], [
  ['Software engineer (~45%)', 'Production code', 'Discovery, adoption, evals', 'Phases 5–6, role-plays', '4–6 mo'],
  ['Solutions engineer / SA (~22%)', 'Customer-facing', 'Owning production', 'Phases 3–5, deploy everything', '5–7 mo'],
  ['Data scientist / ML (~15%)', 'Evals, data', 'SWE rigor, deployment', 'Phases 2–4, IaC', '6–8 mo'],
  ['Consultant / SI', 'Delivery, stakeholders', 'Build depth & speed', 'Phases 1–5 hands-on', '6–9 mo'],
  ['Platform architect', 'Systems of record', 'LLM engineering', 'Phases 1–2, 4', '5–7 mo'],
  ['New grad', 'Speed', 'Credibility', 'Full plan + public portfolio', '6–9 mo'],
], [22, 18, 20, 26, 14]));
c.push(gap());
c.push(H2('6.5 Employer types'));
c.push(table(['Type', 'Examples', 'Best for'], [
  ['Frontier lab', 'Anthropic, OpenAI', 'Highest pay and frontier exposure'],
  ['Hyperscaler', 'AWS FDE unit, Microsoft, Google Cloud', 'Cloud & production depth; strong ladder'],
  ['Data platform', 'Palantir, Scale AI, Databricks', 'The original FDE culture; gov/defense'],
  ['GSI / consultancy', 'Accenture, Deloitte, QuantumBlack, Slalom', 'Most varied engagements; most roles; partner track'],
  ['AI-native startup', 'Agent / vertical-AI companies', 'Founder preparation; fast scope growth'],
  ['In-house enterprise', 'Banks, insurers, pharma', 'Work-life balance; domain depth'],
], [20, 38, 42]));
c.push(gap());
c.push(H2('6.6 Multi-year roadmap'));
c.push(table(['Horizon', 'Role', 'Milestones'], [
  ['Year 0 (0–6 mo)', 'Candidate', '24-week plan; CCDV-F + AWS Associate; portfolio; offer'],
  ['Year 1', 'FDE I → II', 'First production deployment; first reusable artifact; FDE Validated; CCA-F'],
  ['Year 2', 'FDE II', 'Own 2–3 use cases; GenAI Developer – Pro → FDE Advanced; pick a specialism'],
  ['Years 3–4', 'Senior FDE', 'Lead engagements; mentor; talks; Frontier Academy; choose IC or manager'],
  ['Years 5–7', 'Staff / Manager', 'Org-wide frameworks or a pod; exec relationships; product influence'],
  ['Years 8+', 'Principal / Head / exit', 'Deployment strategy, or founder / PM / partner'],
], [20, 20, 60]));
c.push(gap());
c.push(H2('6.7 Beyond FDE'));
c.push(table(['Path', 'Why FDEs fit', 'Build up while still an FDE'], [
  ['AI Product Manager', 'See the same product gaps across customers', 'Evidence-backed product feedback; co-own features'],
  ['Founder / CTO', 'Know real enterprise pain and buyers', 'Cross-customer problem log; design partners'],
  ['Principal AI Architect', 'Pattern library from many deployments', 'Reference architectures; a vertical specialism'],
  ['Eng Manager / Director', 'Delivery and stakeholder skills', 'Run a pod; hiring and planning'],
  ['Head of Deployment', 'Natural top of the track', 'Engagement model, partner strategy'],
  ['SI Partner / Practice Lead', 'Can sell and deliver AI transformation', 'Account growth; practice offerings'],
], [24, 36, 40]));

// 7 Interview
c.push(H1('7. Interview Readiness'));
c.push(P('2026 FDE loops typically take 3–6 weeks and have about five stages. They go beyond algorithm puzzles to test technical depth, customer judgment, and reasoning through a production-style agent.'));
c.push(table(['Round', 'Tests', 'Prepare with'], [
  ['Recruiter / HM screen', 'Motivation, customer-facing history', '2-minute Harbor Mutual story'],
  ['Coding', 'Practical APIs, data wrangling, LLM calls', 'Phase 1–2 builds; repo-onboarding drills'],
  ['Decomposition / case', 'Vague ask → scoped, measurable plan', 'Qualification scorecard, lifecycle'],
  ['AI system design', 'Data, orchestration, evals, security, cost', 'Phase 3–5 design docs'],
  ['Debug a production agent', 'Logs, traces, eval output', 'Phase 5 debugging drill'],
  ['Customer role-play', 'Skeptical stakeholders, saying no', 'Phase 6 role-plays; STAR stories'],
], [24, 38, 38]));
c.push(gap());
c.push(H2('Answer framework for case questions'));
newList(); ['**Clarify:** user, outcome, current measurement', '**Qualify:** value × frequency × data × risk; one narrow first use case', '**Baseline:** what will be measured before building', '**Design:** Ground → Orchestrate → Prove', '**Deliver:** pilot, rollout stages, rollback triggers', '**Adopt:** champions, metrics, next workload'].forEach(t => c.push(N(t)));

// 8 Risks & caveats
c.push(H1('8. Caveats & Next Steps'));
c.push(H2('Caveats'));
['The partner academies (Anthropic, AWS) are login-gated. Much of the course detail comes from third-party reviews and may differ from the official syllabus.', 'Exam formats and weights differ between sources. CCDV-F changes on Dec 7, 2026. Confirm with the official exam guides.', 'Compensation figures are indicative and vary widely by source, level and equity valuation.', 'Both FDE programs are aimed at partner employees. Individuals outside a partner should use the public courses and exams, and build a public portfolio.'].forEach(t => c.push(B(t)));
c.push(H2('Immediate next steps')); newList();
['Complete the Phase 0 self-assessment and set up accounts this week', 'Book an AWS Associate exam for weeks 8–10 if you don’t hold one', 'Register on Anthropic Academy (and the partner academies if eligible)', 'Generate the Harbor Mutual synthetic data and commit the repo', 'Put a weekly 10–12-hour block on the calendar for 24 weeks'].forEach(t => c.push(N(t)));

// 9 Sources
c.push(H1('9. Key Sources'));
[
  'Anthropic — Claude FDE path: anthropic-partners.skilljar.com/path/claude-fde',
  'Anthropic — Claude Frontier Academy announcement: anthropic.com/news/claude-frontier-academy',
  'AWS APN blog — New FDE pathways for AWS Partners',
  'AWS APN blog — AWS Forward Deployed Engineering Competency Partners',
  'AWS Builder Center — FDE badges: what you need and how to earn them',
  'CNBC / TechCrunch (Jun 30, 2026) — AWS $1B FDE unit',
  'Channel Dive — Anthropic, AWS step up FDE push; AWS activates partner-led FDEs',
  'fdeinterviews.com, Falkster, nowucca, FourWeekMBA — reviews of the Claude FDE path',
  'DEV / studytech.ai — CCDV-F and CCA-F exam domains and the Dec 7, 2026 changes',
  'Fortune (Sep 2026), Digit, Paraform, LinkUp — FDE demand data',
  'Levels.fyi-derived reports, Aced, Valletta — FDE compensation',
  'fdepulse, fde.academy, Pragmatic Engineer, Scaler — levels, transitions and exits',
].forEach(t => c.push(B(t)));
c.push(P('The full list of linked sources is on the companion site (Resources → Sources).', { spacing: { before: 120 } }));

// ---------- document ----------
const doc = new Document({
  creator: 'AIFDE', title: 'AI Forward Deployed Engineer: Role, Research, 24-Week Plan & Career Path',
  styles: {
    default: { document: { run: { font: 'Calibri', size: 22, color: '111827' } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: 'Arial', size: 34, bold: true, color: DARK }, paragraph: { spacing: { before: 240, after: 200 }, keepNext: true, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } } } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: 'Arial', size: 26, bold: true, color: ACCENT }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: 'Arial', size: 22, bold: true, color: DARK }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } },
    ],
  },
  numbering: { config: [
    { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } },
                                      { level: 1, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1080, hanging: 270 } } } }] },
    { reference: 'numbers', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] },
  ] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } }, titlePage: true },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'AI Forward Deployed Engineer — Plan & Career Report', size: 16, color: '9CA3AF' })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ children: ['Page ', PageNumber.CURRENT], size: 16, color: '9CA3AF' })] })] }) },
    children: c,
  }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(OUT, b); console.log('wrote', OUT); });
