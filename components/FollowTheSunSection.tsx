'use client';

import { useState } from 'react';
import { BadgeCheck, CheckCircle2, Code2, Info, MessageCircle, PenTool, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SUN_PHASES, SUN_TIMEZONES, SunTimezone, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';
import sunPhase1Img from '@/src/assets/images/sun_phase1_sync_1798712577535.jpg';
import sunPhase2Img from '@/src/assets/images/sun_phase2_specs_1798712578273.jpg';
import sunPhase3Img from '@/src/assets/images/sun_phase3_sprint_1798712578273.jpg';
import sunPhase4Img from '@/src/assets/images/sun_phase4_dawn_1798712579039.jpg';

const PHASE_ICONS = [Users, PenTool, Code2, BadgeCheck];
const BAR_COL_SPANS = ['col-span-3', 'col-span-3', 'col-span-4', 'col-span-2'];

const SUN_PHASE_IMAGES: Record<number, { src: string; alt: string }> = {
  1: {
    src: sunPhase1Img.src,
    alt: 'Morning live video standup call between product leads and remote senior engineers',
  },
  2: {
    src: sunPhase2Img.src,
    alt: 'Product designer shaping UI wireframes and design tokens during afternoon focus hours',
  },
  3: {
    src: sunPhase3Img.src,
    alt: 'Senior software engineer building features and running automated QA tests overnight',
  },
  4: {
    src: sunPhase4Img.src,
    alt: 'Startup CTO reviewing clean pull requests and green deployments at dawn',
  },
};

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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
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
                  className={`relative text-left p-3 rounded-lg border flex flex-col justify-between gap-1.5 transition-colors ${
                    active
                      ? 'text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {active && (
                    <TabHighlight
                      layoutId="sun-phase-card"
                      className="absolute inset-0 rounded-lg bg-light-primary"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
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
                      className={`w-3.5 h-3.5 shrink-0 ${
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
                    <h3 className="font-headline text-sm font-semibold">{p.shortTitle}</h3>
                    <p
                      className={`font-body text-[11px] mt-0.5 ${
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
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch lg:min-h-[430px]"
            >
              {/* Left: Phase Narrative, Deliverables & Compact Live Activity Feed */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-5 py-1 h-full">
                <div className="flex flex-col gap-3.5">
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

                  <p className="font-body text-sm sm:text-[15px] leading-[23px] text-light-on-surface-variant">
                    {phaseData.desc}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                    {phaseData.bullets.map((b, bIdx) => (
                      <li key={b}>
                        <TrustTooltip
                          fullWidth
                          align={bIdx % 2 === 0 ? 'left' : 'right'}
                          eyebrow={`PHASE 0${phase} DELIVERABLE`}
                          content={getVerbalization(b)}
                          className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <div className="flex items-center justify-between gap-1.5 w-full py-0.5 px-1 rounded-md hover:bg-light-surface-container-low/70 transition-colors">
                            <div className="flex items-center gap-1.5 font-body text-xs text-light-on-surface">
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-light-secondary shrink-0"
                                aria-hidden="true"
                              />
                              <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                {b}
                              </span>
                            </div>
                            <Info
                              className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 transition-colors"
                              aria-hidden="true"
                            />
                          </div>
                        </TrustTooltip>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Live Handoff Logs */}
                  <div className="flex flex-col gap-1 pt-2 border-t border-light-outline-variant/60">
                    {phaseData.logs.map(([channel, detail], idx) => (
                      <TrustTooltip
                        key={channel}
                        fullWidth
                        align="left"
                        eyebrow={`LIVE LOG · ${stamps[idx]}`}
                        content={`${channel}: ${detail}. Synced transparently inside your own Slack, GitHub, and Jira boards during ${tzData.label}.`}
                        className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <div className="w-full px-2.5 py-1.5 rounded-md bg-light-surface-container-low/85 border border-light-outline-variant/70 group-hover:border-light-primary/40 transition-colors flex items-center justify-between gap-2 text-left font-mono text-[11px]">
                          <div className="min-w-0 truncate">
                            <span className="font-semibold text-light-primary">{channel}</span>
                            <span className="text-light-outline mx-1">·</span>
                            <span className="font-body text-light-on-surface-variant">{detail}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-light-secondary shrink-0 tabular-nums text-[10.5px]">
                            <span>{stamps[idx]}</span>
                            <Info className="w-3 h-3 opacity-80" aria-hidden="true" />
                          </span>
                        </div>
                      </TrustTooltip>
                    ))}
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4">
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

              {/* Right: Matched Equal-Height Unique Phase Studio Image */}
              <div className="lg:col-span-6 relative w-full h-[260px] sm:h-[320px] lg:h-auto lg:min-h-[430px] rounded-xl overflow-hidden border border-light-outline-variant bg-light-primary shadow-md">
                {SUN_PHASES.map((p) => {
                  const isActive = p.phase === phase;
                  const img = SUN_PHASE_IMAGES[p.phase];
                  return (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      key={p.phase}
                      src={img.src}
                      alt={img.alt}
                      loading="eager"
                      decoding="async"
                      aria-hidden={!isActive}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                        isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                      }`}
                    />
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#00112D]/85 via-[#00112D]/18 to-[#00112D]/25"
                />

                {/* Top Overlay Label */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-[#00112D]/80 border border-white/15 backdrop-blur-xs font-mono text-[10.5px] font-semibold tracking-wide text-light-secondary-container">
                    {phaseData.logTitle}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#00112D]/80 border border-white/15 backdrop-blur-xs font-mono text-[10.5px] font-medium text-white tabular-nums">
                    {tzData.label}
                  </span>
                </div>

                {/* Bottom Overlay Velocity Strip */}
                <div className="absolute bottom-4 left-4 right-4 z-20 rounded-lg bg-[#00112D]/82 border border-white/15 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-mono text-[10px] tracking-[0.5px] text-light-secondary-container uppercase">
                      CYCLE VELOCITY
                    </span>
                    <span className="font-headline text-sm sm:text-base font-semibold text-white">
                      {tzData.times[phase - 1]}
                    </span>
                  </div>
                  <TrustTooltip
                    align="right"
                    eyebrow="FOLLOW-THE-SUN BENCHMARK"
                    content="Overnight execution + morning live alignment produces two engineering shifts per calendar day without overtime burn."
                    className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-light-secondary-container border-b border-dotted border-light-secondary-container/50">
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
