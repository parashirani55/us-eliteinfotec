'use client';

import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Copy,
  Copyright,
  Info,
  Lock,
  Mail,
  MessageCircle,
  RotateCcw,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LEGAL_CARDS, whatsappUrl } from '@/data/eliteData';
import { EASE_OUT_EXPO, Reveal, StaggerGrid, StaggerItem } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const LEGAL_ICONS = {
  copyright: Copyright,
  gavel: Scale,
  shield: Lock,
  verified: BadgeCheck,
};

const ENGAGEMENT_OPTIONS = [
  {
    id: 'squad',
    label: 'Dedicated Squad ($15–$20/hr)',
    short: 'Dedicated Pod',
    rate: '$15–$20/hr',
    meta: '48-hr onboarding',
  },
  {
    id: 'mvp',
    label: 'MVP / Portal ($3.5k–$6k)',
    short: 'MVP / Portal',
    rate: '$3.5k–$6k',
    meta: '3–4 wks delivery',
  },
  {
    id: 'saas',
    label: 'Full-Stack SaaS ($8k–$15k)',
    short: 'Full-Stack SaaS',
    rate: '$8k–$15k',
    meta: '6–8 wks delivery',
  },
  {
    id: 'enterprise',
    label: 'Enterprise Platform ($15k+)',
    short: 'Enterprise Pod',
    rate: '$15k+',
    meta: 'Multi-squad scale',
  },
] as const;

const OVERLAP_OPTIONS = [
  { id: 'est', label: 'EST (New York)', full: 'US Eastern (EST) · 4+ hrs daily overlap' },
  { id: 'cst', label: 'CST (Chicago)', full: 'US Central (CST) · 4+ hrs daily overlap' },
  { id: 'mst', label: 'MST (Denver)', full: 'US Mountain (MST) · 3+ hrs daily overlap' },
  { id: 'pst', label: 'PST (San Francisco)', full: 'US Pacific (PST) · 3+ hrs daily overlap' },
] as const;

const TIMING_OPTIONS = [
  'Today / ASAP',
  'Tomorrow',
  'This Week',
  'Async Specs First',
] as const;

const STACK_TAGS = [
  'Next.js / React',
  'Node.js / APIs',
  'Python / AI',
  'Flutter Mobile',
  'AWS / DevOps',
  'QA Automation',
] as const;

const ONBOARDING_ASSURANCES = [
  {
    num: '01',
    timing: 'Within 2 hrs',
    label: 'Counter-signed Mutual US NDA sent',
    tip: 'Protects your product roadmap, trade secrets, and specs under US legal jurisdiction before our discovery call.',
  },
  {
    num: '02',
    timing: 'Within 24 hrs',
    label: '30-min Architect discovery & vetted CVs',
    tip: 'Receive matched Top-3% senior developer profiles with verified system design scores and stack fit.',
  },
  {
    num: '03',
    timing: 'Within 48 hrs',
    label: 'Engineers live in Slack, Jira & GitHub',
    tip: 'Engineers onboard directly into your workflow within 48 hours backed by a 14-day risk-free trial.',
  },
] as const;

