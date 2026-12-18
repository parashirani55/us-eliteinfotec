import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Info, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { HIRE_ROLES, getHireRoleBySlug } from '@/data/hireRoles';
import { getProjectCaseBySlug, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export function generateStaticParams() {
  return HIRE_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getHireRoleBySlug(slug);

  if (!role) {
    return {
      title: 'Role Not Found | EliteInfotec US',
    };
  }

  const canonical = `${siteUrl}/hire/${role.slug}`;

  return {
    title: role.metaTitle,
    description: role.metaDescription,
    alternates: {
      canonical,
      languages: {
        'en-US': canonical,
        'x-default': canonical,
      },
    },
    openGraph: {
      title: role.metaTitle,
      description: role.metaDescription,
      url: canonical,
      siteName: 'EliteInfotec US',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: role.metaTitle,
      description: role.metaDescription,
    },
  };
}

export default async function HireRoleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getHireRoleBySlug(slug);

  if (!role) {
    notFound();
  }

  const relatedCases = role.relatedCaseSlugs
    .map((caseSlug) => getProjectCaseBySlug(caseSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const siblingRoles = HIRE_ROLES.filter((r) => r.slug !== role.slug).slice(0, 6);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: role.roleTitle,
      description: role.metaDescription,
      provider: {
        '@type': 'Organization',
        name: 'EliteInfotec US',
        url: siteUrl,
      },
      areaServed: 'United States',
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: role.hourlyRate,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: role.faqs.map((faq) => ({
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
              <Link href="/hire" className="font-mono text-xs text-light-primary hover:underline">
                ← All Dedicated Engineering Roles (20)
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                    {role.category} · {role.hourlyRate} · {role.overlapWindow}
                  </span>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    {role.roleTitle}
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    {role.heroSummary}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3 border-y border-light-outline-variant/80">
                  <div>
                    <div className="font-mono text-[11px] uppercase text-light-on-surface-variant">
                      Hourly Rate
                    </div>
                    <div className="font-headline text-base font-bold text-light-primary tabular-nums">
                      {role.hourlyRate}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-light-on-surface-variant">
                      Monthly Estimate
                    </div>
                    <div className="font-headline text-base font-bold text-light-on-surface tabular-nums">
                      {role.monthlyRange}
                    </div>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <div className="font-mono text-[11px] uppercase text-light-on-surface-variant">
                      Deployment SLA
                    </div>
                    <div className="font-headline text-base font-bold text-light-secondary tabular-nums">
                      {role.onboardingTime}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <span>Interview {role.shortLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl(`Hi EliteInfotec, I want to hire ${role.shortLabel} for our US team.`)}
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
                <BannerArchitectureSvg variant={role.svgVariant} className="h-full" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <h2 className="font-headline text-2xl sm:text-3xl font-semibold">
                  Production Architecture Standards
                </h2>
                <p className="font-body text-base text-light-on-surface-variant leading-relaxed">
                  {role.architectureFocus}
                </p>

                <div className="pt-2">
                  <h3 className="font-mono text-xs uppercase tracking-[0.4px] text-light-secondary mb-3">
                    CORE PRODUCTION STACK
                  </h3>
                  <div className="font-body text-sm font-medium text-light-on-surface">
                    {role.coreStack.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4">
                <div className="flex items-center gap-2 text-light-primary">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-headline text-lg font-semibold">Sprint Deliverables Included</h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {role.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 font-body text-sm text-light-on-surface-variant">
                      <CheckCircle2 className="w-4 h-4 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <h2 className="font-headline text-2xl font-semibold">
                3-Stage Technical Vetting Benchmarks
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {role.vettingBenchmarks.map((bench) => (
                  <TrustTooltip
                    key={bench.stage}
                    fullWidth
                    align="left"
                    eyebrow={bench.stage}
                    content={getVerbalization(bench.stage, bench.detail)}
                    className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-light-primary">{bench.stage}</span>
                        <Info
                          className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {bench.detail}
                      </p>
                    </div>
                  </TrustTooltip>
                ))}
              </div>
            </div>

            {relatedCases.length > 0 && (
              <div className="flex flex-col gap-5">
                <h2 className="font-headline text-2xl font-semibold">
                  Delivered Production Case Studies
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedCases.map((cs) => (
                    <Link
                      key={cs.slug}
                      href={`/case-studies/${cs.slug}`}
                      className="group p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-2"
                    >
                      <span className="font-mono text-xs text-light-secondary">
                        {cs.region} · {cs.metric}
                      </span>
                      <h3 className="font-headline text-lg font-semibold group-hover:text-light-primary transition-colors">
                        {cs.title}
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant line-clamp-2">
                        {cs.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-5 max-w-4xl">
              <h2 className="font-headline text-2xl font-semibold">Frequently Asked Questions</h2>
              <div className="flex flex-col gap-4">
                {role.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2"
                  >
                    <h3 className="font-headline text-base sm:text-lg font-semibold text-light-on-surface">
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
                <h2 className="font-headline text-lg font-semibold">Related Engineering Roles</h2>
                <Link href="/hire" className="font-mono text-xs text-light-primary hover:underline">
                  View all 20 roles →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {siblingRoles.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/hire/${item.slug}`}
                    className="p-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-headline text-sm font-semibold text-light-on-surface">
                        {item.shortLabel}
                      </div>
                      <div className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                        {item.hourlyRate}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-xl font-semibold">
                  Start your 14-day risk-free {role.shortLabel} trial
                </h3>
                <p className="font-body text-sm text-light-on-primary/80">
                  100% US IP Ownership · Mutual US NDA · Guaranteed {role.overlapWindow}.
                </p>
              </div>
              <Link
                href="/contact"
                className="px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
              >
                Request Vetted Profiles
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
