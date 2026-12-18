import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { SOLUTIONS_PAGES, getSolutionPageBySlug } from '@/data/solutionsData';
import { getHireRoleBySlug } from '@/data/hireRoles';
import { getProjectCaseBySlug, whatsappUrl } from '@/data/eliteData';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export function generateStaticParams() {
  return SOLUTIONS_PAGES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = getSolutionPageBySlug(slug);

  if (!spec) {
    return {
      title: 'Solution Not Found | EliteInfotec US',
    };
  }

  const canonical = `${siteUrl}/solutions/${spec.slug}`;

  return {
    title: spec.metaTitle,
    description: spec.metaDescription,
    alternates: {
      canonical,
      languages: {
        'en-US': canonical,
        'x-default': canonical,
      },
    },
    openGraph: {
      title: spec.metaTitle,
      description: spec.metaDescription,
      url: canonical,
      siteName: 'EliteInfotec US',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: spec.metaTitle,
      description: spec.metaDescription,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = getSolutionPageBySlug(slug);

  if (!spec) {
    notFound();
  }

  const relatedCases = spec.relatedCaseSlugs
    .map((caseSlug) => getProjectCaseBySlug(caseSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedRoles = spec.relatedHireSlugs
    .map((hireSlug) => getHireRoleBySlug(hireSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const siblingSolutions = SOLUTIONS_PAGES.filter((item) => item.slug !== spec.slug).slice(0, 6);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: spec.title,
      description: spec.metaDescription,
      provider: {
        '@type': 'Organization',
        name: 'EliteInfotec US',
        url: siteUrl,
      },
      areaServed: 'United States',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: spec.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader />

      <main className="flex-1">
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-6">
              <Link href="/solutions" className="font-mono text-xs text-light-primary hover:underline">
                ← All US City &amp; Industry Solutions (20)
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                    {spec.kind} · {spec.regionOrSector} · {spec.timezoneOrCompliance}
                  </span>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    {spec.title}
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    {spec.heroSummary}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm font-semibold text-light-on-surface">
                    {spec.benchmarkSaving}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <span>Schedule Scoping Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl(`Hi EliteInfotec, I am interested in ${spec.shortLabel} engineering support.`)}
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
                <BannerArchitectureSvg variant={spec.svgVariant} className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
            <div className="flex flex-col gap-3 max-w-4xl">
              <h2 className="font-headline text-2xl sm:text-3xl font-semibold">
                Why Dedicated Pods Outperform Local Recruiting &amp; Agencies
              </h2>
              <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                {spec.localContext}
              </p>
              <div className="pt-2 font-mono text-xs text-light-primary">
                RECOMMENDED STACK: {spec.recommendedStacks.join(' · ')}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {spec.keyCapabilities.map((cap, idx) => (
                <div
                  key={cap.heading}
                  className="p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2.5"
                >
                  <span className="font-mono text-xs text-light-secondary tabular-nums">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-headline text-lg font-semibold text-light-on-surface">
                    {cap.heading}
                  </h3>
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {relatedCases.length > 0 && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-xl font-semibold">Verified Case Studies</h2>
                  <div className="flex flex-col gap-4">
                    {relatedCases.map((cs) => (
                      <Link
                        key={cs.slug}
                        href={`/case-studies/${cs.slug}`}
                        className="group p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-1.5"
                      >
                        <span className="font-mono text-xs text-light-secondary">
                          {cs.region} · {cs.metric}
                        </span>
                        <h3 className="font-headline text-base font-semibold group-hover:text-light-primary transition-colors">
                          {cs.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {relatedRoles.length > 0 && (
                <div className="flex flex-col gap-4">
                  <h2 className="font-headline text-xl font-semibold">Recommended Engineering Roles</h2>
                  <div className="flex flex-col gap-4">
                    {relatedRoles.map((role) => (
                      <Link
                        key={role.slug}
                        href={`/hire/${role.slug}`}
                        className="group p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex items-center justify-between gap-4"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-xs text-light-secondary tabular-nums">
                            {role.hourlyRate} · {role.onboardingTime}
                          </span>
                          <span className="font-headline text-base font-semibold group-hover:text-light-primary transition-colors">
                            {role.shortLabel}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold">Frequently Asked Questions</h2>
              <div className="flex flex-col gap-4">
                {spec.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2"
                  >
                    <h3 className="font-headline text-base sm:text-lg font-semibold">
                      {faq.question}
                    </h3>
                    <p className="font-body text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-light-outline-variant flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-lg font-semibold">
                  More US Metro &amp; Industry Solutions
                </h2>
                <Link href="/solutions" className="font-mono text-xs text-light-primary hover:underline">
                  View all 20 solutions →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {siblingSolutions.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/solutions/${item.slug}`}
                    className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-headline text-sm font-semibold text-light-on-surface">
                        {item.shortLabel}
                      </div>
                      <div className="font-mono text-xs text-light-on-surface-variant">
                        {item.regionOrSector}
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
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
