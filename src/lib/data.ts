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
  location: 'Mohali, Punjab, India',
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
  { label: 'Facebook', href: 'https://www.facebook.com/sahil.rana.77770194/about', handle: '@sahil.rana.77770194' },
  { label: 'WhatsApp', href: 'https://wa.me/918708634845', handle: '+918708634845' },
  { label: 'Snapchat', href: 'https://www.snapchat.com/@sahil_snap2203', handle: '@sahil_snap2203' },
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
    'I am Sahil Chauhan, a Full-Stack Developer and the creator behind SahilTech. Currently engineering enterprise software at Business WebSoft Pvt Ltd, I build robust, scalable web solutions using Angular, .NET Core, and CQRS architecture.',
    'My path is a little different: before writing code full-time, I spent nearly 6 years as a Last-Mile Operations Team Lead at Delhivery, managing complex workflows and large cross-functional teams. That operational discipline now shapes how I ship software — reliable, well-structured, and built to scale.',
    'I trained in .NET at CS Soft Solutions and Softwiz Infotech before moving into full-stack development. I care about clean architecture, thoughtful UX, and code that holds up under real-world load.',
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
    group: 'Backend & Mobile',
    items: ['.NET Core / C#', 'CQRS', 'Node.js', 'REST APIs', 'Entity Framework', 'SQL Server', 'MongoDB', 'Flutter'],
  },
  {
    group: 'Practices & Architecture',
    items: ['Full-Stack Development', 'Clean Architecture', 'Repository Pattern', 'Git & CI/CD', 'Agile', 'Team Leadership'],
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
    image: '',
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
      'Sahil Chauhan — known online as SahilTech (sahiltech.in) — is a Full-Stack Software & Web Developer based in Mohali, Punjab, India. He currently builds enterprise software at Business WebSoft Pvt Ltd using Angular, .NET Core (C#), and CQRS architecture, backed by nearly 6 years of prior operations leadership at Delhivery.',
  },
  {
    question: 'What technologies and frameworks does Sahil Chauhan specialize in?',
    answer:
      'Sahil specializes in full-stack web and application engineering with .NET Core / C#, Angular, React, Next.js, Astro, TypeScript, Node.js, Flutter, SQL Server, MongoDB, CQRS, and Clean Architecture.',
  },
  {
    question: 'What kind of projects has SahilTech delivered?',
    answer:
      'Sahil has engineered multi-location SaaS platforms, enterprise supply-chain portals, and high-speed websites including OperHQ, SKUVelocity, Estyro Platform, Reelyx Web Portal, Daksh Properties, Lakhdata Computer Care (LCC), and Nagar Survey Management System.',
  },
  {
    question: 'Can I hire Sahil Chauhan for full-stack software or web development?',
    answer:
      'Yes. SahilTech is available for full-stack web application builds, .NET & Angular/React enterprise architecture, SaaS MVP development, and technical consulting in Mohali, Chandigarh, across India, and remotely worldwide. Reach out via sahilchauhan482@gmail.com or LinkedIn.',
  },
];

export interface ServiceItem {
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export const services: ServiceItem[] = [
  {
    title: 'Full-Stack Web Applications',
    subtitle: 'End-to-End SaaS & Business Portals',
    description:
      'Scalable, responsive web applications built from database schema to pixel-accurate frontend UI, engineered for reliability under real production workloads.',
    deliverables: [
      'Multi-tenant SaaS dashboards and admin consoles',
      'Role-based authentication, JWT & security hardening',
      'API integration, background queues, and audit workflows',
    ],
    stack: ['Angular', 'React', 'Next.js', '.NET Core', 'Node.js', 'SQL Server'],
  },
  {
    title: '.NET Core & CQRS Enterprise Backends',
    subtitle: 'Clean Architecture & High-Throughput APIs',
    description:
      'Maintainable C# / .NET Core backends structured with Clean Architecture, CQRS, and Repository patterns so complex enterprise logic stays testable and fast.',
    deliverables: [
      'RESTful APIs with strict DTO contracts and validation',
      'CQRS read/write separation and SQL Server query optimization',
      'Unit-tested domain services and legacy .NET modernization',
    ],
    stack: ['.NET Core / C#', 'CQRS', 'Entity Framework', 'SQL Server', 'REST APIs'],
  },
  {
    title: 'High-Speed Business Websites & SEO Architecture',
    subtitle: 'Sub-Second Static Sites & Technical SEO',
    description:
      'Conversion-focused websites built with Astro and modern frontend tooling, tuned for Core Web Vitals, Semantic HTML, and Google structured data.',
    deliverables: [
      'Astro / Next.js websites with WebP asset pipelines',
      'Headless CMS integration (Sanity CMS) for instant editing',
      'Schema.org JSON-LD, XML sitemaps, and clean accessibility',
    ],
    stack: ['Astro', 'React', 'Tailwind CSS', 'TypeScript', 'Sanity CMS', 'GSAP'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Arts (BA)',
    school: 'Kurukshetra University (KUK)',
    period: '',
  },
];
