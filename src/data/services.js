import engineeringAbstract from '../assets/images/engineering-abstract.jpg';
import automationAbstract from '../assets/images/automation-abstract.jpg';
import aboutBanner from '../assets/images/about-banner.jpg';

export const SERVICES = [
  {
    id: 'ai-agents-agentic-development',
    number: '01/',
    title: 'AI Agents & Multi-Agent Systems',
    shortDescription:
      'Production-grade autonomous AI agents engineered with tool-calling, private RAG memory, and human-in-the-loop guardrails.',
    description:
      'We design and deploy goal-driven AI agents and multi-agent orchestrations that reason over live enterprise data, invoke APIs safely, and execute complex workflows end to end.',
    capabilities: [
      'Autonomous task & research agents',
      'Multi-agent orchestration & tool-calling',
      'Private RAG knowledge bases & guardrails',
    ],
    icon: 'Bot',
    image: automationAbstract,
    imageAlt: 'Connected nodes representing autonomous AI agents and multi-agent orchestration',
  },
  {
    id: 'agentic-transformation',
    number: '02/',
    title: 'Agentic Transformation & Strategy',
    shortDescription:
      'End-to-end operational transformation that turns manual, siloed workflows into supervised agent-native systems.',
    description:
      'We partner with leadership and operations teams to audit legacy processes, design target agentic architectures, and roll out governed AI systems with measurable operational ROI.',
    capabilities: [
      'Workflow audit & automation roadmap',
      'Human-in-the-loop governance & SLAs',
      'Evaluation benchmarks & telemetry',
    ],
    icon: 'Sparkles',
    image: aboutBanner,
    imageAlt: 'Architectural grid representing enterprise agentic transformation',
  },
  {
    id: 'engineering-automation',
    number: '03/',
    title: 'Engineering & DevOps Automation',
    shortDescription:
      'Automated CI/CD pipelines, AI-assisted QA & code verification, and infrastructure workflows built for engineering velocity.',
    description:
      'We eliminate engineering toil through automated build-test-deploy pipelines, intelligent PR and regression checks, and reliable cloud-native infrastructure orchestration.',
    capabilities: [
      'CI/CD & release pipeline automation',
      'Automated QA, testing & code checks',
      'Observability, alerting & incident triage',
    ],
    icon: 'GitBranch',
    image: engineeringAbstract,
    imageAlt: 'Modular engineering layers representing DevOps and engineering automation',
  },
  {
    id: 'business-services',
    number: '04/',
    title: 'Intelligent Business Services',
    shortDescription:
      'AI-powered operational services for document intelligence, CRM/ERP sync, client onboarding, and executive reporting.',
    description:
      'We build dependable business service automations that extract, validate, and route operational data across finance, support, and delivery—freeing teams for high-value decisions.',
    capabilities: [
      'Document & invoice intelligence',
      'CRM, ERP & support desk automation',
      'Automated reporting & ops dashboards',
    ],
    icon: 'Briefcase',
    image: automationAbstract,
    imageAlt: 'Connected workflow nodes representing intelligent business services',
  },
  {
    id: 'ai-workflow-automation',
    number: '05/',
    title: 'AI & Workflow Automation',
    shortDescription:
      'Event-driven automation connecting your apps, databases, and communication channels to eliminate repetitive manual work.',
    description:
      'Robust webhook, queue, and API-driven automations that synchronize data and trigger intelligent actions across your entire software stack.',
    capabilities: [
      'Cross-platform workflow orchestration',
      'Event-driven API & webhook pipelines',
      'Exception handling & audit logging',
    ],
    icon: 'Workflow',
    image: automationAbstract,
    imageAlt: 'Interconnected geometric blocks representing workflow automation',
  },
  {
    id: 'web-application-development',
    number: '06/',
    title: 'Web Applications & Agentic Interfaces',
    shortDescription:
      'High-performance React web applications, agent control planes, and interactive operational portals built around real workflows.',
    description:
      'Modern, responsive web applications and human-in-the-loop command centers designed for clarity, speed, and seamless interaction with underlying AI and business systems.',
    capabilities: [
      'Agent control planes & ops portals',
      'Responsive React & TypeScript interfaces',
      'Real-time status & approval workflows',
    ],
    icon: 'AppWindow',
    image: engineeringAbstract,
    imageAlt: 'Abstract modular architecture representing web application development',
  },
  {
    id: 'custom-enterprise-solutions',
    number: '07/',
    title: 'Custom Enterprise & Cloud Architecture',
    shortDescription:
      'Scalable custom software, APIs, and cloud-oriented architectures tailored to complex organizational requirements.',
    description:
      'Purpose-built enterprise software and secure API backbones engineered for long-term maintainability, system integration, and organizational scale.',
    capabilities: [
      'Custom enterprise software & APIs',
      'Legacy system modernization & integration',
      'Cloud-native security & scalability',
    ],
    icon: 'Building2',
    image: aboutBanner,
    imageAlt: 'Structured enterprise layers representing custom enterprise and cloud architecture',
  },
];
