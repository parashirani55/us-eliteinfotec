'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { SOLUTION_CARDS, SolutionKey, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import TrustTooltip from './TrustTooltip';
import solCostImg from '@/src/assets/images/sol_cost_teams_1798711649779.jpg';
import solSpeedImg from '@/src/assets/images/sol_velocity_delivery_1798711652155.jpg';
import solLegacyImg from '@/src/assets/images/sol_legacy_modernize_1798711651556.jpg';
import solQaImg from '@/src/assets/images/sol_qa_automation_1798711653430.jpg';
import solAiImg from '@/src/assets/images/sol_ai_automation_1798711653704.jpg';
import solCloudImg from '@/src/assets/images/sol_cloud_devops_1798711653355.jpg';

gsap.registerPlugin(ScrollTrigger);

const SOLUTION_FILTERS: { key: SolutionKey; label: string }[] = [
  { key: 'all', label: 'All (6)' },
  { key: 'cost', label: 'Cost' },
  { key: 'speed', label: 'Velocity' },
  { key: 'legacy', label: 'Legacy Scale' },
  { key: 'qa', label: 'QA & Bugs' },
  { key: 'ai', label: 'AI & Data' },
  { key: 'cloud', label: 'Cloud & DevOps' },
];

const SOLUTION_IMAGES: Record<Exclude<SolutionKey, 'all'>, { src: string; alt: string }> = {
  cost: {
    src: solCostImg.src,
    alt: 'Senior software engineering pod collaborating inside a modern studio',
  },
  speed: {
    src: solSpeedImg.src,
    alt: 'Global delivery time-zone overlap map across North America and Asia',
  },
  legacy: {
    src: solLegacyImg.src,
    alt: 'Modular glass microservice blocks replacing a legacy monolith slab',
  },
  qa: {
    src: solQaImg.src,
    alt: 'Automated QA test suite verification dashboard on a studio monitor',
  },
  ai: {
    src: solAiImg.src,
    alt: 'Connected aqua-teal neural glass nodes representing enterprise AI pipelines',
  },
  cloud: {
    src: solCloudImg.src,
    alt: 'Modern dark-navy cloud data center corridor with cool teal lighting',
  },
};

