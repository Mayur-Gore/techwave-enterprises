export const COMPANY = {
  name: 'Techwave Enterprises',
  tagline: 'Powering Your Industry.',
  description:
    'Techwave Enterprises engineers autonomous AI agents, agentic transformation programs, intelligent business services, and engineering automation systems for modern organizations.',
  phoneDisplay: '+91 83560 58098',
  phoneHref: 'tel:+918356058098',
  email: 'support@techwaveenterprises.com',
  emailHref: 'mailto:support@techwaveenterprises.com',
  whatsappHref: 'https://wa.me/918356058098',
  siteUrl: import.meta.env.VITE_SITE_URL || '',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Clients', to: '/clients' },
];

export const PRINCIPLES = [
  {
    title: 'Agent-First Architecture',
    description:
      'Multi-agent systems engineered with structured tool-calling, persistent memory, and deterministic fallbacks.',
    icon: 'Cpu',
  },
  {
    title: 'Agentic Transformation',
    description:
      'Re-architecting manual, siloed business operations into autonomous, human-supervised digital workflows.',
    icon: 'Layers',
  },
  {
    title: 'Engineering Automation',
    description:
      'Automated CI/CD, QA verification, and telemetry pipelines that accelerate delivery and eliminate toil.',
    icon: 'Target',
  },
  {
    title: 'Enterprise Guardrails',
    description:
      'Role-based access, audit trails, and human-in-the-loop checkpoints built into every production deployment.',
    icon: 'ShieldCheck',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Production-Ready AI Agents',
    description:
      'Custom autonomous agents integrated directly with your CRMs, ERPs, databases, and internal APIs—not fragile demos.',
  },
  {
    title: 'End-to-End Agentic Transformation',
    description:
      'From workflow discovery and ROI modeling to multi-agent orchestration and team enablement across departments.',
  },
  {
    title: 'Engineering & Business Automation',
    description:
      'Connecting software engineering pipelines with real-time business services to scale output without scaling headcount.',
  },
];

export const CAPABILITY_STRIP = [
  'Autonomous AI Agents',
  'Agentic Transformation',
  'Engineering Automation',
  'Intelligent Business Services',
  'Cloud & API Orchestration',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Workflow & Opportunity Audit',
    description:
      'Map high-friction manual processes, data silos, and engineering bottlenecks to pinpoint high-ROI agentic use cases.',
    icon: 'Search',
  },
  {
    number: '02',
    title: 'Agentic Architecture Blueprint',
    description:
      'Design agent roles, tool integrations, memory boundaries, evaluation criteria, and human-in-the-loop guardrails.',
    icon: 'Compass',
  },
  {
    number: '03',
    title: 'Build Agents & Control Planes',
    description:
      'Develop autonomous agents, orchestration pipelines, and clean operational dashboards tailored to your team.',
    icon: 'Layout',
  },
  {
    number: '04',
    title: 'Automate & Integrate Systems',
    description:
      'Connect agents to your existing APIs, CI/CD pipelines, CRMs, and enterprise data stores with full observability.',
    icon: 'Code2',
  },
  {
    number: '05',
    title: 'Evaluate, Harden & Scale',
    description:
      'Benchmark accuracy, latency, and safety in production, then expand autonomous capabilities across business units.',
    icon: 'CheckCircle2',
  },
];

