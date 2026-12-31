import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Filter,
  Info,
  MessageCircle,
  Rocket,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg, SplitWorkflowSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { LEGAL_CARDS, VETTING_STAGES, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'About Us | Dedicated US Engineering Squads | EliteInfotec US',
  description:
    'Learn about EliteInfotec US, delivering top vetted senior software engineers, custom SaaS development, and 24-hour delivery pods to US founders and CTOs.',
  alternates: {
    canonical: `${siteUrl}/about`,
    languages: {
      'en-US': `${siteUrl}/about`,
      'x-default': `${siteUrl}/about`,
    },
  },
};

const VETTING_ICONS = [Filter, ClipboardCheck, Rocket, UserCheck];

export default function AboutUsPage() {
  return (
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
                    ABOUT ELITEINFOTEC US · ESTABLISHED ENGINEERING EXCELLENCE
                  </span>
                </div>
                <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                  Engineering Precision Built Specifically for US Founders &amp; CTOs
                </h1>
                <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                  EliteInfotec US is a software product engineering partner delivering dedicated senior
                  engineering squads, custom SaaS builds, and staff augmentation to high-growth US
                  startups and mid-market enterprises with 100% US IP ownership.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="about" className="h-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-5 border-t border-light-outline-variant">
              {[
                ['50+ Brands', 'US, UK & UAE products scaled'],
                ['Top 3% Only', '4-stage technical & fluent vetting'],
                ['4.9 / 5.0', 'Across 104+ verified client reviews'],
                ['50–70% Saved', 'Capital preserved vs US agencies'],
              ].map(([metric, label], idx) => (
                <TrustTooltip
                  key={metric}
                  fullWidth
                  align={idx === 0 ? 'left' : idx === 3 ? 'right' : 'center'}
                  eyebrow="VERIFIED TRACK RECORD"
                  content={getVerbalization(metric)}
                  className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="w-full p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-headline text-lg sm:text-xl font-bold text-light-primary tabular-nums">
                        {metric}
                      </div>
                      <Info
                        className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="font-body text-[11px] text-light-on-surface-variant mt-0.5">{label}</div>
                  </div>
                </TrustTooltip>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy + Executive Leadership */}
        <section className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
              <div className="flex flex-col gap-5">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  WHY WE EXIST
                </span>
                <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                  Our Engineering Philosophy &amp; US Market Focus
                </h2>
                <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                  We founded EliteInfotec US to solve the three biggest bottlenecks US technical
                  leaders hit when scaling engineering: unreliable freelance marketplaces, $150–$200/hr
                  domestic agency burn rates, and slow overnight offshore handoffs that stall sprints.
                </p>
                <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                  By uniting a structured 48-hour onboarding model with Principal Architect oversight,
                  automated CI/CD and Playwright regression gating, and transparent $15–$20/hr USD
                  pricing, our teams operate as a seamless extension of your US product organization.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-light-outline-variant">
                {[
                  'Guaranteed 4+ hr live EST/CST/PST overlap',
                  'Daily Slack updates & Loom sprint demos',
                  'US-enforceable Mutual NDA signed Day 1',
                  '14-day risk-free trial on every squad',
                ].map((point, idx) => (
                  <TrustTooltip
                    key={point}
                    fullWidth
                    align={idx % 2 === 0 ? 'left' : 'right'}
                    eyebrow="CORE OPERATING STANDARD"
                    content={getVerbalization(point)}
                    className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="flex items-center justify-between gap-1.5 w-full py-0.5 px-1 rounded-md hover:bg-light-surface-container-low/70 transition-colors">
                      <div className="flex items-center gap-1.5 font-body text-xs text-light-on-surface">
                        <CheckCircle2 className="w-3.5 h-3.5 text-light-secondary shrink-0" aria-hidden="true" />
                        <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                          {point}
                        </span>
                      </div>
                      <Info
                        className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </TrustTooltip>
                ))}
              </div>
            </div>

            {/* Executive Accountability Cards */}
            <div className="lg:col-span-5 flex flex-col gap-3 h-full">
              <div className="p-5 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col justify-between gap-3 h-full">
                <span className="font-mono text-xs text-light-secondary-container uppercase">
                  DIRECT EXECUTIVE ACCOUNTABILITY
                </span>
                <h3 className="font-headline text-xl font-semibold">
                  Founder &amp; CTO Led Architecture
                </h3>
                <p className="font-body text-xs sm:text-sm text-light-on-primary/80 leading-relaxed">
                  Every US client pod has direct escalation access to our founding engineering
                  leadership. Zero account-manager telephone games.
                </p>

                <SplitWorkflowSvg variant="org" />

                <div className="flex flex-col gap-2 pt-1">
                  <div className="p-3 rounded-lg bg-light-primary-container border border-light-on-primary/10">
                    <div className="font-headline text-sm font-semibold">Dhrumil Chauhan</div>
                    <div className="font-mono text-[11px] text-light-secondary-container mt-0.5">
                      Founder &amp; Delivery Lead
                    </div>
                    <p className="font-body text-[11px] text-light-on-primary/80 mt-1 leading-snug">
                      Oversees client onboarding SLAs, US contract compliance, and cross-functional
                      pod staffing across 50+ global brand launches.
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-light-primary-container border border-light-on-primary/10">
                    <div className="font-headline text-sm font-semibold">Paras Hirani</div>
                    <div className="font-mono text-[11px] text-light-secondary-container mt-0.5">
                      CTO &amp; Principal Architect
                    </div>
                    <p className="font-body text-[11px] text-light-on-primary/80 mt-1 leading-snug">
                      Leads system architecture, SOC2/HIPAA readiness, database scalability audits,
                      and pull-request quality standards across every squad.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Stage Vetting Standard */}
        <section className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                  TALENT STANDARD · TOP 3% VETTED
                </span>
                <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                  How Every Senior Engineer Earns a Seat on Your Squad
                </h2>
              </div>
              <Link
                href="/#engagement"
                className="inline-flex items-center gap-1.5 font-label text-sm font-semibold text-light-primary hover:underline"
              >
                <span>See 48-Hour Onboarding Process</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {VETTING_STAGES.map((stage, idx) => {
                const Icon = VETTING_ICONS[idx];
                const align = idx === 0 ? 'left' : idx === VETTING_STAGES.length - 1 ? 'right' : 'center';
                return (
                  <TrustTooltip
                    key={stage.stage}
                    fullWidth
                    align={align}
                    eyebrow={`${stage.stage} · ${stage.badge}`}
                    content={getVerbalization(stage.stage)}
                    className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full h-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col justify-between gap-2.5">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-light-primary">{stage.stage}</span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-light-secondary">
                            <span>{stage.badge}</span>
                            <Info className="w-3 h-3 opacity-75" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="w-8 h-8 rounded-md bg-light-surface-container-low text-light-secondary flex items-center justify-center">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-headline text-base font-semibold">{stage.title}</h3>
                        <p className="font-body text-xs text-light-on-surface-variant leading-[19px]">
                          {stage.desc}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-light-outline-variant font-mono text-[11px] text-light-on-surface-variant">
                        {stage.footer}
                      </div>
                    </div>
                  </TrustTooltip>
                );
              })}
            </div>
          </div>
        </section>

        {/* Enterprise Legal & Security Guarantees */}
        <section className="py-14 sm:py-20 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                US LEGAL &amp; COMPLIANCE PILLARS
              </span>
              <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                Enterprise IP Protection Built Into Every Contract
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {LEGAL_CARDS.map((card, idx) => (
                <TrustTooltip
                  key={card.title}
                  fullWidth
                  align={idx === 0 ? 'left' : idx === LEGAL_CARDS.length - 1 ? 'right' : 'center'}
                  eyebrow={`VERIFIED PROTECTION · ${card.tag}`}
                  content={card.tooltip}
                  className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="w-full h-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <ShieldCheck className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-light-secondary">
                        <span>{card.tag}</span>
                        <Info className="w-3 h-3 opacity-75" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-headline text-sm sm:text-[15px] font-semibold">{card.title}</h3>
                    <p className="font-body text-xs text-light-on-surface-variant leading-[19px]">
                      {card.desc}
                    </p>
                  </div>
                </TrustTooltip>
              ))}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-light-secondary-container">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>48-HOUR SQUAD ONBOARDING</span>
                  <span>·</span>
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>14-DAY RISK-FREE TRIAL</span>
                </div>
                <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                  Ready to meet your dedicated engineering pod?
                </h3>
                <p className="font-body text-sm text-light-on-primary/80">
                  Schedule a 30-minute scoping call directly with our Principal Architect.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                >
                  Book Scoping Call
                </Link>
                <a
                  href={whatsappUrl('Hi EliteInfotec, I would like to learn more about your engineering pods.')}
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
  );
}
