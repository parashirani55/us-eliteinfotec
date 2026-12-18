'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, MessageSquare, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ALL_REVIEWS, ReviewRegion } from '@/data/eliteData';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

interface ReviewsSectionProps {
  onOpenDrawer: (topic: string) => void;
}

const REGION_TABS: { key: ReviewRegion; label: string }[] = [
  { key: 'us', label: 'US Clients (42)' },
  { key: 'all', label: 'All Global (104)' },
  { key: 'ukde', label: 'UK & Europe (34)' },
  { key: 'uae', label: 'UAE (28)' },
];

const AVATAR_TONES = [
  'bg-light-primary text-light-on-primary',
  'bg-light-secondary text-light-on-secondary',
  'bg-light-primary-container text-light-on-primary',
];

function getInitials(name: string): string {
  const clean = name.replace(/^Dr\.\s+/i, '').trim();
  const parts = clean.split(/[\s-]+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return clean.slice(0, 2).toUpperCase();
}

export default function ReviewsSection({ onOpenDrawer }: ReviewsSectionProps) {
  const [region, setRegion] = useState<ReviewRegion>('us');
  const [slideIndex, setSlideIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);

  const filteredReviews = useMemo(() => {
    if (region === 'all') return ALL_REVIEWS;
    return ALL_REVIEWS.filter((r) => r.region === region);
  }, [region]);

  const perPage = 3;
  const total = filteredReviews.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const safeIndex = slideIndex >= totalPages ? 0 : slideIndex < 0 ? totalPages - 1 : slideIndex;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || hoverPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1 >= totalPages ? 0 : prev + 1));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [hoverPaused, totalPages]);

  const start = safeIndex * perPage;
  const end = Math.min(start + perPage, total);
  const visibleSlice = filteredReviews.slice(start, end);
  const pageRatio = (safeIndex + 1) / totalPages;
  const pageDisplay = `${safeIndex + 1 < 10 ? '0' : ''}${safeIndex + 1} / ${
    totalPages < 10 ? '0' : ''
  }${totalPages}`;

  const handleRegionChange = (nextRegion: ReviewRegion) => {
    setRegion(nextRegion);
    setSlideIndex(0);
  };

  return (
    <section id="reviews" className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-7 sm:gap-9">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                CLIENT REVIEWS · US &amp; INTERNATIONAL TEAMS
              </span>
              <span className="inline-flex items-center gap-0.5 text-light-secondary" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ))}
              </span>
            </div>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
              What US Founders &amp; CTOs Say
            </h2>
          </div>

          {/* Interactive Region Review Tabs with Shared Layout Highlight */}
          <div
            className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-1 bg-light-surface-container-low p-1 rounded-lg border border-light-outline-variant w-full sm:w-auto"
            role="tablist"
            aria-label="Filter client reviews by region"
          >
            {REGION_TABS.map((tab) => {
              const active = region === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleRegionChange(tab.key)}
                  className={`relative px-3 sm:px-4 min-h-[40px] rounded-md font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {active && (
                    <TabHighlight
                      layoutId="reviews-region-tab"
                      className="absolute inset-0 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Slider Controls & Live Counter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              Showing {start + 1}–{end} of {total} Verified Reviews
            </span>
            <div className="hidden sm:block w-36 h-1.5 rounded-full bg-light-surface-container-low overflow-hidden">
              <motion.div
                className="h-full w-full bg-light-secondary origin-left"
                animate={{ scaleX: pageRatio }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev - 1 < 0 ? totalPages - 1 : prev - 1))}
              aria-label="Previous reviews"
              className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="px-2 font-mono text-xs text-light-on-surface tabular-nums">
              {pageDisplay}
            </span>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1 >= totalPages ? 0 : prev + 1))}
              aria-label="Next reviews"
              className="inline-flex items-center justify-center w-11 h-11 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Animated Slider Viewport */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${region}-${safeIndex}`}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
            >
              {visibleSlice.map((review, idx) => {
                const initials = getInitials(review.name);
                const avatarTone = AVATAR_TONES[(start + idx) % AVATAR_TONES.length];
                const tabletSpan = idx === 2 ? 'md:col-span-2 lg:col-span-1' : '';
                return (
                  <article
                    key={`${review.name}-${start + idx}`}
                    className={`${tabletSpan} bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-light-primary`}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-primary">
                          {review.tag}
                        </span>
                        <div className="flex items-center gap-0.5 text-light-secondary shrink-0" aria-label="5 stars">
                          {[0, 1, 2, 3, 4].map((s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                      </div>
                      <p className="font-body text-sm text-light-on-surface leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full ${avatarTone} flex items-center justify-center font-headline text-sm font-semibold shrink-0`}
                          aria-hidden="true"
                        >
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <div className="font-headline text-sm font-semibold text-light-on-surface truncate">
                            {review.name}
                          </div>
                          <div className="font-body text-xs text-light-on-surface-variant truncate">
                            {review.role}
                          </div>
                        </div>
                      </div>
                      <TrustTooltip
                        align="right"
                        placement="top"
                        eyebrow="AUTHENTICATED DELIVERY"
                        content={`Verified production engagement (${review.tag}) confirmed via milestone commits, US client contract, and delivery audit.`}
                        className="cursor-help shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-light-secondary border-b border-dotted border-light-secondary/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" aria-hidden="true" />
                          <span>VERIFIED</span>
                          <Info className="w-3 h-3 text-light-secondary/80" aria-hidden="true" />
                        </span>
                      </TrustTooltip>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Conversation CTA Band */}
        <Reveal delay={0.05}>
          <div className="bg-light-primary bg-arch-grid-dark text-light-on-primary rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6 border border-light-primary-container">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary-container uppercase">
                DIRECT ARCHITECT CONVERSATION
              </span>
              <h3 className="font-headline text-xl sm:text-2xl leading-[28px] sm:leading-[32px] font-semibold text-light-on-primary">
                Have questions about scope, timeline, or compliance?
              </h3>
              <p className="font-body text-sm text-light-surface-container-low/90">
                Get technical scoping and USD estimates in under 10 minutes.
              </p>
            </div>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenDrawer('Architecture & Scope Question')}
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Start Live Conversation</span>
              </button>
              <a
                href="#discovery-form"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:-translate-y-0.5 hover:bg-light-surface-container-low transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <span>Book 30-Min Audit</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
