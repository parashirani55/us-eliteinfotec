'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ClipboardCheck,
  Filter,
  Info,
  MessageCircle,
  Rocket,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PodKey,
  SQUAD_PODS,
  VETTING_STAGES,
  whatsappUrl,
} from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import {
  EASE_OUT_EXPO,
  Reveal,
  TabHighlight,
} from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const VETTING_ICONS = [Filter, ClipboardCheck, Rocket, UserCheck];

const POD_TABS: {
  key: PodKey;
  label: string;
  rateSummary: string;
  monthlyBand: string;
  usBenchmark: string;
  focus: string;
}[] = [
  {
    key: 'saas',
    label: 'Full-Stack SaaS',
    rateSummary: '$48–$62/hr combined pod',
    monthlyBand: '$7,680–$9,920/mo',
    usBenchmark: 'vs ~$42K/mo US agency',
    focus: 'Multi-tenant Next.js, Node/Python APIs & automated E2E QA.',
  },
  {
    key: 'ai',
    label: 'Data & Backend',
    rateSummary: '$50–$65/hr combined pod',
    monthlyBand: '$8,000–$10,400/mo',
    usBenchmark: 'vs ~$45K/mo US agency',
    focus: 'High-throughput FastAPI ETL pipelines, Redis & streaming UIs.',
  },
  {
    key: 'mobile',
    label: 'Mobile Apps',
    rateSummary: '$48–$62/hr combined pod',
    monthlyBand: '$7,680–$9,920/mo',
    usBenchmark: 'vs ~$40K/mo US agency',
    focus: 'Unified iOS & Android Flutter/React Native + automated store QA.',
  },
  {
    key: 'legacy',
    label: 'Cloud & Legacy',
    rateSummary: '$48–$62/hr combined pod',
    monthlyBand: '$7,680–$9,920/mo',
    usBenchmark: 'vs ~$44K/mo US agency',
    focus: 'Zero-downtime AWS/Kubernetes migrations & SOC2 hardening.',
  },
];

