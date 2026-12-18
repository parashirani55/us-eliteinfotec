'use client';

import { useState } from 'react';
import { CheckCircle2, Code2, Compass, Info, MessageCircle, PenTool } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ENGAGEMENT_TIERS,
  PRICING_GUARANTEE_ITEMS,
  ROLE_RATES,
  whatsappUrl,
} from '@/data/eliteData';
import { SplitWorkflowSvg } from './ArchitectureSvgs';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const ROLE_ICONS = [Code2, Compass, PenTool];

export default function PricingCalculatorSection() {
  const [selectedTier, setSelectedTier] = useState<number>(2);
  const [devs, setDevs] = useState<number>(3);
  const [rate, setRate] = useState<number>(18);

  const eliteMonthly = devs * rate * 160;
  const usMonthly = devs * 150 * 160;
  const savings = usMonthly - eliteMonthly;
  const annualSavings = savings * 12;
  const pct = Math.round((savings / usMonthly) * 100);
  const costRatio = 100 - pct;

  const waEstimateMsg = `Hi EliteInfotec, I estimated a ${devs}-engineer pod at $${eliteMonthly.toLocaleString('en-US')}/mo ($${rate}/hr) and want to get started.`;

  return (
    <section
      id="calculator"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
        {/* Aligned Full-Width Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
              Software Development Pricing &amp; Savings Calculator
            </h2>
          </div>
          <p className="lg:col-span-5 font-body text-sm leading-[22px] text-light-on-surface-variant">
            Zero hidden management fees. Click any role below to preview its monthly squad savings
            in the interactive estimator.
          </p>
        </Reveal>

        {/* Left & Right Aligned 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Role Rate Cards & Included Guarantees */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-4 h-full">
            <div
              className="flex flex-col gap-3 flex-1 justify-between"
              role="radiogroup"
              aria-label="Select Role Rate"
            >
              {ROLE_RATES.map((role, idx) => {
                const active = rate === role.rate;
                const Icon = ROLE_ICONS[idx];
                return (
                  <button
                    key={role.rate}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setRate(role.rate)}
                    className={`relative flex-1 text-left p-5 rounded-xl bg-light-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all duration-200 ${
                      active
                        ? 'border-2 border-light-primary shadow-xs'
                        : 'border border-light-outline-variant hover:border-light-primary hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'bg-light-primary text-light-on-primary'
                            : idx === 2
                            ? 'bg-light-surface-container-low text-light-secondary'
                            : 'bg-light-surface-container-low text-light-primary'
                        }`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-headline text-base font-semibold text-light-on-surface">
                            {role.title}
                          </p>
                          {role.popular && (
                            <span className="font-mono text-[11px] font-semibold text-light-secondary">
                              · MOST POPULAR
                            </span>
                          )}
                        </div>
                        <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
                          {role.skills}
                        </p>
                        <p className="font-mono text-xs text-light-primary mt-1 tabular-nums">
                          {role.monthly}
                        </p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center font-mono text-sm font-semibold text-light-secondary tabular-nums shrink-0 whitespace-nowrap">
                      {role.hourly}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Zero-Overhead Guarantee Strip with Interactive Tooltips */}
            <div className="p-5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRICING_GUARANTEE_ITEMS.map((item, idx) => (
                <TrustTooltip
                  key={item.label}
                  fullWidth
                  align={idx % 2 === 1 ? 'right' : 'left'}
                  placement="top"
                  eyebrow="CONTRACT GUARANTEE"
                  content={item.tooltip}
                  className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="flex items-center justify-between gap-2 w-full font-body text-xs text-light-on-surface">
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-light-secondary shrink-0"
                        aria-hidden="true"
                      />
                      <span className="border-b border-dotted border-light-outline/80 group-hover:text-light-primary transition-colors">
                        {item.label}
                      </span>
                    </div>
                    <Info
                      className="w-3.5 h-3.5 text-light-on-surface-variant/70 group-hover:text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </TrustTooltip>
              ))}
            </div>
          </Reveal>

          {/* Right: Interactive Cost & Savings Calculator */}
          <Reveal
            delay={0.08}
            className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between gap-6 shadow-xs h-full"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-light-outline-variant/80">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-secondary uppercase">
                    INTERACTIVE COST ESTIMATOR
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                    Calculate Project Cost &amp; Capital Savings
                  </h3>
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-light-secondary tabular-nums whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                  ${annualSavings.toLocaleString('en-US')} / YR SAVED
                </div>
              </div>

              {/* Project Tier Selector */}
              <div className="flex flex-col gap-2">
                <span className="font-body text-sm font-semibold text-light-on-surface">
                  1. Select Engagement Scope
                </span>
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  role="radiogroup"
                  aria-label="Project Tier"
                >
                  {ENGAGEMENT_TIERS.map((tier) => {
                    const active = selectedTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedTier(tier.id)}
                        className={`relative text-left p-4 rounded-xl border transition-colors ${
                          active
                            ? 'border-light-primary text-light-on-surface'
                            : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                        }`}
                      >
                        {active && (
                          <TabHighlight
                            layoutId="calc-tier-active"
                            className="absolute inset-0 rounded-xl bg-light-surface-container-low border border-light-primary"
                          />
                        )}
                        <span className="relative z-10 font-mono text-xs font-medium text-light-secondary block">
                          {tier.eyebrow}
                        </span>
                        <span className="relative z-10 font-body text-base font-semibold block tabular-nums mt-0.5">
                          {tier.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Squad Size & Role Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="calc-devs"
                      className="font-body text-sm font-semibold text-light-on-surface"
                    >
                      2. Engineers in Squad:{' '}
                      <span className="text-light-primary tabular-nums">{devs}</span>
                    </label>
                    <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                      160 hrs/mo
                    </span>
                  </div>
                  <input
                    id="calc-devs"
                    type="range"
                    min={1}
                    max={8}
                    value={devs}
                    onChange={(e) => setDevs(parseInt(e.target.value, 10) || 1)}
                    className="w-full accent-light-primary cursor-pointer"
                  />
                  <div className="flex justify-between font-mono text-xs text-light-on-surface-variant tabular-nums">
                    <span>1 Dev</span>
                    <span>4 Devs</span>
                    <span>8 Devs</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="calc-rate"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    3. Avg. Seniority Mix
                  </label>
                  <select
                    id="calc-rate"
                    value={rate}
                    onChange={(e) => setRate(parseInt(e.target.value, 10) || 18)}
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    {ROLE_RATES.map((r) => (
                      <option key={r.rate} value={r.rate}>
                        {r.optionLabel}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Live Output Card */}
            <div className="p-5 sm:p-6 rounded-xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col gap-5 border border-light-primary-container">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs opacity-75">ELITEINFOTEC MONTHLY</span>
                  <span className="font-headline text-2xl font-semibold tabular-nums">
                    ${eliteMonthly.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs opacity-75">US EQUIVALENT ($150/HR)</span>
                  <span className="font-headline text-2xl font-semibold tabular-nums opacity-75 line-through">
                    ${usMonthly.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-light-secondary-container">
                    MONTHLY CAPITAL SAVED
                  </span>
                  <span className="font-headline text-2xl font-semibold text-light-secondary-container tabular-nums">
                    ${savings.toLocaleString('en-US')} ({pct}%)
                  </span>
                </div>
              </div>

              <SplitWorkflowSvg variant="pricing" devs={devs} rate={rate} pct={pct} />

              {/* Visual Spend Bar */}
              <div className="flex flex-col gap-1.5 pt-3 border-t border-light-on-primary/15">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-light-on-primary/80">Your Cost vs. US Agency</span>
                  <span className="text-light-secondary-container tabular-nums">
                    {costRatio}% of US Cost
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-primary-container overflow-hidden">
                  <motion.div
                    className="h-full w-full rounded-full bg-light-secondary-container origin-left"
                    animate={{ scaleX: costRatio / 100 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-3 pt-1">
                <a
                  href={whatsappUrl(waEstimateMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Lock In This Estimate on WhatsApp</span>
                </a>
                <span className="font-mono text-xs text-light-on-primary/70">
                  Includes Architect Oversight &amp; QA
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
