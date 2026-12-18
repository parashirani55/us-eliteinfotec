import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Terms of Service | EliteInfotec US',
  description: 'Terms of service governing dedicated engineering pods, software development agreements, and IP assignment for US clients.',
  alternates: {
    canonical: `${siteUrl}/terms-of-service`,
    languages: {
      'en-US': `${siteUrl}/terms-of-service`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Terms of Service &amp; IP Assignment</h1>
        <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
          All software development and IT staff augmentation services provided by EliteInfotec US include explicit work-for-hire and 100% intellectual property assignment clauses under US law. Clients maintain full ownership of all source code repositories, Figma designs, and cloud infrastructure assets from day one.
        </p>
      </main>

      <SubpageFooter />
    </div>
  );
}
