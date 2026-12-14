'use client';

import { FormEvent, useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Copyright,
  Lock,
  MessageCircle,
  Scale,
  Zap,
} from 'lucide-react';
import { LEGAL_CARDS, whatsappUrl } from '@/data/eliteData';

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
    <section id="trust" className="py-12 sm:py-16 bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        {/* Top Header + 4-Column Legal & Compliance Grid */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                SECURITY &amp; LEGAL PROTECTION
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                Enterprise IP Protection, NDA &amp; Data Security
              </h2>
            </div>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
              Built for United States legal and security standards—your intellectual property,
              source code, and customer data stay protected from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {LEGAL_CARDS.map((card) => {
              const Icon = LEGAL_ICONS[card.icon];
              return (
                <div
                  key={card.title}
                  className="h-full p-6 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded bg-light-surface-container-low text-light-secondary flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded font-mono text-xs ${
                          card.highlight
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-surface-container-low text-light-secondary'
                        }`}
                      >
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="font-headline text-base font-semibold text-light-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unified Conversion Split Card */}
        <div
          id="discovery-form"
          className="rounded-2xl overflow-hidden border border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left Dark Navy Panel: 48-Hr Onboarding Promise + Direct WhatsApp */}
          <div className="lg:col-span-5 bg-light-primary text-light-on-primary p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs text-light-secondary-container">
                START IN 48 HOURS
              </span>
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-primary">
                Ready to Scale Your Engineering Velocity?
              </h3>
              <p className="font-body text-sm leading-[22px] text-light-on-primary/80">
                Book a 30-minute technical discovery call with our Principal Architect and receive a
                signed NDA before we share a single line of code.
              </p>

              <div className="flex flex-col gap-2 pt-1">
                {[
                  ['01', 'Mutual US-Standard NDA signed in 2 hrs'],
                  ['02', 'Architecture blueprint & vetted senior CVs'],
                  ['03', 'Dedicated pod shipping PRs within 48 hrs'],
                ].map(([num, label]) => (
                  <div
                    key={num}
                    className="p-3 rounded bg-light-primary-container flex items-center gap-2.5"
                  >
                    <span className="font-mono text-xs text-light-secondary-container shrink-0">
                      {num}
                    </span>
                    <span className="font-body text-sm text-light-on-primary">{label}</span>
                  </div>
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
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity text-center whitespace-normal sm:whitespace-nowrap"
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
          <div className="lg:col-span-7 bg-light-surface-container-lowest p-5 sm:p-8 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface">
                Schedule Discovery &amp; NDA
              </h3>
              <span className="px-3 py-1 rounded bg-light-secondary-container text-light-on-secondary-container font-mono text-xs font-medium shrink-0 whitespace-nowrap">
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
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="min-h-[44px] rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="rounded border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
                  className="md:col-span-2 p-3 rounded bg-light-error-container text-light-on-error-container font-body text-sm"
                >
                  {error}
                </div>
              )}

              <div className="md:col-span-2 pt-1">
                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 text-center"
                >
                  <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Schedule 30-Min Discovery &amp; Send NDA</span>
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="p-4 rounded bg-light-secondary-container text-light-on-secondary-container font-body text-sm flex items-start gap-2.5"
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
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
