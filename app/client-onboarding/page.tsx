import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import ClientOnboardingForm from '@/components/ClientOnboardingForm';
import { BannerArchitectureSvg, SplitWorkflowSvg } from '@/components/ArchitectureSvgs';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Client Onboarding | Kickoff Questionnaire | EliteInfotec US',
  description:
    'Start your 48-hour dedicated developer onboarding with our structured repository, stack, and timezone setup intake.',
  alternates: {
    canonical: `${siteUrl}/client-onboarding`,
    languages: {
      'en-US': `${siteUrl}/client-onboarding`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function ClientOnboardingPage() {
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
                      DAY 1 INTAKE · 48-HOUR KICKOFF SETUP
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Client Onboarding Questionnaire
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Provide your repository links, preferred communication channels, and technical requirements to initiate your 48-hour onboarding.
                  </p>
                </div>
                <SplitWorkflowSvg variant="engagement" step={3} />
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="process" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4 shadow-xs">
              <ClientOnboardingForm />
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