export default function SquadsProjectsSection() {
  const [activeStage, setActiveStage] = useState<string>(VETTING_STAGES[2].stage);
  const [podKey, setPodKey] = useState<PodKey>('saas');

  const podMembers = SQUAD_PODS[podKey];
  const activePodMeta = POD_TABS.find((t) => t.key === podKey) || POD_TABS[0];

  return (
    <section
      id="squads"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          {/* Aligned Header */}
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                IT STAFF AUGMENTATION · 48-HOUR ONBOARDING
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface text-balance">
                IT Staff Augmentation: Pre-Vetted Senior Developers
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
              <a
                href={whatsappUrl(
                  'Hi EliteInfotec, please send vetted senior engineer profiles for our stack.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request Vetted CVs</span>
              </a>
            </div>
          </Reveal>

          {/* Part 1: Unified 4-Stage Vetting Funnel (Hairline-Divided Matrix) */}
          <Reveal>
            <div
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant/80"
              role="list"
              aria-label="4-Stage Senior Engineer Vetting Pipeline"
            >
              {VETTING_STAGES.map((item, idx) => {
                const Icon = VETTING_ICONS[idx];
                const isSelected = activeStage === item.stage;
                const align =
                  idx === 0 ? 'left' : idx === VETTING_STAGES.length - 1 ? 'right' : 'center';

                return (
                  <div
                    key={item.stage}
                    role="listitem"
                    onClick={() => setActiveStage(item.stage)}
                    className={`p-5 flex flex-col justify-between gap-4 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-light-surface-container-low/80'
                        : 'bg-light-surface-container-lowest hover:bg-light-surface-container-low/45'
                    }`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-light-primary tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="text-light-outline" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-mono text-[11px] font-medium text-light-on-surface-variant">
                            {item.stage}
                          </span>
                        </div>

                        <TrustTooltip
                          align={align}
                          eyebrow={`${item.stage} · ${item.badge}`}
                          content={getVerbalization(item.stage)}
                          className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                              item.highlight ? 'text-light-secondary' : 'text-light-primary'
                            }`}
                          >
                            <span>{item.badge}</span>
                            <Info className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                          </span>
                        </TrustTooltip>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-light-primary text-light-on-primary'
                              : 'bg-light-surface-container-low text-light-secondary'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="font-headline text-[15px] leading-snug font-semibold text-light-on-surface">
                          {item.title}
                        </h3>
                      </div>

                      <p className="font-body text-xs leading-[19px] text-light-on-surface-variant">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-light-outline-variant/70 font-mono text-[11px] text-light-primary/90">
                      {item.footer}
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Part 2: Asymmetric Ready-to-Deploy Pod Studio */}
          <Reveal delay={0.06}>
            <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
              {/* Left Focal Anchor: Pod Domain Selector & Unit Economics */}
              <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-light-primary-container">
                <div className="flex flex-col gap-4">
                  <div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.5px] text-light-secondary-container uppercase block">
                      READY-TO-DEPLOY PODS
                    </span>
                    <h3 className="font-headline text-xl sm:text-2xl leading-[28px] font-semibold text-white mt-1 text-balance">
                      Preview Pre-Vetted Senior Squad Compositions
                    </h3>
                  </div>

                  {/* 2x2 Interactive Pod Switcher */}
                  <div
                    className="grid grid-cols-2 gap-2"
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
                          className={`relative min-h-[42px] px-3 py-2 rounded-lg text-left font-body text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container ${
                            active
                              ? 'text-light-primary'
                              : 'bg-light-primary-container/65 text-white/85 border border-white/10 hover:text-white hover:border-white/25'
                          }`}
                        >
                          {active && (
                            <TabHighlight
                              layoutId="pod-tab-active"
                              className="absolute inset-0 rounded-lg bg-light-secondary-container"
                            />
                          )}
                          <span className="relative z-10 block truncate">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Pod Focus & Burn Telemetry */}
                  <div className="pt-4 border-t border-white/12 flex flex-col gap-3">
                    <p className="font-body text-xs leading-[19px] text-light-on-primary/80">
                      {activePodMeta.focus}
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <span className="font-mono text-[10px] text-light-on-primary/65 uppercase block">
                          COMBINED POD RATE
                        </span>
                        <span className="font-headline text-sm sm:text-base font-bold text-light-secondary-container tabular-nums block mt-0.5">
                          {activePodMeta.monthlyBand}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-light-on-primary/65 uppercase block">
                          US BENCHMARK
                        </span>
                        <span className="font-mono text-xs text-white/85 tabular-nums block mt-1">
                          {activePodMeta.usBenchmark}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={whatsappUrl(
                      `Hi EliteInfotec, I'd like vetted CVs for the ${activePodMeta.label} pod (${activePodMeta.rateSummary}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Request {activePodMeta.label} CVs</span>
                  </a>
                  <span className="font-mono text-[11px] text-light-secondary-container/90 tabular-nums whitespace-nowrap">
                    Start in 48 hrs
                  </span>
                </div>
              </div>

              {/* Right Roster Ledger: Hairline-Separated Member Rows */}
              <div className="lg:col-span-7 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-4 bg-light-surface-container-lowest">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-light-outline-variant/80">
                  <span className="font-mono text-xs font-semibold text-light-primary uppercase tracking-[0.4px]">
                    {activePodMeta.label} · 3-Engineer Pod Roster
                  </span>
                  <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                    {activePodMeta.rateSummary}
                  </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={podKey}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="divide-y divide-light-outline-variant/80 flex-1 flex flex-col justify-center"
                  >
                    {podMembers.map((member) => (
                      <div
                        key={`${podKey}-${member.role}`}
                        className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl ${member.tone} flex items-center justify-center font-headline text-xs font-bold shrink-0`}
                            aria-hidden="true"
                          >
                            {member.init}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                              <h4 className="font-headline text-sm sm:text-[15px] font-semibold text-light-on-surface">
                                {member.role}
                              </h4>
                              <span className="font-body text-xs text-light-on-surface-variant">
                                {member.exp}
                              </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-light-primary mt-1">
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
                        </div>

                        <div className="pl-[54px] sm:pl-0 flex sm:flex-col sm:items-end justify-between gap-1 shrink-0">
                          <TrustTooltip
                            align="right"
                            eyebrow="ALL-INCLUSIVE USD RATE"
                            content={`${member.role} (${member.exp}): ${member.rate} covers full salary, benefits, hardware security, and Principal Architect review with zero hiring fees.`}
                            className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                          >
                            <span className="inline-flex items-center gap-1 font-headline text-sm font-bold text-light-secondary tabular-nums border-b border-dotted border-light-secondary/50 whitespace-nowrap">
                              <span>{member.rate}</span>
                              <Info className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                            </span>
                          </TrustTooltip>
                          <span className="font-mono text-[10.5px] text-light-on-surface-variant whitespace-nowrap">
                            Full-time · 160 hrs/mo
                          </span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                <div className="pt-3.5 border-t border-light-outline-variant/80 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-body text-xs text-light-on-surface-variant">
                    Direct Slack, GitHub &amp; Jira integration · 14-day risk-free replacement
                  </span>
                  <Link
                    href="#discovery-form"
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Book scoping call</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
  );
}
