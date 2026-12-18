'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Filter,
  Info,
  MessageCircle,
  Rocket,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECT_FIELDS,
  PROJECTS_BY_FIELD,
  PodKey,
  ProjectField,
  SQUAD_PODS,
  VETTING_STAGES,
  whatsappUrl,
} from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { CaseStudySvgGraphic } from './ArchitectureSvgs';
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerGrid,
  StaggerItem,
  TabHighlight,
} from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const VETTING_ICONS = [Filter, ClipboardCheck, Rocket, UserCheck];

const POD_TABS: { key: PodKey; label: string }[] = [
  { key: 'saas', label: 'Full-Stack SaaS' },
  { key: 'ai', label: 'Data & Backend' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'legacy', label: 'Cloud & Legacy' },
];

export default function SquadsProjectsSection() {
  const [podKey, setPodKey] = useState<PodKey>('saas');
  const [projectField, setProjectField] = useState<ProjectField>('fintech');

  const tablistRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const podMembers = SQUAD_PODS[podKey];
  const activeProjects = PROJECTS_BY_FIELD[projectField];

  const scrollTabIntoView = (field: ProjectField) => {
    const container = tablistRef.current;
    const btn = tabButtonRefs.current[field];
    if (container && btn) {
      const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  };

  const handleFieldChange = (field: ProjectField) => {
    setProjectField(field);
    scrollTabIntoView(field);
  };

  const stepProjectField = (delta: number) => {
    const currentIdx = PROJECT_FIELDS.findIndex((f) => f.key === projectField);
    const nextIdx = (currentIdx + delta + PROJECT_FIELDS.length) % PROJECT_FIELDS.length;
    handleFieldChange(PROJECT_FIELDS[nextIdx].key);
  };

  return (
    <>
      {/* 8. On-Demand Senior Engineering Squads (4-Stage Vetting) */}
      <section
        id="squads"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                IT STAFF AUGMENTATION · 48-HOUR ONBOARDING
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                IT Staff Augmentation: Pre-Vetted Senior Developers
              </h2>
            </div>

            <div className="w-full sm:w-auto self-start lg:self-auto shrink-0">
              <a
                href={whatsappUrl(
                  'Hi EliteInfotec, please send vetted senior engineer profiles for our stack.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request Vetted CVs</span>
              </a>
            </div>
          </Reveal>

          {/* 4-Stage Vetting Pipeline */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {VETTING_STAGES.map((item, idx) => {
              const Icon = VETTING_ICONS[idx];
              const align = idx === 0 ? 'left' : idx === VETTING_STAGES.length - 1 ? 'right' : 'center';
              return (
                <StaggerItem key={item.stage} className="h-full">
                  <TrustTooltip
                    fullWidth
                    align={align}
                    eyebrow={`${item.stage} · ${item.badge}`}
                    content={getVerbalization(item.stage)}
                    className="h-full group cursor-help rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-light-primary">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-light-primary">{item.stage}</span>
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium ${
                              item.highlight ? 'text-light-secondary' : 'text-light-on-surface-variant'
                            }`}
                          >
                            {item.highlight && (
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-light-secondary"
                                aria-hidden="true"
                              />
                            )}
                            <span>{item.badge}</span>
                            <Info className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                          </span>
                        </div>
                        <div
                          className={`w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center ${
                            idx >= 2 ? 'text-light-secondary' : 'text-light-primary'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                          {item.title}
                        </h3>
                        <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                          {item.desc}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-light-outline-variant font-mono text-xs text-light-on-surface-variant">
                        {item.footer}
                      </div>
                    </div>
                  </TrustTooltip>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Interactive Sample Squad Pod Explorer */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                  READY-TO-DEPLOY PODS
                </span>
                <h3 className="font-headline text-xl font-semibold text-light-on-surface mt-0.5">
                  Preview Pre-Vetted Senior Squad Compositions
                </h3>
              </div>

              <div
                className="flex sm:inline-flex flex-wrap gap-1 p-1 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant w-full sm:w-auto self-start lg:self-auto"
                role="tablist"
                aria-label="Squad Pod Type"
              >
                {POD_TABS.map((tab) => {
                  const active = podKey === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setPodKey(tab.key)}
                      className={`relative min-h-[40px] px-3 py-1.5 rounded-lg font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {active && (
                        <TabHighlight
                          layoutId="pod-tab-active"
                          className="absolute inset-0 rounded-lg bg-light-primary"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={podKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {podMembers.map((member, mIdx) => (
                  <div
                    key={`${podKey}-${member.role}`}
                    className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 flex flex-col justify-between gap-3.5 transition-colors hover:border-light-primary ${
                      mIdx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-full ${member.tone} flex items-center justify-center font-headline text-sm font-semibold shrink-0`}
                          aria-hidden="true"
                        >
                          {member.init}
                        </div>
                        <div>
                          <div className="font-headline text-base font-semibold text-light-on-surface">
                            {member.role}
                          </div>
                          <div className="font-body text-xs text-light-on-surface-variant">
                            {member.exp}
                          </div>
                        </div>
                      </div>
                      <TrustTooltip
                        align="right"
                        eyebrow="ALL-INCLUSIVE USD RATE"
                        content={`${member.role} (${member.exp}): ${member.rate} covers full salary, benefits, hardware security, and Principal Architect review with zero hiring fees.`}
                        className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-light-secondary shrink-0 tabular-nums border-b border-dotted border-light-secondary/60">
                          <span>{member.rate}</span>
                          <Info className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                        </span>
                      </TrustTooltip>
                    </div>

                    <div className="flex flex-wrap gap-1.5 font-mono text-xs text-light-primary pt-2 border-t border-light-outline-variant/60">
                      {member.stack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-1.5">
                          {idx > 0 && (
                            <span className="text-light-outline" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 9. Field-Wise Projects & Future Case Studies */}
      <section
        id="projects"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5 max-w-2xl">
                <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                  CLIENT PORTFOLIO · 8 INDUSTRIES · 24 CASE STUDIES
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                  Software Development Case Studies by Industry
                </h2>
              </div>
              <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
                Select an industry below to explore 3 delivered projects and open full system
                architecture case studies.
              </p>
            </div>

            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant">
              <button
                type="button"
                onClick={() => stepProjectField(-1)}
                aria-label="Previous industry tab"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                ref={tablistRef}
                className="flex-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="tablist"
                aria-label="Project Industry Fields"
              >
                {PROJECT_FIELDS.map((field) => {
                  const active = projectField === field.key;
                  return (
                    <button
                      key={field.key}
                      ref={(el) => {
                        tabButtonRefs.current[field.key] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleFieldChange(field.key)}
                      className={`relative min-h-[40px] px-3.5 py-1.5 rounded-lg font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {active && (
                        <TabHighlight
                          layoutId="project-field-tab"
                          className="absolute inset-0 rounded-lg bg-light-primary"
                        />
                      )}
                      <span className="relative z-10">{field.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepProjectField(1)}
                aria-label="Next industry tab"
                className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors shrink-0"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* 3-Card Project Grid */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={projectField}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {activeProjects.map((proj, idx) => (
                  <article
                    key={`${projectField}-${proj.slug}`}
                    className={`group h-full bg-light-surface-container-lowest rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 border border-light-outline-variant hover:border-light-primary ${
                      idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <Link
                      href={`/case-studies/${proj.slug}`}
                      className="block flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="relative aspect-[480/270] bg-light-primary overflow-hidden border-b border-light-outline-variant">
                        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <CaseStudySvgGraphic
                            field={projectField}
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
                          <span className="font-mono text-xs text-light-primary">{proj.region}</span>
                          <span className="font-mono text-xs font-semibold text-light-secondary">
                            {proj.metric}
                          </span>
                        </div>
                        <h3 className="font-headline text-xl font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                          {proj.title}
                        </h3>
                        <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                          {proj.summary}
                        </p>
                      </div>
                    </Link>

                    <div className="px-6 pb-6 flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-light-primary">
                        {proj.stack.map((tech, sIdx) => (
                          <span key={tech} className="inline-flex items-center gap-1.5">
                            {sIdx > 0 && (
                              <span className="text-light-outline" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{tech}</span>
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/case-studies/${proj.slug}`}
                          className="inline-flex items-center gap-1 font-label text-xs font-semibold text-light-primary hover:underline whitespace-nowrap"
                        >
                          <span>Full Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
