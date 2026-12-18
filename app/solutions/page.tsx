import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, Globe2, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { SOLUTIONS_PAGES } from '@/data/solutionsData';
import { whatsappUrl } from '@/data/eliteData';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'US Tech Hub & Industry Software Solutions | EliteInfotec US',
  description:
    'Explore dedicated engineering teams across 10 major US tech cities (NYC, SF, Austin, Chicago, Boston, Seattle) and 10 regulated software industries.',
  alternates: {
    canonical: `${siteUrl}/solutions`,
    languages: {
      'en-US': `${siteUrl}/solutions`,
      'x-default': `${siteUrl}/solutions`,
    },
  },
  openGraph: {
    title: 'US Tech Hub & Industry Software Solutions | EliteInfotec US',
    description:
      'Dedicated US-overlapping software engineering squads tailored for major US metros and specialized vertical industries.',
    url: `${siteUrl}/solutions`,
    siteName: 'EliteInfotec US',
    locale: 'en_US',
    type: 'website',
  },
};

export default function SolutionsDirectoryPage() {
  const metroSolutions = SOLUTIONS_PAGES.filter((s) => s.kind === 'US TECH HUB');
  const industrySolutions = SOLUTIONS_PAGES.filter((s) => s.kind === 'INDUSTRY VERTICAL');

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
                    20 US METRO &amp; INDUSTRY VERTICAL BLUEPRINTS
                  </span>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    US Regional &amp; Industry Engineering Solutions
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Discover dedicated development pods calibrated for your US timezone (EST, CST, MST, PST) and industry regulatory standards across PropTech, Logistics, Telehealth, LegalTech, and AI.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <span>Book Architecture Scoping</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to discuss a US regional or industry software solution.')}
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
                <BannerArchitectureSvg variant="delivery" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-14">
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-light-outline-variant">
                <div className="flex items-center gap-2.5">
                  <Globe2 className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                  <h2 className="font-headline text-2xl font-semibold">
                    01. US Tech Hub Delivery Corridors ({metroSolutions.length})
                  </h2>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant">
                  EST · CST · MST · PST Live Overlap
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {metroSolutions.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/solutions/${item.slug}`}
                    className="group p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="font-mono text-xs text-light-secondary">
                        {item.regionOrSector}
                      </div>
                      <h3 className="font-headline text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                        {item.shortLabel}
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {item.heroSummary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/60 font-mono text-xs text-light-primary">
                      <span>{item.timezoneOrCompliance}</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-light-outline-variant">
                <div className="flex items-center gap-2.5">
                  <Building2 className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                  <h2 className="font-headline text-2xl font-semibold">
                    02. Vertical Industry Engineering Solutions ({industrySolutions.length})
                  </h2>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant">
                  Domain Blueprints &amp; Compliance
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {industrySolutions.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/solutions/${item.slug}`}
                    className="group p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="font-mono text-xs text-light-secondary">
                        {item.regionOrSector}
                      </div>
                      <h3 className="font-headline text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                        {item.shortLabel}
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {item.heroSummary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/60 font-mono text-xs text-light-primary">
                      <span>{item.timezoneOrCompliance}</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
