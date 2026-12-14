'use client';

import { useState } from 'react';
import { CheckCircle2, Code2, Compass, MessageCircle, PenTool } from 'lucide-react';
import { ENGAGEMENT_TIERS, ROLE_RATES, whatsappUrl } from '@/data/eliteData';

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
      className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Role Rate Cards & Included Guarantees */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Software Development Pricing &amp; Savings Calculator
            </h2>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
              Zero hidden management fees. Click any role below to preview its monthly squad
              savings in the estimator.
            </p>
          </div>

          <div
            className="flex flex-col gap-2 pt-1"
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
                  className={`text-left p-4 rounded-xl bg-light-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    active
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${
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
                          <span className="px-2 py-0.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] font-semibold">
                            POPULAR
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
                  <span className="self-start sm:self-center px-2.5 py-1 rounded bg-light-surface-container-low font-label text-sm font-semibold text-light-secondary tabular-nums shrink-0 whitespace-nowrap">
                    {role.hourly}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Zero-Overhead Guarantee Strip */}
          <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'Zero HR or hiring fees',
              '14-day risk-free trial',
              '100% IP & code ownership',
              'Scale up or pause anytime',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 font-body text-xs text-light-on-surface"
              >
                <CheckCircle2
                  className="w-4 h-4 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Cost & Savings Calculator */}
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-secondary">
                INTERACTIVE COST ESTIMATOR
              </span>
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                Calculate Project Cost &amp; Capital Savings
              </h3>
            </div>
            <span className="px-3 py-1.5 rounded bg-light-secondary-container text-light-on-secondary-container font-mono text-xs font-semibold tabular-nums whitespace-nowrap">
              ${annualSavings.toLocaleString('en-US')} / YR SAVED
            </span>
          </div>

          {/* Project Tier Selector */}
          <div className="flex flex-col gap-2">
            <span className="font-body text-sm font-semibold text-light-on-surface">
              1. Select Engagement Scope
            </span>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2"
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
                    className={`text-left p-4 rounded border transition-colors ${
                      active
                        ? 'border-light-primary bg-light-surface-container-low text-light-on-surface'
                        : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    <span className="font-label text-xs font-medium text-light-primary block">
                      {tier.eyebrow}
                    </span>
                    <span className="font-body text-base font-semibold block tabular-nums">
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
                className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                {ROLE_RATES.map((r) => (
                  <option key={r.rate} value={r.rate}>
                    {r.optionLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live Output Card */}
          <div className="p-4 sm:p-6 rounded-xl bg-light-primary text-light-on-primary flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs opacity-80">ELITEINFOTEC MONTHLY</span>
                <span className="font-headline text-2xl font-semibold tabular-nums">
                  ${eliteMonthly.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs opacity-80">US EQUIVALENT ($150/HR)</span>
                <span className="font-headline text-2xl font-semibold tabular-nums opacity-80 line-through">
                  ${usMonthly.toLocaleString('en-US')}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-xs text-light-secondary-container">
                  MONTHLY CAPITAL SAVED
                </span>
                <span className="font-headline text-2xl font-semibold text-light-secondary-container tabular-nums">
                  ${savings.toLocaleString('en-US')} ({pct}%)
                </span>
              </div>
            </div>

            {/* Visual Spend Bar */}
            <div className="flex flex-col gap-1.5 pt-2 border-t border-light-on-primary/15">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-light-on-primary/80">Your Cost vs. US Agency</span>
                <span className="text-light-secondary-container tabular-nums">
                  {costRatio}% of US Cost
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-primary-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-secondary-container transition-all duration-300"
                  style={{ width: `${costRatio}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-3 pt-1">
              <a
                href={whatsappUrl(waEstimateMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Lock In This Estimate on WhatsApp</span>
              </a>
              <span className="font-mono text-xs text-light-on-primary/70">
                Includes Architect Oversight &amp; QA
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
