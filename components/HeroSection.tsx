'use client';

import { useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Info, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { TRUST_ITEMS, whatsappUrl } from '@/data/eliteData';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

export default function HeroSection() {
  const [activeLoopNode, setActiveLoopNode] = useState<'sync' | 'build'>('sync');

  return (
    <section className="relative bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20 overflow-x-clip">
      {/* Soft top architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-light-secondary-container/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 flex flex-col justify-between items-start gap-6 py-1"
          >
            <div className="flex flex-col items-start gap-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-light-secondary shrink-0" aria-hidden="true" />
                <span className="font-mono text-xs font-medium tracking-[0.6px] text-light-secondary uppercase">
                  United States · EST / CST / PST Overlap
                </span>
              </div>

              <h1 className="font-headline text-[32px] leading-[38px] sm:text-[46px] sm:leading-[52px] lg:text-[54px] lg:leading-[60px] tracking-[-0.8px] sm:tracking-[-1.3px] font-bold text-light-on-surface text-balance">
                Hire Dedicated Senior Software Engineers in 48 Hours
              </h1>

              <p className="font-body text-sm sm:text-base leading-[24px] sm:leading-[27px] text-light-on-surface-variant max-w-prose text-pretty">
                Custom software development, dedicated developers, and SaaS engineering for US
                founders and CTOs at $15–$20/hr USD with guaranteed time zone overlap and 100% IP ownership.
              </p>
            </div>

            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappUrl("Hi EliteInfotec, I'd like to discuss a software project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 px-6 min-h-[48px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#discovery-form"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-sm font-semibold hover:border-light-primary hover:bg-light-surface transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 shrink-0 text-light-primary" aria-hidden="true" />
                <span>Book Free 30-Min Call</span>
              </a>
            </div>
          </motion.div>

          {/* Right: 24-Hour Delivery Loop Interactive Console */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-outline-variant/70">
              <div className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-light-secondary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-light-secondary" />
                </span>
                <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-secondary">
                  24-HOUR DELIVERY LOOP
                </span>
              </div>
              <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums">
                48-HR START
              </span>
            </div>

            <svg
              viewBox="0 0 420 220"
              preserveAspectRatio="xMidYMid meet"
              className="w-full aspect-[420/220] h-auto block shrink-0"
              role="img"
              aria-label="24-hour continuous engineering cycle between your team and EliteInfotec engineers"
            >
              <defs>
                <marker
                  id="arrowTeal"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#006A6A" />
                </marker>
                <marker
                  id="arrowNavy"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E264A" />
                </marker>
              </defs>
              <rect
                x="4"
                y="4"
                width="412"
                height="212"
                rx="10"
                fill="#FAF9FC"
                stroke="#E1E2EB"
                strokeWidth="1"
              />

              {/* Animated Flow Paths */}
              <path
                d="M 192 58 C 272 58, 310 82, 310 116"
                fill="none"
                stroke="#006A6A"
                strokeWidth="2"
                className="svg-flow-line"
                markerEnd="url(#arrowTeal)"
              />
              <path
                d="M 228 164 C 148 164, 110 140, 110 102"
                fill="none"
                stroke="#0E264A"
                strokeWidth="2"
                className="svg-flow-line"
                markerEnd="url(#arrowNavy)"
              />

              {/* Node 1: Your Workday */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveLoopNode('sync')}
                onClick={() => setActiveLoopNode('sync')}
              >
                <rect
                  x="22"
                  y="24"
                  width="170"
                  height="72"
                  rx="8"
                  fill="#FFFFFF"
                  stroke={activeLoopNode === 'sync' ? '#006A6A' : '#0E264A'}
                  strokeWidth={activeLoopNode === 'sync' ? '2' : '1.5'}
                />
                <circle cx="36" cy="44" r="4" fill="#006A6A" />
                <text
                  x="46"
                  y="48"
                  className="font-headline"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="#1B1B1E"
                >
                  Your Workday Sync
                </text>
                <text x="34" y="68" className="font-body" fontSize="10" fill="#44474E">
                  4-Hr Live Overlap
                </text>
                <text x="34" y="84" className="font-headline" fontSize="10" fill="#006A6A">
                  Specs &amp; Daily Demos
                </text>
              </g>

              {/* Node 2: Overnight Build */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setActiveLoopNode('build')}
                onClick={() => setActiveLoopNode('build')}
              >
                <rect
                  x="228"
                  y="124"
                  width="170"
                  height="72"
                  rx="8"
                  fill="#0E264A"
                  stroke={activeLoopNode === 'build' ? '#7FF5F4' : '#00112D'}
                  strokeWidth={activeLoopNode === 'build' ? '2' : '1.5'}
                />
                <circle cx="242" cy="144" r="4" fill="#7FF5F4" />
                <text
                  x="251"
                  y="148"
                  className="font-headline"
                  fontSize="10.5"
                  fontWeight="600"
                  fill="#FFFFFF"
                >
                  Overnight Build &amp; QA
                </text>
                <text x="240" y="168" className="font-body" fontSize="10" fill="#B2C7F4">
                  50–70% Cost Saved
                </text>
                <text x="240" y="184" className="font-headline" fontSize="10" fill="#7FF5F4">
                  Code Ready by Morning
                </text>
              </g>

              {/* Center Label */}
              <rect x="150" y="96" width="120" height="28" rx="6" fill="#7FF5F4" />
              <text
                x="210"
                y="114"
                textAnchor="middle"
                className="font-body"
                fontSize="10.5"
                fontWeight="600"
                fill="#004F4F"
              >
                2× FASTER
              </text>
            </svg>

            <div className="pt-2.5 border-t border-light-outline-variant/80 flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-xs text-light-on-surface-variant">
                WhatsApp Desk:{' '}
                <strong className="text-light-on-surface tabular-nums">+91 812 823 4673</strong>
              </span>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-xs font-semibold text-light-secondary hover:underline whitespace-nowrap shrink-0"
              >
                Message Now →
              </a>
            </div>
          </motion.div>
        </div>

        {/* Trust Strip with Interactive Tooltips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 pt-6 border-t border-light-outline-variant"
        >
          {TRUST_ITEMS.map((item, idx) => {
            const align = idx === 0 ? 'left' : idx === TRUST_ITEMS.length - 1 ? 'right' : 'center';
            return (
              <TrustTooltip
                key={item.id}
                fullWidth
                align={align}
                placement="top"
                eyebrow="VERIFIED GUARANTEE"
                content={item.tooltip}
                className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="flex items-center justify-between sm:justify-start gap-2.5 min-h-[44px] w-full">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2
                      className="w-5 h-5 text-light-secondary shrink-0 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="font-body text-sm text-light-on-surface border-b border-dotted border-light-outline/80 group-hover:text-light-primary transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <Info
                    className="w-3.5 h-3.5 text-light-on-surface-variant/70 group-hover:text-light-secondary shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </TrustTooltip>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