export const AGENTIC_PILLARS = [
  {
    id: 'ai-agents',
    label: 'AI Agents',
    badge: 'Autonomous Execution',
    title: 'Goal-Driven Multi-Agent Systems',
    summary:
      'Deploy specialized AI agents that reason over your live business data, invoke internal tools, and complete multi-step tasks with verifiable accuracy.',
    pipeline: [
      { step: '01 / Ingest', detail: 'Live tickets, documents, & API events' },
      { step: '02 / Reason', detail: 'Tool-calling, RAG memory & policy checks' },
      { step: '03 / Execute', detail: 'Verified actions & audit-logged updates' },
    ],
    outcomes: [
      '24/7 autonomous triage, research, and task execution',
      'Human-in-the-loop approval for high-stakes actions',
      'Grounded in your private knowledge base & APIs',
    ],
    ctaTo: '/services#ai-agents-agentic-development',
    trace: [
      { agent: 'supervisor.agent', action: 'Parsed inbound request & loaded domain context', status: 'ok' },
      { agent: 'rag.retriever', action: 'Retrieved 4 verified policy chunks (hybrid search)', status: 'ok' },
      { agent: 'tool.mcp_client', action: 'Executed CRM + ticket lookup via scoped API token', status: 'ok' },
      { agent: 'guardrail.eval', action: 'Confidence 0.98 • Audit log committed', status: 'verified' },
    ],
  },
  {
    id: 'agentic-transformation',
    label: 'Agentic Transformation',
    badge: 'Operating Model Shift',
    title: 'Re-Architecting Legacy Workflows',
    summary:
      'Move beyond isolated chatbots. We redesign core operational processes so human teams supervise fleets of coordinated agents across departments.',
    pipeline: [
      { step: '01 / Audit', detail: 'Bottleneck & manual handoff mapping' },
      { step: '02 / Orchestrate', detail: 'Multi-agent handoffs & SLA routing' },
      { step: '03 / Govern', detail: 'Telemetry, cost control & compliance' },
    ],
    outcomes: [
      'Eliminate cross-team copy-paste & manual handoffs',
      'Clear governance, observability, and ROI tracking',
      'Seamless adoption alongside existing enterprise tools',
    ],
    ctaTo: '/services#agentic-transformation',
    trace: [
      { agent: 'workflow.mapper', action: 'Identified 3 manual handoff bottlenecks in ops queue', status: 'ok' },
      { agent: 'orchestrator', action: 'Routed subtask to Finance & Compliance sub-agents', status: 'ok' },
      { agent: 'hitl.checkpoint', action: 'Human approval gate triggered for threshold > $10k', status: 'ok' },
      { agent: 'telemetry.sla', action: 'Cycle time reduced 74% • Full audit trail saved', status: 'verified' },
    ],
  },
  {
    id: 'engineering-automation',
    label: 'Engineering Automation',
    badge: 'Velocity & Reliability',
    title: 'Automated Delivery & QA Pipelines',
    summary:
      'Accelerate software engineering with automated CI/CD workflows, AI-assisted code review and test generation, and self-healing infrastructure.',
    pipeline: [
      { step: '01 / Trigger', detail: 'PRs, commits & environment events' },
      { step: '02 / Verify', detail: 'Automated QA, security & regression gates' },
      { step: '03 / Ship', detail: 'Zero-downtime releases & telemetry' },
    ],
    outcomes: [
      'Faster release cycles with consistent quality gates',
      'Automated test suites, linting & environment provisioning',
      'Proactive incident triage and log summarization',
    ],
    ctaTo: '/services#engineering-automation',
    trace: [
      { agent: 'git.webhook', action: 'Detected PR #142 targeting main branch', status: 'ok' },
      { agent: 'qa.agent', action: 'Generated & ran 38 regression + API contract tests', status: 'ok' },
      { agent: 'sec.scanner', action: 'Static analysis & dependency audit passed (0 issues)', status: 'ok' },
      { agent: 'release.bot', action: 'Zero-downtime deploy verified • Telemetry nominal', status: 'verified' },
    ],
  },
  {
    id: 'business-services',
    label: 'Business Services',
    badge: 'Operational Scale',
    title: 'Intelligent Business Operations',
    summary:
      'Automate high-volume business services—from invoice and document intelligence to CRM enrichment, onboarding, and executive reporting.',
    pipeline: [
      { step: '01 / Capture', detail: 'Emails, PDFs, forms & ERP records' },
      { step: '02 / Process', detail: 'Extraction, validation & routing' },
      { step: '03 / Sync', detail: 'Real-time dashboards & system updates' },
    ],
    outcomes: [
      'Hours of manual data entry reduced to seconds',
      'Unified visibility across finance, ops & client delivery',
      'Reliable SLAs with exception-only human review',
    ],
    ctaTo: '/services#business-services',
    trace: [
      { agent: 'doc.extractor', action: 'Parsed 18 vendor PDFs & normalized line items', status: 'ok' },
      { agent: 'erp.validator', action: 'Cross-checked PO numbers against ERP ledger', status: 'ok' },
      { agent: 'exception.agent', action: 'Flagged 1 discrepancy for finance review', status: 'ok' },
      { agent: 'sync.publisher', action: 'Updated executive dashboard & accounting sync', status: 'verified' },
    ],
  },
];

export const AGENTIC_STACK = [
  {
    layer: '01 / REASONING',
    title: 'Multi-Agent Orchestration',
    description:
      'Planner, supervisor, and specialist agents collaborating with deterministic state machines and structured outputs.',
    tags: ['Task Planning', 'Tool Calling', 'Human-in-the-Loop'],
  },
  {
    layer: '02 / MEMORY',
    title: 'Enterprise RAG & Context',
    description:
      'Hybrid vector + keyword retrieval over private documents, databases, and live operational knowledge.',
    tags: ['Vector Search', 'Document Parsing', 'Scoped Context'],
  },
  {
    layer: '03 / CONNECTORS',
    title: 'MCP & System Integrations',
    description:
      'Secure, permissioned tool connectors bridging agents with CRMs, ERPs, GitHub, Slack, and internal APIs.',
    tags: ['MCP Servers', 'REST & GraphQL', 'Event Webhooks'],
  },
  {
    layer: '04 / GOVERNANCE',
    title: 'Evals, Guardrails & Telemetry',
    description:
      'Automated evaluation suites, policy guardrails, latency tracking, and immutable audit logs for production safety.',
    tags: ['Policy Checks', 'Audit Trails', 'Cost & Latency Ops'],
  },
];
