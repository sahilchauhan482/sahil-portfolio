// =====================================================================
//  SAHIL — YAHAN APNA SAARA CONTENT EDIT KARO
//  Sirf is file ki values badlo. Baaki code haath lagane ki zarurat nahi.
//  Har project/experience add/remove karna ho toh list me item jodo/hatao.
// =====================================================================

export const site = {
  // Deploy hone ke baad apna final URL yahan daalna (SEO ke liye zaroori)
  url: 'https://sahiltech.in',
  name: 'Sahil Chauhan',
  brand: 'SahilTech',
  role: 'Full-Stack Developer',
  // Hero me bade text ke neeche dikhne wali line
  tagline: 'I build robust, scalable web applications end-to-end.',
  location: 'Mohali & Zirakpur, Punjab, India',
  email: 'sahilchauhan482@gmail.com',
  phone: '+91 8708634845',
  // Photo: apni photo ko  public/profile.jpg  naam se daal do — bas!
  // File milte hi apne aap dikhne lagegi. Na mile toh placeholder chalega.
  photo: '/profile.jpg',
  resumeUrl: '/resume.pdf', // apna resume /public/resume.pdf me daalo
};

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sahil-chauhan-2107a9169/', handle: '@sahil-chauhan' },
  { label: 'GitHub', href: 'https://github.com/sahilchauhan482', handle: '@sahilchauhan482' },
  { label: 'Email', href: 'mailto:sahilchauhan482@gmail.com', handle: 'sahilchauhan482@gmail.com' },
  { label: 'Instagram', href: 'https://www.instagram.com/sahil_chauhan_1995/', handle: '@sahil_chauhan_1995' },
  { label: 'WhatsApp', href: 'https://wa.me/918708634845', handle: '+918708634845' },
];

// Hero ke neeche chalne wale stats (badal sakte ho)
export const stats = [
  { value: '2+', label: 'Years building software' },
  { value: '5+', label: 'Years leading operations' },
  { value: '10+', label: 'Projects shipped' },
];

export const about = {
  heading: 'From logistics floors to production code.',
  // Ye summary resume se banayi hai — freely edit karo
  body: [
    'I am Sahil Chauhan (SahilTech), a Freelance & Full-Stack Software Developer based in Mohali & Zirakpur (Chandigarh Tricity, Punjab, India). Currently engineering enterprise software at Business WebSoft Pvt Ltd, I also take on freelance website development, AI automation, and technical SEO projects across Mohali, Zirakpur, Chandigarh, and Punjab using Angular, .NET Core, React, Next.js, and Astro.',
    'My path is a little different: before writing code full-time, I spent nearly 6 years as a Last-Mile Operations Team Lead at Delhivery, managing complex workflows and large cross-functional teams. That operational discipline now shapes how I ship software — reliable, well-structured, and built to scale.',
    'I trained in .NET at CS Soft Solutions and Softwiz Infotech before moving into full-stack engineering. Beyond core web and enterprise APIs, I build AI model orchestration pipelines, custom chatbots, and high-speed websites engineered for Core Web Vitals and Google Search / AI Overview visibility.',
  ],
};

// =====================================================================
//  SKILLS — apne stack ke hisaab se add/remove karo
// =====================================================================
export const skills = [
  {
    group: 'Frontend',
    items: ['Angular', 'React', 'Next.js', 'Astro', 'TypeScript', 'JavaScript', 'RxJS', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    group: 'Backend, AI & Mobile',
    items: ['.NET Core / C#', 'CQRS', 'Node.js', 'AI & LLM Integration', 'REST APIs', 'Entity Framework', 'SQL Server', 'MongoDB', 'Flutter'],
  },
  {
    group: 'SEO, Architecture & Freelance',
    items: ['Full-Stack Development', 'Technical SEO & AEO', 'Core Web Vitals', 'Clean Architecture', 'Git & CI/CD', 'Team Leadership'],
  },
];

// =====================================================================
//  EXPERIENCE — resume se, edit freely
// =====================================================================
export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'Business WebSoft Pvt Ltd',
    period: 'Nov 2024 — Present',
    location: 'Mohali, India',
    points: [
      'Building robust full-stack web solutions with Angular and .NET.',
      'Applying CQRS architecture to keep read/write concerns clean and scalable.',
      'Collaborating cross-functionally to deliver production features end-to-end.',
    ],
  },
  {
    role: '.NET Trainee',
    company: 'Softwiz Infotech',
    period: 'Mar 2024 — Nov 2024',
    location: 'Mohali, India',
    points: [
      'Built custom software solutions and strengthened .NET fundamentals.',
      'Worked across the stack on client-facing modules.',
    ],
  },
  {
    role: '.NET Trainee',
    company: 'CS Soft Solutions (India) Pvt Ltd',
    period: 'Aug 2023 — Jan 2024',
    location: 'Chandigarh, India',
    points: [
      'Started my software journey — .NET, C#, and web development foundations.',
    ],
  },
  {
    role: 'Last-Mile Operations Team Lead',
    company: 'Delhivery Limited',
    period: 'Aug 2017 — May 2023',
    location: 'India',
    points: [
      'Led last-mile logistics operations for nearly 6 years.',
      'Managed complex workflows, delivery teams, and cross-functional coordination.',
      'Built the operational discipline I now bring to shipping reliable software.',
    ],
  },
];

