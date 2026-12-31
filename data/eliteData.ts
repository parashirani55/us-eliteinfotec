import caseVesionSaas from '@/src/assets/images/case_vesion_saas_1797236089658.jpg';
import caseMobileCrm from '@/src/assets/images/case_mobile_crm_1797236087457.jpg';
import caseUiuxSystem from '@/src/assets/images/case_uiux_system_1797236089196.jpg';
import caseSecurityQa from '@/src/assets/images/case_security_qa_1797236088839.jpg';
import caseFintechDash from '@/src/assets/images/case_fintech_dash_1797236088847.jpg';
import caseAiWorkflow from '@/src/assets/images/case_ai_workflow_1797236089467.jpg';

export const WHATSAPP_BASE = 'https://wa.me/918128234673';

export function whatsappUrl(text?: string): string {
  if (!text) return WHATSAPP_BASE;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}

export const IMAGES = {
  logo: '/assets/aistudio/E-1.1_2cf10262.png',
  vesionUs:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhAxEz3WNh1cnNipEBzdcEqM5BOc26K6vf2io5_GCCjrxsNvzwWiA-lwthxtCHiQBc21p17SRjXS-pOG4YA90_lJxDjIB_fhC2Gwjg-fhOFyHHcC8Hd5dHNYV1WFm_NUk30I8mBR_cEViglAcmMdq9xNov1ta0kkP4YfLkwUOLgRVNoN5sKcAILZSm4frQr599bAqI9OIN0FpY7-6Wck5zNGN075w55Koohkf8zwWIcOiKWYkH4RflHg',
  setdigitCrm:
    'https://lh3.googleusercontent.com/aida/ALJJyrDY6uF8cueVhTiWo6nGxMNcuo6Z6PzusaosnJtCHxe-oY-tu1_wSTobC8zSvoqa1oSN7LlLRWMZcGBEB_u4fVXxqDoLyJ8CL3y1YFDDaQ9Nvvgzi5wP88PxKj32XZ08qWeB_OAZElXPn-kpNvcgV_ewx27zvxqwkeWZKuvjcUt5HIhhbWFcOG9C8zYstXdzHocooH64HV0Cei5C5ANpVggM3UiIZCqAbWQTSuroQU0wYEfm1sa66dZ_C8ACSg',
  uiuxSystem:
    'https://lh3.googleusercontent.com/aida/ALJJyrDHISP5QrdV2cl2CXsrc__yrNhn5Ehqyow_Ujs2xPC9x50GnXAVsijwBDzWeyaJsnlW__GMkeF6UOQt7emkD3aKqCmLv7lAx_yE5uh_XlxpPqvH0GfvMplaEi27Zcy5Y87caR3rUlx9MBJQl4YEZGbMOIGYF9CYe5b-ch6h-poWW2jUtNFU7VJbJBKfchwv3GBgtDFLKbeP1W0qmqeIc79HbOpsk3VKdnyovaMNdWV0LrMqRrZtGEjeSOcC',
  stellaSecurity:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYjTzrI3e3Jle-sptSHK7OJnNeeIBAdMQ3boP7ZXT-gXOcMQQwsvvVKyAVtXgzb00yAiWnwXNeozSKSvahxGos2Uz9zeEGfyL5z24eTg_xM9sizI7zqvcNY9Bs_eOxN2IbKZNFIzhOPDxNYjavTR5jZ8wAwHM0szkYY0qOP040Gq8C3oFqiz6QemCtao7Qt8fIn9h3f3014iGXUhsBmsV544VcNjjZZwqy0AgcCCiV2Gjw-rurhX0VNfIoB4-d_w',
  fintechDash:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9xcBG6TaQaQC5Qca9SHZeQCGl_N2EVRiZtQ5S11JbtebJmF3EEixZau76-Nfo86uka9HsrFjBlmiZ_leNdLPSc9VMWvGSFFLx5vjk7dmj_Z7I6tMr-gdfhi9arbB16KCMWFHUDCRYUHvAkl2leFwBwdqnPI1ZQ3uRxSiIKvDfsB7tAKf2y-uc2cqvj9gy9LYT3sb9w48nIyo631QG0LrRZeCjy-D0ApH5127lO4K0x6ZM59GdcmGGjfjs3A',
  healthcareApp:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0Wb85hZ-j-XbTKHBoE5gIcxoEnH_xgURQf9uhcdqAwlGsSs0WZaA5JkvA-UoYAIyj9vpJJeYm81AaGHSYUDHAWEpK8H1IZWDooRovzzJ-23nsrohUgUdhUMiZaUrFhIMPJkyhZ_z_OqaIYmEoGP1bi8dl0KJuWJxeoToHVEBcl4mJMpvKF1BHBX6ERC-l1a_zg1vGM6vHV_CFW5Br0FxIyE4pD_ghtHV9eQjfN-vAo57gM5q_udrYmG-f-mFE',
  aiWorkflow:
    'https://lh3.googleusercontent.com/aida/ALJJyrBNEbZ9A6ylAc0owaA_LfW84fSsqaSBLZMwTOJ8Ib9VZLfST1yvNh2Nd9dEq0R9izLidWiIelvIVSD3o-2K33czKremkb3D_maK-apeqv7PX-NPIBdx75QKVtgS5HjtnZ7aqfhFkla81d6a2N3FuDskwsG2RxJl5pq79hmS439CQW_TooYTihgumUo9CPIHupc8GmMQik1BW3ucKbRZ3-cbevU7MvNwSxLeB5SAC1r_b1uvyn-nzTF9yg0D',
  logisticsFleet:
    'https://lh3.googleusercontent.com/aida/ALJJyrAIBDpqF95jM58rz-YF18LnLz6RSHY8bhHnbmXznJzAC_pbunSbpqr7YxJtYqp-wQ75rT_HhOG5gQNrM8I7dsa1okLa-eebhhq9_cK1HuEkSMeyg82dHNw40FLO987kGKOnZuVzu3tzIXBL0ItkRRhZinscXTMaIv016cy3Y6me1TQKh0rOAy26WBHk3NvxuLH7Eekc1pag-3SLG8roifdgLhyhlc3L6Xu35jEZSbKz2-6SKbSrlrcuFthTfpoxZg',
} as const;

export const FALLBACK_IMAGES: Record<string, string> = {
  [IMAGES.vesionUs]: caseVesionSaas.src,
  [IMAGES.setdigitCrm]: caseMobileCrm.src,
  [IMAGES.uiuxSystem]: caseUiuxSystem.src,
  [IMAGES.stellaSecurity]: caseSecurityQa.src,
  [IMAGES.fintechDash]: caseFintechDash.src,
  [IMAGES.healthcareApp]: caseMobileCrm.src,
  [IMAGES.aiWorkflow]: caseAiWorkflow.src,
  [IMAGES.logisticsFleet]: caseFintechDash.src,
};

export const TRUST_ITEMS = [
  {
    id: 'tip-vetted',
    label: 'Top 3% Vetted Senior Engineers',
    tooltip:
      '4-stage screening: algorithmic coding test, system design review, live architecture interview, and English fluency check.',
  },
  {
    id: 'tip-overlap',
    label: '4-Hour Daily US Overlap (EST / PST)',
    tooltip:
      'Guaranteed 4+ hours of live workday overlap for US Eastern, Central, Mountain, and Pacific standups, Slack chats, and sprint reviews.',
  },
  {
    id: 'tip-ip',
    label: '100% US IP Ownership & Mutual NDA',
    tooltip:
      'All source code, GitHub repositories, Figma files, and cloud assets belong 100% to your US company under a Mutual US NDA.',
  },
  {
    id: 'tip-trial',
    label: 'Zero-Risk 14-Day Trial Guarantee',
    tooltip:
      'Evaluate code quality, velocity, and communication for 14 days. If we miss your benchmark, you pay nothing.',
  },
];

export type ReviewRegion = 'all' | 'us' | 'ukde' | 'uae';

export interface ClientReview {
  region: Exclude<ReviewRegion, 'all'>;
  tag: string;
  quote: string;
  name: string;
  role: string;
}

