import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Info,
  Layers,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import SolutionsComparisonSection from '@/components/SolutionsComparisonSection';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Services | Custom Software & Dedicated Developers | EliteInfotec US',
  description:
    'Explore custom SaaS development, cross-platform mobile apps, enterprise UI/UX systems, and QA automation starting at $15–$20/hr USD.',
  alternates: {
    canonical: `${siteUrl}/services`,
    languages: {
      'en-US': `${siteUrl}/services`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

const SERVICE_TRACKS = [
  {
    code: '01 · SAAS & WEB PLATFORMS',
    title: 'Custom SaaS & Multi-Tenant Web Apps',
    href: '/saas-development-agency-us',
    icon: Layers,
    rate: '$16–$20/hr USD',
    description:
      'Production-ready multi-tenant SaaS architectures engineered with clean React, Next.js, Node.js, Python, and PostgreSQL, built for sub-second API performance and enterprise billing.',
    deliverables: [
      'Multi-tenant RBAC & Stripe subscription billing',
      'Next.js SSR/ISR storefront & app dashboards',
      'REST & GraphQL API orchestration',
      'Automated CI/CD & staging pipelines',
    ],
    stack: ['React / Next.js', 'Node.js / TypeScript', 'Python', 'PostgreSQL / AWS'],
  },
  {
    code: '02 · DEDICATED SQUADS',
    title: 'Dedicated Senior Engineering Pods',
    href: '/dedicated-developers-us',
    icon: Code2,
    rate: '$15–$20/hr USD',
    description:
      'Pre-vetted top 3% senior full-stack, backend, and mobile engineers embedded directly inside your Slack, GitHub, and Jira workflows within 48 hours.',
    deliverables: [
      'Guaranteed 4+ hr daily EST/CST/PST overlap',
      'Direct Slack & daily live video standups',
      'Principal Architect code review oversight',
      'Zero recruitment fees & 14-day risk-free trial',
    ],
    stack: ['Full-Stack Pods', 'React & Node', 'Python / Django', 'Zero Bench Fees'],
  },
  {
    code: '03 · MOBILE ENGINEERING',
    title: 'Cross-Platform iOS & Android Apps',
    href: '/flutter-mobile-developers-us',
    icon: Smartphone,
    rate: '$16–$20/hr USD',
    description:
      'Single-codebase Flutter and React Native mobile apps engineered with native hardware performance, biometric login, offline-first sync, and full App Store / Play Store release management.',
    deliverables: [
      '60fps UI with native iOS & Android bridges',
      'Offline SQLite caching & background sync',
      'Biometric auth, push alerts & deep links',
      'Automated Fastlane store release pipeline',
    ],
    stack: ['Flutter', 'React Native', 'Swift / Kotlin Bridges', 'Firebase / REST'],
  },
  {
    code: '04 · UI/UX SYSTEMS',
    title: 'Enterprise UI/UX & Design Systems',
    href: '/ui-ux-design-agency-us',
    icon: Sparkles,
    rate: '$15–$18/hr USD',
    description:
      'Research-backed product interfaces, Figma token libraries, and WCAG AA accessible component kits engineered to speed up development handoff and maximize SaaS activation.',
    deliverables: [
      'Multi-brand Figma token & component kits',
      'WCAG AA contrast & keyboard navigation audit',
      'Interactive clickable prototypes for stakeholder buy-in',
      'Pixel-accurate Tailwind & React Storybook parity',
    ],
    stack: ['Figma Systems', 'Tailwind CSS', 'Storybook', 'WCAG 2.1 AA'],
  },
  {
    code: '05 · QA & HARDENING',
    title: 'QA Automation & Security Engineering',
    href: '/qa-automation-testing-us',
    icon: ShieldCheck,
    rate: '$15–$18/hr USD',
    description:
      'Shift-left automated regression suites, load testing, and SOC2/HIPAA-aligned security hardening built directly into every pull request before production merge.',
    deliverables: [
      'End-to-end Playwright & Cypress test coverage',
      'API contract & stress testing (k6 / Supertest)',
      'OWASP Top 10 & dependency vulnerability gating',
      'SOC2 & HIPAA audit trail readiness checks',
    ],
    stack: ['Playwright', 'Cypress', 'Jest / Supertest', 'OWASP Checks'],
  },
  {
    code: '06 · CLOUD & LEGACY',
    title: 'Legacy Modernization & Cloud DevOps',
    href: '/legacy-software-modernization-us',
    icon: Cloud,
    rate: '$18–$20/hr USD',
    description:
      'Zero-downtime strangler-fig migrations off legacy PHP, Java, or monolithic SQL systems onto containerized AWS/GCP microservices with Terraform infrastructure as code.',
    deliverables: [
      'Zero-downtime database migration cutovers',
      'Docker, Kubernetes & Terraform IaC pipelines',
      'Query optimization & Redis caching layers',
      '24/7 observability, alerts & rollback safety',
    ],
    stack: ['AWS / GCP', 'Docker / K8s', 'Terraform', 'Zero-Downtime Sync'],
  },
];

export default function ServicesPage() {
  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Architectural Services Hero */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                  <div className="flex flex-col gap-4">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                        ENGINEERING CAPABILITIES · VETTED SENIOR PODS
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Comprehensive Software Services for US Businesses
                    </h1>
                    <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                      From zero-to-one SaaS MVPs to legacy modernization and cross-platform mobile apps,
                      our senior engineering pods deliver production-grade code with guaranteed US time
                      zone overlap and 100% IP ownership.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={whatsappUrl(
                        'Hi EliteInfotec, I would like to discuss software engineering services for our roadmap.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Discuss Scope on WhatsApp</span>
                    </a>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
                    >
                      <span>Explore USD Pricing</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <BannerArchitectureSvg variant="services" className="h-full" />
                </div>
              </div>

              {/* Metrics Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-light-outline-variant">
                {[
                  ['$15–$20 / hr', 'All-inclusive senior USD rates'],
                  ['48 Hours', 'From Mutual NDA to Sprint 1 kickoff'],
                  ['4+ Hrs Daily', 'Guaranteed US EST/CST/PST overlap'],
                  ['100% US IP', 'Work-for-hire code & repo ownership'],
                ].map(([stat, desc], idx) => (
                  <TrustTooltip
                    key={stat}
                    fullWidth
                    align={idx === 0 ? 'left' : idx === 3 ? 'right' : 'center'}
                    eyebrow="SERVICE BENCHMARK"
                    content={getVerbalization(stat)}
                    className="group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-headline text-xl sm:text-2xl font-bold text-light-primary tabular-nums">
                          {stat}
                        </div>
                        <Info
                          className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="font-body text-xs text-light-on-surface-variant mt-1">{desc}</div>
                    </div>
                  </TrustTooltip>
                ))}
              </div>
            </div>
          </section>

          {/* 6 Detailed Service Tracks */}
          <section className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    SPECIALIZED PRACTICES · END-TO-END DELIVERY
                  </span>
                  <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                    Full-Lifecycle Engineering Tracks
                  </h2>
                </div>
                <p className="font-body text-sm text-light-on-surface-variant max-w-md">
                  Every practice includes Principal Architect oversight, automated testing gates,
                  and direct daily collaboration with your internal engineering leads.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SERVICE_TRACKS.map((track) => {
                  const Icon = track.icon;
                  return (
                    <article
                      key={track.code}
                      className="p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-5 hover:border-light-primary transition-colors"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-light-primary">{track.code}</span>
                          <span className="font-mono text-xs font-semibold text-light-secondary tabular-nums">
                            {track.rate}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-light-surface-container-low text-light-secondary flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-headline text-xl font-semibold">{track.title}</h3>
                        <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                          {track.description}
                        </p>

                        <ul className="flex flex-col gap-2 pt-2">
                          {track.deliverables.map((item) => (
                            <li key={item}>
                              <TrustTooltip
                                fullWidth
                                align="left"
                                eyebrow={track.code}
                                content={getVerbalization(item)}
                                className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                              >
                                <div className="flex items-start justify-between gap-2 w-full py-0.5 rounded-lg hover:bg-light-surface-container-low/60 transition-colors">
                                  <div className="flex items-start gap-2 font-body text-xs text-light-on-surface">
                                    <CheckCircle2
                                      className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                      {item}
                                    </span>
                                  </div>
                                  <Info
                                    className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-0.5 transition-colors"
                                    aria-hidden="true"
                                  />
                                </div>
                              </TrustTooltip>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
                        <div className="flex flex-wrap gap-1.5 font-mono text-xs text-light-primary">
                          {track.stack.map((tech, idx) => (
                            <span key={tech} className="inline-flex items-center gap-1.5">
                              {idx > 0 && <span className="text-light-outline">·</span>}
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                        <Link
                          href={track.href}
                          className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-secondary hover:underline"
                        >
                          <span>View Specialized Practice</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Interactive Capabilities + 4-Step Engagement Walkthrough */}
          <CapabilitiesSection />

          {/* Interactive Challenge-to-Solution Grid + Comparison Matrix */}
          <SolutionsComparisonSection />

          {/* Specialized US Practice Quick Links */}
          <section className="py-14 sm:py-16 bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
              <div className="p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    READY IN 48 HOURS
                  </span>
                  <h2 className="font-headline text-2xl font-semibold">
                    Need a custom engineering squad tailored to your stack?
                  </h2>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Sign our Mutual US NDA today and receive vetted senior resumes plus an
                    architecture plan within 48 hours.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                  >
                    Request NDA &amp; Proposal
                  </Link>
                  <Link
                    href="/pricing"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                  >
                    Estimate Squad Cost
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SubpageFooter />
      </div>
    </MotionShell>
  );
}
