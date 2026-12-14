'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ENGAGEMENT_STEPS, IDENTITY_TABS, IdentityTab, whatsappUrl } from '@/data/eliteData';
import SafeImage from './SafeImage';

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
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 flex flex-col gap-1">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                WHO WE ARE · 50+ GLOBAL BRANDS
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                Custom Software Development &amp; Dedicated Engineering Teams
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-sm leading-[22px] text-light-on-surface-variant">
              Led by Founder &amp; CEO Dhrumil Chauhan and CTO Paras Hirani, EliteInfotec is a
              dedicated software product engineering firm—not a low-cost outsourcing broker.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Vertical Tab Rail (2x2 on tablet/large phone, vertical rail on desktop) */}
            <div
              className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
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
                    className={`min-h-[44px] text-left px-4 py-3 sm:py-3.5 rounded-xl border flex flex-col gap-0.5 transition-colors ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'opacity-80' : 'text-light-secondary'
                      }`}
                    >
                      {tab.code}
                    </span>
                    <span className="font-headline text-base font-semibold">{tab.tabTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* Vertical Tab Content Panel */}
            <div className="lg:col-span-9 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-6 flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTab.key}
                  id={`id-panel-${currentTab.key}`}
                  role="tabpanel"
                  aria-labelledby={`id-tab-${currentTab.key}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full"
                >
                  <div className="md:col-span-6">
                    <div className="relative w-full aspect-[4/3] rounded overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                      <SafeImage
                        src={currentTab.image}
                        alt={currentTab.imageAlt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-6 flex flex-col items-start gap-3">
                    <span className="font-label text-xs font-medium tracking-[0.4px] text-light-secondary">
                      {currentTab.stack}
                    </span>
                    <h3 className="font-headline text-2xl leading-[32px] font-semibold text-light-on-surface">
                      {currentTab.title}
                    </h3>
                    <p className="font-headline text-base font-semibold text-light-primary">
                      {currentTab.subtitle}
                    </p>
                    <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                      {currentTab.description}
                    </p>
                    <div className="pt-1 w-full flex flex-wrap items-center gap-2">
                      <a
                        href={whatsappUrl(currentTab.waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                      >
                        <span>{currentTab.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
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
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                FRICTIONLESS ENGAGEMENT MODEL
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                How We Partner: From First Contact to Sprint 1 in 48 Hours
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepEngagement(-1)}
                aria-label="Previous step"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-xs text-light-on-surface tabular-nums">
                STEP {activeStep} / 4
              </span>
              <button
                type="button"
                onClick={() => stepEngagement(1)}
                aria-label="Next step"
                className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive Stepper Progress Bar + 4 Clickable Step Buttons */}
          <div className="flex flex-col gap-3">
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden">
              <div
                className="h-full bg-light-secondary transition-all duration-300"
                style={{ width: `${activeStep * 25}%` }}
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
                    className={`text-left p-4 rounded-xl border flex flex-col gap-1 transition-colors ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? 'opacity-80' : 'text-light-secondary'
                      }`}
                    >
                      {item.tabLabel}
                    </span>
                    <span className="font-headline text-base font-semibold">{item.tabTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Interactive Stage */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <span className="px-3 py-1 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-medium tracking-[0.4px]">
                {currentStepData.badge}
              </span>
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                {currentStepData.title}
              </h3>
              <p className="font-body text-sm sm:text-base leading-[22px] sm:leading-[26px] text-light-on-surface-variant">
                {currentStepData.desc}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full pt-1">
                {currentStepData.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-center gap-2 font-body text-sm text-light-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-light-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1 w-full">
                <a
                  href={whatsappUrl(currentStepData.waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span>Start Step {currentStepData.step} on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => stepEngagement(1)}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-body text-sm font-semibold hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Preview Next Step →</span>
                </button>
              </div>
            </div>

            {/* Right: Live Deliverable Artifact Preview */}
            <div className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-4 sm:p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-2 border-b border-light-primary-container">
                <span className="font-mono text-xs text-light-secondary-container">
                  {currentStepData.cardEyebrow}
                </span>
                <span className="px-2 py-0.5 rounded bg-light-secondary text-light-on-secondary font-label text-xs font-medium">
                  INCLUDED
                </span>
              </div>
              <div className="font-headline text-xl font-semibold text-light-on-primary">
                {currentStepData.cardTitle}
              </div>
              <div className="flex flex-col gap-1.5 font-mono text-xs text-light-surface-container-low">
                {currentStepData.cardItems.map(([label, status]) => (
                  <div
                    key={label}
                    className="p-2.5 rounded bg-light-primary-container flex items-center justify-between gap-2"
                  >
                    <span>{label}</span>
                    <span className="text-light-secondary-container shrink-0">{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