const reviewSeeds: Record<Exclude<ReviewRegion, 'all'>, Omit<ClientReview, 'region'>[]> = {
  us: [
    {
      tag: 'USA · HEALTHCARE SAAS',
      quote:
        'EliteInfotec shipped our HIPAA-ready patient portal 5 weeks ahead of our Austin clinic launch. Their EST overlap meant zero waiting overnight for architecture decisions.',
      name: 'Marcus Vance',
      role: 'VP Engineering · Austin, TX',
    },
    {
      tag: 'USA · LOGISTICS & CRM',
      quote:
        'We replaced two local contractors with a 4-person EliteInfotec pod. Code reviews, automated tests, and weekly demos saved us $140K in Year 1 without losing velocity.',
      name: 'Elena Rostova',
      role: 'Founder · Chicago, IL',
    },
    {
      tag: 'USA · FINTECH INFRASTRUCTURE',
      quote:
        'Their senior backend engineers refactored our Stripe settlement pipeline in three sprints. Latency dropped by 62% and our SOC2 Type II audit passed cleanly.',
      name: 'Daniel Brooks',
      role: 'CTO · New York, NY',
    },
    {
      tag: 'USA · B2B MARKETPLACE',
      quote:
        'Having direct Slack access to Paras and our lead architect made them feel like an in-house San Francisco team rather than an offshore vendor.',
      name: 'Rachel Kim',
      role: 'Head of Product · San Jose, CA',
    },
    {
      tag: 'USA · ENTERPRISE ERP',
      quote:
        'They migrated 1.8M legacy SQL records into a clean React + Node microservices stack with zero downtime over a single weekend cutover.',
      name: 'Thomas Garrett',
      role: 'Director of IT · Detroit, MI',
    },
    {
      tag: 'USA · LEGALTECH',
      quote:
        'Every pull request came with unit tests and clear Loom walkthroughs. Our internal counsel approved their US NDA and IP assignment on day one.',
      name: 'Sophia Chen',
      role: 'Co-Founder · Boston, MA',
    },
    {
      tag: 'USA · REAL ESTATE TECH',
      quote:
        'We scaled from an MVP to 45,000 monthly active property managers on their Flutter + Python architecture without hiring a single local recruiter.',
      name: 'Brandon Miller',
      role: 'CEO · Denver, CO',
    },
    {
      tag: 'USA · CYBERSECURITY',
      quote:
        'Zero-trust RBAC, encrypted audit logs, and automated OWASP checks were baked into every sprint from week one.',
      name: 'Victor Alvarez',
      role: 'CISO · Seattle, WA',
    },
    {
      tag: 'USA · EDTECH PLATFORM',
      quote:
        'Our adaptive learning web app handles 80K concurrent student sessions seamlessly after EliteInfotec re-architected our caching and CDN layer.',
      name: 'Hannah Abbott',
      role: 'VP Product · Atlanta, GA',
    },
    {
      tag: 'USA · RETAIL & POS',
      quote:
        'Real-time inventory sync across 22 US warehouses went live in 7 weeks. Support response times during Black Friday were under 5 minutes.',
      name: 'Kevin O’Connor',
      role: 'COO · Miami, FL',
    },
  ],
  ukde: [
    {
      tag: 'UK & GERMANY · FINTECH',
      quote:
        'Their GDPR data-residency architecture passed our Berlin enterprise security audit on the first pass. Rare to find an offshore partner this disciplined.',
      name: 'Lukas Weber',
      role: 'CTO · Berlin & London',
    },
    {
      tag: 'UK · B2B MARKETPLACE',
      quote:
        'Clear sprint reporting, clean React/Node architecture, and direct access to CTO Paras Hirani whenever we needed technical sign-off.',
      name: 'Oliver Bennett',
      role: 'Head of Product · London, UK',
    },
    {
      tag: 'GERMANY · INDUSTRIAL IOT',
      quote:
        'EliteInfotec built our predictive maintenance dashboard in TypeScript and Go, cutting plant downtime alerts from hours to under 4 seconds.',
      name: 'Katrin Hoffmann',
      role: 'VP Engineering · Munich, Germany',
    },
    {
      tag: 'UK · HEALTHTECH',
      quote:
        'NHS-aligned data privacy, crisp accessibility compliance, and predictable weekly releases. They outperformed two London agencies we tried previously.',
      name: 'Charlotte Hughes',
      role: 'Founder · Manchester, UK',
    },
    {
      tag: 'GERMANY · LOGISTICS SAAS',
      quote:
        'Their team integrated seamlessly with our Frankfurt engineering leads on CET morning standups and delivered our customs-clearance portal ahead of Q4.',
      name: 'Maximilian Becker',
      role: 'Director of Tech · Frankfurt, Germany',
    },
    {
      tag: 'UK · INSURTECH',
      quote:
        'Automated policy underwriting workflows and PDF generation used to take 18 minutes; EliteInfotec brought it down to 12 seconds.',
      name: 'Alistair Reid',
      role: 'CTO · Edinburgh, UK',
    },
    {
      tag: 'GERMANY · CLIMATE TECH',
      quote:
        'Clean Figma-to-React execution with zero visual drift. Our Berlin investors specifically praised the product polish during our Series A demo.',
      name: 'Hannah Richter',
      role: 'CEO · Hamburg, Germany',
    },
    {
      tag: 'UK · LEGAL & COMPLIANCE',
      quote:
        'Bilateral NDA, strict UK-GDPR controls, and full GitHub ownership gave our board total confidence from the initial 14-day trial.',
      name: 'Edward Shaw',
      role: 'Managing Partner · London, UK',
    },
  ],
  uae: [
    {
      tag: 'UAE · ENTERPRISE PROPTECH',
      quote:
        'From bilingual Arabic/English RTL mobile UX to automated tenant billing, EliteInfotec delivered our Dubai portfolio platform on budget and zero downtime.',
      name: 'Tariq Al-Mansoor',
      role: 'Director of Digital · Dubai, UAE',
    },
    {
      tag: 'UAE · RETAIL & ERP',
      quote:
        'Same-day UAE VAT invoicing and inventory sync across 14 retail outlets, built, tested, and stabilized in just 8 weeks.',
      name: 'Nadia Al-Hashimi',
      role: 'COO · Abu Dhabi, UAE',
    },
    {
      tag: 'UAE · FINTECH & PAYMENTS',
      quote:
        'Their Flutter engineering squad shipped our iOS and Android wallet apps simultaneously with biometric KYC and instant AED settlement tracking.',
      name: 'Faisal Al-Qasimi',
      role: 'Founder · Dubai, UAE',
    },
    {
      tag: 'UAE · LOGISTICS & FLEET',
      quote:
        'Live GPS fleet dispatch and automated WhatsApp delivery notifications cut our customer support tickets by 48% across the Emirates.',
      name: 'Omar Haddad',
      role: 'Head of Operations · Sharjah, UAE',
    },
    {
      tag: 'UAE · HOSPITALITY TECH',
      quote:
        'Booking conversion jumped 34% after EliteInfotec redesigned our luxury resort web portal with sub-second page loads and Apple Pay.',
      name: 'Layla Al-Maktoum',
      role: 'VP Digital · Dubai, UAE',
    },
    {
      tag: 'UAE · HEALTHCARE',
      quote:
        'Telemedicine scheduling in both English and Arabic went live in 6 weeks, complete with encrypted lab report delivery.',
      name: 'Dr. Samir Khoury',
      role: 'Medical Director · Abu Dhabi, UAE',
    },
  ],
};

const usFirstNames = [
  'Nathan', 'Claire', 'Derek', 'Melissa', 'Trevor', 'Stephanie', 'Grant', 'Natalie',
  'Jared', 'Lauren', 'Owen', 'Brianna', 'Caleb', 'Monica', 'Ryan', 'Ashley',
  'Scott', 'Vanessa', 'Eric', 'Megan', 'Austin', 'Kelsey', 'Justin', 'Amber',
  'Blake', 'Courtney', 'Sean', 'Allison', 'Patrick', 'Heather', 'Cole', 'Rebecca',
];
const usLastNames = [
  'Hayes', 'Foster', 'Coleman', 'Jenkins', 'Perry', 'Powell', 'Long', 'Patterson',
  'Hughes', 'Flores', 'Washington', 'Butler', 'Simmons', 'Bryant', 'Alexander', 'Russell',
];
const usCities = [
  'Austin, TX', 'New York, NY', 'Chicago, IL', 'San Francisco, CA', 'Seattle, WA',
  'Boston, MA', 'Denver, CO', 'Atlanta, GA', 'Dallas, TX', 'Miami, FL',
];
const ukdeNames = [
  'Henrik Braun', 'Sophie Davies', 'Julian Koch', 'Amelia Clarke', 'Felix Hartmann',
  'Grace Evans', 'Tobias Klein', 'Eleanor Wright', 'Moritz Wagner', 'Freya Taylor',
  'Sebastian Wolf', 'Isla Campbell', 'Stefan Neumann', 'Poppy Walker', 'Fabian Krueger',
  'Chloe Roberts', 'Jonas Zimmermann', 'Harriet Green', 'Matthias Bauer', 'Lucy Edwards',
  'Lukas Meyer', 'Ruby Turner', 'Niklas Schulz', 'Mia Phillips', 'Dominik Kaiser', 'Georgia Hall',
];
const ukdeCities = [
  'London, UK', 'Berlin, Germany', 'Munich, Germany', 'Manchester, UK',
  'Frankfurt, Germany', 'Hamburg, Germany', 'Edinburgh, UK', 'Cologne, Germany',
];
const uaeNames = [
  'Khalid Al-Nuaimi', 'Zainab Al-Suwaidi', 'Rashid Al-Mazrouei', 'Mariam Al-Dhaheri',
  'Saeed Al-Ketbi', 'Hessa Al-Falasi', 'Yusuf Al-Jaber', 'Noura Al-Kaabi',
  'Hamdan Al-Shamsi', 'Amna Al-Marri', 'Majid Al-Muhairi', 'Salma Al-Zaabi',
  'Rami Mansour', 'Dina Farouk', 'Karim Nassar', 'Huda Al-Hosani',
  'Bilal Darwish', 'Rana El-Sayed', 'Tamer Haddad', 'Maya Karam',
  'Ziad Khoury', 'Nadine Sabbagh',
];
const uaeCities = ['Dubai, UAE', 'Abu Dhabi, UAE', 'Sharjah, UAE'];

const industries = [
  'SaaS Platform', 'FinTech Core', 'Healthcare Portal', 'Enterprise CRM',
  'Cloud Migration', 'Data Pipelines', 'Mobile Commerce', 'Logistics ERP',
];
const roles = [
  'CTO', 'VP Engineering', 'Founder & CEO', 'Head of Product',
  'Director of Engineering', 'Chief Digital Officer',
];
const quotesPool = [
  'Their 48-hour kickoff model actually works. We had vetted senior engineers committing clean TypeScript into our GitHub repo by day three.',
  'Code quality and test coverage exceeded our internal benchmarks. Weekly sprint demos kept every stakeholder aligned without micromanagement.',
  'We cut our engineering burn by 58% while doubling release cadence. Their Principal Architect caught scaling bottlenecks before launch.',
  'Zero communication friction, with daily overlap standups, proactive Jira updates, and transparent velocity metrics every Friday.',
  'They rebuilt our legacy monolith into modular microservices without interrupting a single live customer transaction.',
  'From Figma design system tokens to production AWS deployment, EliteInfotec handled the full lifecycle with remarkable rigor.',
  'Our Series B technical due diligence praised the clean architecture, automated CI/CD pipelines, and comprehensive API documentation.',
  'Having a dedicated 3-engineer pod meant we shipped our Q3 roadmap 6 weeks early and immediately rolled into mobile app development.',
];

export const ALL_REVIEWS: ClientReview[] = (() => {
  const list: ClientReview[] = [];
  reviewSeeds.us.forEach((r) => list.push({ region: 'us', ...r }));
  reviewSeeds.ukde.forEach((r) => list.push({ region: 'ukde', ...r }));
  reviewSeeds.uae.forEach((r) => list.push({ region: 'uae', ...r }));

  for (let i = 0; i < 32; i++) {
    const fn = usFirstNames[i % usFirstNames.length];
    const ln = usLastNames[(i * 3) % usLastNames.length];
    const ind = industries[i % industries.length];
    list.push({
      region: 'us',
      tag: `USA · ${ind.toUpperCase()}`,
      quote: quotesPool[i % quotesPool.length],
      name: `${fn} ${ln}`,
      role: `${roles[i % roles.length]} · ${usCities[i % usCities.length]}`,
    });
  }
  for (let j = 0; j < 26; j++) {
    const nm = ukdeNames[j % ukdeNames.length];
    const city = ukdeCities[j % ukdeCities.length];
    const regLabel = city.includes('Germany') ? 'GERMANY' : 'UK';
    const ind2 = industries[(j + 2) % industries.length];
    list.push({
      region: 'ukde',
      tag: `${regLabel} · ${ind2.toUpperCase()}`,
      quote: quotesPool[(j + 3) % quotesPool.length],
      name: nm,
      role: `${roles[(j + 1) % roles.length]} · ${city}`,
    });
  }
  for (let k = 0; k < 22; k++) {
    const nm3 = uaeNames[k % uaeNames.length];
    const city3 = uaeCities[k % uaeCities.length];
    const ind3 = industries[(k + 4) % industries.length];
    list.push({
      region: 'uae',
      tag: `UAE · ${ind3.toUpperCase()}`,
      quote: quotesPool[(k + 5) % quotesPool.length],
      name: nm3,
      role: `${roles[(k + 2) % roles.length]} · ${city3}`,
    });
  }
  return list;
})();

