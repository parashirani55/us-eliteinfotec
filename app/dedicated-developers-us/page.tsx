import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Info, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Dedicated Developers US | Hire Senior Engineers in 48 Hours | EliteInfotec',
  description: 'Scale your US engineering team with vetted dedicated developers starting at $15–$20/hr USD. Guaranteed EST/PST overlap and 100% IP ownership.',
  alternates: {
    canonical: `${siteUrl}/dedicated-developers-us`,
    languages: {
      'en-US': `${siteUrl}/dedicated-developers-us`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function DedicatedDevelopersUsPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                      US IT STAFF AUGMENTATION · DEDICATED DEVELOPERS
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Hire Dedicated Software Developers for US Teams ($15–$20/hr)
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Accelerate your product roadmap with pre-vetted senior full-stack, mobile, and backend developers who integrate directly into your GitHub, Jira, and Slack workspace.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>Request Resumes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to hire dedicated developers for our US team.')}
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
                <BannerArchitectureSvg variant="dedicated" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TrustTooltip
                fullWidth
                align="left"
                eyebrow="01 · RAPID ONBOARDING"
                content={getVerbalization('48-Hour Deployment')}
                className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-full h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-light-primary">01 · RAPID ONBOARDING</span>
                    <Info
                      className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-headline text-lg font-semibold">48-Hour Deployment</h2>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    Skip months of recruiting overhead. Interview pre-vetted candidates and begin sprint work in two business days.
                  </p>
                </div>
              </TrustTooltip>
              <TrustTooltip
                fullWidth
                align="right"
                eyebrow="02 · TRANSPARENT PRICING"
                content={getVerbalization('$15–$20/hr USD')}
                className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="w-full h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-light-primary">02 · TRANSPARENT PRICING</span>
                    <Info
                      className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-headline text-lg font-semibold">$15–$20/hr USD</h2>
                  <p className="font-body text-sm text-light-on-surface-variant">
                    All-inclusive rates with zero payroll tax burden, recruitment fees, or bench lock-in contracts.
                  </p>
                </div>
              </TrustTooltip>
            </div>

            <div className="flex flex-col gap-3 font-body text-base text-light-on-surface-variant leading-relaxed max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                Why US CTOs Choose EliteInfotec Dedicated Squads
              </h2>
              <p>
                Traditional staffing agencies charge high retainers and supply junior contractors. EliteInfotec provides top 3% senior full-stack engineers experienced in React, Node.js, Python, and Flutter. With guaranteed daily EST/PST time zone overlap and strict Mutual NDA protection, your team moves at twice the velocity.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-semibold">Ready to meet your dedicated developers?</h3>
                <p className="font-body text-sm text-light-on-primary/80">Request candidate resumes and schedule your 14-day trial today.</p>
              </div>
              <Link href="/contact" className="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap">
                Request Resumes
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