// =====================================================================
//  PROJECTS — Automatically updated with real projects from D: drive
// =====================================================================
export interface ProjectItem {
  slug: string;
  title: string;
  summary: string;
  description: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  image: string;
  live: string;
  github: string;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    slug: 'operhq',
    title: 'OperHQ',
    summary: 'Multi-location restaurant operations command center for sales, labor, scheduling, and compliance.',
    description:
      'Engineered key modules for OperHQ, a multi-store restaurant operations SaaS platform uniting real-time sales analytics, labor cost tracking, shift scheduling, hiring workflows, and compliance monitoring across locations.',
    architecture:
      'Modular full-stack web platform combining high-speed Next.js public & dashboard interfaces with scalable multi-tenant enterprise APIs and role-based location permissions.',
    highlights: [
      'Unified multi-location operational dashboards covering labor, sales, and workforce scheduling',
      'Designed workflows for independent restaurants, multi-unit restaurant groups, and franchise operators',
      'Structured hiring, onboarding, and labor compliance tracking in one connected system',
    ],
    tech: ['Next.js', 'React', 'TypeScript', '.NET Core', 'SQL Server', 'REST APIs'],
    image: '/operhq.webp',
    live: 'https://operhq.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'daksh-properties',
    title: 'Daksh Properties',
    summary: 'High-speed real estate showcase portal built with Astro, GSAP, Lenis, and Sanity CMS.',
    description:
      'A premium real estate portal featuring high-performance property showcases, smooth scrolling layouts, and structured headless content management.',
    architecture:
      'Static-first Astro storefront paired with Sanity CMS structured schemas, GSAP timeline choreography, and Lenis smooth scroll.',
    highlights: [
      'Zero-bloat static page delivery tailored for strong Core Web Vitals and local real-estate SEO',
      'Custom Sanity CMS document schemas for instant property catalog updates',
      'Hardware-accelerated scroll transitions and responsive property galleries',
    ],
    tech: ['Astro', 'Tailwind CSS v4', 'GSAP', 'Lenis', 'Sanity CMS'],
    image: '/daksh.webp',
    live: 'https://dakshproperties.co.in/',
    github: '',
    featured: true,
  },
  {
    slug: 'skuvelocity',
    title: 'SKUVelocity',
    summary: 'Enterprise purchase order, inventory pipeline, and logistics workflow platform built with Angular and .NET Core CQRS.',
    description:
      'Contributed as a core full-stack developer to this enterprise purchase order management and tracking platform, optimizing high-throughput data imports, worker queues, and logistics workflows.',
    architecture:
      'Enterprise Angular frontend backed by .NET Core Clean Architecture using CQRS (Command Query Responsibility Segregation) and SQL Server.',
    highlights: [
      'Separated high-throughput write commands from optimized read projections via CQRS',
      'Built resilient background worker queues for bulk purchase order ingestion',
      'Delivered responsive Angular enterprise tables, filtering, and supplier status workflows',
    ],
    tech: ['Angular', 'TypeScript', 'Tailwind CSS', '.NET Core', 'CQRS', 'SQL Server'],
    image: '/skuvelocity.webp',
    live: 'https://skuvelocity.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'estyro-platform',
    title: 'Estyro Platform',
    summary: 'Cross-platform business operations engine with C# .NET Clean Architecture, React admin portal, and Flutter mobile app.',
    description:
      'An enterprise business operations engine with a clean architecture C# backend, a React admin console dashboard, and a Flutter cross-platform mobile client.',
    architecture:
      'Multi-client platform sharing a unified .NET Web API with JWT authentication, powering both a React web dashboard and a Flutter mobile application.',
    highlights: [
      'Implemented layered Clean Architecture in .NET with strict DTO validation and JWT security',
      'Built role-based React admin console for real-time operations control',
      'Connected Flutter mobile client workflows seamlessly to shared SQL Server APIs',
    ],
    tech: ['.NET', 'React', 'Flutter', 'SQL Server', 'JWT Authentication'],
    image: '/estyro.webp',
    live: 'https://estyro.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'reelyx-web-portal',
    title: 'Reelyx Web Portal',
    summary: 'AI content automation workspace and publishing pipeline orchestrator built with React, TypeScript, and Node.js.',
    description:
      'An AI content automation workspace and operations dashboard, featuring pipeline builders, AI model orchestration, automated schedulers, and post publishing workflows.',
    architecture:
      'Event-driven Node.js orchestration service integrated with a TypeScript/React visual pipeline dashboard.',
    highlights: [
      'Visual workflow builder for multi-step AI content generation and automated scheduling',
      'Integrated multi-model orchestration with reliable status tracking and retries',
      'Responsive dashboard UI built with TypeScript and Tailwind CSS',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'AI Orchestration', 'Node.js'],
    image: '/reelyx.webp',
    live: 'https://reelyx.vercel.app/',
    github: '',
    featured: false,
  },
  {
    slug: 'lakhdata-computer-care',
    title: 'Lakhdata Computer Care (LCC)',
    summary: 'IT services and hardware repair portal with Astro static performance, Sanity CMS, and interactive booking.',
    description:
      'A modern IT services and hardware repair portal featuring static page delivery, rich interactive animations, and a structured service booking system.',
    architecture:
      'Astro hybrid architecture combining static service landing pages, React interactive booking widgets, and Sanity CMS.',
    highlights: [
      'Engineered sub-second initial page loads using Astro static generation and optimized WebP media',
      'Built intuitive hardware repair & IT service booking flows',
      'Structured local business metadata and accessible responsive layouts',
    ],
    tech: ['Astro', 'React', 'GSAP', 'Lenis', 'Sanity CMS', 'TypeScript'],
    image: '/lakhdata.webp',
    live: 'https://lakhdatacomputercare.com/',
    github: '',
    featured: false,
  },
  {
    slug: 'voucher-entry-system',
    title: 'Voucher Entry System',
    summary: 'Clean architecture .NET/C# accounting helper system with repository pattern and unit-tested APIs.',
    description:
      'An accounting helper system with a clean architecture C# backend and a React/TypeScript admin console dashboard.',
    architecture:
      'ASP.NET Core Web API following the Repository Pattern with SQL Server persistence and automated unit test coverage.',
    highlights: [
      'Structured accounting voucher validation rules and ledger entry workflows',
      'Enforced clean separation of concerns with Repository Pattern and service abstractions',
      'Covered core financial calculation logic with repeatable unit tests',
    ],
    tech: ['.NET / C#', 'Web APIs', 'Repository Pattern', 'SQL Server', 'Unit Testing'],
    image: '/voucher.webp',
    live: 'http://74.208.229.140:8086/login',
    github: '',
    featured: false,
  },
  {
    slug: 'survey-management-system',
    title: 'Survey Management System',
    summary: 'Dynamic survey builder and field verification portal with React, Redux Toolkit, webcam capture, and Express/MongoDB.',
    description:
      'A dynamic survey builder and responder portal. Supports complex forms, Redux State, webcam verification, and custom Express MongoDB APIs.',
    architecture:
      'MERN-stack application pairing a Redux Toolkit + Material UI frontend with custom Express/MongoDB validation endpoints.',
    highlights: [
      'Built dynamic multi-step survey forms with conditional branching and Redux state management',
      'Integrated live browser webcam verification for responder authenticity',
      'Designed scalable MongoDB schemas and REST endpoints for survey analytics',
    ],
    tech: ['React', 'Redux Toolkit', 'Material UI (MUI)', 'Node.js', 'Express', 'MongoDB'],
    image: '/survey.webp',
    live: 'https://www.nagarsurvey.com/',
    github: '',
    featured: false,
  },
  {
    slug: 'interactive-3d-portfolio',
    title: 'SahilTech 3D Developer Portfolio',
    summary: 'Interactive Astro + React Three Fiber portfolio with multi-theme engine, WebP optimization, and structured SEO.',
    description:
      'A premium 3D interactive portfolio featuring high-speed static page delivery, custom particle systems, collision detection, and performance tuning.',
    architecture:
      'Astro 7 static site hosting interactive React Three Fiber WebGL scenes, dynamic theme switching, and JSON-LD Schema graph.',
    highlights: [
      'Built procedural 3D solar system and themeable surface/palette engine',
      'Optimized image payloads via WebP conversion and static SSR markup',
      'Structured open-source codebase hosted on GitHub and deployed on Vercel',
    ],
    tech: ['Astro', 'React', 'React Three Fiber', 'Framer Motion', 'Tailwind'],
    image: '/portfolio.webp',
    live: 'https://sahiltech.in/',
    github: 'https://github.com/sahilchauhan482/sahil-portfolio',
    featured: false,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'Who is Sahil Chauhan (SahilTech)?',
    answer:
      'Sahil Chauhan — known online as SahilTech (sahiltech.in) — is a Freelance & Full-Stack Software & Web Developer based in Mohali and Zirakpur (Chandigarh Tricity), Punjab, India. He builds enterprise software at Business WebSoft Pvt Ltd using Angular, .NET Core (C#), and CQRS architecture, and delivers freelance web apps, AI workflows, and technical SEO.',
  },
  {
    question: 'What freelance services does Sahil Chauhan offer in Mohali, Zirakpur, Chandigarh & Punjab?',
    answer:
      'SahilTech provides freelance full-stack website and web app development (.NET Core, Angular, React, Next.js, Astro), AI workflow & chatbot integration, Technical SEO & Core Web Vitals optimization (AEO/GEO), and custom business SaaS portals for clients in Mohali, Zirakpur, Chandigarh, Panchkula, Kharar, across Punjab, India, and worldwide.',
  },
  {
    question: 'Does SahilTech build AI automation and SEO-ready websites?',
    answer:
      'Yes. Sahil engineers AI orchestration dashboards, LLM API integrations, and automated publishing pipelines (like Reelyx Web Portal), alongside sub-second Astro/Next.js websites structured with Schema.org JSON-LD, WebP assets, and Google Search / AI Overview optimization.',
  },
  {
    question: 'Can I hire Sahil Chauhan as a freelance website or software developer?',
    answer:
      'Yes. SahilTech is available for freelance websites, MVP SaaS builds, .NET & Angular/React enterprise modules, AI integration, and Technical SEO audits. Reach out directly at sahilchauhan482@gmail.com, +91 8708634845, or via /services.',
  },
];

