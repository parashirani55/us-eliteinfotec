'use client';

import { useState } from 'react';
import {
  ClipboardCheck,
  FileText,
  Filter,
  MessageCircle,
  Rocket,
  UserCheck,
} from 'lucide-react';
import {
  PROJECT_FIELDS,
  PROJECTS_BY_FIELD,
  PodKey,
  ProjectField,
  SQUAD_PODS,
  VETTING_STAGES,
  whatsappUrl,
} from '@/data/eliteData';
import SafeImage from './SafeImage';

const VETTING_ICONS = [Filter, ClipboardCheck, Rocket, UserCheck];

const POD_TABS: { key: PodKey; label: string }[] = [
  { key: 'saas', label: 'Full-Stack SaaS' },
  { key: 'ai', label: 'AI & Data' },
  { key: 'mobile', label: 'Mobile Apps' },
  { key: 'legacy', label: 'Cloud & Legacy' },
];

export default function SquadsProjectsSection() {
  const [podKey, setPodKey] = useState<PodKey>('saas');
  const [projectField, setProjectField] = useState<ProjectField>('fintech');
  const [projectIdx, setProjectIdx] = useState<number>(0);
  const [galleryIdx, setGalleryIdx] = useState<number>(0);

  const podMembers = SQUAD_PODS[podKey];
  const activeProjects = PROJECTS_BY_FIELD[projectField];
  const activeProject = activeProjects[projectIdx] || activeProjects[0];
  const activeGallery = activeProject.gallery;
  const activeImagePair = activeGallery[galleryIdx] || activeGallery[0];

  const handleFieldChange = (field: ProjectField) => {
    setProjectField(field);
    setProjectIdx(0);
    setGalleryIdx(0);
  };

  const handleSelectProject = (idx: number) => {
    setProjectIdx(idx);
    setGalleryIdx(0);
  };

  return (
    <>
      {/* 8. On-Demand Senior Engineering Squads (4-Stage Vetting) */}
      <section
        id="squads"
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                IT STAFF AUGMENTATION · 48-HOUR ONBOARDING
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                IT Staff Augmentation: Pre-Vetted Senior Developers
              </h2>
              <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                Every engineer passes a 4-stage technical and communication filter before you ever
                see their profile—only the top 3% make the cut.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 w-full sm:w-auto self-start lg:self-auto">
              <span className="px-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-xs text-light-primary tabular-nums">
                100 APPLICANTS → TOP 3% HIRED
              </span>
              <a
                href={whatsappUrl(
                  'Hi EliteInfotec, please send vetted senior engineer profiles for our stack.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request Vetted CVs</span>
              </a>
            </div>
          </div>

          {/* 4-Stage Vetting Pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
            {VETTING_STAGES.map((item, idx) => {
              const Icon = VETTING_ICONS[idx];
              return (
                <div
                  key={item.stage}
                  className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-primary">{item.stage}</span>
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-xs ${
                          item.highlight
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container-low text-light-secondary'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <div
                      className={`w-10 h-10 rounded bg-light-surface-container-low flex items-center justify-center ${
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
                  <div className="pt-2.5 border-t border-light-outline-variant font-mono text-xs text-light-on-surface-variant">
                    {item.footer}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Sample Squad Pod Explorer */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <span className="font-label text-xs font-medium tracking-[0.4px] text-light-secondary">
                  READY-TO-DEPLOY PODS
                </span>
                <h3 className="font-headline text-xl font-semibold text-light-on-surface">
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
                      className={`min-h-[40px] px-3 py-1.5 rounded-sm font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {podMembers.map((member, mIdx) => (
                <div
                  key={`${podKey}-${member.role}`}
                  className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-3 ${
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
                    <span className="px-2 py-0.5 rounded bg-light-surface-container-low font-mono text-xs text-light-secondary shrink-0 tabular-nums">
                      {member.rate}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 font-mono text-xs text-light-primary">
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
            </div>
          </div>
        </div>
      </section>

      {/* 9. Field-Wise Projects & Future Case Studies */}
      <section
        id="projects"
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-1 max-w-2xl">
                <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                  CLIENT PORTFOLIO · 8 INDUSTRIES · 24 CASE STUDIES
                </span>
                <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                  Software Development Case Studies by Industry
                </h2>
              </div>
              <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
                Select an industry below to explore 3 delivered projects, each with a multi-screen
                image gallery and architecture brief.
              </p>
            </div>

            <div
              className="flex sm:flex-wrap overflow-x-auto gap-1.5 p-1.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant"
              role="tablist"
              aria-label="Project Industry Fields"
            >
              {PROJECT_FIELDS.map((field) => {
                const active = projectField === field.key;
                return (
                  <button
                    key={field.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFieldChange(field.key)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-sm font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {field.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Card Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {activeProjects.map((proj, idx) => {
              const active = idx === projectIdx;
              return (
                <article
                  key={`${projectField}-${proj.title}`}
                  className={`h-full bg-light-surface-container-lowest rounded-xl overflow-hidden flex flex-col justify-between transition-colors ${
                    idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                  } ${
                    active
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div>
                    <div className="relative aspect-video bg-light-surface-container-low overflow-hidden">
                      <SafeImage src={proj.img} alt={proj.title} fill className="object-cover" />
                      <span
                        className={`absolute top-3 right-3 px-2.5 py-0.5 rounded font-mono text-xs font-medium ${
                          active
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container-lowest text-light-secondary'
                        }`}
                      >
                        {proj.metric}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col gap-1.5">
                      <span className="font-mono text-xs text-light-primary">{proj.region}</span>
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                        {proj.title}
                      </h3>
                      <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                        {proj.summary}
                      </p>
                    </div>
                  </div>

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
                      <button
                        type="button"
                        onClick={() => handleSelectProject(idx)}
                        className="font-label text-xs font-semibold text-light-primary hover:underline whitespace-nowrap"
                      >
                        View Gallery &amp; Brief →
                      </button>
                      <a
                        href={whatsappUrl(
                          `Hi EliteInfotec, I want to build a platform similar to ${proj.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-xs font-semibold text-light-secondary hover:underline whitespace-nowrap"
                      >
                        Build Similar
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Case Study Image Gallery & Brief Panel */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-2xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Interactive 3-Image Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-2.5">
              <div className="relative aspect-video rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <SafeImage
                  src={activeImagePair[0]}
                  alt={`${activeProject.title} - ${activeImagePair[1]}`}
                  fill
                  className="object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto max-w-fit truncate px-3 py-1 rounded bg-light-primary text-light-on-primary font-mono text-xs">
                  {activeImagePair[1]}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {activeGallery.map(([imgUrl, caption], gIdx) => {
                  const isSel = gIdx === galleryIdx;
                  return (
                    <button
                      key={`${caption}-${gIdx}`}
                      type="button"
                      onClick={() => setGalleryIdx(gIdx)}
                      className={`relative rounded overflow-hidden aspect-video bg-light-surface-container-lowest transition-opacity ${
                        isSel
                          ? 'border-2 border-light-primary opacity-100'
                          : 'border border-light-outline-variant opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage src={imgUrl} alt={caption} fill className="object-cover" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Case Study Brief Details */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs text-light-secondary">
                  {activeProject.briefTag}
                </span>
                <span className="font-mono text-xs text-light-primary">
                  · FULL CASE STUDY READY
                </span>
              </div>
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                {activeProject.title} — Architecture &amp; Outcome
              </h3>
              <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                {activeProject.briefDetail}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4 pt-1">
                <a
                  href={whatsappUrl(
                    `Hi EliteInfotec, please share the full case study and architecture for ${activeProject.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request Full Case Study</span>
                </a>
                <a
                  href="#discovery-form"
                  className="min-h-[44px] inline-flex items-center font-label text-sm font-semibold text-light-secondary hover:underline whitespace-nowrap"
                >
                  Book Discovery Call →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
