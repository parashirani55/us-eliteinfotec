import type { Metadata } from 'next';
import Link from 'next/link';
import { Info, MessageCircle, Star } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { ALL_REVIEWS, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Client Reviews & Testimonials | EliteInfotec US',
  description:
    'Read reviews from US, UK, and UAE tech leaders who scaled their engineering teams with EliteInfotec dedicated developer squads.',
  alternates: {
    canonical: `${siteUrl}/reviews`,
    languages: {
      'en-US': `${siteUrl}/reviews`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function ReviewsPage() {
  const usReviews = ALL_REVIEWS.filter((r) => r.region === 'us');
  const intlReviews = ALL_REVIEWS.filter((r) => r.region !== 'us').slice(0, 6);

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
                    CLIENT TESTIMONIALS · 4.9 / 5.0 ACROSS 104+ REVIEWS
                  </span>
                </div>
                <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                  Verified Client Reviews from US Founders &amp; CTOs
                </h1>
                <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                  Read why technology leaders across New York, Austin, San Jose, Chicago, London, and
                  Dubai rely on EliteInfotec dedicated engineering squads.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="reviews" className="h-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant">
              {[
                ['42+ US Reviews', 'SaaS, FinTech, HealthTech & Logistics teams'],
                ['34+ UK & EU Reviews', 'GDPR-compliant enterprise deliveries'],
                ['28+ UAE Reviews', 'High-throughput fintech & mobile platforms'],
              ].map(([count, desc], idx) => (
                <TrustTooltip
                  key={count}
                  fullWidth
                  align={idx === 0 ? 'left' : idx === 2 ? 'right' : 'center'}
                  eyebrow="VERIFIED CLIENT POOL"
                  content={getVerbalization(count)}
                  className="group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="w-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-headline text-xl font-bold text-light-primary">{count}</div>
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

        {/* All US Reviews Grid */}
        <section className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                UNITED STATES · VERIFIED LEADERS
              </span>
              <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                What US Engineering Leaders Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {usReviews.map((review) => (
                <article
                  key={`${review.name}-${review.role}`}
                  className="p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 hover:border-light-primary transition-colors"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-primary">{review.tag}</span>
                      <span className="inline-flex items-center gap-0.5 text-light-secondary">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                    </div>
                    <p className="font-body text-sm text-light-on-surface leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2 text-xs">
                    <div>
                      <strong className="block font-headline text-sm text-light-on-surface">
                        {review.name}
                      </strong>
                      <span className="font-body text-light-on-surface-variant">{review.role}</span>
                    </div>
                    <TrustTooltip
                      align="right"
                      eyebrow="AUTHENTICATED REVIEW"
                      content={getVerbalization('VERIFIED')}
                      className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-light-secondary border-b border-dotted border-light-secondary/60">
                        <span>VERIFIED</span>
                        <Info className="w-3 h-3 opacity-80" aria-hidden="true" />
                      </span>
                    </TrustTooltip>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* International Reviews & CTA */}
        <section className="py-14 sm:py-20 bg-light-surface-container-low">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                UK, EUROPE &amp; UAE HIGHLIGHTS
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
                Global Engineering Partnerships
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {intlReviews.map((review) => (
                <article
                  key={`${review.name}-${review.role}`}
                  className="p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-primary">{review.tag}</span>
                      <span className="inline-flex items-center gap-0.5 text-light-secondary">
                        {[0, 1, 2, 3, 4].map((s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                    </div>
                    <p className="font-body text-sm text-light-on-surface leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2 text-xs">
                    <div>
                      <strong className="block font-headline text-sm text-light-on-surface">
                        {review.name}
                      </strong>
                      <span className="font-body text-light-on-surface-variant">{review.role}</span>
                    </div>
                    <TrustTooltip
                      align="right"
                      eyebrow="AUTHENTICATED REVIEW"
                      content={getVerbalization('VERIFIED')}
                      className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-light-secondary border-b border-dotted border-light-secondary/60">
                        <span>VERIFIED</span>
                        <Info className="w-3 h-3 opacity-80" aria-hidden="true" />
                      </span>
                    </TrustTooltip>
                  </div>
                </article>
              ))}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-light-secondary-container uppercase">
                  14-DAY RISK-FREE TRIAL
                </span>
                <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                  Ready to scale your team with vetted senior engineers?
                </h3>
                <p className="font-body text-sm text-light-on-primary/80">
                  Start Sprint 1 in 48 hours backed by our zero-risk trial guarantee.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                >
                  Start Free Trial
                </Link>
                <a
                  href={whatsappUrl('Hi EliteInfotec, I would like to start a 14-day risk-free squad trial.')}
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