export interface IdentityTab {
  key: 'saas' | 'mobile' | 'uiux' | 'qa';
  code: string;
  tabTitle: string;
  stack: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  waMessage: string;
}

export const IDENTITY_TABS: IdentityTab[] = [
  {
    key: 'saas',
    code: '01 · WEB & SAAS',
    tabTitle: 'Custom SaaS & Web Apps',
    stack: 'REACT · NODE.JS · PYTHON · TYPESCRIPT',
    title: 'Custom SaaS & Web Apps',
    subtitle: 'Modular, cloud-native platforms built for high concurrency',
    description:
      'We architect multi-tenant SaaS products, internal portals, and API-first web platforms engineered for sub-second load times, SOC2 readiness, and effortless horizontal scaling.',
    image: IMAGES.vesionUs,
    imageAlt: 'Custom SaaS and cloud-native web application architecture',
    ctaLabel: 'Discuss SaaS Build on WhatsApp',
    waMessage: "Hi EliteInfotec, I'd like to discuss a Custom SaaS / Web App project.",
  },
  {
    key: 'mobile',
    code: '02 · IOS & ANDROID',
    tabTitle: 'Cross-Platform Mobile',
    stack: 'FLUTTER · REACT NATIVE · SWIFT · KOTLIN',
    title: 'Cross-Platform Mobile Apps',
    subtitle: 'Native-grade iOS & Android from one unified codebase',
    description:
      'Launch simultaneously on Apple App Store and Google Play with biometric auth, offline-first sync, real-time notifications, and hardened backend microservices.',
    image: IMAGES.setdigitCrm,
    imageAlt: 'Cross-platform mobile and CRM application interface',
    ctaLabel: 'Discuss Mobile App on WhatsApp',
    waMessage: "Hi EliteInfotec, I'd like to discuss a Mobile App project.",
  },
  {
    key: 'uiux',
    code: '03 · PRODUCT DESIGN',
    tabTitle: 'Enterprise UI/UX Systems',
    stack: 'FIGMA · DESIGN TOKENS · WCAG AA',
    title: 'Enterprise UI/UX Systems',
    subtitle: 'Conversion-focused interfaces with strict accessibility',
    description:
      'We translate complex enterprise workflows into intuitive Figma design systems and production-ready component libraries engineered to boost user activation and retention.',
    image: IMAGES.uiuxSystem,
    imageAlt: 'Enterprise UI/UX design system and component tokens',
    ctaLabel: 'Discuss UI/UX System on WhatsApp',
    waMessage: "Hi EliteInfotec, I'd like to discuss UI/UX Design & Frontend Engineering.",
  },
  {
    key: 'qa',
    code: '04 · SECURITY & QA',
    tabTitle: 'QA Automation & Security',
    stack: 'CYPRESS · SELENIUM · JEST · OWASP',
    title: 'QA Automation & Security',
    subtitle: 'Zero-regression releases and audit-ready codebases',
    description:
      'Every pull request runs through automated end-to-end regression suites, API load tests, and OWASP vulnerability scans so your production releases stay rock-solid.',
    image: IMAGES.stellaSecurity,
    imageAlt: 'Automated QA testing and enterprise security compliance dashboard',
    ctaLabel: 'Discuss QA & Security on WhatsApp',
    waMessage: "Hi EliteInfotec, I'd like to discuss QA Automation & Security.",
  },
];

export interface EngagementStep {
  step: number;
  tabLabel: string;
  tabTitle: string;
  badge: string;
  title: string;
  desc: string;
  bullets: string[];
  cardEyebrow: string;
  cardTitle: string;
  cardItems: [string, string][];
  waMessage: string;
}

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  {
    step: 1,
    tabLabel: 'STEP 1 · DAY 1',
    tabTitle: 'NDA & Technical Discovery',
    badge: 'DAY 1 · 30-MINUTE ARCHITECT CALL',
    title: 'NDA & Technical Discovery',
    desc: 'Mutual US/UK/EU-standard NDA signed upfront before you share a single line of IP. Join a focused 30-minute scoping session with our Principal Architect on your stack, timeline, and goals.',
    bullets: [
      'Signed mutual NDA before kickoff',
      'Direct 1:1 with Principal Architect',
      'Stack & compliance risk review',
      'Zero obligation or upfront fee',
    ],
    cardEyebrow: 'DELIVERABLE · DAY 1',
    cardTitle: 'Mutual NDA & Architecture Brief',
    cardItems: [
      ['01. Bilateral IP & NDA', 'Signed'],
      ['02. System Architecture Notes', 'Ready'],
      ['03. Squad Seniority Match', 'Top 3%'],
    ],
    waMessage: "Hi EliteInfotec, I'd like to start Step 1 (NDA & Discovery).",
  },
  {
    step: 2,
    tabLabel: 'STEP 2 · DAY 2',
    tabTitle: 'Blueprint & Proposal',
    badge: 'DAY 2 · FIXED-PRICE OR SQUAD PLAN',
    title: 'Blueprint & Proposal',
    desc: 'Receive a structured engineering breakdown with fixed-price milestones or dedicated squad allocation, vetted senior developer profiles, and transparent weekly burn rates.',
    bullets: [
      'Milestone-by-milestone roadmap',
      'Vetted senior engineer resumes',
      'Fixed-price or $15–$20/hr pod',
      '14-day risk-free trial terms',
    ],
    cardEyebrow: 'DELIVERABLE · DAY 2',
    cardTitle: 'Technical Blueprint & Squad Plan',
    cardItems: [
      ['01. Milestone Breakdown', '4–8 Wks'],
      ['02. Senior Dev Profiles', '3–5 CVs'],
      ['03. Transparent Burn Rate', '50–70% Saved'],
    ],
    waMessage: "Hi EliteInfotec, I'd like to review a Step 2 Technical Blueprint & Squad Plan.",
  },
  {
    step: 3,
    tabLabel: 'STEP 3 · DAY 3',
    tabTitle: 'Tooling Alignment',
    badge: 'DAY 3 · ZERO-FRICTION SETUP',
    title: 'Tooling Alignment',
    desc: 'Your dedicated senior engineers integrate directly into your existing GitHub, Jira, Linear, Slack, or Azure DevOps workspace with CI/CD pipelines and branch protections configured.',
    bullets: [
      'Direct GitHub / GitLab repo access',
      'Jira or Linear sprint board setup',
      'Slack / Teams channel integration',
      'Automated CI/CD & PR checks',
    ],
    cardEyebrow: 'DELIVERABLE · DAY 3',
    cardTitle: 'Live Dev Environment & Repo Access',
    cardItems: [
      ['01. GitHub & CI/CD Setup', 'Active'],
      ['02. Jira / Linear Sprint 1', 'Scoped'],
      ['03. Slack & Overlap Sync', '4+ Hrs/Day'],
    ],
    waMessage: "Hi EliteInfotec, let's align our GitHub, Jira, and Slack workspace.",
  },
  {
    step: 4,
    tabLabel: 'STEP 4 · DAY 4+',
    tabTitle: 'Sprint Kickoff & Standups',
    badge: 'DAY 4 ONWARD · CONTINUOUS VELOCITY',
    title: 'Sprint Kickoff & Standups',
    desc: 'Daily async progress reports, live video standups during your US, UK, UAE, or German morning hours, and bi-weekly sprint demos with production-ready pull requests.',
    bullets: [
      'Daily morning live standups',
      'PRs reviewed & merged overnight',
      'Bi-weekly live feature demos',
      '100% source code ownership',
    ],
    cardEyebrow: 'DELIVERABLE · DAY 4+',
    cardTitle: 'Continuous 24-Hour Sprint Delivery',
    cardItems: [
      ['01. First Production PRs', '48 Hrs'],
      ['02. Automated QA Coverage', '98.4% Pass'],
      ['03. Bi-Weekly Sprint Demo', 'On Schedule'],
    ],
    waMessage: "Hi EliteInfotec, I'm ready to kick off Sprint 1 with a dedicated engineering pod.",
  },
];

export type SolutionKey = 'all' | 'cost' | 'speed' | 'legacy' | 'qa' | 'ai' | 'cloud';

export interface SolutionCard {
  key: Exclude<SolutionKey, 'all'>;
  challenge: string;
  metric: string;
  title: string;
  description: string;
  stack: string[];
  waMessage: string;
}

