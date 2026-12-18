import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { whatsappUrl } from '@/data/eliteData';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'SaaS Development Agency United States | EliteInfotec US',
  description: 'Specialized SaaS development agency for US founders. Build multi-tenant cloud platforms, subscription billing engines, and scalable web apps.',
  alternates: {
    canonical: `${siteUrl}/saas-development-agency-us`,
    languages: {
      'en-US': `${siteUrl}/saas-development-agency-us`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function SaasDevelopmentAgencyUsPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                      SAAS DEVELOPMENT AGENCY · UNITED STATES
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    SaaS Development Agency for US Founders &amp; CTOs
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    We partner with US SaaS founders to architect, build, and scale multi-tenant cloud platforms with robust subscription billing, sub-second API performance, and SOC2 readiness.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>Get SaaS Estimate</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like a SaaS platform estimate and squad plan.')}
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
                <BannerArchitectureSvg variant="saas" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3 font-body text-base text-light-on-surface-variant leading-relaxed max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                From MVP to Enterprise Scale
              </h2>
              <p>
                Launching a successful SaaS product requires rigorous architectural planning, clean React/Next.js frontend components, and resilient backend database design. Our engineering pods specialize in building scalable subscription software in weeks rather than months.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-semibold">Ready to launch your SaaS MVP?</h3>
                <p className="font-body text-sm text-light-on-primary/80">Get a fixed-price estimate or dedicated squad plan in 24 hours.</p>
              </div>
              <Link href="/contact" className="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap">
                Get SaaS Estimate
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
