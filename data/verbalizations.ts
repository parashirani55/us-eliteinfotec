export const VERBALIZATIONS: Record<string, string> = {
  // Engagement Steps Bullets
  'Signed mutual NDA before kickoff':
    'Both companies sign a US-enforceable Mutual Non-Disclosure Agreement before any codebase, repo link, or architecture document is shared.',
  'Direct 1:1 with Principal Architect':
    'You speak directly with CTO Paras Hirani or a Principal Systems Architect on Day 1, skipping non-technical sales reps.',
  'Stack & compliance risk review':
    'We audit database scaling bottlenecks, authentication security, SOC2/HIPAA constraints, and frontend performance gaps upfront.',
  'Zero obligation or upfront fee':
    'Technical discovery, architecture notes, and developer profile matching carry zero consultation cost or retainer commitment.',
  'Milestone-by-milestone roadmap':
    'Work is broken into concrete weekly sprints and demoable checkpoints with clear acceptance criteria.',
  'Vetted senior engineer resumes':
    'You receive curated profiles from our top 3% bench showing verified production projects, GitHub quality, and stack depth.',
  'Fixed-price or $15–$20/hr pod':
    'Choose predictable fixed-scope milestone pricing or flexible dedicated senior developers billed cleanly at $15–$20/hr USD.',
  '14-day risk-free trial terms':
    'Work with your matched engineer for two full weeks of Sprint 1. Swap or exit with zero invoice if quality misses your bar.',
  'Direct GitHub / GitLab repo access':
    'Your dedicated pod pushes branches and pull requests straight inside your company-owned repositories under branch protection.',
  'Jira or Linear sprint board setup':
    'Tickets, story points, and velocity tracking live directly inside your existing Jira, Linear, or Azure DevOps workspace.',
  'Slack / Teams channel integration':
    'Your engineers join your internal Slack or Microsoft Teams channels for instant voice huddles and screen-share debugging.',
  'Automated CI/CD & PR checks':
    'Every commit runs automated TypeScript type-checking, linting, unit tests, and staging preview builds before review.',
  'Daily morning live standups':
    'A concise 15-minute video sync during your EST, CST, PST, or EU morning keeps priorities aligned with zero waiting.',
  'PRs reviewed & merged overnight':
    'While your local team signs off for the evening, our engineers ship tested pull requests reviewed by a Principal Architect.',
  'Bi-weekly live feature demos':
    'Every two weeks your team walks through working staging features, backlog progress, and uptime telemetry.',
  '100% source code ownership':
    'Every commit, migration script, and design token transfers automatically to your US corporate IP under work-for-hire terms.',

  // Engagement Step Artifact Card Items
  '01. Bilateral IP & NDA':
    'Counter-signed within 2 business hours to protect product roadmaps, API keys, and proprietary business logic.',
  '02. System Architecture Notes':
    'Written technical brief covering service boundaries, schema indexing, and cloud hosting recommendations.',
  '03. Squad Seniority Match':
    'Only candidates passing our top 3% algorithmic, system design, and fluent English communication threshold are matched.',
  '01. Milestone Breakdown':
    'Granular 4 to 8 week delivery schedule mapping database schemas, API routes, and UI views into shippable releases.',
  '02. Senior Dev Profiles':
    'Shortlist of 3 to 5 vetted senior engineers ready for live 1:1 technical interviews within 24 hours.',
  '03. Transparent Burn Rate':
    'Flat weekly/monthly USD pricing saving 50% to 70% versus $150–$250/hr domestic engineering agencies.',
  '01. GitHub & CI/CD Setup':
    'Protected main branches, required PR approvals, and automated Playwright/Jest workflows active before coding starts.',
  '02. Jira / Linear Sprint 1':
    'Backlog prioritized into clear tickets with acceptance criteria so developers push production code on Day 3.',
  '03. Slack & Overlap Sync':
    'Guaranteed 4+ hours of synchronized workday overlap across US Eastern, Central, Mountain, or Pacific hours.',
  '01. First Production PRs':
    'Real production-grade code merged into your staging environment within 48 hours of kickoff.',
  '02. Automated QA Coverage':
    'Shift-left Playwright E2E and API integration checks maintaining a verified 98.4% pass benchmark before merge.',
  '03. Bi-Weekly Sprint Demo':
    'Consistent, predictable sprint velocity demos so stakeholders track tangible shipping milestones every week.',

  // Follow-the-Sun Bullets
  '15-min daily video standup':
    'Short, high-focus daily call with your product lead to review yesterday’s merged PRs and lock today’s ticket priority.',
  'Live PR walkthroughs & demos':
    'Engineers walk through working staging previews live in morning hours so UI/UX tweaks happen immediately.',
  'Instant Slack architecture sync':
    'Unblock API contracts or edge cases in minutes over Slack rather than losing a full business day to email ping-pong.',
  'Zero overnight waiting':
    'Decisions made during your morning overlap go straight into deep-work execution across the same 24-hour cycle.',
  'Uninterrupted product & UX focus':
    'Your US product managers and designers meet customers and refine Figma flows without pulling engineers into extra meetings.',
  'New Jira/Linear specs queued':
    'Groomed user stories and acceptance criteria queued neatly in your board trigger instant overnight development.',
  'Figma handoffs tagged for build':
    'Component states, spacing tokens, and responsive breakpoints are confirmed ready so developers build with zero guesswork.',
  'Stakeholder demos scheduled':
    'Clean staging builds stay continuously updated for investor updates, customer pilots, or leadership reviews.',
  'Full-stack feature commits':
    'Senior engineers execute deep-focus database migrations, REST/GraphQL endpoints, and React/Flutter UI overnight.',
  'Architect code review on every PR':
    'Every pull request passes senior peer review plus Principal Architect inspection for security, indexing, and clean abstractions.',
  'Automated Cypress & Jest QA':
    'Automated regression suites verify critical user sign-up, checkout, and permission boundaries before morning standup.',
  'Zero-downtime staging deploys':
    'CI/CD automatically deploys isolated staging preview links with database checks so production stays untouched.',
  'Clean PRs waiting in GitHub':
    'Wake up to well-structured, conflict-free pull requests complete with automated test badges and concise changelogs.',
  'Recorded Loom feature demos':
    'Visual walkthrough clips explain new endpoints, edge cases handled, and UI behavior in under two minutes.',
  'Slack summary before 8 AM':
    'A structured morning changelog greets your engineering lead before work starts with preview URLs and commit hashes.',
  'Continuous 2x sprint velocity':
    'Combining 4-hour live overlap with deep overnight execution delivers 16+ active engineering hours per day.',

  // Solution Cards Metrics & Comparison Rows
  '50–70% SAVED':
    'Cut annual engineering burn by $120K–$180K+ per 3-person pod compared to domestic SF/NYC salaries or $180/hr agencies.',
  '2× FASTER SPRINT':
    'Overnight build + QA combined with morning overlap ships tested pull requests daily instead of waiting multi-week cycles.',
  'ZERO DOWNTIME':
    'Strangler-fig incremental refactoring migrates live traffic and databases without interrupting active customer transactions.',
  '98.4% PASS RATE':
    'Automated Playwright, Cypress, and Jest regression gates verified across 104+ global client production codebases.',
  '3× FASTER OPS':
    'Automating OCR document extraction, ticket triage, and RAG retrieval reduces manual operations workload by over 65%.',
  '35% LOWER AWS':
    'Graviton right-sizing, VPC endpoint routing, and non-prod auto-hibernation typically trim cloud spend inside two sprints.',
  'Hourly Rate Range':
    'All-inclusive hourly cost covering senior engineer pay, payroll compliance, benefits, and Principal Architect code review.',
  'Timezone Alignment':
    'Predictable live working hours overlapping directly with your US Eastern, Central, Mountain, or Pacific standups.',
  'Engineer Vetting':
    'Screening rigor required before an engineer can touch production code, comparing self-reported profiles vs. 4-stage vetted leads.',
  'Code & IP Ownership':
    'Legal enforceability under US Work-Made-for-Hire law and direct ownership of repositories inside your GitHub org.',
  'Turnaround Velocity':
    'Active engineering hours per 24-hour cycle, combining synchronized overlap with continuous overnight sprint delivery.',
  'Tool Integration':
    'How cleanly developers embed into your Slack, Jira, Linear, and GitHub CI/CD pipelines versus siloed agency portals.',
  'Risk Guarantee':
    'Your protection if Sprint 1 code quality or communication misses expectations: a 14-day zero-invoice guarantee vs. locked retainers.',

  // Vetting Stages (SquadsProjectsSection + About Page)
  'STAGE 01':
    'Algorithmic coding assessment, clean system architecture evaluation, and live English communication screen where only 18% pass stage one.',
  'STAGE 02':
    'You interview matched senior candidates directly on video, inspect past architecture work, and optionally run your own take-home or live test.',
  'STAGE 03':
    'Engineers are provisioned with hardware MFA, VPN, Slack, Jira, and GitHub access within 48 hours and commit code by Day 3.',
  'STAGE 04':
    'EliteInfotec manages international payroll, statutory compliance, retention, and Principal Architect oversight, plus 14-day risk-free replacement.',

  // Hero / Page Stat Bars
  '$15–$20 / hr':
    'All-inclusive hourly range for vetted senior full-stack, mobile, and backend engineers with zero recruitment markups or benefits overhead.',
  '48 Hours':
    'Average turnaround from Mutual US NDA execution to matched senior profiles and Sprint 1 repository setup.',
  '4+ Hrs Daily':
    'Dedicated engineers align shifts so your US Eastern, Central, or Pacific team has real-time daily standups and Slack sync.',
  '100% US IP':
    'US Work-Made-for-Hire and IP Assignment contracts ensure every line of code and design token belongs solely to your US company.',
  '50+ Brands':
    'Active engineering pods trusted by funded US startups, UK fintechs, German industrial platforms, and UAE enterprise groups.',
  'Top 3% Only':
    'Multi-stage technical vetting covering data structures, cloud architecture, clean code readability, and fluent US stakeholder comms.',
  '4.9 / 5.0':
    'Verified client satisfaction average across 104+ long-term US, UK, EU, and UAE software engineering engagements.',
  '50–70% Saved':
    'Typical Year-1 runway preservation compared to domestic $160K+ salaries or $150–$250/hr US digital agencies.',
  '24 Case Studies':
    'Detailed production architectures spanning FinTech, HealthTech, B2B SaaS, Retail POS, Logistics, Data Systems, PropTech, and LegalTech.',
  '-62% Latency':
    'Measured P99 API speedup achieved by refactoring synchronous webhook monoliths into idempotent Node.js + PostgreSQL queues.',
  '$140K+ Saved':
    'Verified first-year payroll savings reported by US founders switching from domestic contractors to a 4-person EliteInfotec pod.',
  'Zero Downtime':
    'Production migrations executing legacy database and traffic cutovers cleanly without customer downtime or lost orders.',
  '42+ US Reviews':
    'Verified reviews from CTOs and founders in New York, Austin, Chicago, San Jose, Boston, Denver, and Seattle.',
  '34+ UK & EU Reviews':
    'Enterprise GDPR-residency builds across London, Berlin, Munich, Frankfurt, Manchester, and Edinburgh.',
  '28+ UAE Reviews':
    'Bilingual English/Arabic RTL mobile apps, VAT ERP integrations, and digital wallets across Dubai and Abu Dhabi.',
  VERIFIED:
    'Verified client executive testimonial reviewed against delivered production repository, invoice history, and active client reference.',

  // Services Page Tracks (24 deliverables)
  'Multi-tenant RBAC & Stripe subscription billing':
    'Isolated organization permissions, role-based access middleware, and automated Stripe metered/tiered billing webhooks.',
  'Next.js SSR/ISR storefront & app dashboards':
    'Server-rendered SEO pages and sub-second React dashboards powered by incremental caching and edge CDN routing.',
  'REST & GraphQL API orchestration':
    'Strongly typed backend endpoints with OpenAPI/Zod validation, rate limiting, and clean error boundaries.',
  'Automated CI/CD & staging pipelines':
    'Every PR creates isolated staging previews with database migrations verified automatically before production deployment.',
  'Guaranteed 4+ hr daily EST/CST/PST overlap':
    'Senior developers work aligned morning hours with your US team for live standups, pair debugging, and spec clarifications.',
  'Direct Slack & daily live video standups':
    'Engineers embed inside your existing Slack channels and daily video calls with zero vendor middlemen.',
  'Principal Architect code review oversight':
    'CTO-level system architecture guidance and pull-request inspections included on every dedicated pod at zero extra charge.',
  'Zero recruitment fees & 14-day risk-free trial':
    'Start Sprint 1 risk-free for 14 days: swap engineers free or cancel with $0 owed if code quality misses your bar.',
  '60fps UI with native iOS & Android bridges':
    'Fluid mobile animations using Flutter or React Native compiled cleanly with native Swift/Kotlin hardware modules.',
  'Offline SQLite caching & background sync':
    'Reliable local persistence so field users never lose form or order state during spotty cellular connectivity.',
  'Biometric auth, push alerts & deep links':
    'FaceID/TouchID vault security, Firebase/APNs notifications, and universal routing into exact in-app screens.',
  'Automated Fastlane store release pipeline':
    'One-click TestFlight, Apple App Store, and Google Play builds with automated signing and metadata validation.',
  'Multi-brand Figma token & component kits':
    'Reusable Figma variables synced 1:1 with Tailwind tokens for typography, spacing, dark/light contrast, and state variants.',
  'WCAG AA contrast & keyboard navigation audit':
    'Screen-reader landmarks, focus rings, and 4.5:1+ color contrast baked into every UI primitive before launch.',
  'Interactive clickable prototypes for stakeholder buy-in':
    'Testable Figma prototypes validate user journeys with customers or investors before writing backend code.',
  'Pixel-accurate Tailwind & React Storybook parity':
    'Living component documentation guarantees shipped React views match approved Figma layouts down to spacing and typography.',
  'End-to-end Playwright & Cypress test coverage':
    'Automated browser bots test sign-up, billing, permissions, and critical flows on every PR so regressions never hit production.',
  'API contract & stress testing (k6 / Supertest)':
    'Load tests simulate peak concurrent traffic spikes to uncover N+1 database queries and memory leaks early.',
  'OWASP Top 10 & dependency vulnerability gating':
    'Automated CI security checks block builds carrying SQL injection risks, XSS vectors, or critical CVE dependencies.',
  'SOC2 & HIPAA audit trail readiness checks':
    'Immutable audit logging, encrypted PII storage, and MFA enforcement structured cleanly for enterprise security reviews.',
  'Zero-downtime database migration cutovers':
    'Dual-write synchronization and canary DNS switching move millions of live records without taking your app offline.',
  'Docker, Kubernetes & Terraform IaC pipelines':
    'Version-controlled cloud infrastructure reproduces staging and production identically across AWS or GCP accounts.',
  'Query optimization & Redis caching layers':
    'Composite PostgreSQL indexes and Redis read caching cut slow dashboard load times from seconds to milliseconds.',
  '24/7 observability, alerts & rollback safety':
    'Structured Sentry, Datadog, and CloudWatch health checks with instant one-command rollbacks if error thresholds spike.',

  // Pricing Page Tiers & Guarantees
  '4+ hours live daily EST, CST, or PST overlap':
    'Synchronized daily working hours ensure morning standups, Slack questions, and live PR reviews happen in real time.',
  'Senior Full-Stack, Backend, Mobile & QA specialists':
    'Build bespoke pods mixing React, Next.js, Node.js, Python, Go, Flutter, and automated QA engineers.',
  'Principal Architect code review & oversight included':
    'Principal system architecture reviews and pull-request standards are built into every dedicated monthly squad.',
  'Zero recruitment markups, zero bench fees, 14-day trial':
    'Pay strictly for active engineering output with zero placement commissions and a 14-day risk-free guarantee.',
  'Figma UI/UX design system & clickable prototype':
    'Complete brand styling tokens and interactive Figma flows validated with your team before code sprints begin.',
  'Multi-tenant React/Next.js + Node/Python backend':
    'Production cloud architecture built with clean tenant isolation, typed APIs, and scalable PostgreSQL schemas.',
  'Stripe subscription billing & automated CI/CD deploy':
    'Turnkey checkout, trial plans, webhooks, and continuous GitHub Actions deployments ready for launch day.',
  '100% US IP ownership & GitHub repository handoff':
    'Every commit, migration, and Terraform script lives in your company GitHub repo under US copyright law.',
  '24-hour Follow-the-Sun build & overnight QA cycle':
    'Your US leads approve specs by afternoon and wake up to architect-reviewed PRs plus passing Playwright suites.',
  'SOC2 Type II / HIPAA security hardening & audit logs':
    'Role-based access controls, KMS encryption, hardware MFA, and immutable event logging ready for enterprise buyers.',
  'Legacy system migration with zero-downtime cutovers':
    'Incremental strangler-fig migration splits slow legacy monoliths cleanly into resilient microservices.',
  'Bi-weekly executive demos & SLA uptime engineering':
    'Predictable milestone demos, clear velocity reporting, and resilient multi-zone failover architecture.',
  'Simple USD Invoicing':
    'Clean monthly ACH or US domestic wire invoices in USD with zero hidden foreign exchange fees or surprise surcharges.',
  'Zero Hiring Costs':
    'No $25K+ agency recruiter retainers, US payroll tax burdens, healthcare admin costs, or paid idle bench lock-in.',
  '14-Day Trial Guarantee':
    'Evaluate pull request quality, code cleanliness, and daily standup fluency for 14 days at zero financial risk.',
  'Flexible Pod Scaling':
    'Add frontend, mobile, or QA bandwidth at sprint boundaries or scale down cleanly with a simple 2-week notice.',

  // About Philosophy Checkmarks
  'Guaranteed 4+ hr live EST/CST/PST overlap':
    'Engineers align schedules so your US team never loses an entire day waiting for asynchronous Slack replies.',
  'Daily Slack updates & Loom sprint demos':
    'Structured async updates plus short Loom video walkthroughs document every completed user story clearly.',
  'US-enforceable Mutual NDA signed Day 1':
    'Executed within 2 hours of outreach so specs, cap tables, and private GitHub repos stay legally protected.',
  '14-day risk-free trial on every squad':
    'Verify communication, velocity, and pull-request quality inside your real codebase before paying anything long term.',

  // Enterprise Security Points (12 items)
  'Hardware MFA enforced on GitHub, AWS/GCP, and Jira':
    'Every developer account authenticates with physical security keys or strict SSO policies before touching repositories.',
  'Least-privilege IAM roles scoped per environment':
    'Engineers access isolated staging tokens by default; production deploy roles require explicit approval gates.',
  'Automated key rotation and secret vault management':
    'API secrets live exclusively in AWS Secrets Manager, Vault, or GitHub Actions Secrets, never hardcoded in `.env` files.',
  'Encrypted VDI / managed workstation development environments':
    'Client source code stays inside encrypted cloud workspaces or endpoint-managed laptops with zero unencrypted exports.',
  'Static code analysis and branch protection before merge':
    'Direct pushes to `main` are blocked; static linting and peer review checks run automatically on every branch.',
  'Automated daily encrypted backups with isolated staging data':
    'Staging environments use anonymized synthetic seed records while production databases retain point-in-time recovery.',
  'Signed Business Associate Agreements (BAAs) for HealthTech':
    'Full HIPAA administrative and technical safeguards executed for US patient portals, telehealth, and EHR integrations.',
  'Immutable audit logs and AES-256 data-at-rest encryption':
    'All user mutations and database snapshots are encrypted via KMS and written to append-only audit streams.',
  'GDPR & CCPA data residency segmentation controls':
    'Regional hosting pinning (e.g., AWS Frankfurt or US-East) and automated user deletion (DSAR) pipelines built cleanly.',
  'Automated Snyk / Dependabot CVE scans in CI pipelines':
    'Continuous dependency auditing flags vulnerable npm/PyPI packages automatically and blocks high-severity merges.',
  'Pre-release OWASP Top 10 API security verification':
    'Inputs validated strictly via Zod/Pydantic schemas with parameterized SQL queries to prevent injection attacks.',
  'Strict CORS, CSP, and rate-limiting middleware patterns':
    'API gateways enforce strict origin policies, Content Security Policy headers, and Redis sliding-window rate limits.',

  // Engineering Standards Cards (3 items)
  'Dual-Reviewer Pull Requests':
    'No code enters `main` without typed lint checks passing plus both peer review and Principal Architect sign-off.',
  'Shift-Left Automated QA':
    'Playwright E2E regression tests and Jest API contract checks catch edge-case breaks before code even reaches staging.',
  'CI/CD & Observability Hygiene':
    'Automated preview deployments, reversible database migrations, and real-time Sentry/Datadog error monitoring keep releases calm.',

  // Global Delivery Centers (4 Hubs)
  'US EASTERN (EST / EDT)':
    'Direct real-time sync every morning for New York, Boston, Atlanta, and Miami product teams with zero overnight backlog stalls.',
  'US CENTRAL & MOUNTAIN (CST / MST)':
    'Aligned daily standups for Austin, Chicago, Dallas, and Denver founders with automated overnight feature commits.',
  'US PACIFIC (PST / PDT)':
    'Morning overlap for San Francisco, San Jose, and Seattle startups plus structured evening Loom handoffs before overnight sprints.',
  'UK, EUROPE & UAE (GMT / CET / GST)':
    'Full workday collaboration across London, Berlin, Munich, and Dubai under strict GDPR and regional hosting compliance.',

  // Dedicated Developers US Cards
  '48-Hour Deployment':
    'Pre-screened senior React, Node.js, Python, and Flutter developers interview within 24 hours and join Slack/GitHub by Day 2.',
  '$15–$20/hr USD':
    'Transparent flat hourly rates ($2,400–$3,200/mo full time) with zero recruiter fees, payroll taxes, or long-term lock-ins.',

  // Contact Next Steps
  '01 · 2 HRS':
    'Mutual US-enforceable NDA counter-signed and returned within 2 business hours so technical specs stay protected.',
  '02 · 24 HRS':
    'Focused 30-minute discovery call with CTO Paras Hirani reviewing architecture risks, stack goals, and squad sizing.',
  '03 · 36 HRS':
    'Matched senior engineer resumes, milestone breakdown, and exact USD burn estimate delivered to your inbox.',
  '04 · 48 HRS':
    'Dedicated developers join your Slack, Jira, and GitHub workspace and ship verified Sprint 1 commits.',
};

