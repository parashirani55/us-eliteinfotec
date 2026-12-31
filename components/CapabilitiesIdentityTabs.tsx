'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { IDENTITY_TABS, IdentityTab, whatsappUrl } from '@/data/eliteData';
import tabSaasWebImg from '@/src/assets/images/tab_saas_web_1798707781600.jpg';
import tabMobileAppsImg from '@/src/assets/images/tab_mobile_apps_1798707783119.jpg';
import tabUiuxSystemsImg from '@/src/assets/images/tab_uiux_systems_1798707783494.jpg';
import tabQaSecurityImg from '@/src/assets/images/tab_qa_security_1798707783999.jpg';

gsap.registerPlugin(ScrollTrigger);

const TAB_ICONS: Record<IdentityTab['key'], typeof Layers> = {
  saas: Layers,
  mobile: Smartphone,
  uiux: Palette,
  qa: ShieldCheck,
};

const TAB_IMAGES: Record<IdentityTab['key'], string> = {
  saas: tabSaasWebImg.src,
  mobile: tabMobileAppsImg.src,
  uiux: tabUiuxSystemsImg.src,
  qa: tabQaSecurityImg.src,
};

export default function CapabilitiesIdentityTabs() {
  const [activeIdentity, setActiveIdentity] = useState<IdentityTab['key']>('saas');

  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const indicatorBarRef = useRef<HTMLSpanElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const mediaInnerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hasMountedRef = useRef(false);

  const activeIdx = Math.max(
    0,
    IDENTITY_TABS.findIndex((t) => t.key === activeIdentity)
  );
  const currentTab = IDENTITY_TABS[activeIdx] || IDENTITY_TABS[0];
  const stackItems = currentTab.stack.split('·').map((s) => s.trim()).filter(Boolean);

  const moveStep = useCallback((delta: number) => {
    setActiveIdentity((prev) => {
      const idx = IDENTITY_TABS.findIndex((t) => t.key === prev);
      const nextIdx = (idx + delta + IDENTITY_TABS.length) % IDENTITY_TABS.length;
      return IDENTITY_TABS[nextIdx].key;
    });
  }, []);

  // Glide the GSAP active-tab background indicator to the selected button
  const positionIndicator = useCallback(
    (key: IdentityTab['key'], immediate = false) => {
      const btn = tabRefs.current[key];
      const indicator = indicatorRef.current;
      if (!btn || !indicator) return;

      const target = {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
      };

      if (immediate) {
        gsap.set(indicator, { ...target, autoAlpha: 1 });
      } else {
        gsap.to(indicator, {
          ...target,
          autoAlpha: 1,
          duration: 0.45,
          ease: 'expo.out',
          overwrite: 'auto',
        });
      }
    },
    []
  );

  // Initial ScrollTrigger reveal entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    positionIndicator(activeIdentity, true);

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.gsap-cap-header', {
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

        gsap.from('.gsap-cap-tab', {
          autoAlpha: 0,
          x: -18,
          duration: 0.55,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: railRef.current,
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.gsap-cap-panel-shell', {
          autoAlpha: 0,
          y: 24,
          scale: 0.985,
          duration: 0.7,
          ease: 'expo.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: railRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
    // Run only once on mount for ScrollTrigger entrance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep sliding tab indicator locked across resize / responsive grid reflow
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const ro = new ResizeObserver(() => {
      positionIndicator(activeIdentity, true);
    });
    ro.observe(rail);

    return () => {
      ro.disconnect();
    };
  }, [activeIdentity, positionIndicator]);

  // Choreograph GSAP transitions on every tab switch
  useEffect(() => {
    const isInitial = !hasMountedRef.current;
    hasMountedRef.current = true;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      positionIndicator(activeIdentity, isInitial);

      if (indicatorBarRef.current) {
        gsap.fromTo(
          indicatorBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.58, ease: 'power3.out', overwrite: 'auto' }
        );
      }

      if (isInitial || !panelRef.current) return;

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { overwrite: 'auto' } });

        if (mediaInnerRef.current) {
          tl.fromTo(
            mediaInnerRef.current,
            {
              clipPath: 'inset(0% 10% 0% 0% round 12px)',
              scale: 1.05,
              autoAlpha: 0.35,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 12px)',
              scale: 1,
              autoAlpha: 1,
              duration: 0.58,
              ease: 'expo.out',
              clearProps: 'clipPath,transform,opacity,visibility',
            },
            0
          );
        }

        tl.fromTo(
          '.gsap-cap-content-item',
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.44,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity,visibility',
          },
          0.04
        );

        tl.fromTo(
          '.gsap-cap-chip',
          { autoAlpha: 0, scale: 0.9, y: 8 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.045,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity,visibility',
          },
          0.08
        );
      }, panelRef);

      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      positionIndicator(activeIdentity, true);
    });

    return () => {
      mm.revert();
    };
  }, [activeIdentity, positionIndicator]);

  // Subtle GSAP mouse-driven 3D tilt on the active illustration frame
  useEffect(() => {
    const wrap = mediaWrapRef.current;
    const inner = mediaInnerRef.current;
    if (!wrap || !inner) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rx = gsap.quickTo(inner, 'rotationX', { duration: 0.45, ease: 'power3.out' });
      const ry = gsap.quickTo(inner, 'rotationY', { duration: 0.45, ease: 'power3.out' });

      const onMove = (e: MouseEvent) => {
        const rect = wrap.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rx(-ny * 7);
        ry(nx * 8);
      };

      const onLeave = () => {
        rx(0);
        ry(0);
      };

      wrap.addEventListener('mousemove', onMove);
      wrap.addEventListener('mouseleave', onLeave);

      return () => {
        wrap.removeEventListener('mousemove', onMove);
        wrap.removeEventListener('mouseleave', onLeave);
      };
    });

    return () => {
      mm.revert();
    };
  }, [activeIdentity]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      moveStep(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      moveStep(-1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="identity"
      className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
        {/* Section Heading + Step Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="gsap-cap-header lg:col-span-7 flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
              WHO WE ARE · 50+ GLOBAL BRANDS
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
              Custom Software Development &amp; Dedicated Engineering Teams
            </h2>
          </div>

          <div className="gsap-cap-header lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-end lg:items-end xl:items-end justify-between gap-4">
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
              EliteInfotec delivers senior engineering squads for US tech leaders with 100% IP ownership and direct time zone overlap.
            </p>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => moveStep(-1)}
                aria-label="Previous capability"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="px-2 font-mono text-xs font-medium text-light-on-surface tabular-nums whitespace-nowrap">
                0{activeIdx + 1} / 0{IDENTITY_TABS.length}
              </span>
              <button
                type="button"
                onClick={() => moveStep(1)}
                aria-label="Next capability"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Tab Rail + GSAP Choreographed Content Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Vertical 4-Tab Rail with Gliding GSAP Indicator */}
          <div
            ref={railRef}
            onKeyDown={handleKeyDown}
            className="relative lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2.5 h-full"
            role="tablist"
            aria-label="Engineering capabilities"
          >
            {/* Gliding Active Highlight Pill */}
            <div
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-0 rounded-xl bg-light-primary shadow-[0_14px_30px_-14px_rgba(0,17,45,0.55)] overflow-hidden opacity-0"
            >
              <span
                ref={indicatorBarRef}
                className="absolute inset-x-0 bottom-0 h-[3px] bg-light-secondary-container origin-left"
              />
            </div>

            {IDENTITY_TABS.map((tab) => {
              const isSelected = tab.key === activeIdentity;
              const Icon = TAB_ICONS[tab.key] || Layers;

              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[tab.key] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`id-tab-${tab.key}`}
                  aria-selected={isSelected}
                  aria-controls={`id-panel-${tab.key}`}
                  onClick={() => setActiveIdentity(tab.key)}
                  className={`gsap-cap-tab group relative z-10 min-h-[72px] lg:flex-1 text-left px-4 py-3.5 rounded-xl border flex items-center gap-3.5 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                    isSelected
                      ? 'text-light-on-primary border-transparent'
                      : 'bg-light-surface-container-lowest/90 text-light-on-surface border-light-outline-variant hover:border-light-primary/60 hover:bg-light-surface-container-low/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'bg-light-secondary-container/18 text-light-secondary-container border border-light-secondary-container/35'
                        : 'bg-light-surface-container-low text-light-primary border border-light-outline-variant/70 group-hover:bg-light-primary group-hover:text-light-secondary-container'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <span
                      className={`font-mono text-[11px] font-medium tracking-[0.4px] transition-colors ${
                        isSelected ? 'text-light-secondary-container' : 'text-light-secondary'
                      }`}
                    >
                      {tab.code}
                    </span>
                    <span className="font-headline text-[15px] font-semibold leading-snug truncate">
                      {tab.tabTitle}
                    </span>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                      isSelected
                        ? 'text-light-secondary-container translate-x-0 opacity-100'
                        : 'text-light-on-surface-variant -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-65'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* GSAP Animated Tab Content Panel (Equal Height Locked Across All 4 Tabs) */}
          <div className="gsap-cap-panel-shell lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-7 flex items-stretch shadow-[0_14px_34px_-22px_rgba(0,17,45,0.18)]">
            <div
              ref={panelRef}
              id={`id-panel-${currentTab.key}`}
              role="tabpanel"
              aria-labelledby={`id-tab-${currentTab.key}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch w-full md:min-h-[348px]"
            >
              {/* Left: Equal-Height Studio Image with GSAP Curtain-Reveal & Subtle 3D Tilt */}
              <div
                ref={mediaWrapRef}
                className="md:col-span-6 flex [perspective:900px]"
              >
                <div
                  ref={mediaInnerRef}
                  className="relative w-full h-[240px] sm:h-[290px] md:h-[348px] rounded-xl overflow-hidden border border-light-outline-variant bg-light-primary shadow-md will-change-transform"
                >
                  {IDENTITY_TABS.map((tab) => {
                    const isActive = tab.key === currentTab.key;
                    return (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={tab.key}
                        src={TAB_IMAGES[tab.key]}
                        alt={tab.imageAlt}
                        loading="eager"
                        decoding="async"
                        aria-hidden={!isActive}
                        className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                          isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
                        }`}
                      />
                    );
                  })}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#00112D]/70 via-[#00112D]/10 to-transparent"
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.6px] text-light-secondary-container uppercase">
                      {currentTab.code}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#00112D]/80 border border-white/15 font-mono text-[10px] text-white backdrop-blur-xs">
                      {currentTab.title.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Staggered GSAP Editorial Content */}
              <div className="md:col-span-6 flex flex-col justify-between items-start gap-5 py-1 md:min-h-[348px]">
                <div className="flex flex-col items-start gap-3 w-full">
                  <div className="gsap-cap-content-item flex flex-wrap items-center gap-1.5">
                    {stackItems.map((tech) => (
                      <span
                        key={tech}
                        className="gsap-cap-chip px-2.5 py-1 rounded-md bg-light-surface-container-low border border-light-outline-variant/80 font-mono text-[10.5px] font-medium tracking-[0.4px] text-light-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="gsap-cap-content-item font-headline text-2xl leading-[32px] font-semibold text-light-on-surface">
                    {currentTab.title}
                  </h3>

                  <p className="gsap-cap-content-item font-headline text-sm sm:text-base font-semibold text-light-primary">
                    {currentTab.subtitle}
                  </p>

                  <p className="gsap-cap-content-item font-body text-sm leading-[23px] text-light-on-surface-variant">
                    {currentTab.description}
                  </p>
                </div>

                <div className="gsap-cap-content-item pt-1 w-full flex flex-wrap items-center gap-2">
                  <a
                    href={whatsappUrl(currentTab.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0 shadow-xs"
                  >
                    <span>{currentTab.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
