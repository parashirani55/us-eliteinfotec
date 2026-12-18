'use client';

import { useState } from 'react';
import { BadgeCheck, CheckCircle2, Code2, Info, MessageCircle, PenTool, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SUN_PHASES, SUN_TIMEZONES, SunTimezone, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { SplitWorkflowSvg } from './ArchitectureSvgs';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const PHASE_ICONS = [Users, PenTool, Code2, BadgeCheck];
const BAR_COL_SPANS = ['col-span-3', 'col-span-3', 'col-span-4', 'col-span-2'];

export default function FollowTheSunSection() {
  const [tz, setTz] = useState<SunTimezone>('est');
  const [phase, setPhase] = useState<number>(1);

  const tzData = SUN_TIMEZONES.find((t) => t.key === tz) || SUN_TIMEZONES[0];
  const phaseData = SUN_PHASES.find((p) => p.phase === phase) || SUN_PHASES[0];
  const stamps = tzData.stamps[phase - 1];

  return (
    <section
      id="follow-the-sun"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
        {/* Header + Timezone Switcher */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
              24-HOUR DEVELOPMENT CYCLE
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
              24-Hour Software Development Across Your Time Zone
            </h2>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
              Switch your local timezone below to see how your product team and our senior
              engineers ship continuously around the clock.
            </p>
          </div>

          <div
            className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-light-surface-container-low border border-light-outline-variant w-full sm:w-auto self-start lg:self-auto"
            role="tablist"
            aria-label="Select your timezone"
          >
            {SUN_TIMEZONES.map((item) => {
              const active = tz === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTz(item.key)}
                  className={`relative min-h-[40px] px-3 py-1.5 rounded-lg font-label text-xs font-medium transition-colors whitespace-nowrap shrink-0 text-center ${
                    active
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {active && (
                    <TabHighlight
                      layoutId="sun-tz-tab"
                      className="absolute inset-0 rounded-lg bg-light-primary"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Visual 24-Hour Progress Bar + Phase Selector Cards */}
        <div className="flex flex-col gap-4">
          <div
            className="hidden md:grid grid-cols-12 gap-1.5 h-3 rounded-full overflow-hidden bg-light-surface-container-low p-0.5 border border-light-outline-variant"
            aria-hidden="true"
          >
            {SUN_PHASES.map((p, idx) => {
              const active = p.phase === phase;
              const barColor =
                idx === 0
                  ? 'bg-light-primary'
                  : idx === 1
                  ? 'bg-light-outline'
                  : idx === 2
                  ? 'bg-light-secondary'
                  : 'bg-light-primary-container';
              return (
                <button
                  key={p.phase}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setPhase(p.phase)}
                  className={`${BAR_COL_SPANS[idx]} rounded-full ${barColor} transition-opacity duration-200 cursor-pointer`}
                  style={{ opacity: active ? 1 : 0.35 }}
                />
              );
            })}
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            role="tablist"
            aria-label="24-Hour Engineering Phases"
          >
            {SUN_PHASES.map((p, idx) => {
              const active = p.phase === phase;
              const Icon = PHASE_ICONS[idx];
              const isTeal = idx >= 2;
              return (
                <button
                  key={p.phase}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPhase(p.phase)}
                  className={`relative text-left p-4 rounded-xl border flex flex-col justify-between gap-2 transition-colors ${
                    active
                      ? 'text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {active && (
                    <TabHighlight
                      layoutId="sun-phase-card"
                      className="absolute inset-0 rounded-xl bg-light-primary"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active
                          ? 'text-light-secondary-container'
                          : isTeal
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                    >
                      {tzData.times[idx]}
                    </span>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active
                          ? 'text-light-secondary-container'
                          : isTeal
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative z-10">
                    <h3 className="font-headline text-base font-semibold">{p.shortTitle}</h3>
                    <p
                      className={`font-body text-xs mt-0.5 ${
                        active ? 'opacity-85' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {p.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Live Handoff Stage Panel */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-7 lg:p-8 overflow-visible">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${tz}-${phase}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
            >
              {/* Left: Phase Narrative & Deliverables */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5 py-1">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-light-secondary tabular-nums">
                      <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" aria-hidden="true" />
                      PHASE 0{phase} · {tzData.times[phase - 1]}
                    </span>
                    <span className="text-light-outline" aria-hidden="true">
                      /
                    </span>
                    <span className="font-label text-xs font-medium text-light-on-surface-variant">
                      {phaseData.team}
                    </span>
                  </div>

                  <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                    {phaseData.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base leading-[23px] sm:leading-[26px] text-light-on-surface-variant">
                    {phaseData.desc}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {phaseData.bullets.map((b, bIdx) => (
                      <li key={b}>
                        <TrustTooltip
                          fullWidth
                          align={bIdx % 2 === 0 ? 'left' : 'right'}
                          eyebrow={`PHASE 0${phase} DELIVERABLE`}
                          content={getVerbalization(b)}
                          className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <div className="flex items-center justify-between gap-2 w-full py-1 px-1.5 rounded-lg hover:bg-light-surface-container-low/70 transition-colors">
                            <div className="flex items-center gap-2 font-body text-sm text-light-on-surface">
                              <CheckCircle2
                                className="w-4 h-4 text-light-secondary shrink-0"
                                aria-hidden="true"
                              />
                              <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                {b}
                              </span>
                            </div>
                            <Info
                              className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                              aria-hidden="true"
                            />
                          </div>
                        </TrustTooltip>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4">
                  <a
                    href={whatsappUrl(
                      'Hi EliteInfotec, I want to set up a 24-hour follow-the-sun engineering pod.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Launch Your 24-Hour Pod</span>
                  </a>
                  <TrustTooltip
                    align="left"
                    eyebrow="CONTINUOUS 24-HOUR CADENCE"
                    content="Your US team syncs live for 4 morning hours while our squad executes builds and Playwright tests for 8+ overnight hours, achieving 16+ productive hours every 24h cycle."
                    className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-light-on-surface-variant tabular-nums border-b border-dotted border-light-outline/80 py-1">
                      <span>16+ hrs/day active output vs 8 hrs local</span>
                      <Info className="w-3.5 h-3.5 text-light-secondary" aria-hidden="true" />
                    </span>
                  </TrustTooltip>
                </div>
              </div>

              {/* Right: Simulated Live Handoff Log */}
              <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-light-primary-container h-full">
                <div className="flex items-center justify-between border-b border-light-on-primary/15 pb-3">
                  <div>
                    <span className="font-mono text-xs text-light-secondary-container">
                      LIVE HANDOFF FEED
                    </span>
                    <h4 className="font-headline text-base font-semibold text-light-on-primary mt-0.5">
                      {phaseData.logTitle}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-light-secondary-container shrink-0">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-light-secondary-container opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-light-secondary-container" />
                    </span>
                    ACTIVE
                  </span>
                </div>

                <SplitWorkflowSvg variant="sun" phase={phase} tzLabel={tzData.label} />

                <div className="flex flex-col gap-2 font-mono text-xs">
                  {phaseData.logs.map(([channel, detail], idx) => (
                    <TrustTooltip
                      key={channel}
                      fullWidth
                      align="right"
                      eyebrow={`LIVE LOG · ${stamps[idx]}`}
                      content={`${channel}: ${detail}. Synced transparently inside your own Slack, GitHub, and Jira boards during ${tzData.label}.`}
                      className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                    >
                      <div className="w-full p-3 rounded-lg bg-light-primary-container/90 border border-light-on-primary/10 group-hover:border-light-secondary-container/60 transition-colors flex items-start justify-between gap-2 text-left">
                        <div>
                          <div className="text-light-secondary-container">{channel}</div>
                          <div className="text-light-on-primary opacity-90 mt-0.5">{detail}</div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-light-secondary-container shrink-0 tabular-nums">
                          <span>{stamps[idx]}</span>
                          <Info className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                        </span>
                      </div>
                    </TrustTooltip>
                  ))}
                </div>

                <div className="pt-2 border-t border-light-on-primary/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-light-on-primary/70">CYCLE VELOCITY</span>
                  <TrustTooltip
                    align="right"
                    eyebrow="FOLLOW-THE-SUN BENCHMARK"
                    content="Overnight execution + morning live alignment produces two engineering shifts per calendar day without overtime burn."
                    className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                  >
                    <span className="inline-flex items-center gap-1.5 text-light-secondary-container border-b border-dotted border-light-secondary-container/50">
                      <span>2.0x FASTER DELIVERY</span>
                      <Info className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </TrustTooltip>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
