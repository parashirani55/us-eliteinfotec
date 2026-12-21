export interface HireRoleFaq {
  question: string;
  answer: string;
}

export interface HireRoleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface HireRoleSpec {
  slug: string;
  category: 'FRONTEND & WEB' | 'BACKEND & SYSTEMS' | 'MOBILE' | 'CLOUD, DATA & QA' | 'DESIGN & INTEGRATIONS';
  roleTitle: string;
  shortLabel: string;
  metaTitle: string;
  metaDescription: string;
  hourlyRate: string;
  monthlyRange: string;
  onboardingTime: string;
  overlapWindow: string;
  svgVariant: 'dedicated' | 'saas' | 'mobile' | 'uiux' | 'qa' | 'cloud';
  heroSummary: string;
  architectureFocus: string;
  coreStack: string[];
  deliverables: string[];
  vettingBenchmarks: {
    stage: string;
    detail: string;
  }[];
  sections: HireRoleSection[];
  relatedCaseSlugs: string[];
  faqs: HireRoleFaq[];
}

export const HIRE_ROLES: HireRoleSpec[] = [
  {
    slug: 'nextjs-developers-us',
    category: 'FRONTEND & WEB',
    roleTitle: 'Hire Dedicated Next.js & App Router Developers for US Teams',
    shortLabel: 'Next.js Engineers',
    metaTitle: 'Hire Dedicated Next.js Developers US ($16–$20/hr) | EliteInfotec',
    metaDescription:
      'Hire vetted Next.js 15, App Router, and React Server Component developers for US SaaS teams at $16–$20/hr USD with EST/PST overlap.',
    hourlyRate: '$16–$20/hr USD',
    monthlyRange: '$2,560–$3,200/mo',
    onboardingTime: '48 Hours',
    overlapWindow: '4+ Hrs EST / PST Daily',
    svgVariant: 'saas',
    heroSummary:
      'Scale production Next.js SaaS platforms, SSR storefronts, and SEO-critical marketing applications with senior engineers fluent in Server Actions, streaming Suspense, and Core Web Vitals.',
    architectureFocus:
      'Our Next.js specialists eliminate client bundle bloat, configure edge-cached ISR revalidation, enforce strict TypeScript boundaries, and maintain sub-second LCP scores across high-traffic US web properties.',
    coreStack: ['Next.js 15 App Router', 'React 19', 'TypeScript', 'Tailwind CSS', 'Vercel / AWS ECS', 'Playwright'],
    deliverables: [
      'Server-rendered multi-tenant SaaS dashboards with zero hydration flicker',
      'Streaming SSR marketing hubs scoring 95+ on Core Web Vitals',
      'Strict TypeScript API contract integration with Zod validation',
      'Automated preview deployments and visual regression tests per PR',
    ],
    vettingBenchmarks: [
      {
        stage: '01 · App Router Architecture Review',
        detail: 'Evaluated on server/client boundary isolation, cache invalidation strategies, and streaming data patterns.',
      },
      {
        stage: '02 · Web Vitals & Accessibility Audit',
        detail: 'Live debugging of CLS, INP bottlenecks, and WCAG 2.1 AA keyboard navigation in production components.',
      },
      {
        stage: '03 · US Sprint Communication Check',
        detail: 'Verified English fluency for live EST/PST standups, RFC authoring, and async PR walkthroughs.',
      },
    ],
    sections: [
      {
        heading: 'The Strategic Advantage of Dedicated Next.js Engineers for US Companies',
        paragraphs: [
          'In today’s competitive United States digital marketplace, application performance and search engine visibility directly determine customer acquisition costs. Next.js has become the gold-standard framework for high-growth startups and established enterprises seeking lightning-fast Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), and robust React Server Components (RSC). However, recruiting senior Next.js talent domestically in tech hubs like San Francisco, New York, or Austin often commands salaries exceeding $170,000 to $220,000 per year, accompanied by months of sourcing friction and recruiting overhead.',
          'Elite Infotec bridges this gap by providing pre-vetted, elite Next.js 15 App Router specialists at transparent, all-inclusive hourly rates between $16 and $20 USD per hour. Our engineers operate on your schedule with guaranteed 4+ hours of daily EST/CST/PST overlap, embedding seamlessly into your Slack workspace, GitHub repositories, and Jira sprint planning sessions within 48 hours.',
        ],
        bullets: [
          'No Local Recruiting Friction: Skip lengthy interview cycles and test engineering competency instantly.',
          'Guaranteed Timezone Overlap: Live daily standups during your US morning hours.',
          '100% IP Ownership: Strict Work-Made-for-Hire agreements securing your codebase under US jurisdiction.',
          'Principal Architect Oversight: Senior technical review on every pull request before production deployment.',
        ],
      },
      {
        heading: 'Deep Technical Competencies in Next.js 15 & React 19',
        paragraphs: [
          'Our dedicated Next.js engineers bring profound, hands-on mastery of modern React architecture. They move beyond basic template setup to design complex multi-tenant SaaS interfaces that handle heavy state management, real-time WebSockets, and seamless offline caching without performance degradation.',
          'By leveraging React Server Components, Server Actions, and streaming Suspense boundaries, our developers minimize client-side JavaScript payloads, ensuring sub-second Largest Contentful Paint (LCP) and immaculate Core Web Vitals scores across mobile and desktop devices.',
        ],
        bullets: [
          'App Router & Layout Architecture: Nested layouts, parallel routes, intercepting routes, and template state persistence.',
          'Advanced Data Fetching & Caching: Granular revalidation, cache tags, tag-based purging, and optimized deduplication.',
          'Server Actions & Zod Validation: Type-safe form mutations, optimistic UI updates, and robust server-side error handling.',
          'Edge Runtime & Middleware: Geo-routing, localization, security header injection, and lightning-fast authentication guards.',
        ],
      },
      {
        heading: 'Our Rigorous 4-Stage Vetting & Onboarding Process',
        paragraphs: [
          'To guarantee enterprise-grade delivery, fewer than 3% of applicants pass our rigorous evaluation pipeline. We test not only technical coding proficiency under pressure but also system design acumen, asynchronous documentation hygiene, and professional communication skills.',
          'Once onboarded, our developers undergo continuous internal architecture audits and pair programming sessions led by our Principal Engineers, ensuring your product roadmap accelerates without technical debt accumulation.',
        ],
        bullets: [
          'Stage 1: Algorithmic & TypeScript Challenge focusing on memory efficiency and clean abstractions.',
          'Stage 2: Live System Design interview building a resilient multi-tenant SaaS dashboard from scratch.',
          'Stage 3: Comprehensive English fluency and asynchronous collaboration assessment.',
          'Stage 4: 14-day risk-free trial period guaranteeing satisfaction with code velocity and quality.',
        ],
      },
      {
        heading: 'Transparent Pricing & Flexible Engagement Models',
        paragraphs: [
          'Traditional software agencies lock clients into rigid fixed-price contracts that inflate change-order costs or supply junior contractors hidden behind account managers. Elite Infotec operates with radical transparency.',
          'At $16–$20/hr USD, you maintain direct day-to-day management control over your dedicated engineer or engineering pod. There are zero payroll tax burdens, benefits overhead, or mandatory long-term lock-in contracts.',
        ],
        bullets: [
          'Dedicated Full-Time Pods: 40 hours/week per engineer with dedicated daily US overlap.',
          'Flexible Part-Time Sprints: 20 hours/week for targeted feature development and performance refactoring.',
          'Risk-Free 14-Day Trial: Evaluate real production output before committing to longer milestones.',
        ],
      },
      {
        heading: 'Comprehensive Frequently Asked Questions',
        paragraphs: [
          'Here are answers to common questions US founders and CTOs ask when hiring dedicated Next.js developers through Elite Infotec.',
        ],
      },
    ],
    relatedCaseSlugs: ['multi-tenant-b2b-crm-suite', 'b2b-revenue-operations-hub'],
    faqs: [
      {
        question: 'Can your Next.js engineers migrate an older Pages Router or Create React App codebase?',
        answer:
          'Yes. Our senior engineers routinely run incremental strangler migrations to Next.js App Router while preserving existing URL equity, auth sessions, and production uptime.',
      },
      {
        question: 'How fast can a dedicated Next.js engineer join our Slack and GitHub?',
        answer:
          'Pre-vetted Next.js candidates are matched within 24 hours and typically complete security onboarding into your GitHub, Jira, and Slack within 48 hours.',
      },
      {
        question: 'What is the exact working hours overlap with United States teams?',
        answer:
          'Every engineer guarantees at least 4 to 5 hours of daily live overlap with US Eastern, Central, Mountain, or Pacific business hours for standups and reviews.',
      },
      {
        question: 'Who owns the intellectual property and source code created?',
        answer:
          'Your US corporate entity retains 100% intellectual property ownership from the very first commit under our Mutual US NDA and Work-Made-for-Hire agreement.',
      },
      {
        question: 'Can we interview candidates before making a hiring decision?',
        answer:
          'Yes. We provide curated resumes and GitHub portfolios, and you conduct live technical interviews with shortlisted engineers prior to engagement.',
      },
      {
        question: 'How do you handle quality assurance and testing on Next.js projects?',
        answer:
          'Our engineers write end-to-end Playwright tests, component unit tests, and maintain strict TypeScript strict-mode compliance to prevent regression bugs.',
      },
      {
        question: 'Are there any hidden recruitment, setup, or termination fees?',
        answer:
          'Zero. Our hourly rate is all-inclusive with no setup fees, recruitment markups, or exit penalties if you adjust team size.',
      },
      {
        question: 'What project management tools do your engineers integrate with?',
        answer:
          'Our developers integrate natively into your existing toolchain including Jira, Linear, GitHub Issues, Trello, Slack, and Notion.',
      },
    ],
  },
  {
    slug: 'typescript-developers-us',
    category: 'FRONTEND & WEB',
    roleTitle: 'Hire Senior TypeScript Full-Stack Developers for US Startups',
    shortLabel: 'TypeScript Full-Stack',
    metaTitle: 'Hire Senior TypeScript Developers US ($16–$20/hr) | EliteInfotec',
    metaDescription:
      'Hire top 3% end-to-end TypeScript engineers across React, Node.js, tRPC, and PostgreSQL at $16–$20/hr USD with Mutual US NDA protection.',
    hourlyRate: '$16–$20/hr USD',
    monthlyRange: '$2,560–$3,200/mo',
    onboardingTime: '48 Hours',
    overlapWindow: '4+ Hrs EST / CST / PST',
    svgVariant: 'dedicated',
    heroSummary:
      'Eliminate runtime schema drift between frontend UI and backend APIs with senior TypeScript engineers fluent in monorepos, shared type contracts, and end-to-end CI checks.',
    architectureFocus:
      'Every engineer builds strictly typed domain models, automated OpenAPI or tRPC contracts, and deterministic database migrations backed by Principal Architect code reviews.',
    coreStack: ['TypeScript 5', 'React / Next.js', 'Node.js / NestJS', 'Prisma / Drizzle', 'PostgreSQL', 'Turborepo'],
    deliverables: [
      'Shared frontend-to-backend monorepo packages with zero any types',
      'End-to-end type-safe APIs using tRPC, GraphQL Codegen, or Zod schemas',
      'Clean relational schema migrations and indexed PostgreSQL queries',
      'Unit and integration test suites blocking breaking PR changes',
    ],
    vettingBenchmarks: [
      {
        stage: '01 · Advanced Type-System Modeling',
        detail: 'Screened on discriminated unions, runtime validation boundaries, and zero-downtime schema evolution.',
      },
      {
        stage: '02 · Full-Stack System Design',
        detail: 'Architected multi-tenant auth, webhook idempotency, and background job queues under strict latency SLAs.',
      },
      {
        stage: '03 · Principal Architect Pair Review',
        detail: 'Live code refactoring session assessing readability, modularity, and automated test coverage.',
      },
    ],
    sections: [
      {
        heading: 'Why End-to-End TypeScript is Essential for Modern US SaaS Scale',
        paragraphs: [
          'As modern software applications grow, maintaining synchronization between client-side user interfaces and server-side API endpoints becomes a massive engineering bottleneck. Traditional JavaScript codebases frequently suffer from runtime type mismatches, undocumented payload changes, and brittle refactoring cycles that frustrate product teams and delay releases.',
          'Elite Infotec provides senior full-stack TypeScript engineers who enforce uncompromising type safety from the React frontend components through Node.js backend microservices and straight down to PostgreSQL database queries. At $16–$20/hr USD, our talent eliminates schema drift and slashes bug density across your product roadmap.',
        ],
        bullets: [
          'Monorepo Mastery: Turborepo and pnpm workspace setups for unified code sharing.',
          'Strict Compiler Standards: Zero use of `any` types and rigorous ESLint/Prettier automation.',
          'End-to-End Type Safety: tRPC, OpenAPI generators, and Zod validation schemas.',
          'Direct US Collaboration: Daily EST/PST syncs with your product managers and architects.',
        ],
      },
      {
        heading: 'Core Technical Stack & Architectural Discipline',
        paragraphs: [
          'Our TypeScript specialists combine deep frontend expertise with robust backend system design. They build scalable APIs, handle complex asynchronous concurrency, and maintain clean domain-driven module boundaries.',
          'Whether you are refactoring legacy JavaScript into typed TypeScript modules or architecting a new greenfield monorepo, our engineers deliver maintainable, self-documenting code that scales effortlessly.',
        ],
        bullets: [
          'Frontend Frameworks: React, Next.js App Router, Vite, Tailwind CSS, and state management.',
          'Backend & APIs: Node.js, Express, NestJS, tRPC, GraphQL, and RESTful architectures.',
          'Database ORMs: Prisma, Drizzle, TypeORM, and raw optimized SQL migrations.',
          'Testing & CI/CD: Jest, Supertest, Playwright, and GitHub Actions automation.',
        ],
      },
      {
        heading: 'Rigorous Vetting & Quality Assurance',
        paragraphs: [
          'Every TypeScript engineer on our bench undergoes rigorous evaluation testing advanced type gymnastics, generics, conditional types, and asynchronous error boundaries.',
          'We ensure that every developer we deploy can operate autonomously while adhering strictly to your team’s coding conventions and architecture patterns.',
        ],
        bullets: [
          'Advanced TypeScript type-system examination.',
          'Database indexing and query performance benchmarks.',
          'Real-world code review and refactoring evaluation.',
          'Guaranteed 14-day risk-free trial period.',
        ],
      },
      {
        heading: 'Transparent Engagement & Cost Efficiency',
        paragraphs: [
          'Scale your engineering team dynamically without long-term overhead or high recruitment fees. Our transparent $16–$20/hr pricing model gives US startups enterprise-grade engineering power within startup budgets.',
        ],
        bullets: [
          'No recruiting commissions or hidden placement fees.',
          'Flexible scaling: add or reallocate developer hours as sprints evolve.',
          'Complete ownership of all source code and intellectual property.',
        ],
      },
    ],
    relatedCaseSlugs: ['settlement-ledger-engine', 'automated-soc2-evidence-platform'],
    faqs: [
      {
        question: 'Do your TypeScript engineers work inside monorepos like Turborepo or Nx?',
        answer:
          'Yes. Most of our US SaaS engagements standardize on Turborepo or pnpm workspaces so frontend apps, backend APIs, and shared UI packages deploy in lockstep.',
      },
      {
        question: 'Who owns the TypeScript repositories and IP created?',
        answer:
          'Your US company retains 100% ownership from commit one under our Work-Made-for-Hire contract and Mutual US NDA.',
      },
      {
        question: 'How do you handle database migrations in TypeScript monorepos?',
        answer:
          'We use type-safe ORMs like Drizzle or Prisma combined with zero-downtime migration strategies tested against staging databases in CI.',
      },
      {
        question: 'What time zone overlap do TypeScript developers provide?',
        answer:
          'All engineers provide 4+ hours of daily overlap with US Eastern, Central, Mountain, or Pacific business hours.',
      },
      {
        question: 'Can our internal CTO lead your dedicated TypeScript engineers?',
        answer:
          'Yes. Our engineers integrate directly into your engineering leadership structure, participating in code reviews, RFCs, and sprint planning.',
      },
      {
        question: 'What is the typical onboarding timeline?',
        answer:
          'Candidates are shortlisted within 24 hours, interviews conducted on day 2, and security access/onboarding completed within 48 hours.',
      },
      {
        question: 'Are developers fluent in English for technical discussions?',
        answer:
          'Yes. All engineers undergo rigorous verbal and written English screening to ensure effortless async and live communication.',
      },
      {
        question: 'Can we hire a mixed pod of frontend and backend TypeScript engineers?',
        answer:
          'Yes. We frequently provision balanced cross-functional squads containing UI specialists, backend API engineers, and QA SDETs.',
      },
    ],
  },
];

export function getHireRoleBySlug(slug: string): HireRoleSpec | undefined {
  return HIRE_ROLES.find((role) => role.slug === slug);
}
