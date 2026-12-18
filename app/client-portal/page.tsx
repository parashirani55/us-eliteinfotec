import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import ClientPortalLoginForm from '@/components/ClientPortalLoginForm';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Client Portal | Sprint Tracking & Workspace Access | EliteInfotec US',
  description:
    'Access your dedicated engineering sprint portal, staging links, and direct US Principal Architect communication hub.',
  alternates: {
    canonical: `${siteUrl}/client-portal`,
    languages: {
      'en-US': `${siteUrl}/client-portal`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function ClientPortalPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1 bg-light-surface-container-low bg-arch-grid py-12 sm:py-16 flex items-center">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                  SECURE CLIENT ACCESS · SPRINT TELEMETRY
                </span>
              </div>
              <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                Client Portal Login
              </h1>
              <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                Enter your assigned organization credentials to access sprint telemetry, GitHub repositories, and staging previews.
              </p>
            </div>
            <BannerArchitectureSvg variant="security" />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="w-full max-w-lg mx-auto">
              <ClientPortalLoginForm />
            </div>
          </div>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
