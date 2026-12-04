const pptxgen = require('pptxgenjs');
const { applyTheme } = require(process.env.APPLY_THEME || './apply_theme.js');
const OUT = process.argv[2];

const THEME = {
  name: 'AI FDE', headFontFace: 'Cambria', bodyFontFace: 'Calibri',
  colors: {
    dk1: '111827', lt1: 'FFFFFF', dk2: '1F2937', lt2: 'F3F4F6',
    accent1: 'D9480F', accent2: 'F59E0B', accent3: '0F766E', accent4: '6B7280', accent5: 'FDEDE4', accent6: '374151',
    hlink: 'D9480F', folHlink: '9A3412',
  },
};
const HEX = THEME.colors;
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5
pres.title = 'AI Forward Deployed Engineer: Plan & Career';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const W = 13.333, M = 0.6;

// ---------- layouts ----------
pres.defineSlideMaster({
  title: 'TITLE', background: { color: HEX.dk2 },
  objects: [
    { placeholder: { options: { name: 'kicker', type: 'body', x: M, y: 1.6, w: 10, h: 0.5, fontSize: 16, bold: true, color: C.accent2, fontFace: 'Calibri' }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 2.1, w: 11.5, h: 2.0, fontSize: 48, bold: true, color: C.background1, valign: 'top', align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: M, y: 4.3, w: 10.5, h: 1.4, fontSize: 18, color: 'D1D5DB', valign: 'top' }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'SECTION', background: { color: HEX.accent1 },
  objects: [
    { placeholder: { options: { name: 'num', type: 'body', x: M, y: 2.0, w: 3, h: 1.2, fontSize: 60, bold: true, color: 'FFE4D6', fontFace: 'Cambria' }, text: '' } },
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 3.2, w: 11.5, h: 1.2, fontSize: 44, bold: true, color: C.background1, align: 'left' }, text: '' } },
    { placeholder: { options: { name: 'body', type: 'body', x: M, y: 4.4, w: 11, h: 1.0, fontSize: 18, color: C.background1 }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'CONTENT', background: { color: HEX.lt1 },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: M, y: 0.35, w: W - 2 * M, h: 0.9, fontSize: 32, bold: true, color: C.text2, valign: 'middle' }, text: '' } },
    { text: { text: 'AI Forward Deployed Engineer — Plan & Career', options: { x: M, y: 7.0, w: 8, h: 0.3, fontSize: 10, color: HEX.accent4, fontFace: 'Calibri' } } },
  ],
  slideNumber: { x: W - 1.1, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: HEX.accent4, fontFace: 'Calibri' },
});

// ---------- helpers ----------
let oid = 0; const nm = p => `${p}-${++oid}`;
function content(title, section) {
  const s = pres.addSlide({ masterName: 'CONTENT', sectionTitle: section });
  s.addText(title, { placeholder: 'title' });
  return s;
}
function txt(s, text, o) { s.addText(text, { isTextBox: true, fontFace: 'Calibri', color: HEX.dk1, valign: 'top', margin: 0.05, objectName: nm('txt'), ...o }); }
function circle(s, label, x, y, d = 0.55, fill = HEX.accent1, color = 'FFFFFF', fs = 16) {
  s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill }, objectName: nm('dot') });
  s.addText(label, { isTextBox: true, x, y, w: d, h: d, align: 'center', valign: 'middle', fontSize: fs, bold: true, color, fontFace: 'Calibri', margin: 0, objectName: nm('dotlbl') });
}
function card(s, x, y, w, h, fill = HEX.lt2) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.08, fill: { color: fill }, line: { color: fill }, objectName: nm('card') });
}
function bullets(items, fs = 14) {
  return items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1, paraSpaceAfter: 4, fontSize: fs } }));
}
function table(s, header, rows, x, y, w, colW, fs = 12) {
  const head = header.map(h => ({ text: h, options: { bold: true, color: 'FFFFFF', fill: { color: HEX.dk2 }, fontSize: fs } }));
  const body = rows.map((r, ri) => r.map(c => ({ text: c, options: { fontSize: fs, color: HEX.dk1, fill: { color: ri % 2 ? HEX.lt2 : 'FFFFFF' } } })));
  s.addTable([head, ...body], { x, y, w, colW, fontFace: 'Calibri', border: { type: 'solid', pt: 0.5, color: 'D1D5DB' }, margin: 0.06, valign: 'middle', objectName: nm('table') });
}
function stat(s, x, y, w, big, label, fill = HEX.accent5, bigColor = HEX.accent1) {
  card(s, x, y, w, 1.9, fill);
  txt(s, big, { x: x + 0.2, y: y + 0.2, w: w - 0.4, h: 0.9, fontSize: 40, bold: true, color: bigColor, fontFace: 'Cambria' });
  txt(s, label, { x: x + 0.2, y: y + 1.1, w: w - 0.4, h: 0.7, fontSize: 13, color: HEX.accent6 });
}

