import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import { BannerArchitectureSvg, CaseStudySvgGraphic } from '@/components/ArchitectureSvgs';
import { ALL_PROJECT_CASES, PROJECT_FIELDS, whatsappUrl } from '@/data/eliteData';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Client Case Studies Gallery | All 24 SVG Architecture Visuals | EliteInfotec US',
  description:
    'Browse all 24 clickable client case studies and interactive SVG system architecture visuals across FinTech, Healthcare, SaaS, Logistics, and Compliance.',
  alternates: {
    canonical: `${siteUrl}/case-studies-gallery`,
    languages: {
      'en-US': `${siteUrl}/case-studies-gallery`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function CaseStudiesGalleryPage() {
  return (
    <MotionShell>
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
                        COMPLETE VISUAL DIRECTORY · 24 CLICKABLE CASE STUDIES
                      </span>
                    </div>
                    <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                      Enterprise Case Study Visual Gallery
                    </h1>
                    <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                      Click any engineering case study card below to inspect its 3-screen architectural
                      diagrams, tech stack, challenge analysis, and production impact.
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
                      href={whatsappUrl('Hi EliteInfotec, I reviewed your case study gallery and would like to scope a project.')}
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
                  <BannerArchitectureSvg variant="case-studies" className="h-full" />
                </div>
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-12">
              {PROJECT_FIELDS.map((fieldMeta) => {
                const items = ALL_PROJECT_CASES.filter((item) => item.field === fieldMeta.key);
                return (
                  <div key={fieldMeta.key} className="flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-light-outline-variant">
                      <h2 className="font-headline text-xl sm:text-2xl font-semibold">
                        {fieldMeta.label.replace(/\s*\(\d+\)$/, '')}
                      </h2>
                      <span className="font-mono text-xs text-light-secondary uppercase">
                        3 VERIFIED CASE STUDIES
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                      {items.map((proj) => (
                        <Link
                          key={proj.slug}
                          href={`/case-studies/${proj.slug}`}
                          className="group h-full bg-light-surface-container-lowest rounded-2xl overflow-hidden border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[480/270] overflow-hidden border-b border-light-outline-variant bg-light-primary">
                              <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                                <CaseStudySvgGraphic
                                  field={proj.field}
                                  title={proj.title}
                                  region={proj.region}
                                  metric={proj.metric}
                                  stack={proj.stack}
                                  screenIndex={0}
                                />
                              </div>
                            </div>
                            <div className="p-6 flex flex-col gap-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs text-light-primary">
                                  {proj.region}
                                </span>
                                <span className="font-mono text-xs font-semibold text-light-secondary">
                                  {proj.metric}
                                </span>
                              </div>
                              <h3 className="font-headline text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                                {proj.title}
                              </h3>
                              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                                {proj.summary}
                              </p>
                            </div>
                          </div>

                          <div className="px-6 pb-6 pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                            <span className="font-mono text-xs text-light-on-surface-variant">
                              {proj.stack.join(' · ')}
                            </span>
                            <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary group-hover:underline shrink-0">
                              <span>Open Study</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}

              <div className="p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    READY TO ARCHITECT YOUR PLATFORM
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                    Discuss your product architecture with our Principal Lead
                  </h3>
                  <p className="font-body text-sm text-light-on-primary/80">
                    Sign a Mutual NDA today and review vetted squad profiles in 48 hours.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={whatsappUrl(
                      'Hi EliteInfotec, I reviewed your case study gallery and would like to scope a project.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <Link
                    href="/contact"
                    className="px-6 min-h-[44px] inline-flex items-center justify-center rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                  >
                    Schedule Scoping Call
                  </Link>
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
