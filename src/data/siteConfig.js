export const COMPANY = {
  name: 'Techwave Enterprises',
  tagline: 'Powering Your Industry.',
  description:
    'Techwave Enterprises builds modern web applications, custom software, and AI-powered solutions that help businesses innovate, automate, and grow.',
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
    title: 'Business-Driven Solutions',
    description: 'Every system is structured around practical operational goals and clear business outcomes.',
    icon: 'Target',
  },
  {
    title: 'Maintainable Architecture',
    description: 'Clean, modular codebases engineered for long-term clarity, stability, and evolution.',
    icon: 'Layers',
  },
  {
    title: 'Intelligent Automation',
    description: 'Thoughtful application of AI agents and workflow automation where it saves real effort.',
    icon: 'Cpu',
  },
  {
    title: 'Reliable User Experiences',
    description: 'Accessible, responsive interfaces built to feel fast and dependable across devices.',
    icon: 'ShieldCheck',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Business-Focused Development',
    description: 'Software decisions grounded in your workflows, users, and operational priorities.',
  },
  {
    title: 'Modern Engineering',
    description: 'Responsive web standards, maintainable component architecture, and clean API integration.',
  },
  {
    title: 'Practical AI & Automation',
    description: 'Agentic workflows and process automation applied where they deliver measurable utility.',
  },
];

export const CAPABILITY_STRIP = [
  'Web Development',
  'Custom Software',
  'AI Solutions',
  'Workflow Automation',
  'Cloud & API Development',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand Requirements',
    description:
      'Identify business needs, user expectations, and the problem the solution must address.',
    icon: 'Search',
  },
  {
    number: '02',
    title: 'Plan the Solution',
    description:
      'Define an appropriate structure, priorities, and implementation approach.',
    icon: 'Compass',
  },
  {
    number: '03',
    title: 'Design the Experience',
    description:
      'Create clear, usable interfaces that support the intended workflows.',
    icon: 'Layout',
  },
  {
    number: '04',
    title: 'Develop and Integrate',
    description:
      'Build the solution using suitable technologies and integrate the required components.',
    icon: 'Code2',
  },
  {
    number: '05',
    title: 'Test and Refine',
    description:
      'Review functionality, usability, responsiveness, and implementation quality, then make improvements where needed.',
    icon: 'CheckCircle2',
  },
];