export default function TrustAndFormSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [modelId, setModelId] = useState<(typeof ENGAGEMENT_OPTIONS)[number]['id']>('squad');
  const [overlapId, setOverlapId] = useState<(typeof OVERLAP_OPTIONS)[number]['id']>('est');
  const [preferredTiming, setPreferredTiming] =
    useState<(typeof TIMING_OPTIONS)[number]>('Today / ASAP');
  const [selectedStacks, setSelectedStacks] = useState<string[]>(['Next.js / React', 'Node.js / APIs']);
  const [notes, setNotes] = useState('');
  const [attachNda, setAttachNda] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const waDispatchRef = useRef<HTMLAnchorElement>(null);

  const activeModel =
    ENGAGEMENT_OPTIONS.find((item) => item.id === modelId) || ENGAGEMENT_OPTIONS[0];
  const activeOverlap =
    OVERLAP_OPTIONS.find((item) => item.id === overlapId) || OVERLAP_OPTIONS[0];

  const whatsappBrief = useMemo(() => {
    const cleanName = name.trim() || '[Your Name]';
    const cleanCompany = company.trim() || '[Company]';
    const cleanEmail = email.trim() || '[Work Email]';
    const cleanNotes = notes.trim();
    const stackLine = selectedStacks.length > 0 ? selectedStacks.join(', ') : 'To be scoped on call';

    const lines = [
      'Hi EliteInfotec, I would like to schedule a 30-min Discovery Call & NDA.',
      '',
      `Name: ${cleanName}`,
      `Company: ${cleanCompany}`,
      `Work Email: ${cleanEmail}`,
      `Engagement Model: ${activeModel.label}`,
      `US Overlap: ${activeOverlap.full}`,
      `Preferred Timing: ${preferredTiming}`,
      `Tech Stack: ${stackLine}`,
      `Mutual US NDA: ${attachNda ? 'Yes — please send Mutual US NDA' : 'Not required yet'}`,
    ];

    if (cleanNotes) {
      lines.push(`Project Scope: ${cleanNotes}`);
    }

    return lines.join('\n');
  }, [
    name,
    company,
    email,
    activeModel.label,
    activeOverlap.full,
    preferredTiming,
    selectedStacks,
    attachNda,
    notes,
  ]);

  const waHref = useMemo(() => whatsappUrl(whatsappBrief), [whatsappBrief]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Discovery & NDA Request — ${company.trim() || 'US Engineering Team'}`
    );
    const body = encodeURIComponent(whatsappBrief);
    return `mailto:info@eliteinfotec.in?subject=${subject}&body=${body}`;
  }, [company, whatsappBrief]);

  const toggleStack = (tag: string) => {
    setSelectedStacks((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(whatsappBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedCompany = company.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedName) {
      setError('Please enter your full name so we can personalize your WhatsApp brief.');
      return;
    }
    if (!trimmedCompany) {
      setError('Please enter your company or startup name.');
      return;
    }
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work email address for your Mutual US NDA.');
      return;
    }

    setError(null);
    setSubmitted(true);
    waDispatchRef.current?.click();
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
  };

  return (
    <section id="trust" className="py-14 sm:py-20 bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        {/* Top Header + 4-Column Legal & Compliance Grid */}
        <div className="flex flex-col gap-7">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                SECURITY &amp; LEGAL PROTECTION
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface text-balance">
                Enterprise IP Protection, NDA &amp; Data Security
              </h2>
            </div>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
              Your intellectual property, source code, and customer data stay protected from day one.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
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
                    className="h-full group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="relative overflow-hidden h-full w-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-2.5 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-light-primary group-hover:shadow-md">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-9 h-9 rounded-lg bg-light-primary text-light-secondary-container flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-light-secondary group-hover:text-white">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className="font-headline text-xs font-bold text-light-outline/75 tabular-nums group-hover:text-light-secondary transition-colors">
                            0{idx + 1}
                          </span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                          <span className="font-body text-[10px] font-semibold tracking-wider uppercase text-light-secondary">
                            {card.tag}
                          </span>
                          <h3 className="font-headline text-sm sm:text-[15px] font-semibold text-light-on-surface">
                            {card.title}
                          </h3>
                        </div>
                        <p className="font-body text-xs leading-[19px] text-light-on-surface-variant">
                          {card.desc}
                        </p>
                      </div>
                      <div className="border-t border-light-outline-variant/60 pt-2 flex items-center justify-between font-body text-[10.5px] font-medium text-light-secondary">
                        <span>Contract specifics</span>
                        <Info
                          className="w-3 h-3 opacity-75 group-hover:opacity-100 transition-opacity"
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

        {/* Redesigned Discovery & NDA WhatsApp Dispatch Console */}
        <Reveal delay={0.05}>
          <div
            id="discovery-form"
            className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs"
          >
            {/* Left Navy Executive Desk + Live WhatsApp Brief Preview */}
            <div className="lg:col-span-5 bg-light-primary bg-arch-grid-dark text-light-on-primary p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-light-secondary-container">
                    <span>DIRECT WHATSAPP DISCOVERY DESK</span>
                    <span className="tabular-nums text-light-on-primary/70">&lt; 10 min reply</span>
                  </div>
                  <h3 className="font-headline text-2xl sm:text-[28px] leading-[32px] sm:leading-[34px] font-semibold text-light-on-primary text-balance">
                    Ready to Launch in 48 Hours Under Mutual NDA?
                  </h3>
                  <p className="font-body text-sm leading-[22px] text-light-on-primary/80">
                    Complete your brief on the right to send an organized technical inquiry
                    straight to our WhatsApp leadership desk—with a signed NDA queued before our
                    30-minute call.
                  </p>
                </div>

                {/* Hairline-Divided 48-Hour SLA Rail */}
                <div className="border-y border-light-on-primary/15 divide-y divide-light-on-primary/12">
                  {ONBOARDING_ASSURANCES.map((item) => (
                    <TrustTooltip
                      key={item.num}
                      fullWidth
                      align="left"
                      placement="top"
                      eyebrow={`STEP ${item.num} · ${item.timing.toUpperCase()}`}
                      content={item.tip}
                      className="group cursor-help focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                    >
                      <div className="w-full py-3 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-mono text-xs font-semibold text-light-secondary-container tabular-nums shrink-0">
                            {item.num}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="font-body text-xs sm:text-[13px] font-medium text-light-on-primary">
                              {item.label}
                            </span>
                            <span className="font-mono text-[11px] text-light-on-primary/60 tabular-nums">
                              {item.timing}
                            </span>
                          </div>
                        </div>
                        <Info
                          className="w-3.5 h-3.5 text-light-on-primary/45 group-hover:text-light-secondary-container shrink-0 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                    </TrustTooltip>
                  ))}
                </div>
              </div>

              {/* Live WhatsApp Enquiry Preview + Instant Desk Action */}
              <div className="flex flex-col gap-3">
                <div className="rounded-xl bg-light-primary-container/90 border border-light-on-primary/12 p-4 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-on-primary/12">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-light-secondary-container">
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>LIVE WHATSAPP DISPATCH PREVIEW</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-light-on-primary/75 hover:text-light-on-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="w-3 h-3 text-light-secondary-container" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copy brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 font-mono text-[11px] leading-relaxed">
                    <div className="col-span-2 flex items-baseline justify-between gap-2 border-b border-light-on-primary/8 pb-1">
                      <dt className="text-light-on-primary/55 shrink-0">Contact</dt>
                      <dd className="text-light-on-primary text-right truncate">
                        {name.trim() || 'Your Name'} · {company.trim() || 'Company'}
                      </dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-light-on-primary/55">Model</dt>
                      <dd className="text-light-secondary-container font-medium truncate">
                        {activeModel.short}
                      </dd>
                    </div>
                    <div className="flex flex-col text-right">
                      <dt className="text-light-on-primary/55">Overlap</dt>
                      <dd className="text-light-on-primary truncate">{activeOverlap.label}</dd>
                    </div>
                    <div className="flex flex-col">
                      <dt className="text-light-on-primary/55">Timing</dt>
                      <dd className="text-light-on-primary truncate">{preferredTiming}</dd>
                    </div>
                    <div className="flex flex-col text-right">
                      <dt className="text-light-on-primary/55">Mutual NDA</dt>
                      <dd className="text-light-on-primary">
                        {attachNda ? 'Pre-attached (Free)' : 'Optional'}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 font-body text-xs text-light-on-primary/70">
                  <span>Founder Dhrumil Chauhan &amp; CTO Paras Hirani</span>
                  <a
                    href={whatsappUrl(
                      'Hi EliteInfotec, I would like a quick engineering consultation and Mutual US NDA.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-light-secondary-container hover:underline whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <span>+91 812 823 4673</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Clean Surface: Interactive WhatsApp Enquiry Builder */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-light-outline-variant/80">
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.4px] text-light-secondary uppercase block">
                    STEP 01 · PROJECT &amp; NDA BRIEF
                  </span>
                  <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-surface mt-0.5">
                    Schedule Discovery &amp; NDA
                  </h3>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-light-on-surface-variant whitespace-nowrap shrink-0">
                  <span className="text-light-secondary font-semibold">WhatsApp Direct</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">2-hr NDA turnaround</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* 1. Engagement Model Interactive Grid */}
                <div className="flex flex-col gap-2">
                  <span className="font-body text-sm font-semibold text-light-on-surface">
                    1. Engagement Scope
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Engagement Scope"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    {ENGAGEMENT_OPTIONS.map((opt) => {
                      const active = modelId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setModelId(opt.id)}
                          className={`min-h-[48px] px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'bg-light-primary text-light-on-primary border-light-primary shadow-xs'
                              : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:border-light-primary/60'
                          }`}
                        >
                          <div className="flex flex-col min-w-0">
                            <span className="font-body text-xs sm:text-[13px] font-semibold truncate">
                              {opt.short}
                            </span>
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                active ? 'text-light-secondary-container' : 'text-light-on-surface-variant'
                              }`}
                            >
                              {opt.rate}
                            </span>
                          </div>
                          <span
                            className={`font-mono text-[10.5px] whitespace-nowrap shrink-0 ${
                              active ? 'text-light-on-primary/80' : 'text-light-on-surface-variant'
                            }`}
                          >
                            {opt.meta}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="us-name"
                      className="font-body text-xs font-semibold text-light-on-surface"
                    >
                      Full Name *
                    </label>
                    <input
                      id="us-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Jordan Ellis"
                      className="min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="us-company"
                      className="font-body text-xs font-semibold text-light-on-surface"
                    >
                      Company Name *
                    </label>
                    <input
                      id="us-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Acme Cloud Inc."
                      className="min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="us-email"
                      className="font-body text-xs font-semibold text-light-on-surface"
                    >
                      Work Email (for NDA) *
                    </label>
                    <input
                      id="us-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="jordan@company.com"
                      className="min-h-[44px] rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                    />
                  </div>
                </div>

                {/* 3. US Overlap & Call Timing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="flex flex-col gap-2">
                    <span className="font-body text-xs font-semibold text-light-on-surface">
                      US Timezone Overlap
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred US Overlap Timezone"
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {OVERLAP_OPTIONS.map((tz) => {
                        const active = overlapId === tz.id;
                        return (
                          <button
                            key={tz.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setOverlapId(tz.id)}
                            className={`min-h-[40px] px-2.5 py-1.5 rounded-md border font-mono text-xs font-medium transition-colors cursor-pointer whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                              active
                                ? 'bg-light-primary text-light-on-primary border-light-primary'
                                : 'bg-light-surface border-light-outline-variant text-light-on-surface-variant hover:border-light-primary/60 hover:text-light-on-surface'
                            }`}
                          >
                            {tz.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="font-body text-xs font-semibold text-light-on-surface">
                      Call Window
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred Call Timing"
                      className="grid grid-cols-2 gap-1.5"
                    >
                      {TIMING_OPTIONS.map((slot) => {
                        const active = preferredTiming === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setPreferredTiming(slot)}
                            className={`min-h-[40px] px-2.5 py-1.5 rounded-md border font-body text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                              active
                                ? 'bg-light-secondary text-light-on-secondary border-light-secondary'
                                : 'bg-light-surface border-light-outline-variant text-light-on-surface-variant hover:border-light-primary/60 hover:text-light-on-surface'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 4. Stack Focus Toggles + Notes */}
                <div className="flex flex-col gap-2">
                  <span className="font-body text-xs font-semibold text-light-on-surface">
                    Target Tech Stack (Select all that apply)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {STACK_TAGS.map((tag) => {
                      const active = selectedStacks.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleStack(tag)}
                          className={`min-h-[36px] px-3 py-1.5 rounded-md border font-mono text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                            active
                              ? 'bg-light-surface-container-low border-light-primary text-light-primary font-semibold'
                              : 'bg-light-surface border-light-outline-variant text-light-on-surface-variant hover:border-light-primary/60'
                          }`}
                        >
                          {active ? `✓ ${tag}` : `+ ${tag}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="us-notes"
                    className="font-body text-xs font-semibold text-light-on-surface"
                  >
                    Project Goals &amp; Timeline (Optional)
                  </label>
                  <textarea
                    id="us-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your product milestone, squad size, or target launch date..."
                    className="rounded-lg border border-light-outline-variant bg-light-surface px-3 py-2 text-light-on-surface font-body text-base sm:text-sm focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors"
                  />
                </div>

                {/* NDA Switch Row */}
                <label
                  htmlFor="us-nda-check"
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low/60 cursor-pointer hover:border-light-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <input
                      id="us-nda-check"
                      type="checkbox"
                      checked={attachNda}
                      onChange={(e) => setAttachNda(e.target.checked)}
                      className="w-4 h-4 rounded border-light-outline-variant text-light-secondary focus:ring-light-secondary shrink-0"
                    />
                    <span className="font-body text-xs sm:text-sm font-medium text-light-on-surface">
                      Pre-attach a Mutual US-Standard NDA before our 30-min call
                    </span>
                  </div>
                  <span className="hidden sm:inline font-mono text-[11px] text-light-secondary font-semibold whitespace-nowrap shrink-0">
                    100% US IP Protection
                  </span>
                </label>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-light-error-container text-light-on-error-container font-body text-sm"
                  >
                    {error}
                  </div>
                )}

                {/* Primary WhatsApp Dispatch Action */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-light-secondary text-light-on-secondary font-body text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Enquiry &amp; Schedule on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={mailtoHref}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-xs sm:text-sm font-semibold hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>

                {/* Native hidden anchor triggered safely inside user submit gesture */}
                <a
                  ref={waDispatchRef}
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  Open WhatsApp Enquiry
                </a>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="p-4 sm:p-5 rounded-xl bg-light-secondary-container text-light-on-secondary-container font-body text-sm flex flex-col gap-3 border border-light-secondary/25"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">
                            WhatsApp brief ready for {name.trim()} ({company.trim()})
                          </p>
                          <p className="mt-0.5 text-xs sm:text-sm opacity-90">
                            Your enquiry details and {attachNda ? 'Mutual US NDA request' : 'discovery window'}{' '}
                            have been routed to WhatsApp (+91 812 823 4673).
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Open WhatsApp Chat Now</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-85">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>NDA confirmation copy queued for {email.trim()}</span>
                      </span>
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