export default function SolutionsCarousel() {
  const [filter, setFilter] = useState<SolutionKey>('all');
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(3);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleSolutions = useMemo(() => {
    if (filter === 'all') return SOLUTION_CARDS;
    return SOLUTION_CARDS.filter((c) => c.key === filter);
  }, [filter]);

  // Responsive cards per view (3 desktop, 2 tablet, 1 mobile)
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth >= 1024) setPerView(3);
      else if (window.innerWidth >= 768) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const maxPage = Math.max(0, visibleSolutions.length - perView);
  const safePage = Math.min(page, maxPage);
  const showCarouselControls = filter === 'all' && maxPage > 0;

  const slideBy = useCallback(
    (delta: number) => {
      setPage((prev) => {
        const next = prev + delta;
        if (next > maxPage) return 0;
        if (next < 0) return maxPage;
        return next;
      });
    },
    [maxPage]
  );

  // Subtle auto-advance while user isn't hovering
  useEffect(() => {
    if (!showCarouselControls || paused) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setPage((prev) => (prev + 1 > maxPage ? 0 : prev + 1));
    }, 5200);
    return () => window.clearInterval(id);
  }, [showCarouselControls, paused, maxPage]);

  // ScrollTrigger entrance reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-sol-head', {
          autoAlpha: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.gsap-sol-card', {
          autoAlpha: 0,
          y: 24,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Animate GSAP carousel track translation smoothly when page or filter changes
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (filter === 'all') {
        const shiftPercent = (safePage * 100) / perView;
        gsap.to(track, {
          xPercent: -shiftPercent,
          duration: 0.65,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      } else {
        gsap.set(track, { xPercent: 0 });
        gsap.fromTo(
          '.gsap-sol-filtered-card',
          { autoAlpha: 0, y: 16, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          }
        );
      }
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const shiftPercent = filter === 'all' ? (safePage * 100) / perView : 0;
      gsap.set(track, { xPercent: -shiftPercent });
    });

    return () => {
      mm.revert();
    };
  }, [safePage, perView, filter]);

  const handleFilterChange = (next: SolutionKey) => {
    setFilter(next);
    setPage(0);
  };

  const totalStops = maxPage + 1;
  const activeRatio = totalStops > 0 ? (safePage + 1) / totalStops : 1;

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col gap-6">
          <div className="gsap-sol-head flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                CUSTOM SOFTWARE SERVICES
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                Software Engineering Solutions for Growing Companies
              </h2>
            </div>

            {showCarouselControls && (
              <div className="flex items-center gap-3 shrink-0">
                <div className="hidden sm:flex items-center gap-3">
                  <div className="w-24 h-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 overflow-hidden">
                    <div
                      className="h-full bg-light-secondary transition-transform duration-500 ease-out origin-left"
                      style={{ transform: `scaleX(${activeRatio})` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums">
                    0{safePage + 1} / 0{totalStops}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => slideBy(-1)}
                    aria-label="Previous solution cards"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => slideBy(1)}
                    aria-label="Next solution cards"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:bg-light-primary hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Challenge Filter Rail */}
          <div
            className="gsap-sol-head flex flex-wrap items-center gap-1.5 bg-light-surface-container-low p-1.5 rounded-xl border border-light-outline-variant w-full lg:w-fit"
            role="tablist"
            aria-label="Filter by engineering challenge"
          >
            {SOLUTION_FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(item.key)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg font-body text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-light-primary text-white shadow-xs'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-lowest/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Image Carousel (All 6) or Focused Featured Card (Filtered) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="overflow-x-clip py-2 -my-2"
        >
          {filter === 'all' ? (
            <div ref={trackRef} className="flex -mx-3 will-change-transform">
              {visibleSolutions.map((card, idx) => {
                const img = SOLUTION_IMAGES[card.key];
                const numLabel = `0${idx + 1}`;
                return (
                  <div
                    key={card.key}
                    className="gsap-sol-card shrink-0 w-full md:w-1/2 lg:w-1/3 px-3"
                  >
                    <article className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-light-primary hover:shadow-[0_20px_42px_-20px_rgba(0,17,45,0.22)]">
                      <div>
                        {/* Equal-Height Full-Bleed Studio Image */}
                        <div className="relative w-full h-[196px] overflow-hidden bg-light-primary">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.src}
                            alt={img.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#00112D]/80 via-[#00112D]/20 to-transparent"
                          />
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#00112D]/80 border border-white/15 backdrop-blur-xs font-mono text-[10.5px] font-semibold tracking-wider text-light-secondary-container">
                            {numLabel}
                          </div>
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-medium tracking-[0.4px] text-slate-200 truncate">
                              {card.challenge.replace('CHALLENGE · ', '')}
                            </span>
                            <TrustTooltip
                              align="right"
                              eyebrow="VERIFIED OUTCOME"
                              content={getVerbalization(card.metric)}
                              className="cursor-help shrink-0 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
                            >
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-light-secondary text-white font-mono text-[10px] font-semibold tracking-wide">
                                <span>{card.metric}</span>
                                <Info className="w-3 h-3 opacity-85" aria-hidden="true" />
                              </span>
                            </TrustTooltip>
                          </div>
                        </div>

                        {/* Card Copy */}
                        <div className="p-5 sm:p-6 flex flex-col gap-2.5">
                          <h3 className="font-headline text-lg sm:text-[19px] leading-[26px] font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                            {card.title}
                          </h3>
                          <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      {/* Card Footer: Stack & Action */}
                      <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-light-outline-variant/70 flex flex-col gap-3.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {card.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant/70 font-mono text-[10.5px] font-medium text-light-primary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <a
                          href={whatsappUrl(card.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between w-full font-body text-xs sm:text-sm font-semibold text-light-secondary hover:text-light-primary transition-colors"
                        >
                          <span>Discuss This Solution</span>
                          <ArrowRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          ) : (
            <div ref={trackRef}>
              {visibleSolutions.map((card) => {
                const img = SOLUTION_IMAGES[card.key];
                return (
                  <article
                    key={card.key}
                    className="gsap-sol-filtered-card group bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:border-light-primary transition-colors"
                  >
                    <div className="lg:col-span-5 relative h-[230px] sm:h-[260px] lg:h-full lg:min-h-[290px] bg-light-primary overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#00112D]/70 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-4 left-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-light-secondary text-white font-mono text-xs font-semibold">
                          {card.metric}
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                      <div className="flex flex-col gap-3">
                        <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                          {card.challenge}
                        </span>
                        <h3 className="font-headline text-2xl sm:text-[28px] leading-snug font-semibold text-light-on-surface">
                          {card.title}
                        </h3>
                        <p className="font-body text-sm sm:text-base leading-relaxed text-light-on-surface-variant max-w-xl">
                          {card.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-light-outline-variant/70 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {card.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant/70 font-mono text-xs font-medium text-light-primary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <a
                          href={whatsappUrl(card.waMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 min-h-[44px] rounded-md bg-light-secondary text-white font-body text-sm font-semibold hover:brightness-110 transition-all whitespace-nowrap shrink-0"
                        >
                          <span>Discuss This Solution</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Pagination Dots for All (6) Carousel */}
        {showCarouselControls && (
          <div className="flex items-center justify-center gap-2 pt-1">
            {Array.from({ length: totalStops }).map((_, i) => {
              const active = i === safePage;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setPage(i)}
                  aria-label={`View solutions slide ${i + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? 'w-7 bg-light-primary'
                      : 'w-2 bg-light-outline-variant hover:bg-light-secondary/60'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