// ================= SLIDES =================
// 1 Title
pres.addSection({ title: 'Introduction' });
let s = pres.addSlide({ masterName: 'TITLE', sectionTitle: 'Introduction' });
s.addText('AI FORWARD DEPLOYED ENGINEER', { placeholder: 'kicker' });
s.addText('Role, Research, 24-Week Plan & Career Path', { placeholder: 'title' });
s.addText('Built from Anthropic’s Claude FDE path & Frontier Academy and AWS’s Ground / Orchestrate / Prove FDE pathways  ·  Research: December 2026', { placeholder: 'body' });
s.addNotes('A research-backed plan for becoming an AI Forward Deployed Engineer, combining the two major vendor FDE programs launched in H2 2026.');

// 2 Exec summary stats
s = content('FDE became a credentialed delivery standard in 2026', 'Introduction');
stat(s, M, 1.5, 2.85, '>1,000%', 'Growth in FDE job postings, Jan–Aug 2026 vs 2025 (Lightcast)');
stat(s, M + 3.05, 1.5, 2.85, '$1B', 'AWS Forward Deployed Engineering unit (Jun 2026)');
stat(s, M + 6.1, 1.5, 2.85, '10,000', 'Engineers Anthropic’s $100M Frontier Academy aims to train by 2027');
stat(s, M + 9.15, 1.5, 2.95, '45–90', 'Days to production: AWS FDE Competency target');
card(s, M, 3.7, W - 2 * M, 3.0, HEX.lt2);
txt(s, 'What it means', { x: M + 0.3, y: 3.85, w: 6, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets([
  'Both vendors define FDE as production + adoption, not prototypes.',
  'Anthropic’s path is ~9.5 h, but only ~100 min is FDE-specific (delivery and adoption).',
  'AWS organizes the skills as Ground → Orchestrate → Prove, with hands-on validation.',
  'Evals are the most under-trained skill. The plan gives them four weeks.',
  'The plan: 24 weeks, ~260 hours, one running capstone, ending in credentials and a portfolio.',
], 15), { x: M + 0.3, y: 4.3, w: W - 2 * M - 0.6, h: 2.3 });

// 3 What an FDE does - process
s = content('An FDE takes a vague ask to a measured production system', 'Introduction');
const steps = [['Discover', 'Scope the real problem'], ['Qualify', 'Value × data × risk'], ['Baseline', 'Measure before building'], ['Ground', 'Data, context, identity'], ['Orchestrate', 'Dependable agents'], ['Prove', 'Evals, observability, security'], ['Adopt', 'Champions, next workload']];
const sw = (W - 2 * M) / steps.length;
steps.forEach(([h, d], i) => {
  const x = M + i * sw;
  s.addShape(pres.shapes.CHEVRON, { x: x + 0.05, y: 1.7, w: sw - 0.1, h: 0.9, fill: { color: i >= 3 && i <= 5 ? HEX.accent1 : HEX.dk2 }, line: { color: 'FFFFFF' }, objectName: nm('chev') });
  txt(s, `${i + 1}`, { x: x + 0.3, y: 1.85, w: sw - 0.6, h: 0.6, fontSize: 22, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', fontFace: 'Cambria' });
  txt(s, h, { x, y: 2.8, w: sw, h: 0.4, fontSize: 16, bold: true, align: 'center', color: HEX.dk2 });
  txt(s, d, { x: x + 0.05, y: 3.2, w: sw - 0.1, h: 0.7, fontSize: 13, align: 'center', color: HEX.accent6 });
});
card(s, M, 4.3, W - 2 * M, 2.3, HEX.accent5);
txt(s, 'How it differs', { x: M + 0.3, y: 4.45, w: 5, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets([
  'Solutions engineers win the demo. Solutions architects advise on design. FDEs own the production system together with the customer.',
  'Success is not “deployed”. It is adoption plus a measured improvement against the baseline.',
  'Typical horizon: 45–90 days per workload, then hand off and find the next workload.',
], 15), { x: M + 0.3, y: 4.9, w: W - 2 * M - 0.6, h: 1.6 });

// Section: research
pres.addSection({ title: 'Research' });
s = pres.addSlide({ masterName: 'SECTION', sectionTitle: 'Research' });
s.addText('01', { placeholder: 'num' }); s.addText('What the vendor programs teach', { placeholder: 'title' });
s.addText('Anthropic Claude FDE path · Claude Frontier Academy · AWS FDE pathways · Certifications', { placeholder: 'body' });

// Anthropic
s = content('Anthropic: 100 delivery minutes make the path FDE', 'Research');
const blocks = [['4', 'Core', 'AI capabilities & limitations · AI fluency for builders · Platform & model foundations · Choosing a Claude model'],
  ['5', 'Building', 'Claude Platform 101 · Claude Code 101 · Claude Code in Action · Intro to MCP · Intro to Agent Skills'],
  ['2', 'Delivery (~100 min)', 'Delivery Methodology: qualify, baseline, pilot design, 30-day activation · Driving Enterprise Adoption: activate → enable → scale']];
blocks.forEach(([n, h, d], i) => {
  const x = M + i * 2.75, y = 1.5;
  card(s, x, y, 2.6, 3.6, i === 2 ? HEX.accent5 : HEX.lt2);
  circle(s, n, x + 0.2, y + 0.2, 0.6, i === 2 ? HEX.accent1 : HEX.dk2);
  txt(s, h, { x: x + 0.2, y: y + 0.95, w: 2.25, h: 0.45, fontSize: 16, bold: true, color: HEX.dk2 });
  txt(s, d, { x: x + 0.2, y: y + 1.4, w: 2.25, h: 2.1, fontSize: 13, color: HEX.accent6 });
});
txt(s, '~9.5 h self-paced · partner academy · 9 of 11 courses shared with the Claude Developer path · no FDE certification', { x: M, y: 5.3, w: 8.1, h: 0.6, fontSize: 13, italic: true, color: HEX.accent4 });
card(s, 9.0, 1.5, W - M - 9.0, 5.1, HEX.dk2);
txt(s, 'Claude Frontier Academy', { x: 9.25, y: 1.7, w: 3.3, h: 0.5, fontSize: 18, bold: true, color: HEX.accent2, fontFace: 'Cambria' });
txt(s, bullets([
  'Launched Oct 2, 2026; $100M; 10,000 engineers by end of 2027',
  '4-day intensive: build for a simulated enterprise, then a graded practical',
  'Badge 1: Claude Resident Engineer',
  '12-week residency, then Claude Frontier Deployed Engineer (early 2027)',
  'Nomination only',
], 13), { x: 9.25, y: 2.3, w: 3.3, h: 4.2, color: 'FFFFFF' });

// AWS
s = content('AWS: Ground, Orchestrate, Prove — validated hands-on', 'Research');
const paths = [['G', 'Ground', 'Trusted enterprise data, systems & business context', 'Knowledge Bases, retrieval, AgentCore Gateway / MCP, identity propagation'],
  ['O', 'Orchestrate', 'Dependable agents, tools, workflows, identity & recovery', 'Strands Agents, AgentCore Runtime / Memory, Step Functions, retries'],
  ['P', 'Prove', 'Evaluation, observability, security, policy & human control', 'AgentCore Evaluations & Observability, Guardrails, IAM, approvals']];
paths.forEach(([l, h, f, t], i) => {
  const x = M + i * 4.1, y = 1.5;
  card(s, x, y, 3.9, 3.0, HEX.lt2);
  circle(s, l, x + 0.25, y + 0.25, 0.7, HEX.accent1, 'FFFFFF', 22);
  txt(s, h, { x: x + 1.1, y: y + 0.35, w: 2.6, h: 0.5, fontSize: 20, bold: true, color: HEX.dk2, fontFace: 'Cambria' });
  txt(s, f, { x: x + 0.25, y: y + 1.1, w: 3.4, h: 0.8, fontSize: 14, bold: true, color: HEX.accent6 });
  txt(s, t, { x: x + 0.25, y: y + 1.9, w: 3.4, h: 1.0, fontSize: 13, color: HEX.accent4 });
});
table(s, ['Credential / program', 'Requirement'], [
  ['FDE Validated', 'Associate+ AWS cert + one pathway’s validations'],
  ['FDE Advanced', 'AWS Certified GenAI Developer – Professional + all three pathways'],
  ['FDE Competency (firms)', 'Advanced/Premier partner + AI & Data Competencies; production in 45–90 days'],
], M, 4.75, W - 2 * M, [3.2, W - 2 * M - 3.2], 13);

// Cert chart
s = content('The Claude developer exam is shifting toward evals', 'Research');
const doms = ['Apps & Integration', 'Agents & Workflows', 'Prompt & Context', 'Model Selection', 'Eval & Debugging', 'Tools & MCPs', 'Claude Code', 'Security & Safety'];
s.addChart(pres.charts.BAR, [
  { name: 'Through Dec 6, 2026', labels: doms, values: [33.1, 14.7, 11.0, 16.8, 2.6, 10.6, 3.1, 8.1] },
  { name: 'From Dec 7, 2026', labels: doms, values: [20, 17, 15, 12, 10, 10, 8, 8] },
], {
  x: M, y: 1.4, w: 8.2, h: 5.3, barDir: 'bar', barGrouping: 'clustered', chartColors: [HEX.accent4, HEX.accent1],
  showTitle: true, title: 'CCDV-F domain weights (%)', titleFontSize: 14, titleColor: HEX.dk2, titleFontFace: '+mn-lt',
  showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 10, dataLabelColor: HEX.dk1, dataLabelFontFace: '+mn-lt',
  catAxisLabelColor: HEX.accent6, catAxisLabelFontSize: 11, catAxisLabelFontFace: '+mn-lt', catAxisOrientation: 'maxMin',
  valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
  showLegend: true, legendPos: 'b', legendFontSize: 11, legendFontFace: '+mn-lt', objectName: 'cert-chart',
});
card(s, 9.1, 1.4, W - M - 9.1, 5.3, HEX.lt2);
txt(s, 'Certification path', { x: 9.35, y: 1.55, w: 3.2, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets([
  'CCDV-F: eval weight goes from 2.6% to 10%; reportedly 70 questions',
  'CCA-F: agentic architecture ~27%, Claude Code config 20%',
  'AWS Associate → FDE Validated',
  'GenAI Developer – Pro → FDE Advanced',
  'Frontier Academy badges by nomination',
], 13), { x: 9.35, y: 2.05, w: 3.2, h: 4.5 });

// Coverage
s = content('The programs complement each other; the plan fills gaps', 'Research');
table(s, ['Skill', 'Anthropic', 'AWS', 'Plan phase'], [
  ['Model capabilities & selection', 'Strong', 'Partial', '1'], ['Claude Code & agentic dev', 'Strong', '—', '2'],
  ['MCP & tool design', 'Strong', 'Partial', '2–3'], ['Enterprise grounding & identity', 'Partial', 'Strong', '3'],
  ['Agent orchestration & recovery', 'Partial', 'Strong', '4'], ['Evals, observability, security', 'Partial', 'Strong', '5'],
  ['Qualification, baseline, adoption', 'Strong', '—', '6'], ['Live decomposition & debugging (interviews)', '—', '—', '7'],
], M, 1.4, 8.0, [4.0, 1.4, 1.4, 1.2], 13);
card(s, 8.9, 1.4, W - M - 8.9, 4.4, HEX.accent5);
txt(s, 'Sequence', { x: 9.15, y: 1.55, w: 3.4, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets(['Anthropic core & build', 'Anthropic delivery: qualify, baseline', 'AWS Ground', 'AWS Orchestrate', 'AWS Prove', 'Anthropic adoption & scale'], 15),
  { x: 9.15, y: 2.05, w: 3.4, h: 3.6 });

// Section: plan
pres.addSection({ title: 'The Plan' });
s = pres.addSlide({ masterName: 'SECTION', sectionTitle: 'The Plan' });
s.addText('02', { placeholder: 'num' }); s.addText('The 24-week plan', { placeholder: 'title' });
s.addText('10–12 h/week · ~260 hours · one running capstone · an artifact every phase', { placeholder: 'body' });

// timeline
s = content('Eight phases, each ending in a deployable artifact', 'The Plan');
const ph = [['0', 'Baseline', 'Wk 0', 'Scores, accounts, synthetic data'], ['1', 'Foundations', 'Wk 1–3', 'Model-selection memo + eval set'], ['2', 'Builder', 'Wk 4–7', 'MCP server, Skill, Claude Code'],
  ['3', 'Ground', 'Wk 8–11', 'Grounded, access-controlled agent'], ['4', 'Orchestrate', 'Wk 12–15', 'Deployed agent with HITL + IaC'], ['5', 'Prove', 'Wk 16–19', 'Proof Pack: evals, tracing, threat model'],
  ['6', 'Deliver', 'Wk 20–22', 'Engagement pack + 2nd scenario'], ['7', 'Certify', 'Wk 23–24', 'Credentials + mock practical']];
const pw = (W - 2 * M) / 4;
s.addShape(pres.shapes.LINE, { x: M + 0.35, y: 2.05, w: W - 2 * M - 0.7, h: 0, line: { color: 'D1D5DB', width: 2 }, objectName: 'tl-line1' });
s.addShape(pres.shapes.LINE, { x: M + 0.35, y: 4.55, w: W - 2 * M - 0.7, h: 0, line: { color: 'D1D5DB', width: 2 }, objectName: 'tl-line2' });
ph.forEach(([n, h, wk, a], i) => {
  const x = M + (i % 4) * pw, y = i < 4 ? 1.75 : 4.25;
  const hot = i >= 3 && i <= 5;
  circle(s, n, x + 0.05, y, 0.6, hot ? HEX.accent1 : HEX.dk2);
  txt(s, h, { x: x + 0.75, y: y + 0.02, w: pw - 0.8, h: 0.35, fontSize: 17, bold: true, color: HEX.dk2 });
  txt(s, wk, { x: x + 0.75, y: y + 0.33, w: pw - 0.8, h: 0.3, fontSize: 12, color: HEX.accent1, bold: true });
  txt(s, a, { x: x + 0.05, y: y + 0.8, w: pw - 0.25, h: 0.9, fontSize: 13, color: HEX.accent6 });
});

// Harbor Mutual
s = content('One fictional customer threads every build together', 'The Plan');
card(s, M, 1.4, 6.0, 5.2, HEX.dk2);
txt(s, 'Harbor Mutual (fictional insurer)', { x: M + 0.3, y: 1.6, w: 5.4, h: 0.5, fontSize: 20, bold: true, color: HEX.accent2, fontFace: 'Cambria' });
txt(s, bullets(['1,200 employees, AWS shop, strict compliance team', 'Postgres claims DB, policy PDFs in S3, ticketing system', 'Vague ask: “Use AI to speed up claims”', 'Likely first use case: first-notice-of-loss intake & triage', 'Synthetic, deliberately messy data: duplicates, PII, conflicting versions'], 15),
  { x: M + 0.3, y: 2.2, w: 5.4, h: 4.2, color: 'FFFFFF' });
txt(s, 'Weekly rhythm', { x: 7.0, y: 1.45, w: 5, h: 0.45, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
[['3–4 h', 'Learn: courses, docs'], ['5–6 h', 'Build: the next Harbor Mutual increment'], ['1 h', 'Write: engagement-style status note'], ['1 h', 'Review: re-score competencies']].forEach(([h, d], i) => {
  const y = 2.0 + i * 1.15;
  card(s, 7.0, y, W - M - 7.0, 1.0, HEX.lt2);
  txt(s, h, { x: 7.2, y: y + 0.2, w: 1.4, h: 0.6, fontSize: 22, bold: true, color: HEX.accent1, fontFace: 'Cambria', valign: 'middle' });
  txt(s, d, { x: 8.7, y: y + 0.2, w: 3.9, h: 0.6, fontSize: 15, color: HEX.dk2, valign: 'middle' });
});

// G/O/P builds
s = content('Weeks 8–19: the production core', 'The Plan');
[['Ground · Wk 8–11', ['Data readiness audit', 'Retrieval eval: recall@k, MRR', 'Hybrid search + rerank; fix version conflicts', 'Read-only, parameterized DB tools', 'Per-user access in the tool layer', 'AWS Associate exam']],
 ['Orchestrate · Wk 12–15', ['Workflow-vs-agent design doc', 'Human approval on payouts and fraud-team (SIU) referrals', 'Retries, idempotency, resume', 'Test multi-agent vs single agent', 'Managed runtime + IaC + CI/CD', 'Cost per claim']],
 ['Prove · Wk 16–19', ['150+ case golden set, 3 grader types', 'Calibrated LLM judge; CI gate', 'Tracing, dashboard, online evals', 'Threat model + 30-case red-team set', '5-fault debugging drill', 'Proof Pack']]].forEach(([h, items], i) => {
  const x = M + i * 4.1;
  card(s, x, 1.4, 3.9, 5.2, i === 2 ? HEX.accent5 : HEX.lt2);
  circle(s, 'GOP'[i], x + 0.25, 1.6, 0.6);
  txt(s, h, { x: x + 1.0, y: 1.68, w: 2.8, h: 0.45, fontSize: 17, bold: true, color: HEX.dk2 });
  txt(s, bullets(items, 14), { x: x + 0.25, y: 2.4, w: 3.45, h: 4.1 });
});

// Delivery lifecycle
s = content('A 90-day engagement with three gates', 'The Plan');
const ph2 = [['0–10', 'Discover & Qualify'], ['10–15', 'Baseline & Charter'], ['15–35', 'Ground'], ['30–55', 'Orchestrate'], ['40–65', 'Prove'], ['60–80', 'Rollout'], ['75–90', 'Adopt & Hand off']];
const lw = (W - 2 * M) / ph2.length;
ph2.forEach(([d, h], i) => {
  const x = M + i * lw;
  card(s, x + 0.05, 1.5, lw - 0.1, 1.5, i >= 2 && i <= 4 ? HEX.accent5 : HEX.lt2);
  txt(s, 'Days ' + d, { x: x + 0.1, y: 1.6, w: lw - 0.2, h: 0.35, fontSize: 12, bold: true, color: HEX.accent1, align: 'center' });
  txt(s, h, { x: x + 0.1, y: 2.0, w: lw - 0.2, h: 0.8, fontSize: 14, bold: true, color: HEX.dk2, align: 'center' });
});
[[0, 'Gate 1', 'Sponsor agrees on the use case'], [4, 'Gate 2', 'Production readiness review'], [6, 'Gate 3', 'Value proven vs baseline']].forEach(([i, g, d]) => {
  const x = M + i * lw + lw / 2 - 0.3;
  s.addShape(pres.shapes.DIAMOND, { x, y: 3.2, w: 0.6, h: 0.6, fill: { color: HEX.dk2 }, line: { color: HEX.dk2 }, objectName: nm('gate') });
  txt(s, g + ': ' + d, { x: x - 0.9, y: 3.85, w: 2.4, h: 0.6, fontSize: 12, align: 'center', color: HEX.accent6 });
});
table(s, ['Use-case qualification (qualify at ≥3.5 weighted, no 1 on Data or Risk)', 'Weight'], [
  ['Business value', '25%'], ['Frequency · Measurability · Data readiness', '15% each'], ['Feasibility · Risk & reversibility · Adoption readiness', '10% each'],
], M, 4.75, W - 2 * M, [W - 2 * M - 2.0, 2.0], 13);

// Section career
pres.addSection({ title: 'Career Path' });
s = pres.addSlide({ masterName: 'SECTION', sectionTitle: 'Career Path' });
s.addText('03', { placeholder: 'num' }); s.addText('Career path', { placeholder: 'title' });
s.addText('Market · levels · compensation · entry routes · employers · roadmap · exits', { placeholder: 'body' });

// Market
s = content('Demand is surging, but read the numbers carefully', 'Career Path');
stat(s, M, 1.4, 2.9, '+729%', 'Indeed postings, Apr 2026 vs Apr 2025 (5,330 vs 643)');
stat(s, M + 3.1, 1.4, 2.9, '~19×', 'India FDE postings, year on year (Jun 2026)');
stat(s, M + 6.2, 1.4, 2.9, '$188K', 'Advertised median FDE salary vs ~$145K for SWE');
stat(s, M + 9.3, 1.4, 2.8, '~$225K', 'US median FDE total comp (Levels.fyi, Nov 2026)');
card(s, M, 3.6, W - 2 * M, 3.0, HEX.lt2);
txt(s, 'Why it’s rising, and the caveat', { x: M + 0.3, y: 3.75, w: 8, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets([
  'The bottleneck has moved from building models to deploying them; agents need on-site engineering for identity, audit and evals.',
  'Labs and clouds earn on consumption, so they fund FDEs to get workloads to production.',
  'Partners are now certified on FDE delivery, which creates thousands of SI-side roles.',
  'Postings are not hires, and growth estimates range from +350% to +1,165%. Bet on the skills, not the title.',
], 15), { x: M + 0.3, y: 4.2, w: W - 2 * M - 0.6, h: 2.3 });

// Levels staircase
s = content('Five levels, promoted on scope of customer impact', 'Career Path');
const lv = [['FDE I', '0–2 yrs · L3', 'A workstream'], ['FDE II', '2–5 · L4', 'One use case end to end'], ['Senior', '5–8 · L5', 'Leads an engagement'], ['Staff', '8–12 · L6', 'Strategic accounts / frameworks'], ['Principal', '12+ · L7+', 'Deployment strategy']];
const stw = (W - 2 * M) / lv.length;
lv.forEach(([h, y, d], i) => {
  const x = M + i * stw, hh = 1.2 + i * 0.75, top = 6.6 - hh;
  s.addShape(pres.shapes.RECTANGLE, { x: x + 0.05, y: top, w: stw - 0.1, h: hh, fill: { color: i === 4 ? HEX.accent1 : (i >= 2 ? HEX.dk2 : HEX.accent6) }, line: { color: 'FFFFFF' }, objectName: nm('step') });
  txt(s, h, { x: x + 0.15, y: top + 0.12, w: stw - 0.3, h: 0.4, fontSize: 18, bold: true, color: 'FFFFFF', fontFace: 'Cambria' });
  txt(s, y, { x: x + 0.15, y: top + 0.5, w: stw - 0.3, h: 0.3, fontSize: 12, color: 'E5E7EB' });
  txt(s, d, { x: x + 0.15, y: top + 0.8, w: stw - 0.3, h: 0.5, fontSize: 13, color: 'FFFFFF' });
});
txt(s, 'Management track from Senior: FDE Manager → Director → VP Forward Deployed Engineering', { x: M, y: 1.45, w: 7.5, h: 0.4, fontSize: 14, italic: true, color: HEX.accent6 });
txt(s, 'Promotion evidence: production deployments with ROI vs baseline · reusable frameworks others adopt · people mentored · product feedback that shipped', { x: M, y: 1.9, w: 7.0, h: 0.9, fontSize: 14, color: HEX.dk2 });

// Comp
s = content('Compensation varies widely by employer type (indicative)', 'Career Path');
s.addChart(pres.charts.BAR, [
  { name: 'Posted base, low ($K)', labels: ['Anthropic Staff FDE', 'OpenAI FDE', 'Palantir FD SWE'], values: [280, 185, 135] },
  { name: 'Posted base, high ($K)', labels: ['Anthropic Staff FDE', 'OpenAI FDE', 'Palantir FD SWE'], values: [320, 325, 200] },
], {
  x: M, y: 1.4, w: 7.4, h: 5.2, barDir: 'col', barGrouping: 'clustered', chartColors: [HEX.accent4, HEX.accent1],
  showTitle: true, title: 'Posted US base ranges, late 2026 ($K)', titleFontSize: 14, titleColor: HEX.dk2, titleFontFace: '+mn-lt',
  showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 11, dataLabelColor: HEX.dk1, dataLabelFontFace: '+mn-lt',
  catAxisLabelColor: HEX.accent6, catAxisLabelFontSize: 12, catAxisLabelFontFace: '+mn-lt', valAxisHidden: true,
  valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: true, legendPos: 'b', legendFontSize: 11, legendFontFace: '+mn-lt', objectName: 'comp-chart',
});
card(s, 8.3, 1.4, W - M - 8.3, 5.2, HEX.lt2);
txt(s, 'Negotiation', { x: 8.55, y: 1.55, w: 4, h: 0.4, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets(['Equity is extra: lab total comp estimates run $350K–$700K+ (sources conflict)', 'Palantir total comp ~$215K–$590K', 'Anchor on level, not salary', 'Ask about travel % and variable pay', 'Credentials are leverage at partners'], 14), { x: 8.55, y: 2.05, w: 3.9, h: 4.4 });

// Entry routes
s = content('Every background has a head start and one gap to close', 'Career Path');
table(s, ['From', 'Head start', 'Biggest gap', 'Emphasize', 'Timeline'], [
  ['Software engineer (~45%)', 'Production code', 'Discovery, adoption, evals', 'Phases 5–6, role-plays', '4–6 mo'],
  ['Solutions eng. / SA (~22%)', 'Customer-facing', 'Owning production', 'Phases 3–5, deploy all', '5–7 mo'],
  ['Data scientist / ML (~15%)', 'Evals, data', 'SWE rigor, deployment', 'Phases 2–4, IaC', '6–8 mo'],
  ['Consultant / SI', 'Delivery, stakeholders', 'Build depth & speed', 'Phases 1–5 hands-on', '6–9 mo'],
  ['Platform architect', 'Systems of record', 'LLM engineering', 'Phases 1–2, 4', '5–7 mo'],
  ['New grad', 'Speed', 'Credibility', 'Full plan + public portfolio', '6–9 mo'],
], M, 1.4, W - 2 * M, [2.9, 2.2, 2.5, 2.9, 1.633], 14);

// Employers grid
s = content('Where you start shapes the next five years', 'Career Path');
const emp = [['Frontier lab', 'Anthropic, OpenAI', 'Highest pay; frontier exposure'], ['Hyperscaler', 'AWS FDE unit, Microsoft, Google', 'Cloud & production depth'], ['Data platform', 'Palantir, Scale AI, Databricks', 'Original FDE culture'],
  ['GSI / consultancy', 'Accenture, Deloitte, Slalom', 'Most roles & variety; partner track'], ['AI-native startup', 'Agent & vertical-AI cos.', 'Founder preparation'], ['In-house enterprise', 'Banks, insurers, pharma', 'Balance; domain depth']];
emp.forEach(([h, e, b], i) => {
  const x = M + (i % 3) * 4.1, y = 1.4 + Math.floor(i / 3) * 2.65;
  card(s, x, y, 3.9, 2.45, i === 3 ? HEX.accent5 : HEX.lt2);
  circle(s, String(i + 1), x + 0.25, y + 0.25, 0.55);
  txt(s, h, { x: x + 0.95, y: y + 0.3, w: 2.8, h: 0.45, fontSize: 17, bold: true, color: HEX.dk2 });
  txt(s, e, { x: x + 0.25, y: y + 1.0, w: 3.45, h: 0.5, fontSize: 13, color: HEX.accent4 });
  txt(s, b, { x: x + 0.25, y: y + 1.5, w: 3.45, h: 0.8, fontSize: 15, bold: true, color: HEX.accent6 });
});

// Roadmap
s = content('From candidate to Principal: a multi-year roadmap', 'Career Path');
const rm = [['Year 0', 'Candidate', 'Plan; CCDV-F + AWS Associate; offer'], ['Year 1', 'FDE I → II', '1st production deploy; FDE Validated'], ['Year 2', 'FDE II', 'FDE Advanced; pick a specialism'],
  ['Yrs 3–4', 'Senior', 'Lead engagements; Frontier Academy'], ['Yrs 5–7', 'Staff / Mgr', 'Org frameworks; exec relationships'], ['Yrs 8+', 'Principal / exit', 'Strategy, or founder / PM']];
const rw = (W - 2 * M) / rm.length;
s.addShape(pres.shapes.LINE, { x: M + 0.3, y: 2.3, w: W - 2 * M - 0.6, h: 0, line: { color: HEX.accent1, width: 3 }, objectName: 'rm-line' });
rm.forEach(([y, r, d], i) => {
  const x = M + i * rw;
  circle(s, String(i), x + rw / 2 - 0.3, 2.0, 0.6, i === 5 ? HEX.accent1 : HEX.dk2);
  txt(s, y, { x, y: 1.4, w: rw, h: 0.4, fontSize: 15, bold: true, color: HEX.accent1, align: 'center' });
  card(s, x + 0.08, 2.9, rw - 0.16, 2.4, HEX.lt2);
  txt(s, r, { x: x + 0.2, y: 3.0, w: rw - 0.4, h: 0.5, fontSize: 16, bold: true, color: HEX.dk2, align: 'center' });
  txt(s, d, { x: x + 0.2, y: 3.55, w: rw - 0.4, h: 1.6, fontSize: 13, color: HEX.accent6, align: 'center' });
});
txt(s, 'Habits for every year: an engagement log · a monthly model re-benchmark · quarterly competency re-score · plan the handoff from day one', { x: M, y: 5.6, w: W - 2 * M, h: 0.8, fontSize: 14, italic: true, color: HEX.accent6 });

// Exits
s = content('FDE experience opens six adjacent paths', 'Career Path');
const ex = [['AI Product Manager', 'Evidence-backed product feedback'], ['Founder / CTO', 'Cross-customer problem log; design partners'], ['Principal AI Architect', 'Reference architectures; vertical depth'],
  ['Eng Manager / Director', 'Run a pod; hiring & planning'], ['Head of Deployment', 'Engagement model; partner strategy'], ['SI Partner / Practice Lead', 'Account growth; practice offerings']];
ex.forEach(([h, d], i) => {
  const x = M + (i % 2) * 6.1, y = 1.4 + Math.floor(i / 2) * 1.75;
  card(s, x, y, 5.95, 1.55, HEX.lt2);
  circle(s, String(i + 1), x + 0.25, y + 0.45, 0.65);
  txt(s, h, { x: x + 1.15, y: y + 0.25, w: 4.6, h: 0.45, fontSize: 18, bold: true, color: HEX.dk2 });
  txt(s, 'Build up now: ' + d, { x: x + 1.15, y: y + 0.75, w: 4.6, h: 0.6, fontSize: 14, color: HEX.accent6 });
});

// Interview
s = content('FDE interviews test what courses don’t', 'Career Path');
table(s, ['Round', 'Tests', 'Prepare with'], [
  ['Coding', 'Practical APIs, data wrangling, LLM calls', 'Phase 1–2 builds; repo drills'],
  ['Decomposition / case', 'Vague ask → scoped, measurable plan', 'Qualification scorecard'],
  ['AI system design', 'Data, orchestration, evals, security, cost', 'Phase 3–5 design docs'],
  ['Debug a production agent', 'Logs, traces, eval output', 'Phase 5 debugging drill'],
  ['Customer role-play', 'Skeptical stakeholders, saying no', 'Phase 6 role-plays'],
], M, 1.4, 7.6, [2.4, 2.8, 2.4], 13);
card(s, 8.5, 1.4, W - M - 8.5, 5.2, HEX.dk2);
txt(s, 'Case framework', { x: 8.75, y: 1.55, w: 3.8, h: 0.45, fontSize: 18, bold: true, color: HEX.accent2, fontFace: 'Cambria' });
['Clarify', 'Qualify', 'Baseline', 'Design: G → O → P', 'Deliver', 'Adopt'].forEach((t, i) => {
  circle(s, String(i + 1), 8.75, 2.15 + i * 0.72, 0.5, HEX.accent1, 'FFFFFF', 14);
  txt(s, t, { x: 9.4, y: 2.15 + i * 0.72, w: 3.2, h: 0.5, fontSize: 16, color: 'FFFFFF', valign: 'middle' });
});

// Next steps (dark)
pres.addSection({ title: 'Next Steps' });
s = pres.addSlide({ masterName: 'TITLE', sectionTitle: 'Next Steps' });
s.addText('START THIS WEEK', { placeholder: 'kicker' });
s.addText('Next steps', { placeholder: 'title' });
['Score yourself against the 8 competencies', 'Book an AWS Associate exam for weeks 8–10', 'Register on Anthropic Academy (and partner academies)', 'Generate Harbor Mutual data and commit the repo', 'Block 10–12 hours a week for 24 weeks'].forEach((t, i) => {
  circle(s, String(i + 1), M + (i % 2) * 6.1, 3.7 + Math.floor(i / 2) * 0.9, 0.55, HEX.accent1);
  s.addText(t, { isTextBox: true, x: M + 0.75 + (i % 2) * 6.1, y: 3.7 + Math.floor(i / 2) * 0.9, w: 5.2, h: 0.55, fontSize: 17, color: 'FFFFFF', fontFace: 'Calibri', valign: 'middle', margin: 0, objectName: nm('ns') });
});

// Sources
s = content('Sources & caveats', 'Next Steps');
txt(s, bullets([
  'Anthropic: Claude FDE path (partner academy); Claude Frontier Academy announcement (Oct 2026)',
  'AWS APN blog: New FDE pathways; FDE Competency Partners. AWS Builder Center: FDE badges',
  'CNBC / TechCrunch (Jun 30, 2026): AWS $1B FDE unit. Channel Dive: Anthropic & AWS FDE push',
  'Reviews: fdeinterviews.com, Falkster, nowucca, FourWeekMBA. Exam guides: DEV, studytech.ai',
  'Market & pay: Fortune/Lightcast, Indeed, Digit, Paraform, LinkUp, Levels.fyi-derived reports',
  'Career: fdepulse, fde.academy, Pragmatic Engineer, Scaler',
], 14), { x: M, y: 1.4, w: 7.6, h: 4.8 });
card(s, 8.5, 1.4, W - M - 8.5, 4.8, HEX.accent5);
txt(s, 'Caveats', { x: 8.75, y: 1.55, w: 3.8, h: 0.45, fontSize: 18, bold: true, color: HEX.accent1, fontFace: 'Cambria' });
txt(s, bullets(['Partner academies are gated; course detail is partly second-hand', 'CCDV-F blueprint changes Dec 7, 2026', 'Pay figures are indicative and conflict between sources', 'Companion site: akashtalole.github.io/AIFDE'], 13), { x: 8.75, y: 2.05, w: 3.8, h: 4.0 });

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('wrote', OUT);
})();