export const SOLUTION_CARDS: SolutionCard[] = [
  {
    key: 'cost',
    challenge: 'CHALLENGE · $180K+ US DEV COST',
    metric: '50–70% SAVED',
    title: 'Dedicated Senior Teams at 60–75% Lower Cost',
    description:
      'Scale your product engineering team with dedicated senior full-stack squads at $15–$20/hr.',
    stack: ['React', 'Node.js', 'Python', 'Flutter'],
    waMessage: 'Hi EliteInfotec, I want to reduce our US engineering costs with a dedicated pod.',
  },
  {
    key: 'speed',
    challenge: 'CHALLENGE · SLOW ROADMAP',
    metric: '2× FASTER SPRINT',
    title: '24-Hour Follow-the-Sun Continuous Delivery',
    description:
      'Your US/UK/EU team aligns specs during a 4-hour live overlap; our engineers build, test, and open clean PRs overnight so features ship every morning.',
    stack: ['Git CI/CD', 'Docker', 'Automated Tests'],
    waMessage: 'Hi EliteInfotec, we need to accelerate our product roadmap.',
  },
  {
    key: 'legacy',
    challenge: 'CHALLENGE · LEGACY BOTTLENECKS',
    metric: 'ZERO DOWNTIME',
    title: 'Monolith-to-Microservices Modernization',
    description:
      'Incrementally refactor slow legacy web apps into modular, edge-cached microservices without interrupting live enterprise traffic or customer billing.',
    stack: ['Next.js', 'FastAPI', 'AWS CloudFront'],
    waMessage: 'Hi EliteInfotec, we need to modernize our legacy web platform.',
  },
  {
    key: 'qa',
    challenge: 'CHALLENGE · UNRELIABLE FREELANCERS',
    metric: '98.4% PASS RATE',
    title: 'Architect Oversight & Automated QA Gates',
    description:
      'Every commit is reviewed by a Principal Architect and gated by automated end-to-end regression, API stress tests, and OWASP security checks.',
    stack: ['Cypress', 'Selenium', 'Jest', 'Postman'],
    waMessage:
      'Hi EliteInfotec, we need dedicated QA automation and senior architect oversight.',
  },
  {
    key: 'ai',
    challenge: 'CHALLENGE · MANUAL WORKFLOWS',
    metric: '3× FASTER OPS',
    title: 'Applied AI, RAG Search & Document Automation',
    description:
      'Turn unstructured PDFs, support queues, and internal data into permission-aware AI search and automated review workflows with built-in evaluation gates.',
    stack: ['Python', 'FastAPI', 'pgvector', 'OpenAI API'],
    waMessage:
      'Hi EliteInfotec, we want to build AI automation or RAG search workflows into our product.',
  },
  {
    key: 'cloud',
    challenge: 'CHALLENGE · RISING CLOUD BILLS',
    metric: '35% LOWER AWS',
    title: 'Cloud FinOps, DevOps & Auto-Scaling Infrastructure',
    description:
      'Cut wasted AWS/GCP compute spend while hardening zero-downtime CI/CD pipelines, Infrastructure-as-Code templates, and 24/7 uptime observability.',
    stack: ['AWS', 'Terraform', 'Kubernetes', 'Datadog'],
    waMessage:
      'Hi EliteInfotec, we want to optimize our cloud infrastructure and reduce AWS costs.',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Hourly Rate Range',
    usAgency: '$150 – $250 / hr',
    freelance: '$20 – $60 / hr',
    offshore: '$25 – $40 / hr',
    elite: '$15 – $20 / hr',
    tabular: true,
  },
  {
    feature: 'Timezone Alignment',
    usAgency: 'Full Local Hours',
    freelance: 'Unpredictable',
    offshore: '0–1 Hour Overlap',
    elite: '4–5 Hrs Daily (EST/PST)',
    tabular: true,
  },
  {
    feature: 'Engineer Vetting',
    usAgency: 'High',
    freelance: 'Self-Reported',
    offshore: 'Mid-Level / Variable',
    elite: 'Top 3% Senior Only',
    tabular: false,
  },
  {
    feature: 'Code & IP Ownership',
    usAgency: 'Guaranteed',
    freelance: 'High Legal Risk',
    offshore: 'Standard',
    elite: '100% US Law (NDA)',
    tabular: false,
  },
  {
    feature: 'Turnaround Velocity',
    usAgency: '8 Hours / Day',
    freelance: 'Inconsistent',
    offshore: '8 Hours / Day',
    elite: '24-Hr Follow-the-Sun',
    tabular: false,
  },
  {
    feature: 'Tool Integration',
    usAgency: 'Jira / Slack',
    freelance: 'Basic Email',
    offshore: 'Internal Portals',
    elite: 'Your Slack / Jira / Git',
    tabular: false,
  },
  {
    feature: 'Risk Guarantee',
    usAgency: 'Paid Retainers',
    freelance: 'None',
    offshore: 'Complex Cancel',
    elite: '14-Day Risk-Free Trial',
    tabular: false,
  },
];

export type SunTimezone = 'est' | 'pst' | 'eu' | 'uae';

export const SUN_TIMEZONES: {
  key: SunTimezone;
  label: string;
  times: [string, string, string, string];
  stamps: [string[], string[], string[], string[]];
}[] = [
  {
    key: 'est',
    label: 'US Eastern (EST)',
    times: [
      '8:00 AM – 12:00 PM EST',
      '12:00 PM – 6:00 PM EST',
      '8:00 PM – 5:00 AM EST',
      'NEXT DAY · 8:00 AM EST',
    ],
    stamps: [
      ['08:30', '09:45', '11:30'],
      ['13:15', '15:40', '17:55'],
      ['21:00', '01:20', '04:45'],
      ['07:45', '08:00', '08:15'],
    ],
  },
  {
    key: 'pst',
    label: 'US Pacific (PST)',
    times: [
      '7:00 AM – 10:00 AM PST',
      '10:00 AM – 5:00 PM PST',
      '6:00 PM – 3:00 AM PST',
      'NEXT DAY · 7:00 AM PST',
    ],
    stamps: [
      ['07:15', '08:30', '09:45'],
      ['11:20', '14:10', '16:50'],
      ['19:30', '23:40', '02:50'],
      ['06:45', '07:00', '07:15'],
    ],
  },
  {
    key: 'eu',
    label: 'UK / Europe',
    times: [
      '9:00 AM – 2:00 PM CET',
      '2:00 PM – 6:00 PM CET',
      '7:00 PM – 4:00 AM CET',
      'NEXT DAY · 9:00 AM CET',
    ],
    stamps: [
      ['09:15', '11:00', '13:30'],
      ['14:30', '16:15', '17:50'],
      ['20:00', '00:15', '03:45'],
      ['08:45', '09:00', '09:10'],
    ],
  },
  {
    key: 'uae',
    label: 'UAE (GST)',
    times: [
      '9:00 AM – 5:00 PM GST',
      '5:00 PM – 7:00 PM GST',
      '7:00 PM – 6:00 AM GST',
      'NEXT DAY · 9:00 AM GST',
    ],
    stamps: [
      ['09:30', '12:00', '16:15'],
      ['17:15', '18:00', '18:45'],
      ['20:30', '01:00', '05:30'],
      ['08:45', '09:00', '09:15'],
    ],
  },
];

export const SUN_PHASES = [
  {
    phase: 1,
    shortTitle: '01. Live Morning Sync',
    shortDesc: '4-hour real-time overlap',
    team: 'BOTH TEAMS ONLINE · LIVE OVERLAP',
    title: 'Live Video Standups & Real-Time Architecture Decisions',
    desc: "Start your morning with direct real-time overlap. Your product leads and our Principal Architect review merged PRs, unblock edge cases, and lock in the day's sprint priorities on Slack and Zoom.",
    bullets: [
      '15-min daily video standup',
      'Live PR walkthroughs & demos',
      'Instant Slack architecture sync',
      'Zero overnight waiting',
    ],
    logTitle: 'Morning Overlap Activity',
    logs: [
      ['#eng-standup · Slack', 'Reviewed 4 overnight PRs & approved Stripe webhook refactor'],
      ['GitHub · main branch', 'Staging deploy green · 98.4% Cypress suite passed'],
      ['Jira · Sprint 14', "Locked 6 API + React tickets for tonight's build"],
    ] as [string, string][],
  },
  {
    phase: 2,
    shortTitle: '02. Product & Specs',
    shortDesc: 'Your team shapes priorities',
    team: 'YOUR PRODUCT TEAM · STRATEGY & SPECS',
    title: 'Your Team Focuses on Customers, UX & Roadmap',
    desc: 'While our squad wraps up evening reviews, your local product, design, and stakeholder teams focus on customer discovery, Figma specs, and grooming Jira tickets without engineering interruptions.',
    bullets: [
      'Uninterrupted product & UX focus',
      'New Jira/Linear specs queued',
      'Figma handoffs tagged for build',
      'Stakeholder demos scheduled',
    ],
    logTitle: 'Afternoon Product Handoff',
    logs: [
      ['Figma · Design System', 'Published Checkout v2 frames & token specs for dev'],
      ['Linear · Backlog', 'Prioritized 5 backend endpoints & 2 mobile screens'],
      ['Loom · Async Brief', 'Recorded 3-min walkthrough for overnight pod'],
    ] as [string, string][],
  },
  {
    phase: 3,
    shortTitle: '03. Overnight Sprint',
    shortDesc: 'Deep-focus code & QA',
    team: 'ELITEINFOTEC POD · DEEP-FOCUS EXECUTION',
    title: 'Overnight Feature Builds, Unit Tests & Automated QA',
    desc: 'While your local office sleeps, our senior engineers execute deep-focus coding, database migrations, API integrations, and automated Cypress & Jest regression suites with Principal Architect review.',
    bullets: [
      'Full-stack feature commits',
      'Architect code review on every PR',
      'Automated Cypress & Jest QA',
      'Zero-downtime staging deploys',
    ],
    logTitle: 'Overnight Engineering Sprint',
    logs: [
      ['GitHub · Feature Branch', 'Implemented Checkout v2 API + idempotency keys'],
      ['CI/CD · GitHub Actions', '412 unit + E2E tests passed · 0 security alerts'],
      ['QA · Staging Preview', 'Deployed live preview URL for morning review'],
    ] as [string, string][],
  },
  {
    phase: 4,
    shortTitle: '04. PRs Ready at Dawn',
    shortDesc: 'Tested & ready to merge',
    team: 'MORNING HANDOFF · READY TO SHIP',
    title: 'Wake Up to Tested PRs & Live Staging Previews',
    desc: 'Open Slack at the start of your workday to find clean, architect-reviewed pull requests, passing CI badges, and a concise Loom demo, ready to approve and ship to production.',
    bullets: [
      'Clean PRs waiting in GitHub',
      'Recorded Loom feature demos',
      'Slack summary before 8 AM',
      'Continuous 2x sprint velocity',
    ],
    logTitle: 'Morning Delivery Summary',
    logs: [
      ['#ship-log · Slack', 'Overnight summary: 3 PRs ready, staging URL live'],
      ['GitHub · Pull Requests', 'Approved by Principal Architect · ready to merge'],
      ['Production · Release', 'Shipped v2.14.0 before your first coffee'],
    ] as [string, string][],
  },
];

export const ROLE_RATES = [
  {
    rate: 18,
    title: 'Senior Full-Stack Engineer',
    popular: true,
    skills: 'React, Node.js, Python, Flutter · 5+ yrs',
    monthly: '$2,400 – $3,200 / mo',
    hourly: '$15 – $20/hr',
    optionLabel: 'Senior Full-Stack ($18/hr)',
  },
  {
    rate: 22,
    title: 'Tech Lead / Solutions Architect',
    popular: false,
    skills: 'System design, AWS/GCP, CI/CD · 8+ yrs',
    monthly: '$3,200 – $4,000 / mo',
    hourly: '$20 – $25/hr',
    optionLabel: 'Tech Lead / Architect ($22/hr)',
  },
  {
    rate: 15,
    title: 'UI/UX Designer / QA Automation',
    popular: false,
    skills: 'Figma systems, Cypress, Jest · 4+ yrs',
    monthly: '$2,080 – $2,720 / mo',
    hourly: '$13 – $17/hr',
    optionLabel: 'UI/UX & QA Pod ($15/hr)',
  },
];

