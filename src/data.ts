// Content is sourced from Muhammad_Umar_Liaqat_Resume.pdf — edit here to update every page, the sitemap and the structured data.

export const profile = {
  name: 'Muhammad Umar Liaqat',
  brand: 'Umar Liaqat',
  firstLine: 'Muhammad Umar',
  lastLine: 'Liaqat',
  title: 'Full Stack Developer',
  founderTitle: 'Founder & Lead Engineer',
  tagline: 'Custom Software, AI Automation & Web3 Development',
  roles: ['Custom Web Applications', 'AI Automation', 'Web3 & Blockchain', 'CRM & Business Software', 'APIs & DevOps'],
  intro:
    'Umar Liaqat is a software development studio in Lahore building custom web applications, AI automation, Web3 platforms and business software for startups and enterprises worldwide.',
  location: 'Lahore, Pakistan',
  city: 'Lahore',
  region: 'Punjab',
  country: 'PK',
  email: 'mu24081999@gmail.com',
  phone: '+92 317 4660027',
  phoneE164: '+923174660027',
  whatsapp: 'https://wa.me/923174660027',
  linkedin: 'https://www.linkedin.com/in/muhammad-umar-liaqat-00b578181',
  linkedinLabel: 'muhammad-umar-liaqat',
  github: 'https://github.com/mu24081999',
  githubLabel: 'mu24081999',
  resume: '/Muhammad_Umar_Liaqat_Resume.pdf',
  photo: '/brand/umar-liaqat.jpg',
  photoWebp: '/brand/umar-liaqat.webp',
};

export const summary =
  'Results-driven Full Stack Developer with 5+ years of experience designing, building, and scaling web applications across the MERN stack, TypeScript, and AI-driven automation. Umar leads cross-functional engineering teams, architects microservices, and ships high-performance products for Web3, fintech, and enterprise clients.';

export const summaryExtra =
  'The studio is built on the same principles: clean architecture, DevOps automation and measurable business impact for every client.';

export const stats = [
  { value: 5, suffix: '+', label: 'Years building' },
  { value: 6, suffix: '', label: 'Core services' },
  { value: 40, suffix: '%', label: 'Faster APIs' },
];

export const education = {
  degree: 'BS Computer Science',
  school: 'University of Rawalakot',
  period: '2017 – 2021',
  note: 'CGPA 3.01',
};

export const languages = ['English — Full professional', 'Urdu — Full professional'];

export const interests = ['DevOps', 'Docker', 'Artificial Intelligence', 'Automation', 'Machine Learning'];

export type SkillGroup = { title: string; glyph: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    glyph: '</>',
    items: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'Redux / Zustand', 'Next.js (SSR · SSG)', 'Tailwind CSS', 'SCSS', 'Material UI', 'Bootstrap', 'Mobile-first design'],
  },
  {
    title: 'Backend',
    glyph: '{ }',
    items: ['Node.js', 'Express.js', 'Laravel', 'Flask / Flask-RESTful', 'REST & GraphQL', 'WebSockets', 'JWT / OAuth', 'Microservices', 'Celery / Redis tasks'],
  },
  {
    title: 'Databases',
    glyph: '[db]',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'],
  },
  {
    title: 'Web3 & AI Automation',
    glyph: '◇',
    items: ['Wallet integration', 'Web3.js / Ethers.js', 'Fireblocks', 'AI workflow automation', 'NLP chatbots', 'Twilio · WebRTC'],
  },
  {
    title: 'DevOps & Tools',
    glyph: '>_',
    items: ['Docker & Compose', 'AWS', 'DigitalOcean', 'Vercel · Netlify', 'CI/CD pipelines', 'Rate limiting & caching', 'Git', 'Jira · Confluence'],
  },
];

export const marquee = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS',
  'Web3.js', 'Ethers.js', 'Twilio', 'WebRTC', 'Socket.io', 'Laravel', 'Flask', 'GraphQL', 'Tailwind', 'CI/CD',
];

