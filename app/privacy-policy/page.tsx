import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Privacy Policy & Data Security | EliteInfotec US',
  description: 'Privacy policy and data security standards for EliteInfotec US. SOC2 Type II aligned data handling and strict NDA compliance.',
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
    languages: {
      'en-US': `${siteUrl}/privacy-policy`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">Privacy Policy &amp; Security Standards</h1>
        <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
          At EliteInfotec US, protecting your intellectual property, source code, and confidential client data is our highest priority. All client engagements are governed by strict US-enforceable Mutual NDAs and SOC2 Type II-aligned access controls. We never store confidential credentials or proprietary code on unencrypted local devices.
        </p>
      </main>

      <SubpageFooter />
    </div>
  );
}