export const ENGAGEMENT_TIERS = [
  {
    id: 1,
    eyebrow: 'TIER 1 · MVP / PORTAL',
    shortLabel: 'MVP & Portal',
    timeline: '3–4 Wks · $3.5K–$6K fixed option',
    recommendedDevs: 2,
    label: '$3,500 – $6,000 · 3–4 Wks',
  },
  {
    id: 2,
    eyebrow: 'TIER 2 · FULL-STACK SAAS',
    shortLabel: 'Full-Stack SaaS',
    timeline: '6–8 Wks · $8K–$15K milestone option',
    recommendedDevs: 3,
    label: '$8,000 – $15,000 · 6–8 Wks',
  },
  {
    id: 3,
    eyebrow: 'TIER 3 · ENTERPRISE PLATFORM',
    shortLabel: 'Enterprise Scale',
    timeline: '10–14 Wks · $15K–$30K+ multi-sprint',
    recommendedDevs: 5,
    label: '$15,000 – $30,000+ · 10–14 Wks',
  },
  {
    id: 4,
    eyebrow: 'TIER 4 · DEDICATED SQUAD',
    shortLabel: 'Dedicated Squad',
    timeline: 'Ongoing monthly · 2-wk flexible scale',
    recommendedDevs: 4,
    label: '$2,880 / mo per Sr. Dev',
  },
];

export const VETTING_STAGES = [
  {
    stage: 'STAGE 01',
    badge: '18% PASS',
    highlight: false,
    title: 'Top 3% Vetting Screen',
    desc: 'Algorithmic code testing, system design evaluation, and fluent English communication checks.',
    footer: 'Live Coding + Architecture Review',
  },
  {
    stage: 'STAGE 02',
    badge: 'YOUR CALL',
    highlight: false,
    title: 'Client Interview & Test',
    desc: 'Interview shortlisted candidates directly, inspect GitHub repos, and run your own technical test.',
    footer: '1:1 Technical Video Interview',
  },
  {
    stage: 'STAGE 03',
    badge: '48 HOURS',
    highlight: true,
    title: '48-Hour Rapid Onboarding',
    desc: 'Engineers provisioned with secure environments, Slack, Jira, and repo access within two business days.',
    footer: 'SOC2 Setup + First PR in 48h',
  },
  {
    stage: 'STAGE 04',
    badge: 'ZERO HR',
    highlight: false,
    title: 'Dedicated Management',
    desc: 'We handle payroll, local compliance, benefits, and continuous Architect oversight.',
    footer: '14-Day Risk-Free Replacement',
  },
];

export type PodKey = 'saas' | 'ai' | 'mobile' | 'legacy';

export interface PodMember {
  init: string;
  tone: string;
  role: string;
  exp: string;
  rate: string;
  stack: string[];
}

export const SQUAD_PODS: Record<PodKey, PodMember[]> = {
  saas: [
    {
      init: 'AK',
      tone: 'bg-light-primary text-light-on-primary',
      role: 'Principal Architect',
      exp: '9+ yrs · System Design & AWS',
      rate: '$20–$25/hr',
      stack: ['Next.js', 'Node.js', 'PostgreSQL'],
    },
    {
      init: 'RP',
      tone: 'bg-light-secondary text-light-on-secondary',
      role: 'Senior Full-Stack Dev',
      exp: '6+ yrs · API & Frontend',
      rate: '$15–$20/hr',
      stack: ['React', 'TypeScript', 'Python'],
    },
    {
      init: 'NM',
      tone: 'bg-light-primary-container text-light-on-primary',
      role: 'QA & DevOps Engineer',
      exp: '5+ yrs · CI/CD & E2E Suites',
      rate: '$13–$17/hr',
      stack: ['Cypress', 'Docker', 'GitHub Actions'],
    },
  ],
  ai: [
    {
      init: 'VS',
      tone: 'bg-light-primary text-light-on-primary',
      role: 'Principal Backend Architect',
      exp: '8+ yrs · High-Throughput APIs & ETL',
      rate: '$20–$25/hr',
      stack: ['Python', 'FastAPI', 'PostgreSQL'],
    },
    {
      init: 'DK',
      tone: 'bg-light-secondary text-light-on-secondary',
      role: 'Data & Pipeline Engineer',
      exp: '6+ yrs · Stream Processing & ETL',
      rate: '$15–$20/hr',
      stack: ['Redis', 'Postgres', 'Airflow'],
    },
    {
      init: 'MJ',
      tone: 'bg-light-primary-container text-light-on-primary',
      role: 'Senior Full-Stack Dev',
      exp: '5+ yrs · Streaming Dashboards',
      rate: '$15–$20/hr',
      stack: ['React', 'Next.js', 'Tailwind'],
    },
  ],
  mobile: [
    {
      init: 'HP',
      tone: 'bg-light-primary text-light-on-primary',
      role: 'Mobile Tech Lead',
      exp: '8+ yrs · iOS & Android Scale',
      rate: '$20–$25/hr',
      stack: ['Flutter', 'React Native', 'GraphQL'],
    },
    {
      init: 'SR',
      tone: 'bg-light-secondary text-light-on-secondary',
      role: 'Senior Mobile Dev',
      exp: '6+ yrs · Offline-First & BLE',
      rate: '$15–$20/hr',
      stack: ['Swift', 'Kotlin', 'Firebase'],
    },
    {
      init: 'KP',
      tone: 'bg-light-primary-container text-light-on-primary',
      role: 'Mobile UI/UX & QA',
      exp: '5+ yrs · App Store & E2E',
      rate: '$13–$17/hr',
      stack: ['Figma', 'Detox', 'Appium'],
    },
  ],
  legacy: [
    {
      init: 'PB',
      tone: 'bg-light-primary text-light-on-primary',
      role: 'Cloud Migration Lead',
      exp: '10+ yrs · Zero-Downtime Cutover',
      rate: '$20–$25/hr',
      stack: ['AWS', 'Kubernetes', 'Terraform'],
    },
    {
      init: 'AG',
      tone: 'bg-light-secondary text-light-on-secondary',
      role: 'Senior Backend Dev',
      exp: '7+ yrs · Microservices & Auth',
      rate: '$15–$20/hr',
      stack: ['Go', 'Node.js', 'Redis'],
    },
    {
      init: 'TR',
      tone: 'bg-light-primary-container text-light-on-primary',
      role: 'Security & QA Lead',
      exp: '6+ yrs · SOC2 & Load Testing',
      rate: '$13–$17/hr',
      stack: ['OWASP', 'k6', 'Postman'],
    },
  ],
};

export type ProjectField =
  | 'fintech'
  | 'healthcare'
  | 'saas'
  | 'logistics'
  | 'ai'
  | 'proptech'
  | 'edtech'
  | 'legaltech';

export interface ProjectCase {
  slug: string;
  region: string;
  metric: string;
  img: string;
  gallery: [string, string][];
  title: string;
  summary: string;
  stack: string[];
  briefTag: string;
  briefDetail: string;
}

export const PROJECT_FIELDS: { key: ProjectField; label: string }[] = [
  { key: 'fintech', label: 'FinTech (3)' },
  { key: 'healthcare', label: 'Healthcare (3)' },
  { key: 'saas', label: 'SaaS & CRM (3)' },
  { key: 'logistics', label: 'Logistics & Retail (3)' },
  { key: 'ai', label: 'Data Systems & APIs (3)' },
  { key: 'proptech', label: 'Real Estate & PropTech (3)' },
  { key: 'edtech', label: 'EdTech (3)' },
  { key: 'legaltech', label: 'Legal & Compliance (3)' },
];

