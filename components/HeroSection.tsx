'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Info,
  MessageCircle,
  RefreshCcw,
  ShieldCheck,
} from 'lucide-react';
import heroBannerImg from '@/src/assets/images/homepage_hero_banner_1798705890954.jpg';
import { whatsappUrl } from '@/data/eliteData';
import HeroUiUxShowcase from './HeroUiUxShowcase';
import TrustTooltip from './TrustTooltip';

gsap.registerPlugin(ScrollTrigger);

const HERO_TRUST_ITEMS = [
  {
    id: 'tip-vetted',
    icon: Award,
    title: 'Top 3% Senior Talent',
    subtitle: '4-stage technical & live design vetting',
    eyebrow: 'VETTING STANDARD',
    tooltip:
      '4-stage screening: algorithmic coding test, system design review, live architecture interview, and English fluency check before joining your sprint.',
  },
  {
    id: 'tip-overlap',
    icon: Clock,
    title: 'Daily US Timezone Overlap',
    subtitle: '4+ hrs EST/CST · 3+ hrs MST/PST live',
    eyebrow: 'LIVE COLLABORATION',
    tooltip:
      'Scheduled morning overlap for live standups, Slack reviews, and architecture sign-offs across Eastern, Central, Mountain, and Pacific business hours.',
  },
  {
    id: 'tip-ip',
    icon: ShieldCheck,
    title: '100% US IP & Mutual NDA',
    subtitle: 'Work-Made-for-Hire code ownership',
    eyebrow: 'LEGAL PROTECTION',
    tooltip:
      'All source code, GitHub repositories, Figma files, and cloud assets belong 100% to your US company from commit one under a Mutual US NDA.',
  },
  {
    id: 'tip-trial',
    icon: RefreshCcw,
    title: '14-Day Risk-Free Trial',
    subtitle: 'Zero-penalty replacement guarantee',
    eyebrow: 'DELIVERY GUARANTEE',
    tooltip:
      'Evaluate code quality, velocity, and communication directly inside your repos for 14 days. If we miss your benchmark, you pay nothing.',
  },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerBgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.gsap-hero-stagger', {
          autoAlpha: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.08,
          clearProps: 'transform,opacity,visibility',
        })
          .from(
            '.gsap-hero-console',
            {
              autoAlpha: 0,
              y: 26,
              scale: 0.98,
              duration: 0.7,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.45'
          )
          .from(
            '.gsap-trust-card',
            {
              autoAlpha: 0,
              y: 16,
              duration: 0.5,
              stagger: 0.06,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.35'
          );

        if (bannerBgRef.current) {
          gsap.to(bannerBgRef.current, {
            yPercent: 10,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.4,
            },
          });
        }
      }, section);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-light-surface border-b border-light-outline-variant overflow-x-clip"
    >
      {/* Full-Bleed Architectural Homepage Banner */}
      <div className="relative bg-[#00112D] overflow-hidden">
        {/* Studio Background Image with GSAP Parallax */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={bannerBgRef}
          src={heroBannerImg.src}
          alt="EliteInfotec senior software engineering studio with modern workstations and architecture displays"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55 will-change-transform"
        />

        {/* Measured Deep-Navy Scrim for Crisp WCAG AA+ Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00112D]/95 via-[#00112D]/82 to-[#00112D]/58"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#00112D]/80 via-transparent to-[#00112D]/35"
        />
        {/* Subtle Architectural Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Hero Column */}
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <div className="gsap-hero-stagger font-body text-xs sm:text-sm font-medium tracking-wide text-light-secondary-container">
                United States · EST / CST / MST / PST Overlap · Mutual US NDA
              </div>

              <h1 className="gsap-hero-stagger font-headline text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.08] tracking-[-0.025em] font-bold text-white text-balance max-w-2xl">
                Hire Dedicated Senior Software Engineers in 48 Hours
              </h1>

              <p className="gsap-hero-stagger font-body text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl text-pretty">
                Custom software development and dedicated engineering pods for US founders and CTOs
                at $15–$20/hr USD, with direct Slack &amp; GitHub integration, live morning overlap,
                and 100% IP ownership.
              </p>

              <div className="gsap-hero-stagger w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
                <a
                  href="#discovery-form"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] rounded-md bg-light-secondary text-white font-body text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 shadow-md whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Book Free 30-Min Call</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={whatsappUrl("Hi EliteInfotec, I'd like to discuss a software project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-md bg-white/10 hover:bg-white/18 text-white border border-white/25 backdrop-blur-sm font-body text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0 text-light-secondary-container" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <div className="gsap-hero-stagger flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-body text-xs sm:text-sm text-slate-300 tabular-nums">
                <span>$2,400–$3,200 / mo full-time</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>48-hour onboarding</span>
                <span className="text-white/30" aria-hidden="true">·</span>
                <span>Zero recruiting fees</span>
              </div>
            </div>

            {/* Right: Interactive GSAP UI/UX Design & Development Showcase */}
            <div className="lg:col-span-5">
              <HeroUiUxShowcase />
            </div>
          </div>
        </div>
      </div>

      {/* Elevated Architectural Trust Bar Overlapping Banner */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 pb-8 sm:pb-10">
        <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/90 shadow-[0_18px_42px_-18px_rgba(0,17,45,0.22)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-light-outline-variant/60">
            {HERO_TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const statLabel = ['Top 3%', '3–4+ Hrs', '100% IP', '14 Days'][idx];
              const align =
                idx === 0 ? 'left' : idx === HERO_TRUST_ITEMS.length - 1 ? 'right' : 'center';
              const rowDividerSm =
                idx < 2 ? 'sm:border-b lg:border-b-0 border-light-outline-variant/60' : '';
              const colDividerSm =
                idx % 2 === 0 ? 'sm:border-r lg:border-r-0 border-light-outline-variant/60' : '';
              const cornerRadius =
                idx === 0
                  ? 'rounded-t-2xl sm:rounded-tr-none lg:rounded-l-2xl lg:rounded-tr-none'
                  : idx === HERO_TRUST_ITEMS.length - 1
                  ? 'rounded-b-2xl sm:rounded-bl-none lg:rounded-r-2xl lg:rounded-bl-none'
                  : idx === 1
                  ? 'sm:rounded-tr-2xl lg:rounded-none'
                  : 'sm:rounded-bl-2xl lg:rounded-none';

              return (
                <div
                  key={item.id}
                  className={`gsap-trust-card relative ${rowDividerSm} ${colDividerSm}`}
                >
                  <TrustTooltip
                    fullWidth
                    align={align}
                    placement="top"
                    eyebrow={item.eyebrow}
                    content={item.tooltip}
                    className={`group relative flex h-full w-full cursor-help flex-col justify-between gap-2.5 p-3.5 sm:p-4 transition-colors duration-200 hover:bg-light-surface-container-low/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary ${cornerRadius}`}
                  >
                    <div className="flex items-start justify-between gap-2.5 w-full">
                      <div className="w-9 h-9 rounded-lg bg-light-primary text-light-secondary-container flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:bg-light-secondary group-hover:text-white">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="font-headline text-lg sm:text-xl font-bold tracking-tight text-light-primary tabular-nums group-hover:text-light-secondary transition-colors">
                        {statLabel}
                      </span>
                    </div>

                    <div className="flex flex-col gap-0.5 text-left">
                      <span className="font-headline text-[13px] font-semibold text-light-on-surface">
                        {item.title}
                      </span>
                      <span className="font-body text-[11px] leading-snug text-light-on-surface-variant">
                        {item.subtitle}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/50 font-body text-[10.5px] font-medium text-light-secondary">
                      <span>{item.eyebrow.charAt(0) + item.eyebrow.slice(1).toLowerCase()}</span>
                      <Info
                        className="w-3 h-3 opacity-70 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-0 h-[3px] rounded-t-full bg-light-secondary scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                  </TrustTooltip>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
