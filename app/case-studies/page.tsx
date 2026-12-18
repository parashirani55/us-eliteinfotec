import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Info, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import SquadsProjectsSection from '@/components/SquadsProjectsSection';
import TrustTooltip from '@/components/TrustTooltip';
import { BannerArchitectureSvg, CaseStudySvgGraphic } from '@/components/ArchitectureSvgs';
import { ProjectField, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Case Studies | Enterprise Software & SaaS Success Stories | EliteInfotec US',
  description:
    'Explore our client success stories across FinTech, Healthcare, SaaS, and Enterprise Logistics achieving 2× delivery speed and 60% cost savings.',
  alternates: {
    canonical: `${siteUrl}/case-studies`,
    languages: {
      'en-US': `${siteUrl}/case-studies`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

const FLAGSHIP_OUTCOMES: {
  slug: string;
  field: ProjectField;
  region: string;
  metric: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  practiceHref: string;
}[] = [
  {
    slug: 'settlement-ledger-engine',
    field: 'fintech',
    region: 'USA · FINTECH',
    metric: '-62% LATENCY',
    title: 'Settlement & Ledger Engine',
    challenge:
      'Duplicate webhook retries and lock contention during high-volume US ACH settlement peaks.',
    solution:
      'Refactored legacy Stripe webhook pipelines into idempotent Node.js microservices backed by partitioned PostgreSQL queues.',
    outcome: 'Passed SOC2 Type II audit with zero downtime and reduced P99 API latency by 62%.',
    stack: ['Node.js', 'PostgreSQL', 'AWS CloudFront', 'Redis'],
    practiceHref: '/fintech-software-development-us',
  },
  {
    slug: 'hipaa-patient-clinic-portal',
    field: 'healthcare',
    region: 'USA · HEALTHTECH',
    metric: '5 WKS EARLY',
    title: 'HIPAA Patient & Clinic Portal',
    challenge:
      'Austin healthcare group needed unified telehealth intake synced bi-directionally with legacy EHR schedules.',
    solution:
      'Built an encrypted Next.js patient portal and HL7/FHIR integration layer with role-scoped audit trails.',
    outcome: 'Launched 5 weeks ahead of multi-clinic rollout with zero manual intake errors.',
    stack: ['Next.js', 'Node.js', 'HIPAA Secure', 'PostgreSQL'],
    practiceHref: '/healthtech-software-development-us',
  },
  {
    slug: 'multi-tenant-b2b-crm-suite',
    field: 'saas',
    region: 'USA · ENTERPRISE SAAS',
    metric: '45K+ MAU',
    title: 'Multi-Tenant B2B CRM Suite',
    challenge:
      'Monolithic MVP struggled under multi-office permissions and real-time analytics queries.',
    solution:
      'Re-architected into a modular React + Python SaaS suite with granular RBAC, Stripe metering, and Docker ECS.',
    outcome: 'Scaled cleanly to 45,000+ monthly active users and saved $140K in annual engineering burn.',
    stack: ['React', 'Python', 'Docker', 'AWS ECS'],
    practiceHref: '/saas-development-agency-us',
  },
  {
    slug: 'automated-underwriting-portal',
    field: 'fintech',
    region: 'UK · INSURTECH',
    metric: '18M → 12S',
    title: 'Automated Underwriting Portal',
    challenge:
      'Brokers waited 18 minutes per policy quote due to synchronous legacy PDF and actuarial calculations.',
    solution:
      'Engineered async worker queues, Redis score caching, and instant deterministic PDF contract rendering.',
    outcome: 'Cut broker quote turnaround time from 18 minutes down to 12 seconds at peak traffic.',
    stack: ['React', 'Python', 'Redis', 'Playwright QA'],
    practiceHref: '/custom-software-development-us',
  },
];

export default function CaseStudiesPage() {
  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-4 py-1">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                      SUCCESS STORIES · 8 INDUSTRIES · 24 CASE STUDIES
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Client Success Stories &amp; Engineering Case Studies
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Discover how US founders, CTOs, and enterprise leaders partnered with EliteInfotec
                    squads to modernize legacy platforms, scale SaaS products, and ship twice as fast.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <BannerArchitectureSvg variant="case-studies" className="h-full" />
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-light-outline-variant">
                {[
                  ['24 Case Studies', 'Verified deliveries across 8 industries'],
                  ['-62% Latency', 'Measured API & settlement speedup'],
                  ['$140K+ Saved', 'Average Year-1 US squad savings'],
                  ['Zero Downtime', 'Production database & cloud cutovers'],
                ].map(([stat, desc], idx) => (
                  <TrustTooltip
                    key={stat}
                    fullWidth
                    align={idx === 0 ? 'left' : idx === 3 ? 'right' : 'center'}
                    eyebrow="DELIVERY BENCHMARK"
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

          {/* Interactive 8-Industry Case Studies Explorer & Ready Squads */}
          <SquadsProjectsSection />

          {/* Flagship Architecture & Outcome Breakdowns */}
          <section className="py-14 sm:py-20 bg-light-surface-container-low border-t border-light-outline-variant">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  DEEP ARCHITECTURAL BRIEFS
                </span>
                <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                  Flagship System Architectures &amp; Outcomes
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {FLAGSHIP_OUTCOMES.map((item) => (
                  <article
                    key={item.slug}
                    className="group rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between"
                  >
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="block flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="aspect-[480/270] w-full overflow-hidden border-b border-light-outline-variant bg-light-primary">
                        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          <CaseStudySvgGraphic
                            field={item.field}
                            title={item.title}
                            region={item.region}
                            metric={item.metric}
                            stack={item.stack}
                            screenIndex={1}
                          />
                        </div>
                      </div>
                      <div className="p-6 sm:p-8 flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-light-primary">{item.region}</span>
                          <span className="font-mono text-xs font-semibold text-light-secondary">
                            {item.metric}
                          </span>
                        </div>
                        <h3 className="font-headline text-xl font-semibold group-hover:text-light-primary transition-colors">
                          {item.title}
                        </h3>

                        <div className="flex flex-col gap-2.5 text-sm font-body text-light-on-surface-variant leading-relaxed">
                          <p>
                            <strong className="text-light-on-surface font-semibold">Challenge: </strong>
                            {item.challenge}
                          </p>
                          <p>
                            <strong className="text-light-on-surface font-semibold">Solution: </strong>
                            {item.solution}
                          </p>
                          <div className="flex items-start gap-2 text-light-on-surface">
                            <CheckCircle2
                              className="w-4 h-4 text-light-secondary shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>
                              <strong>Outcome:</strong> {item.outcome}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>

                    <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-primary hover:underline"
                      >
                        <span>Read Full Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href={item.practiceHref}
                        className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-secondary hover:underline"
                      >
                        <span>Explore Practice</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              <div className="p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    START YOUR BUILD
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                    Ready to achieve similar velocity?
                  </h3>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Schedule your scoping consultation with our Principal Architect today.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to discuss a software build similar to your case studies.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                  >
                    Start Discussion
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