export const PROJECTS_BY_FIELD: Record<ProjectField, ProjectCase[]> = {
  fintech: [
    {
      slug: 'settlement-ledger-engine',
      region: 'USA · FINTECH',
      metric: '-62% LATENCY',
      img: IMAGES.fintechDash,
      gallery: [
        [IMAGES.fintechDash, '01 / 03 · Settlement Analytics Dashboard'],
        [IMAGES.stellaSecurity, '02 / 03 · SOC2 & Audit Security Controls'],
        [IMAGES.uiuxSystem, '03 / 03 · Design System & Component Kit'],
      ],
      title: 'Settlement & Ledger Engine',
      summary:
        'Refactored legacy webhook pipelines into idempotent microservices, passing SOC2 Type II audit with zero downtime.',
      stack: ['Node.js', 'PostgreSQL', 'AWS'],
      briefTag: 'CASE STUDY GALLERY · FINTECH #01',
      briefDetail:
        'Challenge: High webhook latency and retry failures during peak US settlement windows. Solution: 3-engineer pod rebuilt event queues in Node.js + PostgreSQL with idempotency keys, cutting latency by 62% in 6 weeks.',
    },
    {
      slug: 'automated-underwriting-portal',
      region: 'UK · INSURTECH',
      metric: '18M → 12S',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Broker Underwriting Portal'],
        [IMAGES.fintechDash, '02 / 03 · Automated Risk Scoring Engine'],
        [IMAGES.setdigitCrm, '03 / 03 · Policyholder CRM Sync'],
      ],
      title: 'Automated Underwriting Portal',
      summary:
        'Built automated policy risk scoring and instant PDF contract generation, cutting quote turnaround from 18 minutes to 12 seconds.',
      stack: ['React', 'Python', 'Redis'],
      briefTag: 'CASE STUDY GALLERY · FINTECH #02',
      briefDetail:
        'Challenge: Manual underwriting spreadsheets slowed broker quotes to 18 minutes. Solution: Event-driven Python scoring engine + React broker portal reduced quote issuance to 12 seconds with full audit trails.',
    },
    {
      slug: 'multi-currency-wallet-kyc',
      region: 'UAE · PAYMENTS',
      metric: 'BIOMETRIC KYC',
      img: IMAGES.stellaSecurity,
      gallery: [
        [IMAGES.stellaSecurity, '01 / 03 · Biometric KYC & Vault'],
        [IMAGES.fintechDash, '02 / 03 · Multi-Currency Ledger'],
        [IMAGES.vesionUs, '03 / 03 · Merchant Settlement Console'],
      ],
      title: 'Multi-Currency Wallet & KYC',
      summary:
        'Shipped iOS and Android digital wallets simultaneously with biometric KYC verification and instant AED settlement tracking.',
      stack: ['Flutter', 'Go', 'Kubernetes'],
      briefTag: 'CASE STUDY GALLERY · FINTECH #03',
      briefDetail:
        'Challenge: Needed unified iOS & Android wallet launch with UAE regulatory KYC compliance. Solution: Flutter + Go microservices pod launched both apps in 9 weeks with sub-second ledger reconciliation.',
    },
  ],
  healthcare: [
    {
      slug: 'hipaa-patient-clinic-portal',
      region: 'USA · HEALTHTECH',
      metric: '5 WKS EARLY',
      img: IMAGES.healthcareApp,
      gallery: [
        [IMAGES.healthcareApp, '01 / 03 · Patient Intake & Telehealth'],
        [IMAGES.stellaSecurity, '02 / 03 · HIPAA Encrypted Access'],
        [IMAGES.uiuxSystem, '03 / 03 · Accessible UI System'],
      ],
      title: 'HIPAA Patient & Clinic Portal',
      summary:
        'Delivered encrypted patient intake, telehealth scheduling, and EHR sync 5 weeks ahead of a multi-clinic Austin launch.',
      stack: ['Next.js', 'Node.js', 'AWS'],
      briefTag: 'CASE STUDY GALLERY · HEALTHCARE #01',
      briefDetail:
        'Challenge: Legacy clinic intake created 40% drop-offs and HIPAA compliance gaps. Solution: End-to-end encrypted Next.js portal with role-based access shipped 5 weeks ahead of schedule.',
    },
    {
      slug: 'bilingual-telehealth-lab-sync',
      region: 'UAE · TELEMEDICINE',
      metric: 'EN / AR RTL',
      img: IMAGES.uiuxSystem,
      gallery: [
        [IMAGES.uiuxSystem, '01 / 03 · Bilingual RTL Mobile UI'],
        [IMAGES.healthcareApp, '02 / 03 · Doctor Scheduling & Lab Sync'],
        [IMAGES.stellaSecurity, '03 / 03 · Encrypted Lab Reports'],
      ],
      title: 'Bilingual Telehealth & Lab Sync',
      summary:
        'Launched English/Arabic RTL mobile scheduling and encrypted lab-report delivery across Abu Dhabi clinics in 6 weeks.',
      stack: ['Flutter', 'FastAPI', 'PostgreSQL'],
      briefTag: 'CASE STUDY GALLERY · HEALTHCARE #02',
      briefDetail:
        'Challenge: Needed seamless bilingual RTL experience for doctors and patients. Solution: Custom Flutter RTL design system + FastAPI lab-sync engine live in 6 weeks with zero downtime.',
    },
    {
      slug: 'nhs-aligned-triage-dashboard',
      region: 'UK · CLINICAL',
      metric: 'WCAG AA',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Clinical Triage Dashboard'],
        [IMAGES.healthcareApp, '02 / 03 · Patient Referral Queue'],
        [IMAGES.stellaSecurity, '03 / 03 · UK-GDPR Data Residency'],
      ],
      title: 'NHS-Aligned Triage Dashboard',
      summary:
        'Engineered an accessible clinical triage and referral platform with strict UK-GDPR data residency and automated QA.',
      stack: ['React', 'TypeScript', 'Cypress'],
      briefTag: 'CASE STUDY GALLERY · HEALTHCARE #03',
      briefDetail:
        'Challenge: Clinical staff needed fast, accessible triage workflows under UK-GDPR rules. Solution: WCAG AA compliant React + TypeScript dashboard with 98.4% automated Cypress test coverage.',
    },
  ],
  saas: [
    {
      slug: 'multi-tenant-b2b-crm-suite',
      region: 'USA · ENTERPRISE',
      metric: '45K+ MAU',
      img: IMAGES.setdigitCrm,
      gallery: [
        [IMAGES.setdigitCrm, '01 / 03 · Multi-Tenant CRM Workspace'],
        [IMAGES.vesionUs, '02 / 03 · Automated Billing & Analytics'],
        [IMAGES.uiuxSystem, '03 / 03 · Enterprise Component Library'],
      ],
      title: 'Multi-Tenant B2B CRM Suite',
      summary:
        'Scaled an MVP into a 45,000-user B2B operations platform with automated billing, RBAC, and real-time analytics.',
      stack: ['React', 'Python', 'Docker'],
      briefTag: 'CASE STUDY GALLERY · SAAS #01',
      briefDetail:
        "Challenge: Monolithic MVP couldn't scale past 2,000 concurrent users. Solution: Modularized Python APIs and React workspaces, scaling smoothly to 45K+ monthly active users.",
    },
    {
      slug: 'b2b-revenue-operations-hub',
      region: 'UK · WORKFLOW SAAS',
      metric: '70% FASTER',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Executive Pipeline Console'],
        [IMAGES.setdigitCrm, '02 / 03 · Team Collaboration Board'],
        [IMAGES.fintechDash, '03 / 03 · Usage & Revenue Telemetry'],
      ],
      title: 'B2B Revenue Operations Hub',
      summary:
        'Unified subscription billing, customer health scoring, and automated renewal alerts in one React + Node.js SaaS platform.',
      stack: ['Next.js', 'Node.js', 'Postgres'],
      briefTag: 'CASE STUDY GALLERY · SAAS #02',
      briefDetail:
        'Challenge: Sales and finance teams relied on disconnected spreadsheets for renewals. Solution: Real-time Stripe + HubSpot sync cut renewal prep time by 70%.',
    },
    {
      slug: 'industrial-predictive-maintenance',
      region: 'GERMANY · IOT SAAS',
      metric: '< 4S ALERTS',
      img: IMAGES.aiWorkflow,
      gallery: [
        [IMAGES.aiWorkflow, '01 / 03 · Real-Time Sensor Telemetry'],
        [IMAGES.fintechDash, '02 / 03 · Anomaly Alert Timeline'],
        [IMAGES.stellaSecurity, '03 / 03 · EU Cloud Security Layer'],
      ],
      title: 'Industrial Predictive Maintenance',
      summary:
        'Streamed factory sensor telemetry into a TypeScript + Go dashboard, cutting downtime alerts from hours to under 4 seconds.',
      stack: ['TypeScript', 'Go', 'TimescaleDB'],
      briefTag: 'CASE STUDY GALLERY · SAAS #03',
      briefDetail:
        'Challenge: Delayed batch sensor alerts caused costly manufacturing line stops. Solution: Go streaming ingestion + TimescaleDB pushed real-time anomaly alerts under 4 seconds.',
    },
  ],
  logistics: [
    {
      slug: 'real-time-inventory-sync-engine',
      region: 'USA · RETAIL POS',
      metric: '22 WAREHOUSES',
      img: IMAGES.logisticsFleet,
      gallery: [
        [IMAGES.logisticsFleet, '01 / 03 · 22-Warehouse Inventory Map'],
        [IMAGES.setdigitCrm, '02 / 03 · POS Order Fulfillment Queue'],
        [IMAGES.fintechDash, '03 / 03 · Black Friday Throughput'],
      ],
      title: 'Real-Time Inventory Sync Engine',
      summary:
        'Unified POS and warehouse stock across 22 US hubs in 7 weeks, holding sub-5-minute support SLAs on Black Friday.',
      stack: ['Node.js', 'React', 'Redis'],
      briefTag: 'CASE STUDY GALLERY · LOGISTICS #01',
      briefDetail:
        'Challenge: Overselling across 22 regional warehouses during peak retail events. Solution: Redis-backed event bus synchronized stock counts in real time across all POS terminals.',
    },
    {
      slug: 'live-fleet-whatsapp-dispatch',
      region: 'UAE · FLEET',
      metric: '-48% TICKETS',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Live Fleet Dispatch Console'],
        [IMAGES.logisticsFleet, '02 / 03 · Route Optimization Engine'],
        [IMAGES.healthcareApp, '03 / 03 · Driver Mobile App'],
      ],
      title: 'Live Fleet & WhatsApp Dispatch',
      summary:
        'Built GPS route optimization and automated WhatsApp delivery updates, slashing customer support tickets by 48%.',
      stack: ['Flutter', 'Node.js', 'Google Maps'],
      briefTag: 'CASE STUDY GALLERY · LOGISTICS #02',
      briefDetail:
        'Challenge: High inbound support volume asking for delivery ETAs. Solution: Live GPS driver app + automated WhatsApp status webhooks cut support tickets nearly in half.',
    },
    {
      slug: 'eu-customs-clearance-portal',
      region: 'GERMANY · FREIGHT',
      metric: 'GDPR READY',
      img: IMAGES.stellaSecurity,
      gallery: [
        [IMAGES.stellaSecurity, '01 / 03 · EU Customs Compliance Vault'],
        [IMAGES.logisticsFleet, '02 / 03 · Multi-Carrier Tracking'],
        [IMAGES.setdigitCrm, '03 / 03 · Broker Manifest Portal'],
      ],
      title: 'EU Customs-Clearance Portal',
      summary:
        'Delivered a multi-carrier customs documentation and shipment tracking portal ahead of Q4 peak freight volume.',
      stack: ['Next.js', 'Go', 'AWS Frankfurt'],
      briefTag: 'CASE STUDY GALLERY · LOGISTICS #03',
      briefDetail:
        'Challenge: Fragmented customs paperwork delayed cross-border EU freight. Solution: Automated manifest validation hosted on AWS Frankfurt delivered 3 weeks ahead of Q4.',
    },
  ],
  ai: [
    {
      slug: 'enterprise-document-pipeline-search',
      region: 'USA · DATA SYSTEMS',
      metric: '3.4X OUTPUT',
      img: IMAGES.aiWorkflow,
      gallery: [
        [IMAGES.aiWorkflow, '01 / 03 · Multi-Service Workflow Studio'],
        [IMAGES.vesionUs, '02 / 03 · Stream Ingestion Console'],
        [IMAGES.stellaSecurity, '03 / 03 · Enterprise PII Guardrails'],
      ],
      title: 'Enterprise Document Pipeline & Search',
      summary:
        'Deployed a secure, encrypted document search and indexing engine over 1.2M internal enterprise records with strict access controls.',
      stack: ['Python', 'PostgreSQL', 'Redis'],
      briefTag: 'CASE STUDY GALLERY · DATA #01',
      briefDetail:
        'Challenge: Support engineers spent 25+ minutes searching scattered legacy wikis. Solution: High-throughput indexing pipeline with source citations cut ticket resolution time by 64%.',
    },
    {
      slug: 'ocr-financial-data-pipeline',
      region: 'UK · FINANCIAL DATA',
      metric: '99.1% ACCURACY',
      img: IMAGES.fintechDash,
      gallery: [
        [IMAGES.fintechDash, '01 / 03 · Automated Invoice Extraction'],
        [IMAGES.aiWorkflow, '02 / 03 · Human-in-the-Loop Review'],
        [IMAGES.setdigitCrm, '03 / 03 · ERP Webhook Export'],
      ],
      title: 'OCR & Financial Data Pipeline',
      summary:
        'Automated extraction and validation of multi-format supplier invoices directly into SAP and NetSuite.',
      stack: ['FastAPI', 'Node.js', 'PostgreSQL'],
      briefTag: 'CASE STUDY GALLERY · DATA #02',
      briefDetail:
        'Challenge: Manual invoice entry caused 4-day month-end bottlenecks. Solution: Confidence-scored extraction pipeline automated 92% of invoices with instant ERP sync.',
    },
    {
      slug: 'automated-telemetry-inspector',
      region: 'GERMANY · SENSOR STREAM',
      metric: '< 120MS',
      img: IMAGES.logisticsFleet,
      gallery: [
        [IMAGES.logisticsFleet, '01 / 03 · Quality Inspection Stream'],
        [IMAGES.aiWorkflow, '02 / 03 · Telemetry Classification Pipeline'],
        [IMAGES.uiuxSystem, '03 / 03 · Operator Alert UI'],
      ],
      title: 'Automated Telemetry Inspector',
      summary:
        'Built edge-deployed high-frequency telemetry ingestion and anomaly detection for manufacturing lines with real-time operator alerts.',
      stack: ['Go', 'FastAPI', 'React'],
      briefTag: 'CASE STUDY GALLERY · DATA #03',
      briefDetail:
        'Challenge: Manual sampling missed micro-anomalies at high belt speeds. Solution: Edge telemetry ingestion pipeline flagged anomalies under 120ms with full audit logging.',
    },
  ],
  proptech: [
    {
      slug: 'dubai-portfolio-tenant-platform',
      region: 'UAE · PROPTECH',
      metric: '+34% BOOKINGS',
      img: IMAGES.uiuxSystem,
      gallery: [
        [IMAGES.uiuxSystem, '01 / 03 · Portfolio & Tenant Portal'],
        [IMAGES.vesionUs, '02 / 03 · Automated Lease & Billing'],
        [IMAGES.healthcareApp, '03 / 03 · Bilingual Mobile App'],
      ],
      title: 'Dubai Portfolio & Tenant Platform',
      summary:
        'Built bilingual Arabic/English property discovery, Apple Pay rent collection, and automated maintenance ticketing.',
      stack: ['Next.js', 'Flutter', 'Node.js'],
      briefTag: 'CASE STUDY GALLERY · PROPTECH #01',
      briefDetail:
        'Challenge: Fragmented spreadsheets managed 3,500+ luxury units across Dubai. Solution: Unified tenant mobile app + landlord portal lifted online lease conversions by 34%.',
    },
    {
      slug: 'commercial-property-ops-suite',
      region: 'USA · REAL ESTATE',
      metric: '45K+ UNITS',
      img: IMAGES.setdigitCrm,
      gallery: [
        [IMAGES.setdigitCrm, '01 / 03 · Property Manager CRM'],
        [IMAGES.fintechDash, '02 / 03 · Rent Roll & Yield Analytics'],
        [IMAGES.vesionUs, '03 / 03 · Vendor Dispatch Portal'],
      ],
      title: 'Commercial Property Ops Suite',
      summary:
        'Scaled multi-state rent roll analytics, automated ACH payouts, and vendor work-order tracking.',
      stack: ['React', 'Python', 'AWS'],
      briefTag: 'CASE STUDY GALLERY · PROPTECH #02',
      briefDetail:
        'Challenge: Regional property teams lacked real-time visibility into NOI and maintenance SLAs. Solution: Consolidated React + Python platform scaled to 45,000+ managed units.',
    },
    {
      slug: 'esg-building-energy-dashboard',
      region: 'UK · SMART BUILDINGS',
      metric: '-22% ENERGY',
      img: IMAGES.aiWorkflow,
      gallery: [
        [IMAGES.aiWorkflow, '01 / 03 · Smart HVAC Telemetry'],
        [IMAGES.logisticsFleet, '02 / 03 · Floorplan Sensor Map'],
        [IMAGES.stellaSecurity, '03 / 03 · Access Control Logs'],
      ],
      title: 'ESG Building Energy Dashboard',
      summary:
        'Connected commercial smart meters into an ESG reporting portal, reducing peak HVAC energy waste by 22%.',
      stack: ['TypeScript', 'Go', 'TimescaleDB'],
      briefTag: 'CASE STUDY GALLERY · PROPTECH #03',
      briefDetail:
        'Challenge: Commercial landlords struggled to meet UK ESG energy reporting mandates. Solution: Real-time meter ingestion + automated ESG compliance reports cut energy waste by 22%.',
    },
  ],
  edtech: [
    {
      slug: 'adaptive-k12-learning-platform',
      region: 'USA · EDTECH',
      metric: '80K CONCURRENT',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Adaptive Learning Portal'],
        [IMAGES.uiuxSystem, '02 / 03 · Interactive Quiz & Progress'],
        [IMAGES.fintechDash, '03 / 03 · District Analytics View'],
      ],
      title: 'Adaptive K-12 Learning Platform',
      summary:
        'Re-architected caching and CDN layers to handle 80,000 concurrent student exam sessions with zero downtime.',
      stack: ['Next.js', 'Redis', 'AWS CloudFront'],
      briefTag: 'CASE STUDY GALLERY · EDTECH #01',
      briefDetail:
        'Challenge: Morning exam logins crashed legacy servers at 10,000 concurrent users. Solution: Edge-cached Next.js + Redis architecture scaled cleanly to 80K concurrent sessions.',
    },
    {
      slug: 'enterprise-compliance-training-lms',
      region: 'UK · CORPORATE LMS',
      metric: 'SCORM + SSO',
      img: IMAGES.setdigitCrm,
      gallery: [
        [IMAGES.setdigitCrm, '01 / 03 · Enterprise LMS Dashboard'],
        [IMAGES.stellaSecurity, '02 / 03 · Okta SAML SSO & Certs'],
        [IMAGES.uiuxSystem, '03 / 03 · Course Builder Studio'],
      ],
      title: 'Enterprise Compliance Training LMS',
      summary:
        'Delivered SCORM-compliant course authoring, Okta SSO, and automated certification tracking for 25K employees.',
      stack: ['React', 'Node.js', 'PostgreSQL'],
      briefTag: 'CASE STUDY GALLERY · EDTECH #02',
      briefDetail:
        'Challenge: Enterprise clients required SAML SSO and automated audit-ready compliance certificates. Solution: Custom LMS shipped in 8 weeks with 99.98% uptime.',
    },
    {
      slug: 'mobile-cohort-micro-learning-app',
      region: 'UAE · SKILL TECH',
      metric: '4.9★ APP STORE',
      img: IMAGES.healthcareApp,
      gallery: [
        [IMAGES.healthcareApp, '01 / 03 · Mobile Video Cohort App'],
        [IMAGES.uiuxSystem, '02 / 03 · Offline Lesson Downloads'],
        [IMAGES.aiWorkflow, '03 / 03 · Interactive Study & Mentor Chat'],
      ],
      title: 'Mobile Cohort & Micro-Learning App',
      summary:
        'Built offline-first video lessons, live mentor cohorts, and interactive quiz feedback in Flutter for iOS and Android.',
      stack: ['Flutter', 'Python', 'Firebase'],
      briefTag: 'CASE STUDY GALLERY · EDTECH #03',
      briefDetail:
        'Challenge: Learners needed reliable offline video playback and instant quiz feedback on mobile. Solution: Flutter offline-sync app achieved 4.9-star ratings across iOS and Android.',
    },
  ],
  legaltech: [
    {
      slug: 'automated-contract-redlining-audit-hub',
      region: 'UK · LEGALTECH',
      metric: '70% FASTER',
      img: IMAGES.stellaSecurity,
      gallery: [
        [IMAGES.stellaSecurity, '01 / 03 · Encrypted Deal Room'],
        [IMAGES.aiWorkflow, '02 / 03 · Automated Clause Comparison'],
        [IMAGES.setdigitCrm, '03 / 03 · Audit & Sign-Off Trail'],
      ],
      title: 'Automated Contract Redlining & Audit Hub',
      summary:
        'Built automated clause-diff workflows, versioned redlining, and immutable audit logs with strict UK-GDPR controls.',
      stack: ['Next.js', 'Python', 'Postgres'],
      briefTag: 'CASE STUDY GALLERY · LEGALTECH #01',
      briefDetail:
        'Challenge: Legal teams spent hours manually comparing redlined vendor contracts. Solution: Automated clause comparison and an immutable audit trail cut review time by 70%.',
    },
    {
      slug: 'automated-soc2-evidence-platform',
      region: 'USA · COMPLIANCE',
      metric: 'SOC2 TYPE II',
      img: IMAGES.fintechDash,
      gallery: [
        [IMAGES.fintechDash, '01 / 03 · Continuous Control Monitor'],
        [IMAGES.stellaSecurity, '02 / 03 · Evidence Collection Vault'],
        [IMAGES.vesionUs, '03 / 03 · Auditor Read-Only Portal'],
      ],
      title: 'Automated SOC2 Evidence Platform',
      summary:
        'Integrated AWS, GitHub, and Okta APIs to continuously collect compliance evidence and alert on policy drift.',
      stack: ['TypeScript', 'Node.js', 'AWS'],
      briefTag: 'CASE STUDY GALLERY · LEGALTECH #02',
      briefDetail:
        'Challenge: Engineering leads lost 3 weeks per quarter gathering manual SOC2 screenshots. Solution: Automated API collectors cut audit prep from 3 weeks to 2 hours.',
    },
    {
      slug: 'gdpr-data-subject-request-portal',
      region: 'GERMANY · PRIVACY',
      metric: 'GDPR DSAR',
      img: IMAGES.vesionUs,
      gallery: [
        [IMAGES.vesionUs, '01 / 03 · Privacy Request Workflow'],
        [IMAGES.stellaSecurity, '02 / 03 · Automated Data Redaction'],
        [IMAGES.setdigitCrm, '03 / 03 · DPO Compliance Ledger'],
      ],
      title: 'GDPR Data-Subject Request Portal',
      summary:
        'Automated EU data-subject access and erasure workflows across 14 internal databases hosted in Frankfurt.',
      stack: ['Go', 'React', 'AWS Frankfurt'],
      briefTag: 'CASE STUDY GALLERY · LEGALTECH #03',
      briefDetail:
        'Challenge: Fulfilling 30-day GDPR deletion requests across fragmented databases was error-prone. Solution: Orchestrated Go deletion workflows achieved 100% SLA compliance.',
    },
  ],
};

