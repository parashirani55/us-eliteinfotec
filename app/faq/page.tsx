import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import FaqExplorer from '@/components/FaqExplorer';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { whatsappUrl } from '@/data/eliteData';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'FAQ | Hiring Dedicated Developers & Pricing | EliteInfotec US',
  description:
    'Frequently asked questions about hiring dedicated software developers, USD billing, 48-hour onboarding, and US IP protection.',
  alternates: {
    canonical: `${siteUrl}/faq`,
    languages: {
      'en-US': `${siteUrl}/faq`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function FaqPage() {
  return (
    <MotionShell>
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
                        FREQUENTLY ASKED QUESTIONS · US CLIENTS
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Everything US Founders &amp; CTOs Ask Before Starting
                    </h1>
                    <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                      Filter by category or combine multiple topic keywords below to explore detailed answers
                      on dedicated senior developers, USD pricing, US IP protection, SOC2/HIPAA workflows, and
                      48-hour onboarding.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                    >
                      <span>Ask a CTO Directly</span>
                    </Link>
                    <a
                      href={whatsappUrl('Hi EliteInfotec, I have a question about dedicated developers and contracts.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                      <span>WhatsApp Quick Answer</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col">
                  <BannerArchitectureSvg variant="faq" className="h-full" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-light-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <FaqExplorer />
            </div>
          </section>
        </main>

        <SubpageFooter />
      </div>
    </MotionShell>
  );
}
