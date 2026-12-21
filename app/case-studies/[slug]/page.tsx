import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import MotionShell from '@/components/MotionShell';
import CaseStudyDetailGallery from '@/components/CaseStudyDetailGallery';
import TrustTooltip from '@/components/TrustTooltip';
import { CaseStudySvgGraphic } from '@/components/ArchitectureSvgs';
import {
  ALL_PROJECT_CASES,
  LEGAL_CARDS,
  PROJECT_FIELDS,
  getProjectCaseBySlug,
  whatsappUrl,
} from '@/data/eliteData';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export function generateStaticParams() {
  return ALL_PROJECT_CASES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectCaseBySlug(slug);

  if (!project) {
    return {
      title: 'Case Study Not Found | EliteInfotec US',
    };
  }

  return {
    title: `${project.title} (${project.metric}) | Case Study | EliteInfotec US`,
    description: `${project.summary} Delivered with ${project.stack.join(', ')} for ${project.region}.`,
    alternates: {
      canonical: `${siteUrl}/case-studies/${project.slug}`,
      languages: {
        'en-US': `${siteUrl}/case-studies/${project.slug}`,
        'x-default': `${siteUrl}/case-studies/${project.slug}`,
      },
    },
  };
}

function parseBriefDetail(briefDetail: string) {
  const marker = ' Solution: ';
  const markerIdx = briefDetail.indexOf(marker);
  if (markerIdx === -1) {
    return {
      challenge: briefDetail.replace(/^Challenge:\s*/i, ''),
      solution:
        'Senior dedicated engineering pod refactored critical workflows cleanly with automated CI/CD checks and zero production downtime.',
    };
  }
  return {
    challenge: briefDetail.slice(0, markerIdx).replace(/^Challenge:\s*/i, '').trim(),
    solution: briefDetail.slice(markerIdx + marker.length).trim(),
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectCaseBySlug(slug);

  if (!project) {
    notFound();
  }

  const fieldLabel =
    PROJECT_FIELDS.find((f) => f.key === project.field)?.label.replace(/\s*\(\d+\)$/, '') ||
    'Enterprise';
  const { challenge, solution } = parseBriefDetail(project.briefDetail);

  const sameFieldRelated = ALL_PROJECT_CASES.filter(
    (c) => c.field === project.field && c.slug !== project.slug
  );
  const crossFieldFallback = ALL_PROJECT_CASES.filter(
    (c) => c.field !== project.field && c.slug !== project.slug
  ).slice(0, Math.max(0, 3 - sameFieldRelated.length));
  const relatedCases = [...sameFieldRelated, ...crossFieldFallback].slice(0, 3);

  return (
    <MotionShell>
      <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
        <SiteHeader />

        <main className="flex-1">
          {/* Hero & Breadcrumb */}
          <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-light-primary hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ALL 24 CASE STUDIES</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium text-light-secondary uppercase tracking-[0.5px]">
                      {project.region} · {fieldLabel}
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-light-on-surface text-balance">
                    {project.title}
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {project.stack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2 font-mono text-xs text-light-primary font-medium">
                        {idx > 0 && <span className="text-light-outline">·</span>}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary rounded-2xl p-6 sm:p-7 border border-light-primary-container flex flex-col justify-between gap-5">
                  <div className="flex items-center justify-between pb-3 border-b border-light-primary-container">
                    <span className="font-mono text-xs text-light-secondary-container uppercase">
                      VERIFIED DELIVERY IMPACT
                    </span>
                    <span className="font-mono text-xs text-light-on-primary/80">SOC2 · US IP</span>
                  </div>
                  <div>
                    <div className="font-headline text-3xl sm:text-4xl font-bold text-light-secondary-container tabular-nums">
                      {project.metric}
                    </div>
                    <p className="font-body text-xs sm:text-sm text-light-on-primary/80 mt-1.5 leading-relaxed">
                      Shipped with 100% US intellectual property ownership, live EST/PST overlap, and automated test gates.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <a
                      href={whatsappUrl(
                        `Hi EliteInfotec, we want to build a system similar to ${project.title} (${project.region}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Build Similar</span>
                    </a>
                    <Link
                      href="/contact"
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                    >
                      <span>Book Scoping Call</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive 3-Screen Architecture SVG Gallery */}
          <section className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    SYSTEM SCREENS &amp; ARCHITECTURE BLUEPRINTS
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
                    3-Screen Delivery Walkthrough
                  </h2>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant">
                  Select a screen below to inspect system topology
                </span>
              </div>

              <CaseStudyDetailGallery
                field={project.field}
                title={project.title}
                region={project.region}
                metric={project.metric}
                stack={project.stack}
                gallery={project.gallery}
              />
            </div>
          </section>

          {/* Deep Challenge / Architecture / Outcome Breakdown */}
          <section className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                <div className="p-6 sm:p-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    01 / THE CHALLENGE
                  </span>
                  <h3 className="font-headline text-xl font-semibold">Engineering Bottleneck</h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                    {challenge}
                  </p>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-3">
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    02 / ARCHITECTURE DELIVERED
                  </span>
                  <h3 className="font-headline text-xl font-semibold">Senior Pod Implementation</h3>
                  <p className="font-body text-sm leading-relaxed text-light-on-surface-variant">
                    {solution}
                  </p>
                </div>

                <div className="p-6 sm:p-7 rounded-2xl bg-light-primary text-light-on-primary border border-light-primary-container flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-xs text-light-secondary-container uppercase tracking-[0.5px]">
                      03 / MEASURED OUTCOME
                    </span>
                    <h3 className="font-headline text-xl font-semibold text-light-on-primary">
                      {project.metric} Verified Result
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-light-on-primary/85">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-primary-container flex items-center gap-2 font-mono text-xs text-light-secondary-container">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>14-DAY RISK-FREE TRIAL · ZERO DOWNTIME CUTOVER</span>
                  </div>
                </div>
              </div>

              {/* Redesigned Comprehensive Technical Blueprint */}
              <div className="p-8 sm:p-12 rounded-3xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-10 w-full">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-light-outline-variant">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-light-secondary font-bold uppercase tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-light-secondary animate-pulse" />
                      COMPREHENSIVE TECHNICAL BLUEPRINT &amp; ARCHITECTURE
                    </span>
                    <h2 className="font-headline text-3xl font-semibold text-light-on-surface">
                      System Topology &amp; Execution Methodology
                    </h2>
                    <p className="font-body text-base text-light-on-surface-variant max-w-2xl">
                      Executing <strong className="text-light-on-surface">{project.title}</strong> required strict adherence to enterprise scale, security isolation, and sub-second SLAs.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs px-3 py-1.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-light-primary shrink-0">
                    <span>STACK:</span>
                    <span className="font-semibold">{project.stack.join(' · ')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-light-secondary font-bold">PHASE 01</span>
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-light-primary/10 text-light-primary font-semibold">Discovery</span>
                      </div>
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                        API Contracts &amp; Data Schema
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        Principal Architect established rigorous TypeScript contracts, OpenAPI specifications, and Zod validation boundaries before writing code across {project.stack.join(', ')}.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant font-mono text-xs text-light-primary">
                      ✓ Zero Runtime Drift
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-light-secondary font-bold">PHASE 02</span>
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-light-primary/10 text-light-primary font-semibold">Execution</span>
                      </div>
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                        Modular Sprints &amp; Concurrency
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        Engineered through test-driven sprints. High-concurrency bottlenecks were isolated behind asynchronous event queues with exponential backoff retries and connection pooling.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant font-mono text-xs text-light-primary">
                      ✓ Sub-Second Response SLAs
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-light-secondary font-bold">PHASE 03</span>
                        <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-light-primary/10 text-light-primary font-semibold">Release</span>
                      </div>
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                        Automated Gates &amp; Cutover
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        Every commit verified via GitHub Actions running parallel Playwright suites and security scans. Blue/green deployment achieved {project.metric} with zero downtime.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant font-mono text-xs text-light-primary">
                      ✓ {project.metric} Verified
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* US Security & IP Commitments */}
          <section className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    LEGAL &amp; SECURITY POSTURE
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl font-semibold mt-1">
                    Included on Every Engineering Engagement
                  </h2>
                </div>
                <Link
                  href="/enterprise-security"
                  className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-primary hover:underline"
                >
                  <ShieldCheck className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                  <span>View Security Compliance</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {LEGAL_CARDS.map((card, idx) => (
                  <TrustTooltip
                    key={card.title}
                    fullWidth
                    align={idx >= 2 ? 'right' : 'left'}
                    placement="top"
                    eyebrow={`${card.tag} · ${card.title}`}
                    content={card.tooltip}
                    className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="h-full w-full p-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col justify-between gap-2.5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-light-secondary">{card.tag}</span>
                          <Info
                            className="w-3.5 h-3.5 text-light-on-surface-variant/70 group-hover:text-light-secondary transition-colors"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="font-headline text-base font-semibold mt-1">{card.title}</h3>
                        <p className="font-body text-xs sm:text-sm text-light-on-surface-variant mt-1.5 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </div>
                  </TrustTooltip>
                ))}
              </div>
            </div>
          </section>

          {/* Related Clickable Case Studies */}
          <section className="py-12 sm:py-16 bg-light-surface-container-low">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                    MORE CLIENT DELIVERIES
                  </span>
                  <h2 className="font-headline text-2xl sm:text-3xl font-semibold mt-1">
                    Related Case Studies
                  </h2>
                </div>
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-primary hover:underline"
                >
                  <span>Browse All 24 Case Studies</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                {relatedCases.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/case-studies/${rel.slug}`}
                    className="group h-full bg-light-surface-container-lowest rounded-2xl overflow-hidden border border-light-outline-variant hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[480/270] overflow-hidden border-b border-light-outline-variant">
                        <CaseStudySvgGraphic
                          field={rel.field}
                          title={rel.title}
                          region={rel.region}
                          metric={rel.metric}
                          stack={rel.stack}
                          screenIndex={0}
                        />
                      </div>
                      <div className="p-5 flex flex-col gap-1.5">
                        <span className="font-mono text-xs text-light-primary">{rel.region}</span>
                        <h3 className="font-headline text-lg font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                          {rel.title}
                        </h3>
                        <p className="font-body text-xs sm:text-sm text-light-on-surface-variant line-clamp-2">
                          {rel.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-secondary font-medium">
                        {rel.metric}
                      </span>
                      <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary group-hover:underline">
                        <span>Open Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>

        <SubpageFooter />
      </div>
    </MotionShell>
  );
}