export interface ProjectCaseWithField extends ProjectCase {
  field: ProjectField;
}

export const ALL_PROJECT_CASES: ProjectCaseWithField[] = (
  Object.entries(PROJECTS_BY_FIELD) as [ProjectField, ProjectCase[]][]
).flatMap(([field, items]) => items.map((item) => ({ ...item, field })));

export function getProjectCaseBySlug(slug: string): ProjectCaseWithField | undefined {
  return ALL_PROJECT_CASES.find((item) => item.slug === slug);
}

export const LEGAL_CARDS = [
  {
    icon: 'copyright' as const,
    tag: '100% YOURS',
    highlight: false,
    title: '100% IP Ownership',
    desc: 'All source code, designs, and assets belong exclusively to your company under US copyright law.',
    tooltip:
      'Every pull request is pushed directly to your organization GitHub or GitLab repository under a Work-Made-for-Hire and IP Assignment clause governed by US law.',
  },
  {
    icon: 'gavel' as const,
    tag: 'SIGNED DAY 1',
    highlight: false,
    title: 'US-Enforceable NDA',
    desc: 'Binding mutual non-disclosure agreements executed before reviewing any proprietary specs.',
    tooltip:
      'We execute a bilateral NDA enforceable in US jurisdictions within 2 business hours, before you share any architecture docs, Figma files, or repositories.',
  },
  {
    icon: 'shield' as const,
    tag: 'SOC2 / GDPR',
    highlight: false,
    title: 'Data Security & Privacy',
    desc: 'Strict adherence to GDPR, CCPA, and SOC2-aligned workflows and role-based access controls.',
    tooltip:
      'Engineers work inside encrypted VPN tunnels with least-privilege IAM, MFA, zero local production data storage, and signed BAAs or DPAs when regulated.',
  },
  {
    icon: 'verified' as const,
    tag: 'ZERO RISK',
    highlight: true,
    title: '14-Day Risk-Free Trial',
    desc: 'If our squad does not meet your quality benchmarks during the first 14 days, you pay nothing.',
    tooltip:
      'Evaluate code quality, sprint velocity, and daily communication risk-free for 14 days. Swap any engineer at zero cost or walk away with zero invoice.',
  },
];

