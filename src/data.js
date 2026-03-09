export const SERVICES = [
  {
    id: '01',
    icon: '⬡',
    title: 'Web Development',
    description:
      'Blazing-fast, scalable web apps engineered for performance. From SPA dashboards to full-stack platforms, we build on modern stacks that grow with your business.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'REST / GraphQL'],
    color: '#00FF87',
  },
  {
    id: '02',
    icon: '⬢',
    title: 'Mobile Applications',
    description:
      'Cross-platform mobile experiences that feel genuinely native on every device — delivering seamless UX from day one using Flutter and React Native.',
    tags: ['Flutter', 'React Native', 'iOS', 'Android', 'Dart'],
    color: '#38BDF8',
  },
  {
    id: '03',
    icon: '◈',
    title: 'UI / UX Design',
    description:
      'Interfaces designed with intention — where every pixel, transition, and interaction serves your users. We prototype fast and iterate until it's perfect.',
    tags: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
    color: '#A855F7',
  },
  {
    id: '04',
    icon: '◎',
    title: 'API & Backend',
    description:
      'Robust REST and GraphQL APIs, microservices, real-time systems and database architecture that power your product reliably at any scale.',
    tags: ['Express', 'FastAPI', 'MongoDB', 'Redis', 'WebSockets'],
    color: '#FF6B35',
  },
  {
    id: '05',
    icon: '◐',
    title: 'Cloud & DevOps',
    description:
      'Resilient infrastructure, CI/CD pipelines, and cloud architecture that keeps your product always-on, auto-scaling and secure.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform'],
    color: '#00FF87',
  },
  {
    id: '06',
    icon: '◉',
    title: 'E-Commerce Solutions',
    description:
      'Conversion-optimised storefronts and commerce platforms with payment integrations, inventory management and analytics baked in from the start.',
    tags: ['Shopify', 'Stripe', 'WooCommerce', 'Custom Build'],
    color: '#38BDF8',
  },
];

export const PROJECTS = [
  {
    num: '01',
    title: 'NexaPay',
    category: 'Fintech · Web App',
    description:
      'A real-time payment dashboard processing $2M+ in daily transactions with sub-100ms latency, advanced fraud detection and multi-currency support.',
    stack: ['React', 'Node.js', 'MongoDB', 'WebSockets'],
    year: '2024',
    accent: '#00FF87',
    metrics: ['$2M+ daily volume', '<100ms latency', '99.99% uptime'],
  },
  {
    num: '02',
    title: 'FlowHealth',
    category: 'HealthTech · Mobile',
    description:
      'Patient management mobile app adopted by 40+ clinics across 3 countries, reducing administrative load by 60% through smart scheduling and digital records.',
    stack: ['Flutter', 'Firebase', 'Node.js', 'PostgreSQL'],
    year: '2024',
    accent: '#FF6B35',
    metrics: ['40+ clinics', '60% less admin', '3 countries'],
  },
  {
    num: '03',
    title: 'Orbita SaaS',
    category: 'Logistics · B2B Platform',
    description:
      'End-to-end logistics SaaS with live GPS tracking, automated dispatch, intelligent route optimisation and a real-time analytics suite for fleet managers.',
    stack: ['Next.js', 'Express', 'MongoDB', 'Redis', 'Socket.io'],
    year: '2024',
    accent: '#A855F7',
    metrics: ['500+ fleets', '30% route savings', 'Live tracking'],
  },
  {
    num: '04',
    title: 'Verdant Market',
    category: 'E-Commerce · Web + Mobile',
    description:
      'Sustainable fashion marketplace featuring AR try-on, AI-powered style recommendations, social commerce tools and a carbon footprint tracker per purchase.',
    stack: ['React Native', 'Next.js', 'Stripe', 'AWS'],
    year: '2023',
    accent: '#38BDF8',
    metrics: ['12k+ users', 'AR try-on', 'AI recs'],
  },
  {
    num: '05',
    title: 'ScholarPath',
    category: 'EdTech · Web Platform',
    description:
      'University application management platform connecting 8,000+ students with scholarship opportunities using ML-powered matching and automated document processing.',
    stack: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    year: '2023',
    accent: '#00FF87',
    metrics: ['8k+ students', 'ML matching', '95% approval rate'],
  },
  {
    num: '06',
    title: 'PulseDesk',
    category: 'SaaS · CRM',
    description:
      'CRM and helpdesk platform built for SMEs with omnichannel inbox (email, WhatsApp, SMS), AI-drafted replies, and an automated escalation workflow engine.',
    stack: ['Vue.js', 'Node.js', 'Twilio', 'OpenAI', 'MongoDB'],
    year: '2023',
    accent: '#FF6B35',
    metrics: ['Omnichannel', 'AI replies', '2min avg response'],
  },
];

export const STATS = [
  { value: '120+', label: 'Projects Delivered', suffix: '+' },
  { value: '98%', label: 'Client Satisfaction', suffix: '%' },
  { value: '40+', label: 'Global Clients', suffix: '+' },
  { value: '6', label: 'Years in Business', suffix: '' },
];

export const TEAM = [
  { name: 'Collins Mwichabe', role: 'Founder & Lead Engineer', initials: 'CM', color: '#00FF87' },
  { name: 'Amara Osei', role: 'Head of Mobile', initials: 'AO', color: '#38BDF8' },
  { name: 'Priya Nambiar', role: 'Lead Designer', initials: 'PN', color: '#A855F7' },
  { name: 'David Kimani', role: 'Backend Architect', initials: 'DK', color: '#FF6B35' },
];

export const PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    description:
      'We immerse ourselves in your business context — goals, users, competitive landscape, and technical constraints — to define a crisp project vision everyone is aligned on.',
  },
  {
    step: '02',
    title: 'Strategy',
    description:
      'Architecture decisions, tech stack selection, timeline scoping, and a detailed roadmap. Every choice is deliberate, documented, and designed to reduce risk.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Agile two-week sprints with daily updates, continuous deployment, and a shared staging environment so you see real progress from day one.',
  },
  {
    step: '04',
    title: 'Launch',
    description:
      'Rigorous QA, performance audits, smooth deployment, and 60-day post-launch support. We're with you beyond go-live, not just until it.',
  },
];

export const TECH_STACK = [
  'React', 'Next.js', 'Flutter', 'React Native', 'Node.js',
  'Express', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Redis',
  'AWS', 'Docker', 'Figma', 'TypeScript', 'GraphQL',
];

export const TESTIMONIALS = [
  {
    quote: "LinkUp transformed our outdated system into a sleek, performant platform that our team actually loves using. Delivery was ahead of schedule.",
    name: 'Sarah Adeyemi',
    role: 'CTO, NexaPay',
    initial: 'S',
    color: '#00FF87',
  },
  {
    quote: "The FlowHealth app they built for us has genuinely changed how we operate. Our staff onboarded in a day and patient satisfaction is at an all-time high.",
    name: 'Dr. James Mutugi',
    role: 'Director, FlowHealth',
    initial: 'J',
    color: '#38BDF8',
  },
  {
    quote: "We came with a rough idea and they came back with a fully architected solution we hadn't even imagined. Exceptional technical and design talent.",
    name: 'Fatima Al-Rashid',
    role: 'CEO, Orbita Logistics',
    initial: 'F',
    color: '#A855F7',
  },
];

export const NAV_LINKS = ['Services', 'Work', 'About', 'Process', 'Contact'];
