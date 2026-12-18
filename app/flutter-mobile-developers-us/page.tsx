import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { whatsappUrl } from '@/data/eliteData';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Flutter Mobile App Development US | EliteInfotec',
  description: 'Hire expert Flutter and React Native mobile app developers in the US. Build native-grade iOS and Android apps from one codebase.',
  alternates: {
    canonical: `${siteUrl}/flutter-mobile-developers-us`,
    languages: {
      'en-US': `${siteUrl}/flutter-mobile-developers-us`,
      'x-default': `${siteUrl}/flutter-mobile-developers-us`,
    },
  },
};

export default function FlutterMobileDevelopersUsPage() {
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
                      MOBILE ENGINEERING · FLUTTER &amp; REACT NATIVE
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Flutter Mobile App Development Company for US Startups
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Launch simultaneous iOS and Android applications with native-grade performance, offline-first synchronization, and secure biometric authentication.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>Hire Mobile Developers</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to hire Flutter or React Native mobile developers.')}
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
                <BannerArchitectureSvg variant="mobile" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3 font-body text-base text-light-on-surface-variant leading-relaxed max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                Unified Codebase, Exceptional Performance
              </h2>
              <p>
                Our mobile development squads specialize in Flutter and React Native, helping US product teams reduce mobile engineering overhead by 50% while maintaining 60 FPS animations.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-semibold">Ready to build your mobile app?</h3>
                <p className="font-body text-sm text-light-on-primary/80">Hire senior mobile engineers starting at $15–$20/hr USD.</p>
              </div>
              <Link href="/contact" className="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap">
                Hire Mobile Developers
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
