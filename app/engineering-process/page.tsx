import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Code2, GitPullRequest, Info, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import FollowTheSunSection from '@/components/FollowTheSunSection';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { ENGAGEMENT_STEPS, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Engineering Process & 48-Hour Onboarding | EliteInfotec US',
  description:
    'Learn about our 4-step engineering process, mutual NDA signing, technical discovery, and rapid developer provisioning in 48 hours.',
  alternates: {
    canonical: `${siteUrl}/engineering-process`,
    languages: {
      'en-US': `${siteUrl}/engineering-process`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

const ENGINEERING_STANDARDS = [
  {
    icon: GitPullRequest,
    title: 'Dual-Reviewer Pull Requests',
    desc: 'Every feature branch requires typed TypeScript/Python checks, automated lint passing, and peer review plus Principal Architect sign-off before merge.',
  },
  {
    icon: Code2,
    title: 'Shift-Left Automated QA',
    desc: 'Playwright end-to-end flows, Jest API contract suites, and regression checks run on every PR inside GitHub Actions.',
  },
  {
    icon: ShieldCheck,
    title: 'CI/CD & Observability Hygiene',
    desc: 'Zero-downtime staging previews, database migration dry runs, OWASP dependency scanning, and real-time Sentry/Datadog alert hooks.',
  },
];

export default function EngineeringProcessPage() {
  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                  <div className="flex flex-col gap-4">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                        ENGAGEMENT MODEL · 48-HOUR KICKOFF
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Our 4-Step Engineering &amp; 48-Hour Onboarding Process
                    </h1>
                    <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                      From Day-1 Mutual US NDA signing to continuous 24-hour sprint delivery with Principal
                      Architect oversight, automated CI/CD gates, and daily US live standups.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                    >
                      <span>Start Step 1 · Mutual NDA</span>
                    </Link>
                    <a
                      href={whatsappUrl('Hi EliteInfotec, I would like to start Step 1 and sign a Mutual US NDA.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                      <span>WhatsApp Desk</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <BannerArchitectureSvg variant="process" className="h-full" />
                </div>
              </div>
            </div>
          </section>

          {/* Detailed 4-Step Breakdown */}
          <section className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  STEP-BY-STEP DELIVERABLES
                </span>
                <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                  From First Conversation to Merged Pull Requests
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ENGAGEMENT_STEPS.map((item) => (
                  <article
                    key={item.step}
                    className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-light-primary">{item.tabLabel}</span>
                        <span className="font-mono text-xs text-light-secondary">{item.badge}</span>
                      </div>
                      <h3 className="font-headline text-xl font-semibold">{item.title}</h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {item.desc}
                      </p>
                      <ul className="flex flex-col gap-2 pt-2">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>
                            <TrustTooltip
                              fullWidth
                              align="left"
                              eyebrow={item.tabLabel}
                              content={getVerbalization(bullet)}
                              className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                            >
                              <div className="flex items-center justify-between gap-2 w-full py-0.5 rounded-lg hover:bg-light-surface-container-low/60 transition-colors">
                                <div className="flex items-center gap-2 font-body text-xs text-light-on-surface">
                                  <CheckCircle2
                                    className="w-4 h-4 text-light-secondary shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                    {bullet}
                                  </span>
                                </div>
                                <Info
                                  className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                                  aria-hidden="true"
                                />
                              </div>
                            </TrustTooltip>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-light-outline-variant flex flex-col gap-1.5">
                      <span className="font-mono text-[11px] text-light-secondary uppercase">
                        ARTIFACT DELIVERED: {item.cardTitle}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-xs text-light-on-surface-variant">
                        {item.cardItems.map(([label, status]) => (
                          <TrustTooltip
                            key={label}
                            fullWidth
                            align="left"
                            eyebrow={`${item.cardEyebrow} · ${status}`}
                            content={getVerbalization(label)}
                            className="group cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                          >
                            <div className="w-full flex items-center justify-between gap-2 py-0.5 px-1 rounded hover:bg-light-surface-container-low transition-colors">
                              <span className="truncate border-b border-dotted border-light-outline/70">
                                {label}
                              </span>
                              <span className="inline-flex items-center gap-1 text-light-primary shrink-0">
                                <span>{status}</span>
                                <Info className="w-3 h-3 text-light-secondary" aria-hidden="true" />
                              </span>
                            </div>
                          </TrustTooltip>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Follow-the-Sun Timeline */}
          <FollowTheSunSection />

          {/* Code & Release Rigor */}
          <section className="py-14 sm:py-20 bg-light-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  PRODUCTION HYGIENE
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
                  Daily Engineering Quality Standards
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ENGINEERING_STANDARDS.map((std, idx) => {
                  const Icon = std.icon;
                  const align = idx === 0 ? 'left' : idx === ENGINEERING_STANDARDS.length - 1 ? 'right' : 'center';
                  return (
                    <TrustTooltip
                      key={std.title}
                      fullWidth
                      align={align}
                      eyebrow="PRODUCTION RIGOR"
                      content={getVerbalization(std.title)}
                      className="h-full group cursor-help rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="w-full h-full p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="w-10 h-10 rounded-lg bg-light-surface-container-low text-light-secondary flex items-center justify-center">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <Info
                            className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-headline text-lg font-semibold">{std.title}</h3>
                        <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                          {std.desc}
                        </p>
                      </div>
                    </TrustTooltip>
                  );
                })}
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    STEP 01 · MUTUAL US NDA
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                    Ready to start Step 1 today?
                  </h3>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Request your Mutual US NDA in under 10 minutes and meet your lead architect.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                  >
                    Request NDA &amp; Proposal
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to start Step 1 and sign a Mutual US NDA.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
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
