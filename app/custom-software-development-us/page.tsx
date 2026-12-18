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
  title: 'Custom Software Development Company US | EliteInfotec',
  description: 'Top-tier custom software development company in the United States. Delivering scalable web apps, SaaS platforms, and dedicated engineering pods.',
  alternates: {
    canonical: `${siteUrl}/custom-software-development-us`,
    languages: {
      'en-US': `${siteUrl}/custom-software-development-us`,
      'x-default': `${siteUrl}/custom-software-development-us`,
    },
  },
};

export default function CustomSoftwareDevelopmentUsPage() {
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
                      CUSTOM SOFTWARE DEVELOPMENT · UNITED STATES
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Custom Software Development Company for US Enterprises &amp; Startups
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    We architect and build bespoke software solutions, enterprise web applications, and scalable cloud platforms engineered for high concurrency and rigorous security standards.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>Schedule Scoping Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like a scoping assessment for custom software.')}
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
                <BannerArchitectureSvg variant="custom" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3 font-body text-base text-light-on-surface-variant leading-relaxed max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface">
                Bespoke Engineering Backed by US Standards
              </h2>
              <p>
                Every custom software engagement at EliteInfotec US starts with rigorous architectural discovery. Whether you are modernizing legacy SQL databases into event-driven microservices or launching a cloud-native SaaS product, our senior pods ensure 100% code ownership and seamless CI/CD automation.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-semibold">Ready to build your custom software?</h3>
                <p className="font-body text-sm text-light-on-primary/80">Speak with our Principal Architect today for a free scoping assessment.</p>
              </div>
              <Link href="/contact" className="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap">
                Schedule Scoping Call
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
