'use client';

import { FormEvent, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Copyright,
  Info,
  Lock,
  MessageCircle,
  Scale,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEGAL_CARDS, whatsappUrl } from '@/data/eliteData';
import { SplitWorkflowSvg } from './ArchitectureSvgs';
import { EASE_OUT_EXPO, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const LEGAL_ICONS = {
  copyright: Copyright,
  gavel: Scale,
  shield: Lock,
  verified: BadgeCheck,
};

export default function TrustAndFormSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [model, setModel] = useState('Dedicated Engineering Squad ($15–$20/hr)');
  const [timezone, setTimezone] = useState('US Eastern (EST) · 4+ hrs daily overlap');
  const [notes, setNotes] = useState('');
  const [attachNda, setAttachNda] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName || !trimmedCompany) {
      setError('Please enter your full name and company name.');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="trust" className="py-14 sm:py-20 bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
        {/* Top Header + 4-Column Legal & Compliance Grid */}
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                SECURITY &amp; LEGAL PROTECTION
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                Enterprise IP Protection, NDA &amp; Data Security
              </h2>
            </div>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
              Your intellectual property, source code, and customer data stay protected from day one.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {LEGAL_CARDS.map((card, idx) => {
              const Icon = LEGAL_ICONS[card.icon];
              const align = idx >= 2 ? 'right' : 'left';
              return (
                <StaggerItem key={card.title} className="h-full">
                  <TrustTooltip
                    fullWidth
                    align={align}
                    placement="top"
                    eyebrow={`${card.tag} · ${card.title}`}
                    content={card.tooltip}
                    className="h-full group cursor-help rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="relative overflow-hidden h-full w-full p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-4 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-light-primary group-hover:shadow-md">
                      <div className="flex flex-col gap-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-11 h-11 rounded-xl bg-light-primary text-light-secondary-container flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-light-secondary group-hover:text-white">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-headline text-sm font-bold text-light-outline/75 tabular-nums group-hover:text-light-secondary transition-colors">
                            0{idx + 1}
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="font-body text-[11px] font-semibold tracking-wider uppercase text-light-secondary">
                            {card.tag}
                          </span>
                          <h3 className="font-headline text-base font-semibold text-light-on-surface">
                            {card.title}
                          </h3>
                        </div>
                        <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                          {card.desc}
                        </p>
                      </div>
                      <div className="border-t border-light-outline-variant/60 pt-3 flex items-center justify-between font-body text-[11px] font-medium text-light-secondary">
                        <span>Contract specifics</span>
                        <Info
                          className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 transition-opacity"
                          aria-hidden="true"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-light-secondary scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </div>
                  </TrustTooltip>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        {/* Unified Conversion Split Card */}
        <Reveal delay={0.05}>
          <div
            id="discovery-form"
            className="rounded-2xl overflow-hidden border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs"
          >
            {/* Left Dark Navy Panel: 48-Hr Onboarding Promise + Direct WhatsApp */}
            <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="font-mono text-xs text-light-secondary-container tracking-[0.5px]">
                  START IN 48 HOURS
                </span>
                <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-primary">
                  Ready to Scale Your Engineering Velocity?
                </h3>
                <p className="font-body text-sm leading-[22px] text-light-on-primary/80">
                  Book a 30-minute technical discovery call with our Principal Architect and receive a
                  signed NDA before we share a single line of code.
                </p>

                <SplitWorkflowSvg variant="security" />

                <div className="flex flex-col gap-2 pt-1">
                  {[
                    [
                      '01',
                      'Mutual US-Standard NDA signed in 2 hrs',
                      'Protects your product roadmap, trade secrets, and specs under US legal jurisdiction before our call.',
                    ],
                    [
                      '02',
                      'Architecture blueprint & vetted senior CVs',
                      'Receive matched Top-3% senior developer profiles with verified system design scores and stack fit.',
                    ],
                    [
                      '03',
                      'Dedicated pod shipping PRs within 48 hrs',
                      'Engineers onboard directly into your Slack, Jira, and GitHub within 48 hours backed by a 14-day trial.',
                    ],
                  ].map(([num, label, tip]) => (
                    <TrustTooltip
                      key={num}
                      fullWidth
                      align="left"
                      placement="top"
                      eyebrow={`ASSURANCE ${num}`}
                      content={tip}
                      className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                    >
                      <div className="w-full p-3 rounded-lg bg-light-primary-container/90 border border-light-on-primary/10 group-hover:border-light-secondary-container/50 flex items-center justify-between gap-2.5 transition-colors">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs text-light-secondary-container shrink-0">
                            {num}
                          </span>
                          <span className="font-body text-sm text-light-on-primary">{label}</span>
                        </div>
                        <Info
                          className="w-3.5 h-3.5 text-light-secondary-container/75 shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                    </TrustTooltip>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-light-on-primary/15 flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-light-on-primary/70">
                    DIRECT WHATSAPP DESK
                  </span>
                  <span className="font-mono text-xs text-light-secondary-container">
                    AVG REPLY &lt; 10 MIN
                  </span>
                </div>
                <a
                  href={whatsappUrl(
                    'Hi EliteInfotec, I would like to schedule a 30-min technical discovery call and NDA.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 text-center whitespace-normal sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp (+91 812 823 4673)</span>
                </a>
                <p className="font-body text-xs text-light-on-primary/70 text-center">
                  Executive accountability by Founder Dhrumil Chauhan &amp; CTO Paras Hirani
                </p>
              </div>
            </div>

            {/* Right White Panel: Fast Discovery & NDA Form */}
            <div className="lg:col-span-7 bg-light-surface-container-lowest p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-light-outline-variant/80">
                <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                  Schedule Discovery &amp; NDA
                </h3>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-light-secondary shrink-0 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                  REPLY &lt; 2 HRS
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="us-name"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Full Name *
                  </label>
                  <input
                    id="us-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="us-email"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Work Email *
                  </label>
                  <input
                    id="us-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@company.com"
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="us-company"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Company Name *
                  </label>
                  <input
                    id="us-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Cloud Inc."
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="us-model"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Engagement Model
                  </label>
                  <select
                    id="us-model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  >
                    <option>Dedicated Engineering Squad ($15–$20/hr)</option>
                    <option>Tier 1: MVP / Portal ($3.5k–$6k)</option>
                    <option>Tier 2: Full-Stack SaaS ($8k–$15k)</option>
                    <option>Tier 3: Enterprise Platform ($15k–$30k+)</option>
                  </select>
                </div>

                <div className="md:col-span-2 flex flex-col gap-1">
                  <label
                    htmlFor="us-timezone"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Preferred Overlap Timezone
                  </label>
                  <select
                    id="us-timezone"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="min-h-[44px] rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  >
                    <option>US Eastern (EST) · 4+ hrs daily overlap</option>
                    <option>US Central (CST) · 4+ hrs daily overlap</option>
                    <option>US Mountain (MST) · 3+ hrs daily overlap</option>
                    <option>US Pacific (PST) · 3+ hrs daily overlap</option>
                  </select>
                </div>

                <div className="md:col-span-2 flex flex-col gap-1">
                  <label
                    htmlFor="us-notes"
                    className="font-body text-sm font-semibold text-light-on-surface"
                  >
                    Technical Roadmap &amp; Stack
                  </label>
                  <textarea
                    id="us-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your stack (React, Node, Python, Flutter), timeline, and key milestones..."
                    className="rounded-md border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  />
                </div>

                <div className="md:col-span-2 flex items-start sm:items-center gap-2.5 min-h-[44px]">
                  <input
                    id="us-nda-check"
                    type="checkbox"
                    checked={attachNda}
                    onChange={(e) => setAttachNda(e.target.checked)}
                    className="w-4 h-4 mt-1 sm:mt-0 rounded border-light-outline-variant text-light-secondary focus:ring-light-secondary shrink-0"
                  />
                  <label
                    htmlFor="us-nda-check"
                    className="font-body text-sm text-light-on-surface-variant cursor-pointer"
                  >
                    Pre-attach a Mutual US-Standard NDA before our 30-min call
                  </label>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="md:col-span-2 p-3 rounded-md bg-light-error-container text-light-on-error-container font-body text-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="md:col-span-2 pt-1">
                  <button
                    type="submit"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 text-center"
                  >
                    <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Schedule 30-Min Discovery &amp; Send NDA</span>
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="p-4 rounded-xl bg-light-secondary-container text-light-on-secondary-container font-body text-sm flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">
                        Confirmed for {name.trim()} ({company.trim()}).
                      </p>
                      <p className="mt-0.5">
                        Our Principal Architect will send your {attachNda ? 'mutual NDA and ' : ''}
                        calendar link to <strong>{email.trim()}</strong> within 2 business hours.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
