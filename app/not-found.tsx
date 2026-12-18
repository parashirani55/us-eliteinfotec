import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4">
          <span className="font-mono text-xs font-semibold text-light-secondary uppercase tracking-wider">
            404 · PAGE NOT FOUND
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface">
            We couldn&apos;t find that page
          </h1>
          <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
            The page you requested may have moved. Return to EliteInfotec to explore our dedicated
            engineering squads, pricing calculator, and case studies.
          </p>
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