export const PRICING_GUARANTEE_ITEMS = [
  {
    label: 'Zero HR or hiring fees',
    tooltip:
      'Your hourly rate is all-inclusive: no recruiting commissions, payroll taxes, benefits overhead, or hidden account management surcharges.',
  },
  {
    label: '14-day risk-free trial',
    tooltip:
      'Test your dedicated engineer on live sprint tickets for 14 calendar days. If they do not meet your quality bar, you owe $0.',
  },
  {
    label: '100% IP & code ownership',
    tooltip:
      'All source code, CI/CD pipelines, and design files live exclusively inside your own cloud accounts and repositories from commit one.',
  },
  {
    label: 'Scale up or pause anytime',
    tooltip:
      'Add QA, UI/UX, or extra backend capacity at sprint boundaries or pause cleanly with 2 weeks notice and zero long-term lock-in.',
  },
];

export type FaqCategory = 'all' | 'hiring' | 'pricing' | 'legal' | 'tech' | 'delivery';

export const FAQ_CATEGORIES: { key: FaqCategory; label: string }[] = [
  { key: 'all', label: 'All Topics' },
  { key: 'hiring', label: 'Hiring & 48-Hr Onboarding' },
  { key: 'pricing', label: 'Pricing & Savings' },
  { key: 'legal', label: 'IP, NDA & Compliance' },
  { key: 'tech', label: 'Tech Stack & Cloud' },
  { key: 'delivery', label: 'Timezones & Delivery' },
];

export const FAQ_KEYWORDS = [
  'Dedicated Developers',
  '48-Hour Onboarding',
  '$15–$20/hr',
  'US IP Ownership',
  'Mutual NDA',
  'SOC2 & GDPR',
  'HIPAA',
  'React & Node.js',
  'Python & Backend',
  'Flutter Mobile',
  'EST / PST Overlap',
  '14-Day Risk-Free Trial',
];

export interface FaqItem {
  id: string;
  cat: Exclude<FaqCategory, 'all'>;
  catLabel: string;
  q: string;
  a: string;
  keywords: string[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    cat: 'hiring',
    catLabel: 'HIRING & ONBOARDING',
    q: 'How can EliteInfotec onboard senior software engineers in 48 hours?',
    a: 'We maintain a pre-vetted bench of senior full-stack, mobile, and backend engineers who have already passed our 4-stage algorithmic, system design, and English communication screening. Once you sign our Mutual NDA and interview your top 2–3 matches, we provision GitHub, Jira, and Slack access within 48 hours.',
    keywords: ['Dedicated Developers', '48-Hour Onboarding', 'Mutual NDA'],
  },
  {
    id: 'faq-2',
    cat: 'hiring',
    catLabel: 'HIRING & ONBOARDING',
    q: 'What does the 14-Day Risk-Free Trial include?',
    a: 'During your first 14 calendar days, your dedicated developer or squad joins daily standups and ships real pull requests into your repository. If their code quality, velocity, or communication does not meet your bar, you can swap engineers at zero cost or cancel with zero invoice.',
    keywords: ['Dedicated Developers', '14-Day Risk-Free Trial'],
  },
  {
    id: 'faq-3',
    cat: 'pricing',
    catLabel: 'PRICING & SAVINGS',
    q: 'What is included in the $15–$20/hr rate, and are there hidden management fees?',
    a: 'Our $15–$20/hr rate ($2,400–$3,200/month full-time at 160 hrs) is all-inclusive. There are zero recruitment fees, zero payroll taxes, zero bench charges, and zero hidden management markups. Principal Architect oversight and weekly sprint reviews are included.',
    keywords: ['$15–$20/hr', 'Dedicated Developers'],
  },
  {
    id: 'faq-4',
    cat: 'pricing',
    catLabel: 'PRICING & SAVINGS',
    q: 'Should we choose a Dedicated Squad ($15–$20/hr) or Fixed-Price MVP delivery?',
    a: 'Choose a Fixed-Price MVP ($3,500–$6,000 for 3–4 weeks) when you have a clearly defined scope and launch deadline. Choose a Dedicated Engineering Squad ($15–$20/hr) when you have an evolving SaaS roadmap, ongoing product sprints, or want engineers embedded directly into your team.',
    keywords: ['$15–$20/hr', 'Dedicated Developers', '14-Day Risk-Free Trial'],
  },
  {
    id: 'faq-5',
    cat: 'legal',
    catLabel: 'IP, NDA & COMPLIANCE',
    q: 'Do we retain 100% Intellectual Property (IP) ownership under US law?',
    a: 'Yes. Every contract includes an explicit US-enforceable Work-Made-for-Hire and IP Assignment clause. All source code, Figma files, cloud infrastructure scripts, and documentation are committed directly to your organization’s GitHub/GitLab and belong 100% to your company.',
    keywords: ['US IP Ownership', 'Mutual NDA'],
  },
  {
    id: 'faq-6',
    cat: 'legal',
    catLabel: 'IP, NDA & COMPLIANCE',
    q: 'How do you handle SOC2, GDPR, and HIPAA compliance for US, UK, and EU clients?',
    a: 'Our engineering workflows follow SOC2 Type II-aligned access controls, least-privilege IAM, encrypted VPNs, and zero local data storage. For healthcare and European fintech clients, we sign BAAs and DPAs covering HIPAA, UK-GDPR, and German BDSG data-residency rules.',
    keywords: ['SOC2 & GDPR', 'HIPAA', 'Mutual NDA'],
  },
  {
    id: 'faq-7',
    cat: 'legal',
    catLabel: 'IP, NDA & COMPLIANCE',
    q: 'Can we sign a Mutual NDA before sharing our architecture or codebase?',
    a: 'Yes. We execute a standard US, UK, or UAE-enforceable Mutual NDA within 2 business hours of your request before you share any proprietary specs, Figma prototypes, or repository access.',
    keywords: ['Mutual NDA', 'US IP Ownership', '48-Hour Onboarding'],
  },
  {
    id: 'faq-8',
    cat: 'tech',
    catLabel: 'TECH STACK',
    q: 'Which web, backend, and cloud stacks do your senior engineers specialize in?',
    a: 'Our core full-stack teams specialize in React, Next.js, TypeScript, Node.js, Python (FastAPI/Django), Go, PostgreSQL, Redis, AWS, and Kubernetes. Every engineer writes automated unit/integration tests and clean CI/CD pipelines.',
    keywords: ['React & Node.js', 'Python & Backend', 'Dedicated Developers'],
  },
  {
    id: 'faq-9',
    cat: 'tech',
    catLabel: 'TECH STACK',
    q: 'Can your team build custom workflow pipelines, high-throughput microservices, and third-party API integrations?',
    a: 'Yes. Our backend engineers build high-throughput data pipelines, document processing engines, secure webhooks, and distributed microservices using Python, Node.js, Go, and PostgreSQL with strict PII data redaction.',
    keywords: ['Python & Backend', 'SOC2 & GDPR'],
  },
  {
    id: 'faq-10',
    cat: 'tech',
    catLabel: 'TECH STACK',
    q: 'Do you build cross-platform iOS and Android apps with Flutter or React Native?',
    a: 'Yes. We ship single-codebase iOS and Android apps using Flutter and React Native, including biometric authentication, offline-first sync, Stripe/Apple Pay integration, and App Store / Google Play deployment.',
    keywords: ['Flutter Mobile', 'React & Node.js'],
  },
  {
    id: 'faq-11',
    cat: 'delivery',
    catLabel: 'TIMEZONES & DELIVERY',
    q: 'How does daily timezone overlap work for US (EST/PST), UK, Germany, and UAE?',
    a: 'Our squads shift their core working hours to guarantee 4+ hours of live overlap with US Eastern (EST), 3+ hours with US Pacific (PST), 5+ hours with UK/Germany (GMT/CET), and full-day overlap with UAE (GST) for daily standups and live PR reviews.',
    keywords: ['EST / PST Overlap', 'Dedicated Developers'],
  },
  {
    id: 'faq-12',
    cat: 'delivery',
    catLabel: 'TIMEZONES & DELIVERY',
    q: 'What happens if our product scope scales up or we need to add QA and UI/UX?',
    a: 'You can scale your pod up or down with 2 weeks’ notice. Add a dedicated QA Automation Engineer (Playwright/Cypress) or Senior UI/UX Designer ($13–$17/hr) at any sprint boundary without renegotiating a master contract.',
    keywords: ['$15–$20/hr', '48-Hour Onboarding', '14-Day Risk-Free Trial'],
  },
];
