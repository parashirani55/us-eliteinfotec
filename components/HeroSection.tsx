'use client';

import { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle } from 'lucide-react';
import { TRUST_ITEMS, whatsappUrl } from '@/data/eliteData';

export default function HeroSection() {
  const [openTip, setOpenTip] = useState<string | null>(null);

  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-5 sm:gap-6">
            <span className="inline-flex items-center px-3 py-1 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-xs font-medium tracking-[0.4px]">
              UNITED STATES · EST / CST / PST OVERLAP
            </span>

            <h1 className="font-headline text-[30px] leading-[36px] sm:text-[44px] sm:leading-[50px] lg:text-[52px] lg:leading-[58px] tracking-[-0.6px] sm:tracking-[-1.2px] font-bold text-light-on-surface text-balance">
              Hire Dedicated Senior Software Engineers in 48 Hours
            </h1>

            <p className="font-body text-sm sm:text-base leading-[24px] sm:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
              Custom software development, dedicated developers, and SaaS engineering for US
              founders and CTOs at $15–$20/hr USD with guaranteed time zone overlap and 100% IP ownership.
            </p>



            <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappUrl("Hi EliteInfotec, I'd like to discuss a software project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded bg-light-secondary text-light-on-secondary font-body text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 hover:opacity-95 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="#discovery-form"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-body text-sm font-semibold hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0"
              >
                <Calendar className="w-5 h-5 shrink-0 text-light-primary" aria-hidden="true" />
                <span>Book Free 30-Min Call</span>
              </a>
            </div>
          </div>

          {/* Right: 24-Hour Delivery Visualization */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-secondary">
                24-HOUR DELIVERY LOOP
              </span>
              <span className="font-mono text-xs font-medium text-light-on-surface-variant tabular-nums">
                48-HR START
              </span>
            </div>

            <svg
              viewBox="0 0 420 220"
              className="w-full h-auto"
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
              <rect
                x="22"
                y="24"
                width="170"
                height="72"
                rx="8"
                fill="#FFFFFF"
                stroke="#0E264A"
                strokeWidth="1.5"
              />
              <circle cx="38" cy="44" r="4" fill="#006A6A" />
              <text
                x="48"
                y="48"
                fontFamily="sans-serif"
                fontSize="12"
                fontWeight="600"
                fill="#1B1B1E"
              >
                Your Workday Sync
              </text>
              <text x="34" y="68" fontFamily="monospace" fontSize="10" fill="#44474E">
                4-Hr Live Overlap
              </text>
              <text x="34" y="84" fontFamily="sans-serif" fontSize="10" fill="#006A6A">
                Specs &amp; Daily Demos
              </text>

              {/* Node 2: Overnight Build */}
              <rect
                x="228"
                y="124"
                width="170"
                height="72"
                rx="8"
                fill="#0E264A"
                stroke="#00112D"
                strokeWidth="1.5"
              />
              <circle cx="244" cy="144" r="4" fill="#7FF5F4" />
              <text
                x="254"
                y="148"
                fontFamily="sans-serif"
                fontSize="12"
                fontWeight="600"
                fill="#FFFFFF"
              >
                Overnight Build &amp; QA
              </text>
              <text x="240" y="168" fontFamily="monospace" fontSize="10" fill="#B2C7F4">
                50–70% Cost Saved
              </text>
              <text x="240" y="184" fontFamily="sans-serif" fontSize="10" fill="#7FF5F4">
                Code Ready by Morning
              </text>

              {/* Center Label */}
              <rect x="150" y="96" width="120" height="28" rx="6" fill="#7FF5F4" />
              <text
                x="210"
                y="114"
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10.5"
                fontWeight="600"
                fill="#004F4F"
              >
                2× FASTER
              </text>
            </svg>

            <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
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
          </div>
        </div>

        {/* Trust Strip with Interactive Tooltips */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-light-outline-variant">
          {TRUST_ITEMS.map((item, idx) => {
            const isOdd = idx % 2 === 1;
            const isLast = idx === TRUST_ITEMS.length - 1;
            const isOpen = openTip === item.id;
            const posCls = isLast
              ? 'left-0 sm:right-0 sm:left-auto lg:right-0 lg:left-auto'
              : isOdd
              ? 'left-0 sm:right-0 sm:left-auto lg:left-0 lg:right-auto'
              : 'left-0';

            return (
              <div
                key={item.id}
                className="relative group flex items-center gap-2 min-h-[44px] cursor-help focus:outline-none"
                tabIndex={0}
                aria-describedby={item.id}
                onClick={() => setOpenTip(isOpen ? null : item.id)}
                onBlur={() => setOpenTip(null)}
              >
                <CheckCircle2
                  className="w-5 h-5 text-light-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="font-body text-sm text-light-on-surface border-b border-dotted border-light-outline">
                  {item.label}
                </span>
                <span
                  id={item.id}
                  role="tooltip"
                  className={`pointer-events-none transition-all duration-150 absolute bottom-full ${posCls} mb-2 w-64 max-w-[calc(100vw-2rem)] p-3 rounded-lg bg-light-primary text-light-on-primary font-body text-xs leading-relaxed shadow-lg z-30 ${
                    isOpen
                      ? 'opacity-100 visible'
                      : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible'
                  }`}
                >
                  {item.tooltip}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
