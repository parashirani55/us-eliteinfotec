'use client';

import { useState } from 'react';
import { BadgeCheck, CheckCircle2, Code2, MessageCircle, PenTool, Users } from 'lucide-react';
import { SUN_PHASES, SUN_TIMEZONES, SunTimezone, whatsappUrl } from '@/data/eliteData';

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
      className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        {/* Header + Timezone Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-2xl">
            <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
              24-HOUR DEVELOPMENT CYCLE
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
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
                  className={`min-h-[40px] px-3 py-1.5 rounded-sm font-label text-xs font-medium transition-colors whitespace-nowrap shrink-0 text-center ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual 24-Hour Progress Bar + Phase Selector Cards */}
        <div className="flex flex-col gap-4">
          <div
            className="hidden md:grid grid-cols-12 gap-1.5 h-2.5 rounded-full overflow-hidden bg-light-surface-container-low p-0.5 border border-light-outline-variant"
            aria-hidden="true"
          >
            {SUN_PHASES.map((p, idx) => {
              const active = p.phase === phase;
              const barColor =
                idx === 0
                  ? 'bg-light-primary'
                  : idx === 1
                  ? 'bg-light-outline-variant'
                  : idx === 2
                  ? 'bg-light-secondary'
                  : 'bg-light-primary-container';
              return (
                <button
                  key={p.phase}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setPhase(p.phase)}
                  className={`${BAR_COL_SPANS[idx]} rounded-full ${barColor} transition-opacity`}
                  style={{ opacity: active ? 1 : 0.45 }}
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
                  className={`text-left p-4 rounded-xl border flex flex-col justify-between gap-2 transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active
                          ? 'opacity-90'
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
                          ? ''
                          : isTeal
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-headline text-base font-semibold">{p.shortTitle}</h3>
                    <p
                      className={`font-body text-xs mt-0.5 ${
                        active ? 'opacity-80' : 'text-light-on-surface-variant'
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
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Phase Narrative & Deliverables */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-xs text-light-secondary tabular-nums">
                PHASE 0{phase} · {tzData.times[phase - 1]}
              </span>
              <span className="font-label text-xs font-medium text-light-on-surface-variant">
                {phaseData.team}
              </span>
            </div>

            <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
              {phaseData.title}
            </h3>

            <p className="font-body text-sm sm:text-base leading-[22px] sm:leading-[26px] text-light-on-surface-variant">
              {phaseData.desc}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {phaseData.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-2 font-body text-sm text-light-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappUrl(
                  'Hi EliteInfotec, I want to set up a 24-hour follow-the-sun engineering pod.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Launch Your 24-Hour Pod</span>
              </a>
              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                16+ hrs/day active output vs 8 hrs local
              </span>
            </div>
          </div>

          {/* Right: Simulated Live Handoff Log */}
          <div className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-light-on-primary/15 pb-2">
              <div>
                <span className="font-mono text-xs text-light-secondary-container">
                  LIVE HANDOFF FEED
                </span>
                <h4 className="font-headline text-base font-semibold text-light-on-primary">
                  {phaseData.logTitle}
                </h4>
              </div>
              <span className="px-2.5 py-1 rounded bg-light-primary-container font-mono text-xs text-light-secondary-container shrink-0">
                ACTIVE
              </span>
            </div>

            <div className="flex flex-col gap-2 font-mono text-xs">
              {phaseData.logs.map(([channel, detail], idx) => (
                <div
                  key={channel}
                  className="p-3 rounded bg-light-primary-container flex items-start justify-between gap-2"
                >
                  <div>
                    <div className="text-light-secondary-container">{channel}</div>
                    <div className="text-light-on-primary opacity-90 mt-0.5">{detail}</div>
                  </div>
                  <span className="text-light-secondary-container shrink-0 tabular-nums">
                    {stamps[idx]}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-light-on-primary/15 flex items-center justify-between text-xs font-mono">
              <span className="text-light-on-primary/70">CYCLE VELOCITY</span>
              <span className="text-light-secondary-container">2.0x FASTER DELIVERY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