export type Job = {
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: Job[] = [
  {
    role: 'Full Stack Developer (Lead)',
    company: 'Astra Protocol',
    location: 'Lahore, Pakistan',
    period: 'Sep 2025 — Present',
    current: true,
    points: [
      'Lead full-stack development across multiple Web3 products — a KYC platform, on-chain data services, Fireblocks wallet integration and a custom Astra wallet.',
      'Technical lead across concurrent product lines, owning architecture decisions, code quality and delivery timelines for a cross-functional team.',
    ],
  },
  {
    role: 'Senior Full Stack Developer',
    company: 'InterTech Global',
    location: 'Lahore, Pakistan',
    period: 'Jun 2025 — Sep 2025',
    points: [
      'Architected AI-driven automation combining NLP, workflow automation and chatbot systems for enterprise clients.',
      'Built scalable apps with TypeScript, Node.js, React and Express on well-documented REST APIs.',
      'Designed automation pipelines and reporting dashboards that cut manual reporting effort; configured cloud deployments and CI/CD.',
    ],
  },
  {
    role: 'MERN Stack Developer',
    company: 'JustCall',
    period: 'Dec 2023 — May 2025',
    points: [
      'Built a full CRM — voice, SMS and email marketing — with MERN and AI automation, real-time chat, role-based auth and permissions.',
      'Delivered a Zameen.com-style real estate marketplace with secure role-based access control.',
      'Shipped multiple full-stack apps end to end, including a social media management platform.',
    ],
  },
  {
    role: 'Frontend Developer (React)',
    company: 'Appify Tech',
    location: 'Lahore, Pakistan',
    period: 'Aug 2022 — Nov 2023',
    points: [
      'Designed and built responsive medical application interfaces with React, Redux, Tailwind and Material UI.',
      'Partnered with doctors and stakeholders to turn clinical workflows into reusable UI components.',
      'Ran sprint planning and cross-team tracking with GitHub, Jira and Confluence.',
    ],
  },
  {
    role: 'Full Stack Developer (Laravel + React)',
    company: 'Tech Consultants',
    period: 'Jan 2022 — Aug 2022',
    points: [
      'Designed and integrated RESTful Laravel APIs with React front ends.',
      'Owned the project roadmap and agile ceremonies while coordinating a small team.',
      'Managed end-to-end delivery, from planning through deployment.',
    ],
  },
];

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  short: string;
  glyph: string;
  seoTitle: string;
  metaDescription: string;
  intro: string;
  deliverables: string[];
  stack: string[];
  outcomes: string[];
  projects: string[];
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: 'custom-web-application-development',
    title: 'Custom Web Application Development',
    short: 'Full-stack web apps, SaaS platforms and dashboards built on React, Next.js and Node.js.',
    glyph: '</>',
    seoTitle: 'Custom Web Application Development',
    metaDescription:
      'Custom web application development with React, Next.js, Node.js and TypeScript. SaaS platforms, dashboards and marketplaces built to scale, from Lahore for clients worldwide.',
    intro:
      'From first sketch to production, we build fast, maintainable web applications on the MERN stack and Next.js — SaaS products, admin dashboards, marketplaces and customer portals designed to scale with your users.',
    deliverables: [
      'Product architecture and technical planning',
      'Responsive, mobile-first React and Next.js front ends (SSR / SSG)',
      'Node.js and Express back ends with documented REST or GraphQL APIs',
      'Authentication, roles and permissions (JWT / OAuth)',
      'Real-time features with WebSockets and Socket.io',
      'Deployment, CI/CD and post-launch support',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Redux / Zustand'],
    outcomes: ['Marketplaces, CRMs and SaaS platforms shipped end to end', 'Applications scaled to hundreds of concurrent users'],
    projects: ['ai-powered-crm', 'real-estate-marketplace', 'social-media-management-platform', 'medical-app-interfaces', 'mahir', 'digital-marketing-kit'],
    faqs: [
      { q: 'Which technologies do you use for web applications?', a: 'Most projects use React or Next.js with TypeScript on the front end and Node.js with Express on the back end, backed by MongoDB, PostgreSQL or MySQL. Laravel and Flask are available when a project already depends on them.' },
      { q: 'Can you take over or extend an existing application?', a: 'Yes. Existing codebases are reviewed first, then improved incrementally — refactoring, performance work, new features and better test and deployment pipelines.' },
      { q: 'Do you work with clients outside Pakistan?', a: 'Yes. The studio is based in Lahore and works remotely with clients in other countries and time zones, using Jira, Confluence and GitHub to keep work visible.' },
    ],
  },
  {
    slug: 'ai-automation-and-chatbots',
    title: 'AI Automation & Chatbots',
    short: 'NLP chatbots, AI call handling and workflow automation that remove repetitive work.',
    glyph: '✦',
    seoTitle: 'AI Automation & Chatbot Development',
    metaDescription:
      'AI automation services: NLP chatbots, AI-driven call handling, workflow automation and reporting pipelines that cut manual effort. Built with Node.js, TypeScript, Twilio and WebRTC.',
    intro:
      'We design AI-driven automation that takes repetitive work off your team — customer-support chatbots, AI call handling, data pipelines and reporting dashboards, integrated with the tools you already use.',
    deliverables: [
      'Process review to find the highest-value automation opportunities',
      'NLP-based chatbots for support and lead qualification',
      'AI-driven voice and call handling with Twilio and WebRTC',
      'Workflow automation and background jobs (Celery / Redis)',
      'Automated reporting pipelines and dashboards',
      'Integration with CRMs, email, SMS and internal systems',
    ],
    stack: ['Node.js', 'TypeScript', 'NLP', 'Twilio', 'WebRTC', 'Redis', 'Celery', 'React'],
    outcomes: ['AI workflows that cut manual support intervention by 30%', 'Automation pipelines that reduced manual reporting effort'],
    projects: ['smart-call-center', 'enterprise-ai-automation', 'ai-powered-crm', 'digital-marketing-kit'],
    faqs: [
      { q: 'What kinds of tasks can be automated with AI?', a: 'Common wins are customer-support conversations, call routing and handling, lead qualification, data entry between systems and recurring reports. Each project starts by measuring where manual time actually goes.' },
      { q: 'Will automation replace my support team?', a: 'The goal is to remove repetitive work so people handle the conversations that need them. Previous AI support workflows cut manual intervention by around 30%.' },
      { q: 'Can AI automation connect to my existing CRM?', a: 'Yes. Automations are built around APIs, so they can read from and write to CRMs, helpdesks, email and SMS providers you already use.' },
    ],
  },
  {
    slug: 'web3-blockchain-development',
    title: 'Web3 & Blockchain Development',
    short: 'Wallet integration, KYC platforms, on-chain data services and custody with Fireblocks.',
    glyph: '◇',
    seoTitle: 'Web3 & Blockchain Development',
    metaDescription:
      'Web3 development services: crypto wallet integration, Fireblocks custody, KYC platforms and on-chain data services built with Web3.js, Ethers.js and TypeScript.',
    intro:
      'We build production Web3 products — wallet experiences, custody integrations, KYC platforms and on-chain data services — with the same engineering discipline as any enterprise system.',
    deliverables: [
      'Wallet integration with Web3.js and Ethers.js',
      'Custody-grade wallet infrastructure with Fireblocks',
      'Custom wallet products',
      'KYC and onboarding platforms',
      'On-chain data services and APIs',
      'Technical leadership across multiple Web3 product lines',
    ],
    stack: ['Web3.js', 'Ethers.js', 'Fireblocks', 'TypeScript', 'Node.js', 'React'],
    outcomes: ['Leads full-stack delivery of the Astra Protocol Web3 suite', 'Wallet, KYC and data products run as concurrent product lines'],
    projects: ['fuutura-kyc-app', 'astra-web3-suite'],
    faqs: [
      { q: 'Do you build crypto wallets?', a: 'Yes — both integrations with existing wallets via Web3.js and Ethers.js, and custom wallet products, including custody-grade setups with Fireblocks.' },
      { q: 'Can you build a KYC platform for a Web3 product?', a: 'Yes. KYC and onboarding platforms are part of current Web3 work at Astra Protocol, alongside wallet and on-chain data services.' },
      { q: 'Do you write smart contracts?', a: 'The focus is the application layer — wallets, custody, KYC, data services and the web apps around them. Smart-contract work can be scoped together with a specialist auditor when a project needs it.' },
    ],
  },
  {
    slug: 'crm-and-business-software',
    title: 'CRM & Business Software',
    short: 'CRMs, marketing platforms, POS and marketplaces with roles, permissions and real-time data.',
    glyph: '▦',
    seoTitle: 'CRM & Business Software Development',
    metaDescription:
      'Custom CRM and business software development: voice, SMS and email marketing CRMs, POS systems, marketplaces and social media tools with role-based access and real-time chat.',
    intro:
      'Off-the-shelf tools rarely fit the way your business actually works. We build CRMs, marketing platforms, POS systems and marketplaces around your process — with the roles, permissions and integrations you need.',
    deliverables: [
      'Custom CRM with voice, SMS and email marketing',
      'Role-based authentication and permissions management',
      'Real-time chat and notifications',
      'Marketplaces and booking platforms',
      'POS and social media management tools',
      'Analytics, lead management and reporting',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'Twilio', 'Redis'],
    outcomes: ['Multi-module projects spanning CRM, POS, real estate and social media', 'Marketing platforms handling hundreds of concurrent campaigns'],
    projects: ['ai-powered-crm', 'digital-marketing-kit', 'real-estate-marketplace', 'social-media-management-platform', 'mahir'],
    faqs: [
      { q: 'Why build a custom CRM instead of using an existing one?', a: 'A custom CRM fits your exact sales and support process, avoids per-seat costs at scale and can combine voice, SMS, email and AI automation in one place.' },
      { q: 'Can the CRM handle calls, SMS and email?', a: 'Yes. Previous CRM work combined voice, SMS and email marketing with real-time chat and AI automation.' },
      { q: 'How do you handle user roles and data access?', a: 'Every platform includes role-based access control, so each team member only sees and changes what their role allows.' },
    ],
  },
  {
    slug: 'api-and-backend-development',
    title: 'API & Backend Development',
    short: 'REST & GraphQL APIs, microservices and real-time systems that stay fast under load.',
    glyph: '{ }',
    seoTitle: 'API & Backend Development Services',
    metaDescription:
      'Backend and API development: REST and GraphQL APIs, microservices, WebSockets and real-time communication with Twilio and WebRTC. Caching and refactoring for up to 40% faster responses.',
    intro:
      'We design back ends that stay fast and reliable as you grow — clean REST and GraphQL APIs, microservice architectures and real-time systems for chat, voice and live data.',
    deliverables: [
      'REST and GraphQL API design and documentation',
      'Microservices architecture with gateway routing',
      'Real-time communication with WebSockets, Socket.io, Twilio and WebRTC',
      'Authentication and authorization (JWT / OAuth)',
      'Caching, rate limiting and performance tuning',
      'Background processing with Celery and Redis',
    ],
    stack: ['Node.js', 'Express', 'TypeScript', 'GraphQL', 'Laravel', 'Flask', 'Redis', 'PostgreSQL', 'MongoDB'],
    outcomes: ['API response times reduced by up to 40% through refactoring and caching', 'Real-time systems supporting hundreds of concurrent users'],
    projects: ['smart-call-center', 'fuutura-kyc-app', 'enterprise-ai-automation', 'ai-powered-crm'],
    faqs: [
      { q: 'Should my product use microservices?', a: 'Not always. Microservices pay off when parts of a system scale or change independently — like the auth, AI call-handling, analytics and gateway services in the Smart Call Center. Smaller products often start as a well-structured monolith.' },
      { q: 'Can you make an existing API faster?', a: 'Usually, yes. Profiling, query optimization, refactoring and caching have previously cut API response times by up to 40%.' },
      { q: 'Do you build real-time features?', a: 'Yes — live chat, notifications, voice and video using WebSockets, Socket.io, Twilio and WebRTC.' },
    ],
  },
  {
    slug: 'devops-and-cloud-deployment',
    title: 'DevOps & Cloud Deployment',
    short: 'Docker, CI/CD pipelines and cloud hosting on AWS, DigitalOcean and Vercel.',
    glyph: '>_',
    seoTitle: 'DevOps & Cloud Deployment Services',
    metaDescription:
      'DevOps and cloud deployment services: Docker and Docker Compose, CI/CD pipelines, and high-availability hosting on AWS, DigitalOcean, Vercel and Netlify.',
    intro:
      'Shipping should be boring. We containerize your applications, automate testing and deployment, and set up cloud hosting that keeps production available.',
    deliverables: [
      'Containerization with Docker and Docker Compose',
      'CI/CD pipelines for automated build, test and deploy',
      'Cloud setup on AWS, DigitalOcean, Vercel or Netlify',
      'High-availability production deployments',
      'API rate limiting and caching',
      'Environment, secrets and release management',
    ],
    stack: ['Docker', 'Docker Compose', 'AWS', 'DigitalOcean', 'Vercel', 'Netlify', 'CI/CD', 'Git'],
    outcomes: ['Cloud deployments and CI/CD for high-availability production apps', 'Rate limiting and caching built into production APIs'],
    projects: ['smart-call-center', 'enterprise-ai-automation', 'astra-web3-suite'],
    faqs: [
      { q: 'Which cloud providers do you work with?', a: 'AWS, DigitalOcean, Vercel and Netlify. The right choice depends on your traffic, budget and how much of the infrastructure you want to manage.' },
      { q: 'Can you set up CI/CD for an existing project?', a: 'Yes. Pipelines can be added to existing repositories so every change is built, tested and deployed automatically.' },
      { q: 'Do you containerize applications?', a: 'Yes. Applications are packaged with Docker and Docker Compose so they run the same way in development and production.' },
    ],
  },
];

