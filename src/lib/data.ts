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
export interface ArchitectureLayer {
  layer: string;
  stack: string;
  summary: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  role: string;
  scope: string;
  summary: string;
  problemStatement: string;
  description: string;
  architecture: string;
  layers: ArchitectureLayer[];
  modules: string[];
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
    category: 'Multi-Tenant Operations SaaS',
    role: 'Full-Stack Developer',
    scope: 'Web Platform · Real-Time API · Mobile App',
    summary: 'Multi-location restaurant & franchise operations command center for sales, labor scheduling, hiring, POS sync, and compliance.',
    problemStatement:
      'Multi-unit franchise operators often struggle with disconnected POS exports, spreadsheet-based shift scheduling, manual paper onboarding, and delayed labor-cost visibility across stores.',
    description:
      'Engineered key full-stack modules for OperHQ, an enterprise franchise operations platform uniting weekly and biweekly operations telemetry, labor scheduling, employee self-service, digital hiring workflows, Square POS integrations, SignalR real-time updates, and support ticketing.',
    architecture:
      'ASP.NET Core (.NET 10) Web API and SQL Server backend paired with SignalR real-time hubs, a Vite-powered React 19 + TypeScript web dashboard, and an Expo React Native mobile client.',
    layers: [
      {
        layer: 'Backend & Integrations',
        stack: 'ASP.NET Core (.NET 10) · SignalR · SQL Server',
        summary: 'Modular controllers for labor productivity, biweekly summaries, Square POS sync, weather-aware staffing, and BoldSign hiring webhooks.',
      },
      {
        layer: 'Web Dashboard',
        stack: 'React 19 · TypeScript · Vite · SignalR Client',
        summary: 'Interactive store command center for batch scheduling, exception tracking, custom labels, report sharing, and role-based permissions.',
      },
      {
        layer: 'Mobile Companion',
        stack: 'React Native · Expo · Push Notifications',
        summary: 'Employee self-service and manager mobile workflows for published schedules, open-shift claims, time-off requests, and secure document access.',
      },
    ],
    modules: [
      'Labor Productivity & Batch Scheduling',
      'Employee Self-Service & Open Shifts',
      'BoldSign Hiring & Onboarding Webhooks',
      'Square POS & Weather Integrations',
      'Biweekly & Weekly Operations Telemetry',
      'Role-Based Permissions & Support Center',
    ],
    highlights: [
      'Engineered real-time operational sync with SignalR hubs across web and Expo mobile clients',
      'Built hiring document automation with signature webhook validation and employee self-service flows',
      'Structured concurrency-safe batch scheduling and timecard exception review workflows',
    ],
    tech: ['.NET 10', 'React 19', 'TypeScript', 'React Native (Expo)', 'SignalR', 'SQL Server'],
    image: '/operhq.webp',
    live: 'https://operhq.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'nagar-setu',
    title: 'Nagar-Setu',
    category: 'Municipal FinTech & ULB ERP',
    role: 'Full-Stack Developer',
    scope: 'Multi-Tenant Municipal Accounting · Clean Architecture',
    summary: 'Multi-tenant Urban Local Body (ULB) municipal accounting platform for expense bills, vouchers, contractor/supplier masters, and analytics.',
    problemStatement:
      'Municipal corporations (ULBs) manage thousands of contractor bills, supplier invoices, sundry payments, and financial-year records where fragmented spreadsheets cause audit delays and pending backlogs.',
    description:
      'Contributed full-stack engineering to Nagar-Setu, a production multi-tenant Urban Local Body accounting platform helping municipal bodies and franchise admins track expected vs. submitted bill progress, manage master ledgers, and export compliant financial reports.',
    architecture:
      'Clean Architecture .NET 10 backend (API, Application, Domain, Infrastructure) with EF Core and SQL Server Migrations, consumed by a React 19 + Vite 8 dashboard with multi-ULB and financial-year scoping.',
    layers: [
      {
        layer: 'Backend & Domain Layer',
        stack: '.NET 10 · EF Core · Clean Architecture',
        summary: 'Multi-tenant ULB and Financial Year isolation across dedicated controllers for Expense Bills, Journal Vouchers, Sundry Payments, and Chart of Accounts.',
      },
      {
        layer: 'Database & Audit Trail',
        stack: 'SQL Server · Schema Migrations · Guardrail Checks',
        summary: 'Structured master tables for Sub-Ledger Codes, Bank Account Masters, Contractors, Suppliers, and versioned SQL migration scripts.',
      },
      {
        layer: 'Frontend Portal',
        stack: 'React 19 · Vite 8 · React Router 7 · Axios',
        summary: 'Interactive analytics dashboard tracking Expected vs. Submitted vs. Pending records, monthly trend charts, department filters, and Excel exports.',
      },
    ],
    modules: [
      'Multi-ULB & Financial Year Context',
      'Expense Forms & Bill Tracking',
      'Contractor & Supplier Masters',
      'Journal Vouchers & Sundry Payments',
      'Sub-Ledger & Chart of Accounts',
      'Excel Data Export & Franchise Admin Roles',
    ],
    highlights: [
      'Implemented multi-tenant ULB and Financial Year scoping across accounting workflows and dashboards',
      'Built Clean Architecture .NET 10 modules backed by unit tests in NagarSetu.Application.Tests',
      'Delivered monthly Data Entry Trend analytics and structured Excel export pipelines',
    ],
    tech: ['.NET 10', 'Clean Architecture', 'EF Core', 'React 19', 'SQL Server', 'Vite'],
    image: '/nagarsetu.webp',
    live: 'https://nagarsetu.co.in/dashboard',
    github: '',
    featured: true,
  },
  {
    slug: 'daksh-properties',
    title: 'Daksh Properties',
    category: 'High-Speed Web & Headless CMS',
    role: 'Full-Stack Web Developer',
    scope: 'Static-First Astro Storefront · Sanity CMS',
    summary: 'High-speed real estate showcase portal built with Astro 5, Tailwind CSS v4, GSAP, Lenis, and Sanity CMS.',
    problemStatement:
      'Real estate showcases often suffer from heavy template scripts and slow image galleries that hurt mobile bounce rates and local search visibility.',
    description:
      'Built a fast, static-first real estate web portal featuring curated property showcases, smooth GSAP and Lenis motion choreography, and a decoupled Sanity CMS studio so non-technical teams can update listings in real time.',
    architecture:
      'Astro 5 static site generation styled with Tailwind CSS v4 and enhanced with GSAP + Lenis smooth scroll, paired with a dedicated Sanity CMS schema studio.',
    layers: [
      {
        layer: 'Frontend Delivery',
        stack: 'Astro 5 · Tailwind CSS v4 · Static HTML',
        summary: 'Zero-bloat pre-rendered routes (/about, /services, /contact, property pages) tuned for fast Core Web Vitals and local SEO.',
      },
      {
        layer: 'Motion & Interaction',
        stack: 'GSAP 3 · Lenis Smooth Scroll',
        summary: 'Hardware-accelerated scroll reveals and smooth viewport transitions without blocking main-thread rendering.',
      },
      {
        layer: 'Content Management',
        stack: 'Sanity CMS Studio · Structured Schemas',
        summary: 'Decoupled editorial workspace allowing instant property catalog, gallery, and service content updates.',
      },
    ],
    modules: [
      'Property Catalog & Showcase Pages',
      'Sanity CMS Custom Schema Studio',
      'GSAP + Lenis Scroll Choreography',
      'Responsive Service & Inquiry Flows',
    ],
    highlights: [
      'Achieved sub-second page delivery with Astro static generation and Tailwind CSS v4',
      'Engineered decoupled Sanity CMS schemas for zero-code property catalog publishing',
      'Structured semantic HTML and clean navigation routes for strong local search indexing',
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
    category: 'Enterprise PIM & WMS System',
    role: 'Full-Stack Developer',
    scope: 'Enterprise Angular + .NET 10 · High-Throughput Pipelines',
    summary: 'Enterprise Product Information Management (PIM) and Warehouse Management System (WMS) with Angular, .NET 10, SQL Server, and Google Cloud Storage.',
    problemStatement:
      'High-volume e-commerce operations require synchronizing massive product catalogs, purchase orders, UPC barcodes, marketplace feeds, and product imagery without dropping data or slowing operator workflows.',
    description:
      'Contributed as a core full-stack developer to SKUVelocity, an enterprise PIM and WMS platform handling purchase orders, catalog validation, Dapper-backed SQL Server pipelines, background Windows/worker services, and Google Cloud Storage image workflows.',
    architecture:
      'Enterprise Angular 21 frontend connected to .NET 10 LTS APIs, SQL Server 2022 with Dapper repositories, automated background validation/sync services, and Google Cloud Storage buckets.',
    layers: [
      {
        layer: 'Frontend Workspace',
        stack: 'Angular · TypeScript · Tailwind CSS',
        summary: 'High-density enterprise grids, supplier & purchase order workflows, UPC/image audit tools, and asynchronous import progress tracking.',
      },
      {
        layer: 'Backend & Worker Services',
        stack: '.NET 10 LTS · CQRS · Dapper · Background Services',
        summary: 'Dedicated catalog validation, marketplace inventory sync, image processing utilities, and database regression/helper test suites.',
      },
      {
        layer: 'Storage & Data Layer',
        stack: 'SQL Server 2022 · Google Cloud Storage',
        summary: 'Dapper-optimized stored procedures paired with cloud bucket pipelines for bulk SKU media ingestion and verification.',
      },
    ],
    modules: [
      'Purchase Order & Supplier Workflows',
      'Bulk SKU & Image Bucket Sync',
      'Catalog Validation & Marketplace Feeds',
      'Barcode & UPC Image Processing',
      'Dapper Data Layer & Regression Tests',
    ],
    highlights: [
      'Contributed to enterprise Angular + .NET CQRS architecture separating heavy ingestion writes from responsive read views',
      'Built and maintained automated validation pipelines and background worker processes',
      'Worked alongside database, cloud storage, and helper unit-test suites for reliable production releases',
    ],
    tech: ['Angular', 'TypeScript', '.NET 10 / CQRS', 'SQL Server', 'Dapper', 'Google Cloud Storage'],
    image: '/skuvelocity.webp',
    live: 'https://skuvelocity.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'estyro-platform',
    title: 'Estyro Platform',
    category: 'Multi-Tenant Real Estate SaaS',
    role: 'Full-Stack Developer',
    scope: 'B2B SaaS · Web Admin · Flutter Mobile App',
    summary: 'Multi-tenant B2B real estate operations engine with .NET 10 Clean Architecture, React 19 Ant Design portal, Flutter mobile app, and SignalR.',
    problemStatement:
      'Real estate agencies juggle fragmented spreadsheets for leads, site visits, deal closures, leasing, invoicing, and WhatsApp/SMS follow-ups across field agents and office admins.',
    description:
      'Engineered modules across the Estyro platform — unifying property inventory, smart lead pipelines, site visits, deal tracking, subscription invoicing, Meta/WhatsApp/SMS communications, and cross-platform Flutter field workflows under one multi-tenant B2B SaaS engine.',
    architecture:
      '.NET 10 Clean Architecture API (`Api`, `Application`, `Contracts`, `Domain`, `Infrastructure`) + SQL Server stored procedures + SignalR real-time hub serving a React 19 / Ant Design web console and Flutter mobile app.',
    layers: [
      {
        layer: 'API & Clean Architecture',
        stack: '.NET 10 · C# · SignalR · SQL Server',
        summary: '20+ REST controllers managing Leads, Deals, Leases, Properties, Site Visits, Invoices, Audit Logs, Control Plane, and Meta Integrations.',
      },
      {
        layer: 'React Web Console',
        stack: 'React 19 · Ant Design 6 · Framer Motion · Playwright',
        summary: 'Multi-tenant agency dashboard with real-time SignalR updates, reCAPTCHA-protected lead capture, and Playwright E2E test suites.',
      },
      {
        layer: 'Mobile & Communications',
        stack: 'Flutter Mobile · SMTP / Twilio SMS / Meta WhatsApp',
        summary: 'Cross-platform Flutter mobile app for field agents synced with omnichannel Email, SMS, and WhatsApp communication logs.',
      },
    ],
    modules: [
      'Lead Pipelines & Site Visit Tracking',
      'Deals, Leasing & Subscription Invoicing',
      'Omnichannel Email, SMS & Meta WhatsApp',
      'Real-Time SignalR Notifications & Audit Logs',
      'Flutter Mobile Agent App',
    ],
    highlights: [
      'Built Clean Architecture .NET 10 multi-tenant endpoints with strict tenant isolation and audit logging',
      'Integrated real-time SignalR messaging alongside SMTP, Twilio SMS, and Meta WhatsApp communication flows',
      'Supported unified React 19 admin web and Flutter mobile experiences with Playwright & unit/integration test coverage',
    ],
    tech: ['.NET 10', 'React 19', 'Flutter', 'SignalR', 'SQL Server', 'Clean Architecture'],
    image: '/estyro.webp',
    live: 'https://estyro.com/',
    github: '',
    featured: true,
  },
  {
    slug: 'reelyx-web-portal',
    title: 'Reelyx Web Portal',
    category: 'AI Content Automation SaaS',
    role: 'Full-Stack Developer',
    scope: 'AI Pipeline Orchestration · FastAPI · React 19 · Flutter',
    summary: 'Multi-tenant AI short-form video creation, rendering, scheduling, and publishing platform with FastAPI, React 19, and Flutter.',
    problemStatement:
      'Creators and brands producing short-form video at scale spend hours juggling disparate AI tools, API secrets, rendering queues, and multi-platform publishing schedules.',
    description:
      'Built the Reelyx AI content automation dashboard and orchestration workflows — enabling multi-tenant teams to register AI models/engines, store encrypted API secrets, build resumable video generation pipelines, and automate post publishing queues.',
    architecture:
      'Python FastAPI backend (alembic migrations, encrypted secrets vault, AI engine registry, resumable pipeline runner) paired with a React 19 + TanStack Query + Sentry web portal and Flutter mobile review app.',
    layers: [
      {
        layer: 'AI Pipeline Backend',
        stack: 'Python · FastAPI · Alembic · Pytest',
        summary: 'Multi-tenant auth, encrypted secrets vault, AI model/engine registry, MusicGen integrations, and resumable render/publish jobs.',
      },
      {
        layer: 'Web Control Center',
        stack: 'React 19 · TypeScript · TanStack Query · Sentry',
        summary: 'Real-time pipeline builder, model registry console, encrypted vault management UI, and automated post queue monitor.',
      },
      {
        layer: 'Mobile Companion',
        stack: 'Flutter · Push Notifications',
        summary: 'Mobile-first tenant workflow for reviewing generated outputs, approving queues, and monitoring daily runs.',
      },
    ],
    modules: [
      'AI Model & Engine Registry',
      'Encrypted Tenant Secrets Vault',
      'Resumable Video & Audio Pipeline Engine',
      'Automated Post Queue & Scheduler',
      'TanStack Query Telemetry & Sentry Error Tracking',
    ],
    highlights: [
      'Built visual React 19 + TypeScript dashboards using TanStack React Query for live pipeline run tracking',
      'Integrated multi-model AI orchestration with resumable job states and encrypted credential storage',
      'Paired Sentry production observability with modular FastAPI and Flutter client layers',
    ],
    tech: ['React 19', 'TypeScript', 'FastAPI (Python)', 'TanStack Query', 'AI Orchestration', 'Flutter'],
    image: '/reelyx.webp',
    live: 'https://reelyx.vercel.app/',
    github: '',
    featured: false,
  },
  {
    slug: 'lakhdata-computer-care',
    title: 'Lakhdata Computer Care (LCC)',
    category: 'IT Services & Booking Portal',
    role: 'Full-Stack Web Developer',
    scope: 'Static-First Astro + React · Sanity CMS · Local SEO',
    summary: 'Modern IT services and hardware repair portal built with Astro 5, React 18 Islands, Sanity CMS, GSAP, and Lenis.',
    problemStatement:
      'Local IT repair and hardware service providers often rely on outdated brochure pages that fail Core Web Vitals and lack clear service discovery or structured booking workflows.',
    description:
      'Designed and built a high-speed IT services and hardware repair portal combining static Astro page delivery, interactive React service booking widgets, GSAP scroll choreography, and Sanity CMS content management.',
    architecture:
      'Astro 5 islands architecture hydrating React 18 interactive components selectively over static HTML, backed by Sanity CMS schemas for service catalogs.',
    layers: [
      {
        layer: 'Static Core & Islands',
        stack: 'Astro 5 · React 18 · TypeScript',
        summary: 'Pre-rendered service pages with selective React hydration so marketing routes ship minimal JavaScript.',
      },
      {
        layer: 'Animations & Smooth Scroll',
        stack: 'GSAP 3 · Lenis',
        summary: 'Fluid service card transitions and smooth scrolling tailored for both desktop and mobile viewports.',
      },
      {
        layer: 'CMS & Local SEO',
        stack: 'Sanity CMS · WebP Assets',
        summary: 'Editable service pricing/repair catalogs and optimized local search structure.',
      },
    ],
    modules: [
      'Hardware Repair Service Catalog',
      'Interactive Service Booking Flow',
      'Sanity CMS Schema Integration',
      'GSAP + Lenis Interactive UI',
    ],
    highlights: [
      'Delivered sub-second initial page loads using Astro islands and compressed WebP media',
      'Built clean multi-page service routes managed dynamically through Sanity CMS',
      'Optimized mobile UX and semantic markup for local IT service search intent',
    ],
    tech: ['Astro', 'React', 'TypeScript', 'GSAP', 'Lenis', 'Sanity CMS'],
    image: '/lakhdata.webp',
    live: 'https://lakhdatacomputercare.com/',
    github: '',
    featured: false,
  },
  {
    slug: 'survey-management-system',
    title: 'Survey Management System',
    category: 'MERN Field Verification Portal',
    role: 'Full-Stack Developer',
    scope: 'MERN Stack · Redux Toolkit · Webcam Verification',
    summary: 'Dynamic survey builder and verified field-response portal with React 18, Redux Toolkit, MUI, Webcam capture, XLSX exports, and Express/MongoDB.',
    problemStatement:
      'Field and municipal survey programs face submission fraud, inconsistent multi-step form validation, and heavy manual work when exporting verified records to Excel.',
    description:
      'Developed full-stack features for NagarSurvey, a dynamic survey builder and field responder portal supporting Formik + Yup multi-step validation, live browser webcam photo verification, Redux Toolkit state, XLSX spreadsheet exports, and Express/MongoDB REST APIs.',
    architecture:
      'MERN-stack platform pairing a React 18 + Redux Toolkit + Material UI frontend with an Express.js + Mongoose (MongoDB) backend handling JWT auth, Multer file uploads, and Nodemailer alerts.',
    layers: [
      {
        layer: 'Frontend Application',
        stack: 'React 18 · Redux Toolkit · Material UI · Formik & Yup',
        summary: 'Dynamic conditional forms, client-side schema validation, React Webcam identity capture, and styled XLSX spreadsheet exports.',
      },
      {
        layer: 'Backend API',
        stack: 'Node.js · Express · JWT · Multer · Nodemailer',
        summary: 'Role-protected auth/form/user routes handling verified responder uploads, session security, and email notifications.',
      },
      {
        layer: 'Database Layer',
        stack: 'MongoDB · Mongoose',
        summary: 'Flexible document schemas storing dynamic form definitions, validation metadata, and audit-ready survey submissions.',
      },
    ],
    modules: [
      'Dynamic Survey Form Builder',
      'Live Browser Webcam Capture (react-webcam)',
      'Redux Toolkit State & MUI Data Tables',
      'Styled Excel Export (xlsx-js-style)',
      'JWT Auth & Multer Image Storage',
    ],
    highlights: [
      'Built live webcam responder verification integrated directly with Formik + Yup survey validation',
      'Implemented one-click formatted Excel reporting via xlsx-js-style for operations teams',
      'Engineered modular Express/Mongoose routes for dynamic forms and multi-role user management',
    ],
    tech: ['React', 'Redux Toolkit', 'Material UI', 'Node.js', 'Express', 'MongoDB'],
    image: '/survey.webp',
    live: 'https://www.nagarsurvey.com/',
    github: '',
    featured: false,
  },
  {
    slug: 'interactive-3d-portfolio',
    title: 'SahilTech 3D Developer Portfolio',
    category: 'Interactive 3D & Technical SEO',
    role: 'Creator & Lead Engineer',
    scope: 'Astro 7 · Three.js / R3F · Gemini AI · Full SEO Graph',
    summary: 'Open-source Astro 7 + React Three Fiber 3D portfolio featuring multi-theme switching, Gemini AI chat assistant, 15 static SEO routes, and WebP pipelines.',
    problemStatement:
      'Most 3D developer portfolios sacrifice Search Engine crawlability, CLS scores, and mobile speed for heavy client-only WebGL canvases.',
    description:
      'Designed and built sahiltech.in to combine an interactive 3D solar-system WebGL backdrop and multi-palette theme engine with strict SSR crawlability, 15 static HTML routes, Schema.org JSON-LD graphs, and a server-side Gemini AI portfolio assistant.',
    architecture:
      'Astro 7 static-first site deployed on Vercel with selective on-demand /api/chat serverless routing, procedural React Three Fiber WebGL scenes, and a centralized data layer.',
    layers: [
      {
        layer: 'Static Core & SEO Graph',
        stack: 'Astro 7 · Tailwind CSS · Schema.org JSON-LD',
        summary: '15 prerendered pages covering Home, Services, and Case Studies with Person, ProfessionalService, FAQPage, and SoftwareApplication graphs.',
      },
      {
        layer: 'Interactive 3D & UI Engine',
        stack: 'React 18 · Three.js · React Three Fiber · Framer Motion',
        summary: 'Procedural planetary 3D scenes, particle physics, theme/palette switcher, and Web Audio micro-feedback without blocking SSR HTML.',
      },
      {
        layer: 'AI Assistant Endpoint',
        stack: 'Vercel Serverless · Gemini API · Rate Limiting',
        summary: 'Fact-grounded multi-turn portfolio assistant reading directly from the centralized data registry.',
      },
    ],
    modules: [
      'Procedural React Three Fiber 3D Scene',
      '6-Palette Multi-Surface Theme Engine',
      'Fact-Grounded Gemini AI Assistant (/api/chat)',
      '15-Route Static SEO & Sitemap Architecture',
    ],
    highlights: [
      'Eliminated SSR hydration layout shifts (CLS) so crawlers receive full visible semantic HTML immediately',
      'Built an automated WebP media pipeline reducing portfolio payload size by ~88%',
      'Maintained clean single-source data driving the UI, JSON-LD Schema, XML Sitemap, and AI Assistant together',
    ],
    tech: ['Astro', 'React', 'Three.js / R3F', 'TypeScript', 'Tailwind CSS', 'Gemini API'],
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
    relatedProjectSlugs: ['skuvelocity', 'estyro-platform', 'nagar-setu'],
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