const BLOG_PREFIX_MEANINGS: Record<string, string> = {
  'Guaranteed Time Zone Overlap':
    'Synchronized daily working hours prevent 24-hour feedback loops and unblock architectural decisions live on Slack or Zoom.',
  'Enforceable Mutual NDA & IP Assignment':
    'Work-Made-for-Hire contracts under US jurisdiction ensure every commit inside your repository belongs 100% to your company.',
  'Principal Architect Oversight':
    'Senior systems architects audit pull requests, schema design, and CI/CD gates on every sprint to prevent technical debt.',
  'Transparent USD Pricing':
    'Flat hourly rates exclude agency markups, benefits overhead, and bench fees, keeping engineering budgets predictable.',
  'Evolving Product Roadmaps':
    'Dedicated pods pivot sprint priorities alongside customer discovery without slow fixed-scope change-order negotiations.',
  'Direct Team Integration':
    'Developers join your internal Slack, GitHub, and Jira boards directly so knowledge stays inside your company.',
  'Lower Long-Term Burn':
    'Save $120K+ annually per senior role compared to US metro salaries while maintaining senior-grade architectural rigor.',
  'Explicit Work-Made-for-Hire & IP Assignment':
    'US-standard legal language vests all source code, migrations, and documentation solely in your corporate entity.',
  'Direct Repository Custody':
    'Commits land directly inside your company-owned GitHub or GitLab organization under MFA and branch protections.',
  'Day-One Mutual Non-Disclosure Agreement':
    'Bilateral legal protection executed within 2 hours before sharing product specs, Figma prototypes, or credentials.',
  'Identify High-Contention Endpoints':
    'Profiling P99 latency isolates database lock bottlenecks and heavy reporting queries for targeted Redis + replica scaling.',
  'Enforce Contract-First TypeScript APIs':
    'Shared TypeScript and Zod schemas synchronize frontend and backend contracts so breaking API changes fail at build time.',
  'Automate Canary Deploys & Playwright Suites':
    'End-to-end automated smoke tests run across canary environments before cutting over production customer traffic.',
  'Morning EST/PST Live Standups':
    'Daily 15-minute live video calls align acceptance criteria, clear edge cases, and keep distributed squads cohesive.',
  'Focused Deep-Work Execution':
    'Four-plus uninterrupted build hours overnight produce cleaner abstractions, stronger unit tests, and fewer context switches.',
  'Dawn Ready-to-Merge Pull Requests':
    'Your morning starts with Principal-Architect-reviewed pull requests, passing CI badges, and a concise Loom walkthrough.',
  'Role-Based Access & SSO Enforcement':
    'Hardware MFA, SSO, and least-privilege IAM roles prevent unauthorized credential exposure across cloud accounts.',
  'Mandatory Pull Request Approvals':
    'GitHub branch rules enforce dual-reviewer sign-off and immutable merge histories required by SOC2 auditors.',
  'Automated Dependency & Secret Scanning':
    'CI workflows block leaked secrets and critical CVEs before code is ever deployed to staging or production.',
  'Encrypted Secrets & Data Segregation':
    'AES-256 KMS encryption and strict tenant ID isolation protect regulated customer records across every environment.',
};

export function getVerbalization(key: string, fallbackContext?: string): string {
  if (VERBALIZATIONS[key]) {
    return VERBALIZATIONS[key];
  }
  const colonIdx = key.indexOf(':');
  if (colonIdx > 0) {
    const prefix = key.slice(0, colonIdx).trim();
    if (BLOG_PREFIX_MEANINGS[prefix]) {
      return BLOG_PREFIX_MEANINGS[prefix];
    }
  }
  return (
    fallbackContext ||
    `${key}: verified standard backed by our 48-hour onboarding, US Mutual NDA, and Principal Architect review.`
  );
}