export type ProjectFeature = { title: string; text: string };
export type ProjectImage = { src: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  role: string;
  period?: string;
  client?: string;
  platform: string;
  description: string;
  overview: string[];
  challenge: string;
  solution: string[];
  features: ProjectFeature[];
  results: string[];
  highlights: string[];
  tags: string[];
  services: string[];
  accent: string;
  /** Real screenshots (privacy-blurred). Without a gallery the page shows an illustrated visual. */
  gallery?: ProjectImage[];
  video?: { src: string; poster: string };
};

const kyc = (name: string) => `/projects/fuutura-kyc/${name}`;

export const projects: Project[] = [
  {
    slug: 'fuutura-kyc-app',
    title: 'Fuutura KYC',
    kind: 'Mobile app · Fintech · Web3',
    role: 'Full-stack & mobile development',
    platform: 'iOS & Android mobile app',
    client: 'Fuutura',
    description:
      'A mobile identity-verification app that takes users from sign-up to a verified, tokenized on-chain identity — with wallet connection, face recognition and document scanning.',
    overview: [
      'Fuutura KYC is a mobile app for effortless KYC and identity verification. Users create an account, verify their email, add personal details, connect a crypto wallet and complete face and document checks — all in one guided flow.',
      'Once verified, users pay a small gas fee from their own wallet to tokenize their identity on-chain, then share proof of verification with platforms through a secure link.',
    ],
    challenge:
      'KYC is usually where users drop off: long forms, confusing camera steps and unclear status. Fuutura also needed the verified identity to live on-chain and work with the wallets users already have — without ever handling their private keys.',
    solution: [
      'A single step-by-step onboarding flow with progress saved, so users can stop and resume at any point.',
      'Wallet connection to MetaMask, Trust Wallet, Coinbase and more, with transactions signed in the user\'s own wallet.',
      'Guided biometric capture (face scan with head-turn prompts) and document capture with retake, followed by an instant status update on the dashboard.',
      'Tokenization through a wallet transaction request (gas fee) and a shareable on-chain proof of verification.',
    ],
    features: [
      { title: 'Sign-up & email OTP', text: 'Email and password registration with 6-digit code verification and resend timer.' },
      { title: 'Personal details', text: 'Country of residence, gender, phone, address, city and postcode collected in clear steps.' },
      { title: 'Data consent', text: 'Explicit camera and data-processing consent before any image is captured.' },
      { title: 'Wallet connection', text: 'Create a Fuutura KYC wallet or connect MetaMask, Trust Wallet, Coinbase and more.' },
      { title: 'Face recognition', text: 'Circular biometric scanner with guided head-turn prompts and a verified state.' },
      { title: 'Document verification', text: 'Camera capture for ID cards, passports and driving licences, with retake and upload.' },
      { title: 'Source of income & proof of address', text: 'Dropdown income sources with camera or file upload, plus residency document scanning.' },
      { title: 'Standard & Enhanced tiers', text: 'Users choose the KYC level that matches the platform they want to access.' },
      { title: 'On-chain tokenization', text: 'Gas fee paid from the user\'s wallet to tokenize the verified identity; 6, 12 or 18-month plans.' },
      { title: 'Share & prove', text: 'Shareable link with wallet address, verification status, reference number and on-chain proof.' },
      { title: 'Notifications', text: 'All/unread feed for verification results, compliance flags and required actions.' },
      { title: 'Security suite', text: 'Two-factor authentication, active sessions, data privacy controls and biometric login.' },
    ],
    results: [
      'Complete journey from sign-up to tokenized identity inside one mobile app',
      'Verification status updates instantly on the dashboard after each check',
      'Users keep custody of their keys — every on-chain action is signed in their own wallet',
    ],
    highlights: ['Sign-up to tokenized identity in one guided flow', 'Face recognition and multi-document verification', 'MetaMask, Trust Wallet and Coinbase wallet connection'],
    tags: ['Mobile app', 'KYC', 'Face recognition', 'Document scan', 'MetaMask', 'Ethereum'],
    services: ['web3-blockchain-development', 'custom-web-application-development', 'api-and-backend-development'],
    accent: '#3b82f6',
    gallery: [
      { src: kyc('cover'), alt: 'Fuutura KYC face recognition, document scan and verified dashboard screens', caption: 'Face recognition, document scan and verified dashboard' },
      { src: kyc('onboarding'), alt: 'Sign-up, email OTP and personal details screens', caption: 'Sign-up, email verification and personal details' },
      { src: kyc('wallet'), alt: 'Data consent, wallet picker and wallet connected screens', caption: 'Data consent and wallet connection' },
      { src: kyc('verification'), alt: 'Face recognition, document scan and KYC verified screens', caption: 'Face and document verification' },
      { src: kyc('tokenize'), alt: 'Gas fee transaction, tokenizing and share proof screens', caption: 'Gas fee payment, tokenization and sharing proof' },
      { src: kyc('security'), alt: 'Notifications and security settings screens', caption: 'Notifications and security settings' },
    ],
    video: { src: kyc('demo.mp4'), poster: kyc('cover.jpg') },
  },
  {
    slug: 'smart-call-center',
    title: 'Smart Call Center',
    kind: 'AI · Microservices',
    role: 'Architecture & full-stack development',
    platform: 'Web platform + voice infrastructure',
    description: 'A scalable AI-driven call center built on a microservices architecture, supporting hundreds of concurrent users.',
    overview: [
      'Smart Call Center is an AI-driven call center system built with Node.js (Express), TypeScript, Twilio and WebRTC.',
      'The platform is split into dedicated microservices for authentication, AI-driven call handling, analytics and gateway routing, so each part can scale and evolve independently.',
    ],
    challenge:
      'Call centers need to handle many simultaneous calls reliably while automating routine conversations. A single monolithic service makes it hard to scale call handling without also scaling everything else.',
    solution: [
      'Split the system into independent microservices — authentication, AI call handling, analytics and an API gateway — each deployable and scalable on its own.',
      'Used Twilio and WebRTC for real-time voice, with AI-driven handling for common call flows.',
      'Routed all traffic through a gateway service for consistent authentication and routing.',
    ],
    features: [
      { title: 'AI call handling', text: 'Automated handling of routine call flows, with routing for the rest.' },
      { title: 'Real-time voice', text: 'Browser and phone calls over Twilio and WebRTC.' },
      { title: 'Auth service', text: 'Dedicated authentication service shared across the platform.' },
      { title: 'Analytics service', text: 'Call data collected and reported by its own service.' },
      { title: 'API gateway', text: 'Single entry point that routes requests to the right service.' },
      { title: 'Independent scaling', text: 'Each service scales and deploys without touching the others.' },
    ],
    results: ['Supports hundreds of concurrent users', 'Services can be scaled and released independently'],
    highlights: ['Dedicated auth, AI call-handling, analytics and gateway services', 'Real-time voice over Twilio and WebRTC', 'Supports hundreds of concurrent users'],
    tags: ['Node.js', 'Express', 'TypeScript', 'Twilio', 'WebRTC', 'Microservices'],
    services: ['ai-automation-and-chatbots', 'api-and-backend-development', 'devops-and-cloud-deployment'],
    accent: '#5eeaff',
  },
  {
    slug: 'astra-web3-suite',
    title: 'Astra Web3 Suite',
    kind: 'Web3 · Technical lead',
    role: 'Full Stack Developer (Lead) at Astra Protocol',
    period: 'Sep 2025 — Present',
    platform: 'Web3 product suite',
    description: 'A family of Web3 products: a KYC platform, on-chain data services, Fireblocks wallet integration and the custom Astra wallet.',
    overview: [
      'At Astra Protocol, Umar leads full-stack development across multiple Web3 products running in parallel.',
      'The suite covers a KYC platform, on-chain data services, Fireblocks wallet integration and a custom Astra wallet, with ownership of architecture decisions, code quality and delivery timelines for a cross-functional engineering team.',
    ],
    challenge:
      'Several Web3 products had to move forward at the same time — each with its own users and integrations — while sharing standards for security, code quality and delivery.',
    solution: [
      'Technical leadership across concurrent product lines: architecture decisions, code reviews and delivery planning.',
      'Custody-grade wallet infrastructure through Fireblocks, alongside a custom Astra wallet.',
      'A KYC platform and on-chain data services built as part of the same suite.',
    ],
    features: [
      { title: 'KYC platform', text: 'Identity verification and onboarding for Web3 users.' },
      { title: 'On-chain data services', text: 'Services that read and serve blockchain data to the products.' },
      { title: 'Fireblocks integration', text: 'Custody-grade wallet operations through Fireblocks.' },
      { title: 'Astra wallet', text: 'A custom wallet product for the Astra ecosystem.' },
    ],
    results: ['Multiple Web3 product lines delivered in parallel by one cross-functional team', 'Shared architecture and code-quality standards across the suite'],
    highlights: ['Architecture and delivery across concurrent product lines', 'Custody-grade wallet integration with Fireblocks', 'KYC platform and on-chain data services'],
    tags: ['Web3', 'Fireblocks', 'KYC', 'Wallets', 'On-chain data'],
    services: ['web3-blockchain-development', 'devops-and-cloud-deployment'],
    accent: '#818cf8',
  },
  {
    slug: 'ai-powered-crm',
    title: 'AI-Powered CRM',
    kind: 'CRM · Full stack',
    role: 'MERN Stack Developer at JustCall',
    period: 'Dec 2023 — May 2025',
    platform: 'Web application',
    description: 'A full-featured CRM for voice, SMS and email marketing, with AI automation, real-time chat and granular permissions.',
    overview: [
      'A full-featured CRM combining voice, SMS and email marketing, built on the MERN stack with AI automation.',
      'It includes real-time chat, role-based authentication and permissions management so teams can work from a single, secure workspace.',
    ],
    challenge:
      'Sales and support teams were juggling separate tools for calls, SMS, email and chat. They needed one workspace — with the right access for each team member — and less repetitive manual work.',
    solution: [
      'Brought voice, SMS and email marketing into a single MERN-stack CRM.',
      'Added real-time chat and notifications with Socket.io.',
      'Implemented role-based authentication and fine-grained permissions.',
      'Automated repetitive support work with AI-driven workflows.',
    ],
    features: [
      { title: 'Multi-channel marketing', text: 'Voice, SMS and email campaigns from one place.' },
      { title: 'Real-time chat', text: 'Live team and customer conversations with instant notifications.' },
      { title: 'Roles & permissions', text: 'Each team member sees and changes only what their role allows.' },
      { title: 'AI automation', text: 'AI-driven workflows that handle routine support cases.' },
    ],
    results: ['AI support workflows cut manual intervention by about 30%', 'One secure workspace instead of several disconnected tools'],
    highlights: ['Voice, SMS and email marketing in one CRM', 'Role-based authentication and permissions management', 'Real-time chat and AI automation'],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io', 'AI automation'],
    services: ['crm-and-business-software', 'ai-automation-and-chatbots', 'custom-web-application-development'],
    accent: '#38bdf8',
  },
  {
    slug: 'digital-marketing-kit',
    title: 'Digital Marketing Kit',
    kind: 'Marketing automation',
    role: 'Product design & full-stack development',
    platform: 'Web application',
    description: 'An AI-driven marketing platform for email, SMS and voice campaigns with analytics and lead management.',
    overview: [
      'Digital Marketing Kit is a scalable, AI-driven marketing platform for running email, SMS and voice campaigns from one place.',
      'Built on the MERN stack, it combines campaign analytics with lead management and handles hundreds of concurrent campaigns.',
    ],
    challenge:
      'Small marketing teams run campaigns across email, SMS and voice but track results and leads in different places, which makes it hard to see what is working.',
    solution: [
      'One platform to create and run email, SMS and voice campaigns.',
      'Built-in analytics per campaign and channel.',
      'Lead management connected directly to campaign results.',
    ],
    features: [
      { title: 'Campaigns', text: 'Email, SMS and voice campaigns created and scheduled in one place.' },
      { title: 'Analytics', text: 'Campaign performance tracked across channels.' },
      { title: 'Lead management', text: 'Leads captured and managed alongside the campaigns that produced them.' },
      { title: 'AI assistance', text: 'AI-driven features to support campaign work.' },
    ],
    results: ['Handles hundreds of concurrent campaigns', 'Campaigns, analytics and leads in a single tool'],
    highlights: ['Email, SMS and voice campaigns', 'Campaign analytics and lead management', 'Handles hundreds of concurrent campaigns'],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'AI'],
    services: ['crm-and-business-software', 'ai-automation-and-chatbots', 'custom-web-application-development'],
    accent: '#2dd4bf',
  },
  {
    slug: 'real-estate-marketplace',
    title: 'Real Estate Marketplace',
    kind: 'Marketplace · Full stack',
    role: 'MERN Stack Developer at JustCall',
    platform: 'Web application',
    description: 'A Zameen.com-style property marketplace connecting buyers, sellers and agents, with secure role-based access control.',
    overview: [
      'A real estate marketplace in the style of Zameen.com, connecting property buyers, sellers and agents.',
      'Secure role-based access control keeps listings, leads and account data available only to the right people.',
    ],
    challenge:
      'A property marketplace serves three very different users — buyers, sellers and agents — who each need their own tools, while listings and leads must stay protected.',
    solution: [
      'Separate experiences and permissions for buyers, sellers and agents.',
      'Secure role-based access control across listings, leads and accounts.',
      'Built end to end on the MERN stack with REST APIs.',
    ],
    features: [
      { title: 'Property listings', text: 'Sellers and agents publish and manage listings.' },
      { title: 'Search & discovery', text: 'Buyers browse and find properties.' },
      { title: 'Role-based access', text: 'Buyers, sellers and agents each get the right tools and data.' },
      { title: 'Lead handling', text: 'Enquiries routed to the right seller or agent.' },
    ],
    results: ['One marketplace serving buyers, sellers and agents securely', 'Delivered end to end on the MERN stack'],
    highlights: ['Separate experiences for buyers, sellers and agents', 'Secure role-based access control', 'Built end to end on the MERN stack'],
    tags: ['MERN', 'RBAC', 'REST APIs'],
    services: ['custom-web-application-development', 'crm-and-business-software'],
    accent: '#fbbf24',
  },
  {
    slug: 'social-media-management-platform',
    title: 'Social Media Management Platform',
    kind: 'SaaS · Full stack',
    role: 'MERN Stack Developer at JustCall',
    platform: 'Web application',
    description: 'A full-stack platform for managing social media activity from one dashboard, delivered end to end from concept to deployment.',
    overview: [
      'A social media management platform built end to end on the MERN stack — from the first concept through to production deployment.',
      'It gives teams a single dashboard for their social media work instead of switching between separate apps.',
    ],
    challenge:
      'Teams managing several social accounts lose time switching between platforms and have no single place to coordinate their work.',
    solution: [
      'A central web dashboard for social media management, built on React with a Node.js and Express back end.',
      'Secure user accounts and team access.',
      'Owned the full delivery, from concept and architecture to deployment.',
    ],
    features: [
      { title: 'Unified dashboard', text: 'Social media work managed from one place.' },
      { title: 'Team accounts', text: 'Secure sign-in and access for team members.' },
      { title: 'Full-stack delivery', text: 'React front end, Node.js/Express API and MongoDB.' },
    ],
    results: ['Delivered end to end, from concept through deployment'],
    highlights: ['One dashboard for social media management', 'Built end to end on the MERN stack'],
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'SaaS'],
    services: ['custom-web-application-development', 'crm-and-business-software'],
    accent: '#f472b6',
  },
  {
    slug: 'enterprise-ai-automation',
    title: 'Enterprise AI Automation & Reporting',
    kind: 'AI · Automation',
    role: 'Senior Full Stack Developer at InterTech Global',
    period: 'Jun 2025 — Sep 2025',
    platform: 'Web applications & pipelines',
    description: 'AI-driven automation for enterprise clients — NLP chatbots, workflow automation and reporting dashboards that cut manual reporting effort.',
    overview: [
      'For enterprise clients at InterTech Global, Umar architected AI-driven automation combining natural language processing (NLP), workflow automation and chatbot systems.',
      'The work included automation pipelines that streamlined data workflows and reporting dashboards, deployed with CI/CD for high-availability production use.',
    ],
    challenge:
      'Enterprise teams were spending significant time on repetitive data handling and manual reports, and needed automation that fit into their existing systems reliably.',
    solution: [
      'NLP-based chatbots and AI-driven workflow automation for enterprise clients.',
      'Automation pipelines that streamlined data workflows and fed reporting dashboards.',
      'Scalable apps with TypeScript, Node.js, React and Express on well-documented REST APIs.',
      'Cloud deployments and CI/CD pipelines for high-availability production apps.',
    ],
    features: [
      { title: 'NLP chatbots', text: 'Conversational assistants for enterprise use cases.' },
      { title: 'Workflow automation', text: 'Repetitive processes automated end to end.' },
      { title: 'Reporting dashboards', text: 'Automated data pipelines feeding live dashboards.' },
      { title: 'CI/CD & cloud', text: 'High-availability deployments with automated pipelines.' },
    ],
    results: ['Reduced manual reporting effort through automated pipelines', 'High-availability production deployments with CI/CD'],
    highlights: ['NLP chatbots and workflow automation', 'Automated reporting dashboards', 'Cloud deployments with CI/CD'],
    tags: ['TypeScript', 'Node.js', 'React', 'Express', 'NLP', 'CI/CD'],
    services: ['ai-automation-and-chatbots', 'api-and-backend-development', 'devops-and-cloud-deployment'],
    accent: '#a78bfa',
  },
  {
    slug: 'medical-app-interfaces',
    title: 'Medical Application Interfaces',
    kind: 'Healthcare · Front end',
    role: 'Frontend Developer (React) at Appify Tech',
    period: 'Aug 2022 — Nov 2023',
    platform: 'Responsive web application',
    description: 'Responsive interfaces for medical applications, designed with doctors to turn clinical workflows into fast, reusable UI components.',
    overview: [
      'At Appify Tech, Umar designed and built responsive interfaces for medical applications using React, Redux, Tailwind and Material UI.',
      'Working directly with doctors and stakeholders, he translated clinical workflows into a library of scalable, reusable UI components.',
    ],
    challenge:
      'Clinical software has to be quick and unambiguous for busy medical staff, and the same patterns repeat across many screens — so inconsistent, one-off UI slows everyone down.',
    solution: [
      'Worked side by side with doctors to map real clinical workflows before designing screens.',
      'Built a library of reusable, responsive React components with Redux for state.',
      'Used Tailwind and Material UI for a consistent, accessible interface.',
      'Ran sprints and cross-team tracking with GitHub, Jira and Confluence.',
    ],
    features: [
      { title: 'Clinical workflows', text: 'Screens modelled on how doctors actually work.' },
      { title: 'Reusable components', text: 'A shared component library for consistent, faster development.' },
      { title: 'Responsive UI', text: 'Works on desktop, tablet and mobile.' },
      { title: 'Agile delivery', text: 'Sprint planning and tracking with Jira and Confluence.' },
    ],
    results: ['Clinical workflows turned into a reusable component library', 'Consistent, responsive interfaces across the application'],
    highlights: ['Designed with doctors around real clinical workflows', 'Reusable React component library', 'Responsive across devices'],
    tags: ['React', 'Redux', 'Tailwind CSS', 'Material UI', 'Jira'],
    services: ['custom-web-application-development'],
    accent: '#34d399',
  },
  {
    slug: 'mahir',
    title: 'Mahir',
    kind: 'Booking marketplace',
    role: 'Product design & full-stack development',
    period: 'Apr 2024 — Oct 2024',
    platform: 'Web platform',
    description: 'A freelancer-booking platform that connects people with home-service professionals — mechanics, plumbers, electricians and more.',
    overview: [
      'Mahir is a freelancer-booking platform that connects users with home-service professionals such as mechanics, plumbers and electricians.',
      'It was built end to end, from concept through deployment, between April and October 2024.',
    ],
    challenge:
      'Finding a reliable mechanic, plumber or electrician usually means asking around. Customers need a simple way to find and book local professionals, and professionals need a steady source of work.',
    solution: [
      'A marketplace where customers discover home-service professionals by trade.',
      'Booking flow connecting customers directly with professionals.',
      'Built end to end, from product concept to deployment.',
    ],
    features: [
      { title: 'Browse by trade', text: 'Mechanics, plumbers, electricians and more.' },
      { title: 'Booking', text: 'Customers book professionals directly.' },
      { title: 'Professional profiles', text: 'Freelancers present their services.' },
    ],
    results: ['Concept to deployment in about six months'],
    highlights: ['Discover and book local home-service professionals', 'Built end to end, from concept to deployment'],
    tags: ['Marketplace', 'Booking', 'Full stack'],
    services: ['custom-web-application-development', 'crm-and-business-software'],
    accent: '#60a5fa',
  },
];

export const achievements = [
  { value: 40, suffix: '%', label: 'Faster API responses', detail: 'through refactoring and caching strategies' },
  { value: 30, suffix: '%', label: 'Less manual support', detail: 'with AI-driven customer-support workflows' },
  { value: 100, suffix: 's', label: 'Concurrent users', detail: 'real-time with WebRTC, Twilio and Socket.io' },
  { value: 4, suffix: '+', label: 'Product domains', detail: 'CRM, POS, real estate and social media platforms' },
];

export const processSteps = [
  { title: 'Discover', text: 'We map your goals, users and constraints, then agree on scope, milestones and success metrics.' },
  { title: 'Architect', text: 'We design the system — data model, APIs, services and infrastructure — before writing production code.' },
  { title: 'Build in sprints', text: 'Work ships in short agile sprints with demos, so you see progress and can steer every week.' },
  { title: 'Launch & support', text: 'We deploy with CI/CD, monitor production and keep improving after go-live.' },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
