import engineeringAbstract from '../assets/images/engineering-abstract.jpg';
import automationAbstract from '../assets/images/automation-abstract.jpg';
import aboutBanner from '../assets/images/about-banner.jpg';

export const SERVICES = [
  {
    id: 'web-application-development',
    number: '01/',
    title: 'Web Application Development',
    shortDescription:
      'Responsive, interactive web applications designed around business workflows and practical functionality.',
    description:
      'Responsive, interactive web applications designed around business workflows, user requirements, and practical functionality.',
    capabilities: [
      'Business workflow interfaces',
      'Responsive application experiences',
      'Maintainable frontend architecture',
    ],
    icon: 'AppWindow',
    image: engineeringAbstract,
    imageAlt: 'Abstract modular architecture representing web application development',
  },
  {
    id: 'website-development',
    number: '02/',
    title: 'Website Development',
    shortDescription:
      'Professional websites designed to communicate your business clearly and perform smoothly across devices.',
    description:
      'Professional websites designed to communicate your business clearly and provide a smooth experience across devices.',
    capabilities: [
      'Responsive layouts',
      'User-focused interfaces',
      'Performance and accessibility considerations',
    ],
    icon: 'Globe',
    image: aboutBanner,
    imageAlt: 'Structured digital grid representing modern website development',
  },
  {
    id: 'custom-software-development',
    number: '03/',
    title: 'Custom Software Development',
    shortDescription:
      'Purpose-built software solutions tailored to specific business processes and operational requirements.',
    description:
      'Purpose-built software solutions tailored to specific business processes and operational requirements.',
    capabilities: [
      'Business-specific functionality',
      'Maintainable software structures',
      'Workflow-oriented solutions',
    ],
    icon: 'Code2',
    image: engineeringAbstract,
    imageAlt: 'Isometric geometric layers representing custom software engineering',
  },
  {
    id: 'ai-agents-agentic-development',
    number: '04/',
    title: 'AI Agents & Agentic Development',
    shortDescription:
      'AI-powered agents and agentic workflows designed to support appropriate tasks and tool integrations.',
    description:
      'AI-powered agents and agentic workflows designed to support appropriate tasks, tool integrations, and business processes.',
    capabilities: [
      'AI-assisted workflows',
      'Task-oriented agents',
      'Tool and service integration',
    ],
    icon: 'Bot',
    image: automationAbstract,
    imageAlt: 'Connected nodes representing AI agents and agentic workflows',
  },
  {
    id: 'ai-workflow-automation',
    number: '05/',
    title: 'AI & Workflow Automation',
    shortDescription:
      'Automation solutions that connect business processes and reduce repetitive manual work.',
    description:
      'Automation solutions that help connect business processes and reduce repetitive manual work.',
    capabilities: [
      'Workflow automation',
      'Process integration',
      'Repetitive-task assistance',
    ],
    icon: 'Workflow',
    image: automationAbstract,
    imageAlt: 'Interconnected geometric blocks representing workflow automation',
  },
  {
    id: 'cloud-api-development',
    number: '06/',
    title: 'Cloud & API Development',
    shortDescription:
      'Connected application experiences supported by reliable API integration and cloud-oriented development.',
    description:
      'Connected application experiences supported by API integration and cloud-oriented development.',
    capabilities: [
      'API integration',
      'Connected systems',
      'Maintainable application architecture',
    ],
    icon: 'CloudCog',
    image: aboutBanner,
    imageAlt: 'Architectural network pathways representing cloud and API development',
  },
  {
    id: 'custom-enterprise-solutions',
    number: '07/',
    title: 'Custom Enterprise Solutions',
    shortDescription:
      'Technology solutions tailored to organizational workflows, operational requirements, and integration needs.',
    description:
      'Technology solutions tailored to organizational workflows, operational requirements, and integration needs.',
    capabilities: [
      'Business process requirements',
      'System integration needs',
      'Organization-focused solutions',
    ],
    icon: 'Building2',
    image: engineeringAbstract,
    imageAlt: 'Structured enterprise layers representing custom enterprise solutions',
  },
];
