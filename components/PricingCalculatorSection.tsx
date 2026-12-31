'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  Info,
  MessageCircle,
  Minus,
  PenTool,
  Plus,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ENGAGEMENT_TIERS,
  PRICING_GUARANTEE_ITEMS,
  ROLE_RATES,
  whatsappUrl,
} from '@/data/eliteData';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const ROLE_ICONS = [Code2, Compass, PenTool];

const BENCHMARK_OPTIONS = [
  { rate: 150, label: 'US Agency ($150/hr)', shortLabel: 'US Agency' },
  { rate: 185, label: 'US In-House ($185/hr)', shortLabel: 'US In-House' },
] as const;

export default function PricingCalculatorSection() {
  const [selectedTier, setSelectedTier] = useState<number>(2);
  const [devs, setDevs] = useState<number>(3);
  const [rate, setRate] = useState<number>(18);
  const [benchmarkRate, setBenchmarkRate] = useState<number>(150);

  const activeRole = ROLE_RATES.find((r) => r.rate === rate) || ROLE_RATES[0];
  const activeTier = ENGAGEMENT_TIERS.find((t) => t.id === selectedTier) || ENGAGEMENT_TIERS[1];
  const activeBenchmark =
    BENCHMARK_OPTIONS.find((b) => b.rate === benchmarkRate) || BENCHMARK_OPTIONS[0];

  const monthlyHours = devs * 160;
  const eliteMonthly = monthlyHours * rate;
  const usMonthly = monthlyHours * benchmarkRate;
  const savings = usMonthly - eliteMonthly;
  const annualSavings = savings * 12;
  const pct = Math.round((savings / usMonthly) * 100);
  const costRatio = 100 - pct;

  const waEstimateMsg = `Hi EliteInfotec, I estimated a ${devs}-engineer ${activeRole.title} pod (${activeTier.shortLabel}) at $${eliteMonthly.toLocaleString('en-US')}/mo ($${rate}/hr) and want to get started.`;

  function handleTierSelect(tierId: number, recommendedDevs: number) {
    setSelectedTier(tierId);
    setDevs(recommendedDevs);
  }

  return (
    <section
      id="calculator"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
        {/* Section Header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          <div className="lg:col-span-7 flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface text-balance">
              Software Development Pricing &amp; Savings Calculator
            </h2>
          </div>
          <p className="lg:col-span-5 font-body text-sm leading-[22px] text-light-on-surface-variant">
            Zero hidden management fees. Click any role below to preview its monthly squad savings
            in the interactive estimator.
          </p>
        </Reveal>

        {/* Main 12-Col Equal-Height Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Role Rate Selector + Included Guarantees */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-5 sm:p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3.5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant/70">
                  <div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.4px] text-light-secondary uppercase block">
                      STEP 01 · ROLE MIX
                    </span>
                    <h3 className="font-headline text-base sm:text-lg font-semibold text-light-on-surface mt-0.5">
                      Select Seniority Benchmark
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-light-primary tabular-nums whitespace-nowrap shrink-0">
                    ${rate}/hr active
                  </span>
                </div>

                <div
                  className="flex flex-col gap-2.5"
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
                        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start justify-between gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                          active
                            ? 'bg-light-surface-container-low border-light-primary ring-1 ring-light-primary'
                            : 'bg-light-surface border-light-outline-variant/85 hover:border-light-primary/60'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              active
                                ? 'bg-light-primary text-light-on-primary'
                                : 'bg-light-surface-container-lowest border border-light-outline-variant/70 text-light-secondary'
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <p className="font-headline text-sm font-semibold text-light-on-surface">
                                {role.title}
                              </p>
                              {role.popular && (
                                <span className="font-mono text-[10.5px] font-semibold text-light-secondary">
                                  · Most Popular
                                </span>
                              )}
                            </div>
                            <p className="font-body text-[11.5px] text-light-on-surface-variant mt-0.5 leading-snug">
                              {role.skills}
                            </p>
                            <p className="font-mono text-[11px] text-light-primary/85 mt-1 tabular-nums">
                              {role.monthly} · full-time (160h)
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-headline text-base font-bold text-light-primary tabular-nums block whitespace-nowrap">
                            ${role.rate}/hr
                          </span>
                          <span className="font-mono text-[10.5px] text-light-on-surface-variant tabular-nums whitespace-nowrap">
                            {role.hourly}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hairline-Separated Contract Guarantees */}
              <div className="pt-4 border-t border-light-outline-variant/70 flex flex-col gap-2.5">
                <span className="font-mono text-[11px] font-medium tracking-[0.4px] text-light-on-surface-variant uppercase">
                  INCLUDED IN EVERY ENGAGEMENT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2">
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
                      <div className="flex items-center justify-between gap-1.5 w-full py-1 px-1.5 rounded-md hover:bg-light-surface-container-low transition-colors font-body text-[11.5px] text-light-on-surface">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-light-secondary shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate border-b border-dotted border-light-outline/75 group-hover:text-light-primary transition-colors">
                            {item.label}
                          </span>
                        </div>
                        <Info
                          className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </TrustTooltip>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Precision Cost & Capital Savings Ledger */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xs overflow-hidden flex flex-col justify-between">
              {/* Top Configuration Surface */}
              <div className="p-5 sm:p-6 flex flex-col gap-5">
                {/* Estimator Title & US Benchmark Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-light-outline-variant/70">
                  <div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.4px] text-light-secondary uppercase block">
                      STEP 02 · SQUAD CONFIGURATOR
                    </span>
                    <h3 className="font-headline text-lg sm:text-xl font-semibold text-light-on-surface mt-0.5">
                      Configure Scope &amp; Team Size
                    </h3>
                  </div>

                  <div
                    className="inline-flex items-center p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant/80 self-start sm:self-auto shrink-0"
                    role="tablist"
                    aria-label="Comparison US Benchmark"
                  >
                    {BENCHMARK_OPTIONS.map((opt) => {
                      const active = benchmarkRate === opt.rate;
                      return (
                        <button
                          key={opt.rate}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setBenchmarkRate(opt.rate)}
                          className={`relative min-h-[36px] px-3 py-1.5 rounded-md font-mono text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'text-light-on-primary'
                              : 'text-light-on-surface-variant hover:text-light-on-surface'
                          }`}
                        >
                          {active && (
                            <TabHighlight
                              layoutId="calc-benchmark-tab"
                              className="absolute inset-0 rounded-md bg-light-primary"
                            />
                          )}
                          <span className="relative z-10 tabular-nums">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Engagement Scope Tabs */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-body text-xs font-semibold text-light-on-surface">
                      Engagement Scope Preset
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {activeTier.timeline}
                    </span>
                  </div>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    role="radiogroup"
                    aria-label="Engagement Scope"
                  >
                    {ENGAGEMENT_TIERS.map((tier) => {
                      const active = selectedTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => handleTierSelect(tier.id, tier.recommendedDevs)}
                          className={`relative text-left px-3 py-2.5 rounded-lg border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'border-light-primary text-light-on-surface'
                              : 'border-light-outline-variant/85 bg-light-surface text-light-on-surface-variant hover:border-light-primary/60 hover:text-light-on-surface'
                          }`}
                        >
                          {active && (
                            <TabHighlight
                              layoutId="calc-tier-active"
                              className="absolute inset-0 rounded-lg bg-light-surface-container-low border border-light-primary"
                            />
                          )}
                          <span className="relative z-10 font-body text-xs font-semibold text-light-on-surface block truncate">
                            {tier.shortLabel}
                          </span>
                          <span className="relative z-10 font-mono text-[10.5px] text-light-secondary block tabular-nums mt-0.5 whitespace-nowrap">
                            {tier.recommendedDevs} Devs rec.
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Squad Headcount Stepper + Slider */}
                <div className="pt-4 border-t border-light-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <div>
                      <label
                        htmlFor="calc-devs"
                        className="font-body text-xs font-semibold text-light-on-surface block"
                      >
                        Engineers in Pod
                      </label>
                      <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                        {monthlyHours.toLocaleString('en-US')} hrs/mo
                      </span>
                    </div>

                    <div className="inline-flex items-center rounded-lg border border-light-outline-variant bg-light-surface p-0.5 shrink-0">
                      <button
                        type="button"
                        aria-label="Decrease engineer count"
                        onClick={() => setDevs((d) => Math.max(1, d - 1))}
                        disabled={devs <= 1}
                        className="w-9 h-9 rounded-md inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-12 text-center font-headline text-sm font-bold text-light-primary tabular-nums">
                        {devs}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase engineer count"
                        onClick={() => setDevs((d) => Math.min(8, d + 1))}
                        disabled={devs >= 8}
                        className="w-9 h-9 rounded-md inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low disabled:opacity-35 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-1.5 sm:max-w-[280px]">
                    <input
                      id="calc-devs"
                      type="range"
                      min={1}
                      max={8}
                      value={devs}
                      onChange={(e) => setDevs(parseInt(e.target.value, 10) || 1)}
                      className="w-full accent-light-primary cursor-pointer"
                    />
                    <div className="flex justify-between font-mono text-[10.5px] text-light-on-surface-variant tabular-nums">
                      <span>1 Dev</span>
                      <span>4 Devs</span>
                      <span>8 Devs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Focal Anchor: Deep Navy Capital Ledger */}
              <div className="bg-light-primary bg-arch-grid-dark text-light-on-primary p-5 sm:p-6 border-t border-light-primary-container flex flex-col gap-5">
                {/* Primary Monthly Cost vs Savings Pair */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/12">
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.4px] text-light-on-primary/75 uppercase block">
                      YOUR ELITEINFOTEC MONTHLY
                    </span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="font-headline text-3xl sm:text-4xl font-bold text-white tabular-nums tracking-tight">
                        ${eliteMonthly.toLocaleString('en-US')}
                      </span>
                      <span className="font-mono text-xs text-light-on-primary/70">/ month</span>
                    </div>
                    <p className="font-mono text-[11px] text-light-on-primary/70 mt-1 tabular-nums">
                      {devs} × {activeRole.title} @ ${rate}/hr · 160 hrs
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <span className="font-mono text-[11px] tracking-[0.4px] text-light-secondary-container uppercase block">
                      NET CAPITAL SAVED ({pct}% LOWER)
                    </span>
                    <div className="flex items-baseline sm:justify-end gap-2 mt-1">
                      <span className="font-headline text-2xl sm:text-3xl font-bold text-light-secondary-container tabular-nums tracking-tight">
                        ${savings.toLocaleString('en-US')}
                      </span>
                      <span className="font-mono text-xs text-light-secondary-container/80">
                        / month
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-light-secondary-container/90 mt-1 tabular-nums">
                      ${annualSavings.toLocaleString('en-US')} projected annual savings
                    </p>
                  </div>
                </div>

                {/* Single Crisp Side-by-Side Comparison Bars */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                      <span className="text-light-on-primary/80">
                        {activeBenchmark.shortLabel} Equivalent (${benchmarkRate}/hr)
                      </span>
                      <span className="text-light-on-primary/80 line-through">
                        ${usMonthly.toLocaleString('en-US')}/mo
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-light-primary-container overflow-hidden">
                      <div className="h-full w-full rounded-full bg-white/30" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                      <span className="text-light-secondary-container font-semibold">
                        EliteInfotec Dedicated Squad (${rate}/hr)
                      </span>
                      <span className="text-light-secondary-container font-semibold">
                        ${eliteMonthly.toLocaleString('en-US')}/mo · {costRatio}% of US cost
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-light-primary-container overflow-hidden">
                      <motion.div
                        className="h-full w-full rounded-full bg-light-secondary-container origin-left"
                        animate={{ scaleX: Math.max(0.06, costRatio / 100) }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                      />
                    </div>
                  </div>
                </div>

                {/* 3-Column Unit Economics Strip */}
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/12">
                  <div>
                    <span className="font-mono text-[10px] text-light-on-primary/65 uppercase block">
                      SELECTED SCOPE
                    </span>
                    <span className="font-body text-xs sm:text-sm font-semibold text-white block truncate mt-0.5">
                      {activeTier.shortLabel}
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-light-on-primary/65 uppercase block">
                      OVERLAP &amp; OUTPUT
                    </span>
                    <span className="font-body text-xs sm:text-sm font-semibold text-white block tabular-nums mt-0.5">
                      4+ hrs · {monthlyHours}h/mo
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-light-on-primary/65 uppercase block">
                      ARCHITECT &amp; QA
                    </span>
                    <span className="font-body text-xs sm:text-sm font-semibold text-light-secondary-container block tabular-nums mt-0.5">
                      $0 Extra Fee
                    </span>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/12">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl(waEstimateMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Lock In This Estimate on WhatsApp</span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-light-secondary-container hover:text-white transition-colors whitespace-nowrap shrink-0 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container rounded"
                    >
                      <span>Book scoping call</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <span className="font-mono text-[11px] text-light-on-primary/70 whitespace-nowrap">
                    14-day risk-free trial
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