export interface ServiceItem {
  slug: string;
  title: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  description: string;
  deliverables: string[];
  useCases: string[];
  stack: string[];
  relatedProjectSlugs: string[];
  faqs: FaqItem[];
}

export const services: ServiceItem[] = [
  {
    slug: 'freelance-web-developer-mohali',
    title: 'Freelance Website & Full-Stack Development',
    subtitle: 'Freelance Web Developer · Mohali, Zirakpur, Chandigarh & Punjab',
    seoTitle: 'Freelance Website & Full-Stack Developer in Mohali, Zirakpur & Chandigarh | SahilTech',
    seoDescription:
      'Hire Sahil Chauhan (SahilTech), a freelance website & full-stack software developer serving Mohali, Zirakpur, Chandigarh, Panchkula, and Punjab — building fast business websites, SaaS portals, and custom web apps.',
    tagline: 'Custom business websites, SaaS MVPs, and web applications engineered directly by a local Tricity (Mohali, Zirakpur & Chandigarh) full-stack developer — no agency middlemen.',
    description:
      'Whether you run a business in Mohali, Zirakpur, Chandigarh, Panchkula, or anywhere across Punjab — or need a scalable SaaS web application for global users — I handle architecture, database design, APIs, responsive UI, deployment, and post-launch optimization end-to-end.',
    deliverables: [
      'Custom business websites, landing pages, and CMS portals (Sanity / Astro / Next.js)',
      'Multi-tenant SaaS dashboards, booking systems, and admin panels',
      'Clean responsive UI tailored for mobile, tablet, and desktop speed',
      'End-to-end deployment on Vercel / cloud hosting with analytics and SSL',
    ],
    useCases: [
      'Local Mohali, Zirakpur, Chandigarh & Punjab businesses needing fast, SEO-ready websites',
      'Founders launching SaaS MVPs without bloated agency retainers',
      'Companies upgrading slow WordPress templates to modern React/Astro stacks',
    ],
    stack: ['Astro', 'React', 'Next.js', 'Angular', '.NET Core', 'Node.js', 'Tailwind CSS'],
    relatedProjectSlugs: ['daksh-properties', 'lakhdata-computer-care', 'operhq'],
    faqs: [
      {
        question: 'Why hire a freelance full-stack developer instead of a traditional agency?',
        answer:
          'Working directly with Sahil Chauhan (SahilTech) gives you direct engineer-to-founder communication, clean production code instead of generic templates, faster iterations, and transparent pricing.',
      },
      {
        question: 'Do you take freelance web development projects in Mohali, Zirakpur, Chandigarh, and Punjab?',
        answer:
          'Yes — based right in the Zirakpur / Mohali Tricity belt (Punjab), I work directly with businesses across Mohali, Zirakpur, Chandigarh, Panchkula, Kharar, Ludhiana, Jalandhar, and all of Punjab, as well as remote clients worldwide.',
      },
    ],
  },
  {
    slug: 'ai-development-automation',
    title: 'AI Development, Agents & Workflow Automation',
    subtitle: 'LLM APIs, AI Orchestration & Smart Chatbots',
    seoTitle: 'Freelance AI Developer & Automation Engineer | Sahil Chauhan (SahilTech)',
    seoDescription:
      'Custom AI integration, LLM orchestration dashboards, automated content pipelines, and portfolio/business AI chatbots built by Full-Stack Developer Sahil Chauhan (SahilTech).',
    tagline: 'Turn manual operations into reliable AI-powered workflows, smart assistants, and multi-model automation pipelines.',
    description:
      'I integrate production LLM APIs and automation engines directly into your existing web applications — from conversational customer/portfolio assistants to scheduled AI content pipelines and intelligent data workflows.',
    deliverables: [
      'Custom AI chatbots & interactive assistant widgets embedded cleanly into web apps',
      'Multi-model AI orchestration dashboards, prompt pipelines, and automated schedulers',
      'REST/Webhook integrations connecting LLMs with your CRM, database, or publishing flow',
      'Structured output validation, rate-limit handling, and reliable error recovery',
    ],
    useCases: [
      'Businesses automating content workflows, lead qualification, or support triage',
      'SaaS products adding AI copilots, structured extraction, or natural-language search',
      'Operations teams eliminating repetitive manual reporting and scheduling',
    ],
    stack: ['TypeScript', 'React', 'Node.js', '.NET Core', 'AI Orchestration', 'REST APIs'],
    relatedProjectSlugs: ['reelyx-web-portal', 'interactive-3d-portfolio'],
    faqs: [
      {
        question: 'Can you integrate AI features into an existing website or .NET / React app?',
        answer:
          'Yes. I build modular AI endpoints and frontend interfaces that plug into your existing backend, database, and authentication without rewriting your platform.',
      },
      {
        question: 'What AI systems have you already shipped?',
        answer:
          'Projects like Reelyx Web Portal (AI content orchestration and automated publishing workflows) and custom interactive AI chat experiences.',
      },
    ],
  },
  {
    slug: 'technical-seo-aeo-optimization',
    title: 'Technical SEO, Speed & AI Search Optimization (AEO/GEO)',
    subtitle: 'Core Web Vitals, Schema.org & Google Search Readiness',
    seoTitle: 'Freelance Technical SEO & Website Speed Specialist | SahilTech (Mohali)',
    seoDescription:
      'Technical SEO audits, Server-Side Rendering (SSR) fixes, Core Web Vitals optimization, WebP asset pipelines, Schema.org JSON-LD, and AI Search (AEO/GEO) setup by Sahil Chauhan.',
    tagline: 'Code-level SEO that fixes what plugins miss: SSR crawlability, Core Web Vitals, Schema graphs, and AI Overview visibility.',
    description:
      'Modern JavaScript websites often fail on Google because search bots see blank SSR HTML, layout shifts (CLS), oversized images, or broken structured data. I engineer technical SEO directly into your codebase so Google Search and AI Overviews understand and rank your business.',
    deliverables: [
      'Full technical audit for SSR rendering, canonicals, robots.txt, and broken links',
      'Core Web Vitals tuning (LCP, CLS, INP) and automated WebP image optimization',
      'Rich JSON-LD Schema graphs (Person, Organization, ProfessionalService, FAQPage, SoftwareApplication)',
      'Multi-page XML sitemaps and AEO/GEO structuring for Google AI Overviews',
    ],
    useCases: [
      'React, Next.js, Angular, or Astro websites stuck on Page 2 or failing indexing',
      'Local Mohali/Chandigarh service businesses wanting clean Google Search & Maps visibility',
      'Founders rebuilding bloated sites for sub-second speed and higher organic CTR',
    ],
    stack: ['Astro', 'Next.js', 'Schema.org JSON-LD', 'Core Web Vitals', 'Google Search Console', 'WebP'],
    relatedProjectSlugs: ['interactive-3d-portfolio', 'daksh-properties', 'lakhdata-computer-care'],
    faqs: [
      {
        question: 'How is Technical SEO different from basic keyword SEO?',
        answer:
          'Technical SEO fixes the underlying code — SSR HTML visibility, zero layout shift, clean semantic headings, XML sitemaps, and valid JSON-LD schemas — without which Google cannot properly index or trust your content.',
      },
      {
        question: 'What is AEO / GEO optimization?',
        answer:
          'Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your facts, FAQs, and entity schema so Google AI Overviews and AI assistants cite your brand accurately.',
      },
    ],
  },
  {
    slug: 'enterprise-dotnet-angular-react',
    title: '.NET Core, CQRS, Angular & React Engineering',
    subtitle: 'Enterprise Backends & Scalable Frontends',
    seoTitle: 'Freelance .NET Core, Angular & React Developer | Sahil Chauhan (SahilTech)',
    seoDescription:
      'Clean Architecture .NET Core (C#) APIs, CQRS systems, Angular enterprise dashboards, and React/Flutter cross-platform apps engineered by Sahil Chauhan in Mohali, India.',
    tagline: 'Production-grade C# / .NET Core backends and Angular or React frontends built for high-throughput enterprise workloads.',
    description:
      'Backed by enterprise engineering experience on supply-chain and multi-location platforms, I build maintainable .NET Core APIs using Clean Architecture and CQRS paired with strongly typed Angular or React frontends.',
    deliverables: [
      'RESTful .NET Core / C# APIs using Clean Architecture, CQRS, and Repository patterns',
      'Enterprise Angular & React/TypeScript admin consoles, data grids, and role permissions',
      'SQL Server & MongoDB schema design, query optimization, and worker queues',
      'Cross-platform Flutter mobile clients backed by shared .NET APIs',
    ],
    useCases: [
      'Companies needing reliable .NET + Angular/React contract engineering capacity',
      'ERP, CRM, inventory, purchase order, and multi-location management systems',
      'Refactoring tightly coupled legacy backends into clean, unit-tested services',
    ],
    stack: ['.NET Core / C#', 'CQRS', 'Angular', 'React', 'Entity Framework', 'SQL Server', 'Flutter'],
    relatedProjectSlugs: ['skuvelocity', 'estyro-platform', 'voucher-entry-system'],
    faqs: [
      {
        question: 'Why do you use CQRS and Clean Architecture for enterprise apps?',
        answer:
          'CQRS separates complex write commands from fast read queries, while Clean Architecture keeps domain logic independent of frameworks — making enterprise software easier to scale, test, and maintain.',
      },
      {
        question: 'Can you build both web admin panels and mobile apps on one backend?',
        answer:
          'Yes — as implemented in platforms like Estyro, I design unified .NET REST APIs with JWT authentication that serve both React/Angular web portals and Flutter mobile apps.',
      },
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Arts (BA)',
    school: 'Kurukshetra University (KUK)',
    period: '',
  },
];
