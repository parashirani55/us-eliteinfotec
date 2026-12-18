import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { HIRE_ROLES } from '@/data/hireRoles';
import { whatsappUrl } from '@/data/eliteData';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Hire Dedicated US Software Developers by Stack ($15–$24/hr) | EliteInfotec',
  description:
    'Browse 20 vetted engineering specialties across Next.js, Node.js, Python, AI/RAG, AWS DevOps, React Native, Swift, Kotlin, and QA automation.',
  alternates: {
    canonical: `${siteUrl}/hire`,
    languages: {
      'en-US': `${siteUrl}/hire`,
      'x-default': `${siteUrl}/hire`,
    },
  },
  openGraph: {
    title: 'Hire Dedicated US Software Developers by Stack | EliteInfotec',
    description:
      'Compare 20 pre-vetted dedicated software engineering roles starting at $15/hr USD with EST/PST overlap and 48-hour deployment.',
    url: `${siteUrl}/hire`,
    siteName: 'EliteInfotec US',
    locale: 'en_US',
    type: 'website',
  },
};

const CATEGORIES = [
  'FRONTEND & WEB',
  'BACKEND & SYSTEMS',
  'MOBILE',
  'CLOUD, DATA & QA',
  'DESIGN & INTEGRATIONS',
] as const;

export default function HireDirectoryPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                    DEDICATED US ENGINEERING BENCH · 20 SPECIALIZED ROLES
                  </span>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Hire Top 3% Dedicated Engineers by Tech Stack
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Select any engineering role below to review vetted technical benchmarks, hourly USD rate ranges, sprint deliverables, and 48-hour onboarding availability.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <span>Request Candidate Profiles</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like developer profiles from your /hire directory.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="dedicated" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
            {CATEGORIES.map((category, catIdx) => {
              const roles = HIRE_ROLES.filter((r) => r.category === category);
              return (
                <div key={category} className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-light-outline-variant">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-light-secondary tabular-nums">
                        0{catIdx + 1}.
                      </span>
                      <h2 className="font-headline text-xl sm:text-2xl font-semibold text-light-on-surface">
                        {category}
                      </h2>
                    </div>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      {roles.length} Dedicated Tracks
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {roles.map((role) => (
                      <Link
                        key={role.slug}
                        href={`/hire/${role.slug}`}
                        className="group p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col justify-between gap-5"
                      >
                        <div className="flex flex-col gap-3">
                          <div className="flex items-center justify-between gap-2 font-mono text-xs text-light-on-surface-variant">
                            <span className="text-light-primary font-semibold tabular-nums">
                              {role.hourlyRate}
                            </span>
                            <span>{role.onboardingTime}</span>
                          </div>
                          <h3 className="font-headline text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                            {role.shortLabel}
                          </h3>
                          <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                            {role.heroSummary}
                          </p>
                          <div className="font-mono text-xs text-light-on-surface-variant pt-1">
                            {role.coreStack.slice(0, 4).join(' · ')}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/60 text-xs font-semibold text-light-primary">
                          <span>View Role Vetting &amp; Scope</span>
                          <ArrowRight
                            className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  LOOKING FOR INDUSTRY OR CITY-SPECIFIC DELIVERY?
                </span>
                <h2 className="font-headline text-xl sm:text-2xl font-semibold">
                  Explore US Tech Hub &amp; Industry Solutions
                </h2>
                <p className="font-body text-sm text-light-on-surface-variant">
                  Review our dedicated EST, CST, MST, and PST metro delivery tracks alongside specialized FinTech, PropTech, HealthTech, Logistics, and AI automation blueprints.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Browse 20 Solutions</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
