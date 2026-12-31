import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Info, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import PricingCalculatorSection from '@/components/PricingCalculatorSection';
import SolutionsComparisonSection from '@/components/SolutionsComparisonSection';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Dedicated Engineering Pods Pricing | EliteInfotec US',
  description:
    'Transparent pricing for dedicated engineering pods starting at $15–$20/hr USD. Zero recruitment markups or bench lock-in fees.',
  alternates: {
    canonical: `${siteUrl}/pricing`,
    languages: {
      'en-US': `${siteUrl}/pricing`,
      'x-default': `${siteUrl}/pricing`,
    },
  },
};

const PRICING_TIERS = [
  {
    code: 'OPTION 01 · STAFF AUGMENTATION',
    title: 'Dedicated Senior Engineers',
    price: '$15 – $20 / hr USD',
    subprice: '$2,400 – $3,200 / mo per full-time developer (160 hrs)',
    highlight: true,
    description:
      'Ideal for US founders and CTOs scaling an existing engineering backlog with direct daily Slack and standup overlap.',
    bullets: [
      '4+ hours live daily EST, CST, or PST overlap',
      'Senior Full-Stack, Backend, Mobile & QA specialists',
      'Principal Architect code review & oversight included',
      'Zero recruitment markups, zero bench fees, 14-day trial',
    ],
    cta: 'Hire Dedicated Squad',
  },
  {
    code: 'OPTION 02 · FIXED-SCOPE LAUNCH',
    title: 'SaaS MVP & Custom Portal',
    price: '$3,500 – $6,000 USD',
    subprice: '3 to 4 week milestone delivery schedule',
    highlight: false,
    description:
      'Turnkey fixed-price product build for investor demos, customer portals, and validated SaaS v1 launches.',
    bullets: [
      'Figma UI/UX design system & clickable prototype',
      'Multi-tenant React/Next.js + Node/Python backend',
      'Stripe subscription billing & automated CI/CD deploy',
      '100% US IP ownership & GitHub repository handoff',
    ],
    cta: 'Request MVP Scope',
  },
  {
    code: 'OPTION 03 · SCALE & ENTERPRISE',
    title: 'Full-Stack SaaS & Enterprise Pod',
    price: '$8,000 – $30,000+ USD',
    subprice: 'Multi-sprint dedicated architecture & modernization',
    highlight: false,
    description:
      'Dedicated multi-role engineering pod (Lead Architect, Full-Stack Engineers, QA Automation, DevOps) for complex platforms.',
    bullets: [
      '24-hour Follow-the-Sun build & overnight QA cycle',
      'SOC2 Type II / HIPAA security hardening & audit logs',
      'Legacy system migration with zero-downtime cutovers',
      'Bi-weekly executive demos & SLA uptime engineering',
    ],
    cta: 'Scope Enterprise Build',
  },
];

export default function PricingPage() {
  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Pricing Hero */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-5 py-1">
                  <div className="flex flex-col gap-3">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                        TRANSPARENT PRICING · NO HIDDEN FEES
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Dedicated Engineering Pod Pricing &amp; Capital Savings
                    </h1>
                    <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                      All-inclusive USD hourly rates and fixed-price milestone tiers engineered to save US
                      tech leaders 50% to 70% compared to domestic hiring overhead without sacrificing
                      architecture rigor or time zone overlap.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <BannerArchitectureSvg variant="pricing" className="h-full" />
                </div>
              </div>

              {/* 3 Engagement Tiers */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
                {PRICING_TIERS.map((tier) => (
                  <article
                    key={tier.code}
                    className={`p-5 rounded-xl bg-light-surface-container-lowest flex flex-col justify-between gap-4 ${
                      tier.highlight
                        ? 'border-2 border-light-primary shadow-sm'
                        : 'border border-light-outline-variant'
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-light-secondary">{tier.code}</span>
                        {tier.highlight && (
                          <span className="font-mono text-[10.5px] font-semibold text-light-primary">
                            · MOST CHOSEN
                          </span>
                        )}
                      </div>
                      <h2 className="font-headline text-lg font-semibold">{tier.title}</h2>
                      <div>
                        <div className="font-headline text-xl sm:text-2xl font-bold text-light-primary tabular-nums">
                          {tier.price}
                        </div>
                        <div className="font-mono text-[11px] text-light-on-surface-variant mt-0.5 tabular-nums">
                          {tier.subprice}
                        </div>
                      </div>
                      <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                        {tier.description}
                      </p>
                      <ul className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant">
                        {tier.bullets.map((bullet) => (
                          <li key={bullet}>
                            <TrustTooltip
                              fullWidth
                              align="left"
                              eyebrow={tier.code}
                              content={getVerbalization(bullet)}
                              className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                            >
                              <div className="flex items-start justify-between gap-1.5 w-full py-0.5 rounded-md hover:bg-light-surface-container-low/60 transition-colors">
                                <div className="flex items-start gap-1.5 font-body text-[11.5px] leading-snug text-light-on-surface">
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-light-secondary shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                    {bullet}
                                  </span>
                                </div>
                                <Info
                                  className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-0.5 transition-colors"
                                  aria-hidden="true"
                                />
                              </div>
                            </TrustTooltip>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      className={`min-h-[40px] inline-flex items-center justify-center px-4 py-2 rounded-md font-body text-xs sm:text-sm font-semibold transition-opacity hover:opacity-95 ${
                        tier.highlight
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-primary text-light-on-primary'
                      }`}
                    >
                      {tier.cta}
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Cost & Savings Calculator */}
          <PricingCalculatorSection />

          {/* Comparative Matrix & Challenge Solutions */}
          <SolutionsComparisonSection />

          {/* Billing & Contract Guarantees */}
          <section className="py-14 sm:py-16 bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {[
                  ['Simple USD Invoicing', 'Monthly ACH or US wire billing with zero currency markup.'],
                  ['Zero Hiring Costs', 'No placement fees, no benefits burden, no bench lock-in.'],
                  ['14-Day Trial Guarantee', 'Walk away with zero obligation if Sprint 1 misses expectations.'],
                  ['Flexible Pod Scaling', 'Add or pause engineers with simple 2-week notice.'],
                ].map(([title, copy], idx) => (
                  <TrustTooltip
                    key={title}
                    fullWidth
                    align={idx === 0 ? 'left' : idx === 3 ? 'right' : 'center'}
                    eyebrow="CONTRACT GUARANTEE"
                    content={getVerbalization(title)}
                    className="h-full group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full h-full p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <ShieldCheck className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                        <Info
                          className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-headline text-sm font-semibold">{title}</h3>
                      <p className="font-body text-[11px] text-light-on-surface-variant leading-snug">
                        {copy}
                      </p>
                    </div>
                  </TrustTooltip>
                ))}
              </div>

              <div className="p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container">
                    CUSTOM PROPOSAL IN 24 HOURS
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                    Want a tailored roadmap &amp; USD breakdown for your build?
                  </h3>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Share your stack and timeline directly on WhatsApp or schedule a discovery call.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={whatsappUrl('Hi EliteInfotec, please share a custom USD squad estimate.')}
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
                    Book Scoping Call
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
