'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ENGAGEMENT_STEPS, IDENTITY_TABS, IdentityTab, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { CapabilitySvgIllustration, SplitWorkflowSvg } from './ArchitectureSvgs';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

export default function CapabilitiesSection() {
  const [activeIdentity, setActiveIdentity] = useState<IdentityTab['key']>('saas');
  const [activeStep, setActiveStep] = useState<number>(1);

  const currentTab = IDENTITY_TABS.find((t) => t.key === activeIdentity) || IDENTITY_TABS[0];
  const currentStepData =
    ENGAGEMENT_STEPS.find((s) => s.step === activeStep) || ENGAGEMENT_STEPS[0];

  const stepEngagement = (delta: number) => {
    setActiveStep((prev) => {
      const next = prev + delta;
      if (next > 4) return 1;
      if (next < 1) return 4;
      return next;
    });
  };

  return (
    <>
      {/* 3. Business Identity: Engineering Rigor (Vertical Tab Structure) */}
      <section
        id="identity"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                WHO WE ARE · 50+ GLOBAL BRANDS
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                Custom Software Development &amp; Dedicated Engineering Teams
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-sm leading-[22px] text-light-on-surface-variant">
              EliteInfotec delivers senior engineering squads for US tech leaders with 100% IP ownership and direct time zone overlap.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Vertical Tab Rail with Shared-Layout Highlight */}
            <div
              className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2.5 h-full"
              role="tablist"
              aria-label="Engineering capabilities"
            >
              {IDENTITY_TABS.map((tab) => {
                const isSelected = tab.key === activeIdentity;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`id-tab-${tab.key}`}
                    aria-selected={isSelected}
                    aria-controls={`id-panel-${tab.key}`}
                    onClick={() => setActiveIdentity(tab.key)}
                    className={`relative min-h-[44px] lg:flex-1 justify-center text-left px-4 py-3.5 rounded-xl border flex flex-col gap-0.5 transition-colors ${
                      isSelected
                        ? 'text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {isSelected && (
                      <TabHighlight
                        layoutId="capabilities-tab-bg"
                        className="absolute inset-0 rounded-xl bg-light-primary"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-xs ${
                        isSelected ? 'text-light-secondary-container' : 'text-light-secondary'
                      }`}
                    >
                      {tab.code}
                    </span>
                    <span className="relative z-10 font-headline text-base font-semibold">
                      {tab.tabTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Tab Content Panel */}
            <div className="lg:col-span-9 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-7 flex items-stretch">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTab.key}
                  id={`id-panel-${currentTab.key}`}
                  role="tabpanel"
                  aria-labelledby={`id-tab-${currentTab.key}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full"
                >
                  <div className="md:col-span-6 flex flex-col justify-center">
                    <div className="relative w-full aspect-[480/340] rounded-xl overflow-hidden border border-light-outline-variant bg-light-primary">
                      <CapabilitySvgIllustration tabKey={currentTab.key} />
                    </div>
                  </div>

                  <div className="md:col-span-6 flex flex-col justify-between items-start gap-4 py-1">
                    <div className="flex flex-col items-start gap-3">
                      <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-secondary">
                        {currentTab.stack}
                      </span>
                      <h3 className="font-headline text-2xl leading-[32px] font-semibold text-light-on-surface">
                        {currentTab.title}
                      </h3>
                      <p className="font-headline text-base font-semibold text-light-primary">
                        {currentTab.subtitle}
                      </p>
                      <p className="font-body text-sm leading-[23px] text-light-on-surface-variant">
                        {currentTab.description}
                      </p>
                    </div>
                    <div className="pt-1 w-full flex flex-wrap items-center gap-2">
                      <a
                        href={whatsappUrl(currentTab.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
                      >
                        <span>{currentTab.ctaLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive 4-Step Frictionless Client Engagement Model */}
      <section
        id="engagement"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                FRICTIONLESS ENGAGEMENT MODEL
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                How We Partner: From First Contact to Sprint 1 in 48 Hours
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepEngagement(-1)}
                aria-label="Previous step"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="px-2.5 font-mono text-xs text-light-on-surface tabular-nums">
                STEP {activeStep} / 4
              </span>
              <button
                type="button"
                onClick={() => stepEngagement(1)}
                aria-label="Next step"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Interactive Stepper Progress Bar + 4 Clickable Step Buttons */}
          <div className="flex flex-col gap-3.5">
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
              <motion.div
                className="h-full w-full bg-light-secondary origin-left"
                animate={{ scaleX: activeStep / 4 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              />
            </div>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              role="tablist"
              aria-label="Engagement steps"
            >
              {ENGAGEMENT_STEPS.map((item) => {
                const isSelected = item.step === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStep(item.step)}
                    className={`relative text-left p-4 rounded-xl border flex flex-col gap-1 transition-colors ${
                      isSelected
                        ? 'text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    {isSelected && (
                      <TabHighlight
                        layoutId="engagement-step-card"
                        className="absolute inset-0 rounded-xl bg-light-primary"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-xs ${
                        isSelected ? 'text-light-secondary-container' : 'text-light-secondary'
                      }`}
                    >
                      {item.tabLabel}
                    </span>
                    <span className="relative z-10 font-headline text-base font-semibold">
                      {item.tabTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Interactive Stage */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-7 lg:p-8 overflow-visible">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentStepData.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
              >
                <div className="lg:col-span-7 flex flex-col justify-between items-start gap-5 py-1">
                  <div className="flex flex-col items-start gap-4 w-full">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-secondary uppercase">
                        {currentStepData.badge}
                      </span>
                    </div>
                    <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                      {currentStepData.title}
                    </h3>
                    <p className="font-body text-sm sm:text-base leading-[23px] sm:leading-[26px] text-light-on-surface-variant">
                      {currentStepData.desc}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pt-1">
                      {currentStepData.bullets.map((bullet, bIdx) => (
                        <li key={bullet}>
                          <TrustTooltip
                            fullWidth
                            align={bIdx % 2 === 0 ? 'left' : 'right'}
                            eyebrow={currentStepData.tabLabel}
                            content={getVerbalization(bullet)}
                            className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                          >
                            <div className="flex items-center justify-between gap-2 w-full py-1 px-1.5 rounded-lg hover:bg-light-surface-container-low/70 transition-colors">
                              <div className="flex items-center gap-2 font-body text-sm text-light-on-surface">
                                <CheckCircle2
                                  className="w-4 h-4 text-light-secondary shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                  {bullet}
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

                  <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1 w-full">
                    <a
                      href={whatsappUrl(currentStepData.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>Start Step {currentStepData.step} on WhatsApp</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => stepEngagement(1)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-body text-sm font-semibold hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Preview Next Step →</span>
                    </button>
                  </div>
                </div>

                {/* Right: Live Deliverable Artifact Preview */}
                <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-light-primary-container h-full">
                  <div className="flex items-center justify-between pb-2.5 border-b border-light-primary-container">
                    <span className="font-mono text-xs text-light-secondary-container">
                      {currentStepData.cardEyebrow}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-light-secondary-container">
                      <span className="w-1.5 h-1.5 rounded-full bg-light-secondary-container" aria-hidden="true" />
                      INCLUDED
                    </span>
                  </div>
                  <div className="font-headline text-xl font-semibold text-light-on-primary">
                    {currentStepData.cardTitle}
                  </div>
                  <SplitWorkflowSvg variant="engagement" step={currentStepData.step} />
                  <div className="flex flex-col gap-2 font-mono text-xs text-light-surface-container-low">
                    {currentStepData.cardItems.map(([label, status]) => (
                      <TrustTooltip
                        key={label}
                        fullWidth
                        align="right"
                        eyebrow={`${currentStepData.cardEyebrow} · ${status}`}
                        content={getVerbalization(label)}
                        className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                      >
                        <div className="w-full p-3 rounded-lg bg-light-primary-container/90 flex items-center justify-between gap-2 border border-light-on-primary/10 group-hover:border-light-secondary-container/60 transition-colors">
                          <span className="border-b border-dotted border-light-on-primary/35">
                            {label}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-light-secondary-container shrink-0">
                            <span>{status}</span>
                            <Info className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                          </span>
                        </div>
                      </TrustTooltip>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
