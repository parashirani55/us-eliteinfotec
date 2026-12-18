import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, Globe2, Info, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import FollowTheSunSection from '@/components/FollowTheSunSection';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Global Delivery Centers & Timezone Overlap | EliteInfotec US',
  description:
    'Global delivery centers with guaranteed EST, PST, CET, and GST time zone overlap for seamless software engineering.',
  alternates: {
    canonical: `${siteUrl}/global-delivery-centers`,
    languages: {
      'en-US': `${siteUrl}/global-delivery-centers`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

const TIMEZONE_HUBS = [
  {
    region: 'US EASTERN (EST / EDT)',
    overlap: '4+ Hours Live Overlap',
    window: '8:30 AM – 1:00 PM EST live engineering sync + overnight build',
    details:
      'Ideal for New York, Boston, Miami, and Atlanta CTOs. Daily standups run during your morning window while heavy implementation ships overnight.',
  },
  {
    region: 'US CENTRAL & MOUNTAIN (CST / MST)',
    overlap: '4+ Hours Live Overlap',
    window: '8:00 AM – 12:30 PM CST live sync + overnight QA',
    details:
      'Tailored for Austin, Chicago, and Denver product teams. Clean sprint planning, architecture whiteboarding, and code ready before 8 AM.',
  },
  {
    region: 'US PACIFIC (PST / PDT)',
    overlap: '3.5+ Hours Live Overlap',
    window: '8:00 AM – 11:30 AM PST / late-afternoon async handoff',
    details:
      'Built for San Francisco, San Jose, and Seattle startups. Morning PR reviews transition straight into overnight build and automated Playwright runs.',
  },
  {
    region: 'UK, EUROPE & UAE (GMT / CET / GST)',
    overlap: 'Full Workday Alignment',
    window: '6+ Hours direct overlap across London, Berlin, and Dubai',
    details:
      'Dedicated European GDPR and UAE fintech squads aligned with London, Berlin, and Dubai enterprise business hours.',
  },
];

export default function GlobalDeliveryCentersPage() {
  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                  <div className="flex flex-col gap-4">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                        GLOBAL HUBS · 24-HOUR SPRINT VELOCITY
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Global Delivery Centers &amp; Guaranteed Timezone Overlap
                    </h1>
                    <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                      Operating across strategic engineering hubs to deliver 24-hour Follow-the-Sun
                      development cycles with guaranteed daily live overlap across US Eastern, Central,
                      Pacific, European, and UAE time zones.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                    >
                      <span>Schedule Overlap Window</span>
                    </Link>
                    <a
                      href={whatsappUrl('Hi EliteInfotec, I want to set up an engineering pod aligned to my US timezone.')}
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
                  <BannerArchitectureSvg variant="delivery" className="h-full" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                {TIMEZONE_HUBS.map((hub, idx) => (
                  <TrustTooltip
                    key={hub.region}
                    fullWidth
                    align={idx % 2 === 0 ? 'left' : 'right'}
                    eyebrow={`${hub.region} · ${hub.overlap}`}
                    content={getVerbalization(hub.region)}
                    className="h-full group cursor-help rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <article className="w-full h-full p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-light-primary font-semibold">
                          <Globe2 className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                          <span>{hub.region}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-light-secondary font-medium">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{hub.overlap}</span>
                          <Info className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                        </span>
                      </div>
                      <div className="font-mono text-xs text-light-on-surface bg-light-surface-container-low px-3 py-2 rounded-md border border-light-outline-variant/60">
                        {hub.window}
                      </div>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {hub.details}
                      </p>
                    </article>
                  </TrustTooltip>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Follow-The-Sun Timeline Simulator */}
          <FollowTheSunSection />

          {/* CTA Strip */}
          <section className="py-12 sm:py-16 bg-light-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    2.0X DELIVERY CADENCE
                  </span>
                  <h2 className="font-headline text-xl sm:text-2xl font-semibold">
                    Want a 24-hour engineering pod aligned to your US timezone?
                  </h2>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Schedule your overlap window and meet vetted senior engineers in 48 hours.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                  >
                    Book Overlap Call
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I want to set up an engineering pod aligned to my US timezone.')}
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
