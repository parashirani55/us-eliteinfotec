'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Code2, MousePointer2, Palette, Sparkles } from 'lucide-react';

interface AccentTheme {
  id: string;
  label: string;
  primary: string;
  glow: string;
  soft: string;
  hexLabel: string;
}

const ACCENT_THEMES: AccentTheme[] = [
  {
    id: 'teal',
    label: 'Aqua Teal',
    primary: '#7FF5F4',
    glow: 'rgba(127, 245, 244, 0.35)',
    soft: 'rgba(0, 106, 106, 0.45)',
    hexLabel: '#7FF5F4',
  },
  {
    id: 'cobalt',
    label: 'Electric Blue',
    primary: '#7CC4FA',
    glow: 'rgba(124, 196, 250, 0.35)',
    soft: 'rgba(37, 99, 235, 0.42)',
    hexLabel: '#7CC4FA',
  },
  {
    id: 'amber',
    label: 'Warm Amber',
    primary: '#FCD34D',
    glow: 'rgba(252, 211, 77, 0.32)',
    soft: 'rgba(217, 119, 6, 0.38)',
    hexLabel: '#FCD34D',
  },
];

export default function HeroUiUxShowcase() {
  const [accentIdx, setAccentIdx] = useState(0);
  const [cursorStep, setCursorStep] = useState<'Wireframe' | 'Tokens' | 'Code' | 'Publish'>('Wireframe');

  const accent = ACCENT_THEMES[accentIdx];

  const stageRef = useRef<HTMLDivElement>(null);
  const tiltWrapRef = useRef<HTMLDivElement>(null);
  const layerUiRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const penLineRef = useRef<SVGPathElement>(null);
  const selectionRingRef = useRef<HTMLDivElement>(null);

  // Smooth GSAP 3D Mouse Parallax Tilt using quickTo
  useEffect(() => {
    const stage = stageRef.current;
    const tiltWrap = tiltWrapRef.current;
    if (!stage || !tiltWrap) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rx = gsap.quickTo(tiltWrap, 'rotationX', { duration: 0.55, ease: 'power3.out' });
      const ry = gsap.quickTo(tiltWrap, 'rotationY', { duration: 0.55, ease: 'power3.out' });

      // Gentle resting isometric angle
      gsap.set(tiltWrap, { rotationX: 8, rotationY: -12 });

      const onMove = (e: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rx(6 - ny * 18);
        ry(-8 + nx * 22);
      };

      const onLeave = () => {
        rx(8);
        ry(-12);
      };

      stage.addEventListener('mousemove', onMove);
      stage.addEventListener('mouseleave', onLeave);

      return () => {
        stage.removeEventListener('mousemove', onMove);
        stage.removeEventListener('mouseleave', onLeave);
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Autonomous Designer Cursor, Bezier Draw, and Floating Layer Sine Loops
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Entrance reveal of the entire 3D sculpture
        gsap.from('.gsap-3d-entry', {
          autoAlpha: 0,
          y: 28,
          scale: 0.94,
          duration: 0.9,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'opacity,visibility',
        });

        // Subtle continuous floating drift on satellites
        gsap.to('.gsap-float-slow', {
          y: '+=8',
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.gsap-float-alt', {
          y: '-=9',
          duration: 2.7,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.4,
        });

        // Live SVG bezier wireframe line drawing loop
        if (penLineRef.current) {
          const len = penLineRef.current.getTotalLength();
          gsap.set(penLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(penLineRef.current, {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: 'power2.inOut',
            repeat: -1,
            yoyo: true,
            repeatDelay: 0.9,
          });
        }

        // Shimmer sweep across the mini UI CTA
        gsap.fromTo(
          '.gsap-cta-shimmer',
          { xPercent: -130 },
          {
            xPercent: 230,
            duration: 1.9,
            ease: 'power2.inOut',
            repeat: -1,
            repeatDelay: 1.6,
          }
        );

        // Staggered live code bar breathing
        gsap.to('.gsap-code-pulse', {
          opacity: 0.45,
          duration: 1.1,
          stagger: 0.16,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Animated Figma-style designer cursor touring the canvas
        if (cursorRef.current && selectionRingRef.current) {
          const cursorTl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });

          cursorTl
            .call(() => setCursorStep('Wireframe'))
            .to(cursorRef.current, {
              x: 42,
              y: 38,
              duration: 1.15,
              ease: 'power3.inOut',
            })
            .to(selectionRingRef.current, {
              scale: 1,
              opacity: 1,
              x: 0,
              y: 0,
              width: '72%',
              height: '44px',
              duration: 0.35,
              ease: 'power2.out',
            })
            .to(cursorRef.current, { scale: 0.86, duration: 0.1, yoyo: true, repeat: 1 })
            .call(() => setCursorStep('Tokens'))
            .to(cursorRef.current, {
              x: -36,
              y: 162,
              duration: 1.2,
              ease: 'power3.inOut',
            })
            .to(selectionRingRef.current, { opacity: 0, duration: 0.25 }, '<')
            .to(cursorRef.current, { scale: 0.86, duration: 0.1, yoyo: true, repeat: 1 })
            .call(() => setCursorStep('Code'))
            .to(cursorRef.current, {
              x: 245,
              y: 12,
              duration: 1.25,
              ease: 'power3.inOut',
            })
            .to(cursorRef.current, { scale: 0.86, duration: 0.1, yoyo: true, repeat: 1 })
            .call(() => setCursorStep('Publish'))
            .to(cursorRef.current, {
              x: 84,
              y: 132,
              duration: 1.1,
              ease: 'power3.inOut',
            })
            .to(cursorRef.current, { scale: 0.86, duration: 0.1, yoyo: true, repeat: 1 });
        }
      }, stage);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Ripple pulse on accent switch
  const handleAccentChange = (idx: number) => {
    setAccentIdx(idx);
    if (!layerUiRef.current) return;
    gsap.fromTo(
      layerUiRef.current,
      { scale: 0.975 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.55)' }
    );
  };

  return (
    <div
      ref={stageRef}
      className="gsap-hero-console relative w-full flex flex-col items-center select-none"
    >
      {/* Ambient Radial Aura Behind 3D Stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-55 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 52% 48%, ${accent.glow}, transparent 68%)`,
        }}
      />

      {/* 3D Spatial Viewport */}
      <div
        className="relative w-full h-[330px] sm:h-[365px] flex items-center justify-center"
        style={{ perspective: '1150px' }}
      >
        <div
          ref={tiltWrapRef}
          className="relative w-full max-w-[430px] h-[250px] sm:h-[268px]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* LAYER 1 (Back): Wireframe Blueprint & Live Bezier Path */}
          <div
            className="gsap-3d-entry absolute inset-0 rounded-2xl border bg-[#06152F]/75 backdrop-blur-sm overflow-hidden"
            style={{
              transform: 'translateZ(-42px) translate(-8px, 12px)',
              borderColor: `${accent.primary}40`,
              boxShadow: `0 24px 60px -20px ${accent.glow}`,
            }}
            aria-hidden="true"
          >
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage: `linear-gradient(to right, ${accent.primary}22 1px, transparent 1px), linear-gradient(to bottom, ${accent.primary}22 1px, transparent 1px)`,
                backgroundSize: '26px 26px',
              }}
            />
            <svg viewBox="0 0 420 260" className="absolute inset-0 w-full h-full">
              <path
                ref={penLineRef}
                d="M 24 210 C 110 40, 220 240, 396 46"
                fill="none"
                stroke={accent.primary}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="24" cy="210" r="3.5" fill={accent.primary} />
              <circle cx="396" cy="46" r="3.5" fill={accent.primary} />
            </svg>
            <div
              className="absolute bottom-2.5 left-3 font-mono text-[10px] tracking-widest uppercase"
              style={{ color: accent.primary }}
            >
              01 · Grid &amp; Bezier System
            </div>
          </div>

          {/* LAYER 2 (Center): Frosted Glass Interactive Website Canvas */}
          <div
            ref={layerUiRef}
            className="gsap-3d-entry relative w-full h-full rounded-2xl border border-white/25 bg-[#081A38]/88 backdrop-blur-xl p-4 flex flex-col justify-between shadow-[0_30px_70px_-15px_rgba(0,0,0,0.65)]"
            style={{ transform: 'translateZ(0px)' }}
          >
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/12">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span
                  className="w-2.5 h-2.5 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: accent.primary }}
                />
              </div>
              <div className="px-3 py-0.5 rounded-full bg-white/8 border border-white/10 font-mono text-[10px] text-slate-300">
                product.eliteinfotec.ui
              </div>
              <span
                className="font-mono text-[10px] font-semibold transition-colors duration-500"
                style={{ color: accent.primary }}
              >
                1440px
              </span>
            </div>

            {/* Miniature Crafted UI Layout */}
            <div className="relative flex-1 flex flex-col justify-center gap-3 py-3">
              {/* Animated Figma Selection Bounding Box */}
              <div
                ref={selectionRingRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-0 rounded-md border border-dashed opacity-0"
                style={{
                  borderColor: accent.primary,
                  boxShadow: `0 0 0 1px ${accent.glow}`,
                }}
              >
                <span
                  className="absolute -top-1 -left-1 w-2 h-2 bg-white border"
                  style={{ borderColor: accent.primary }}
                />
                <span
                  className="absolute -top-1 -right-1 w-2 h-2 bg-white border"
                  style={{ borderColor: accent.primary }}
                />
                <span
                  className="absolute -bottom-1 -left-1 w-2 h-2 bg-white border"
                  style={{ borderColor: accent.primary }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-2 h-2 bg-white border"
                  style={{ borderColor: accent.primary }}
                />
              </div>

              <div className="space-y-1.5 pl-1">
                <div
                  className="h-2 w-16 rounded-full opacity-90 transition-colors duration-500"
                  style={{ backgroundColor: accent.primary }}
                />
                <div className="h-4 w-4/5 rounded bg-white/95" />
                <div className="h-4 w-3/5 rounded bg-white/45" />
                <div className="h-2 w-11/12 rounded bg-white/15 mt-2" />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="rounded-lg bg-white/7 border border-white/12 p-2.5 flex flex-col gap-1.5">
                  <div
                    className="w-5 h-5 rounded-md opacity-85 transition-colors duration-500"
                    style={{ backgroundColor: accent.soft, border: `1px solid ${accent.primary}80` }}
                  />
                  <div className="h-1.5 w-3/4 rounded bg-white/55" />
                  <div className="h-1 w-full rounded bg-white/20" />
                </div>
                <div className="rounded-lg bg-white/7 border border-white/12 p-2.5 flex flex-col gap-1.5">
                  <div
                    className="w-5 h-5 rounded-md opacity-85 transition-colors duration-500"
                    style={{ backgroundColor: accent.soft, border: `1px solid ${accent.primary}80` }}
                  />
                  <div className="h-1.5 w-4/5 rounded bg-white/55" />
                  <div className="h-1 w-2/3 rounded bg-white/20" />
                </div>
                <div className="rounded-lg bg-white/7 border border-white/12 p-2.5 flex flex-col justify-between">
                  <div className="relative overflow-hidden h-7 w-full rounded-md flex items-center justify-center font-headline text-[9px] font-bold text-[#00112D] transition-colors duration-500"
                    style={{ backgroundColor: accent.primary }}
                  >
                    <span className="relative z-10">LAUNCH</span>
                    <span
                      aria-hidden="true"
                      className="gsap-cta-shimmer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent -skew-x-12"
                    />
                  </div>
                  <div className="h-1 w-4/5 rounded bg-white/25 mx-auto" />
                </div>
              </div>
            </div>

            {/* Canvas Bottom Spec */}
            <div className="flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[10px] text-slate-300">
              <span>Interactive Prototype · Responsive</span>
              <span style={{ color: accent.primary }}>60 FPS</span>
            </div>

            {/* Autonomous Designer Cursor */}
            <div
              ref={cursorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 z-30 flex items-start gap-1 will-change-transform"
              style={{ transform: 'translate(160px, 90px)' }}
            >
              <MousePointer2
                className="w-4 h-4 fill-current drop-shadow-lg transition-colors duration-500"
                style={{ color: accent.primary }}
              />
              <span
                className="px-1.5 py-0.5 rounded font-mono text-[9px] font-bold text-[#00112D] shadow-md whitespace-nowrap transition-colors duration-500"
                style={{ backgroundColor: accent.primary }}
              >
                {cursorStep}
              </span>
            </div>
          </div>

          {/* LAYER 3 (Floating Top-Right): Code Shard Satellite */}
          <div
            className="gsap-3d-entry gsap-float-slow absolute -top-7 -right-3 sm:-right-7 w-[178px] sm:w-[196px] rounded-xl bg-[#020A18]/95 border border-white/20 p-3 shadow-2xl backdrop-blur-md"
            style={{ transform: 'translateZ(44px) translate(14px, -14px)' }}
          >
            <div className="flex items-center justify-between gap-1 pb-1.5 border-b border-white/10 mb-2">
              <div className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" style={{ color: accent.primary }} aria-hidden="true" />
                <span className="font-mono text-[10px] text-white font-semibold">component.tsx</span>
              </div>
              <span className="font-mono text-[9px] text-slate-400">TS</span>
            </div>
            <div className="space-y-1.5 font-mono text-[9.5px] leading-tight">
              <div className="gsap-code-pulse flex items-center gap-1">
                <span style={{ color: accent.primary }}>motion</span>
                <span className="text-slate-300">=&#123;gsap&#125;</span>
              </div>
              <div className="gsap-code-pulse flex items-center gap-1 pl-2">
                <span className="text-slate-400">accent:</span>
                <span className="text-white">{accent.hexLabel}</span>
              </div>
              <div className="gsap-code-pulse h-1.5 w-4/5 rounded bg-white/15" />
              <div className="gsap-code-pulse h-1.5 w-3/5 rounded bg-white/10" />
            </div>
          </div>

          {/* LAYER 4 (Floating Bottom-Left): Interactive Color & Token Card */}
          <div
            className="gsap-3d-entry gsap-float-alt absolute -bottom-7 -left-3 sm:-left-7 rounded-xl bg-[#0A1F3F]/95 border border-white/20 p-3 shadow-2xl backdrop-blur-md flex flex-col gap-2"
            style={{ transform: 'translateZ(38px) translate(-14px, 10px)' }}
          >
            <div className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5" style={{ color: accent.primary }} aria-hidden="true" />
              <span className="font-mono text-[10px] text-white font-semibold">Design System</span>
            </div>
            <div className="flex items-center gap-2">
              {ACCENT_THEMES.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleAccentChange(idx)}
                  aria-label={`Preview ${t.label} accent theme`}
                  className={`w-6 h-6 rounded-full border-2 transition-transform duration-200 cursor-pointer hover:scale-110 ${
                    idx === accentIdx ? 'border-white scale-110' : 'border-white/25'
                  }`}
                  style={{
                    backgroundColor: t.primary,
                    boxShadow: idx === accentIdx ? `0 0 12px ${t.glow}` : 'none',
                  }}
                />
              ))}
            </div>
            <span className="font-body text-[10px] text-slate-300">Click to re-theme live</span>
          </div>

          {/* LAYER 5 (Floating Bottom-Right): Output Badge */}
          <div
            className="gsap-3d-entry gsap-float-slow absolute -bottom-4 -right-2 sm:-right-4 rounded-xl bg-white text-[#00112D] px-3 py-2 shadow-xl flex items-center gap-2"
            style={{ transform: 'translateZ(56px) translate(8px, 8px)' }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#00112D]"
              style={{ color: accent.primary }}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <div className="font-headline text-xs font-bold tabular-nums">99 / 100</div>
              <div className="font-body text-[9.5px] text-slate-600 font-medium">Core Vitals</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
