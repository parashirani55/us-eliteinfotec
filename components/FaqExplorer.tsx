'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, FileText, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FaqCategory,
  whatsappUrl,
} from '@/data/eliteData';
import { EASE_OUT_EXPO, TabHighlight } from './MotionPrimitives';

export default function FaqExplorer() {
  const [activeTab, setActiveTab] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => activeTab === 'all' || item.cat === activeTab);
  }, [activeTab]);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-7">
      {/* Category Tabs & Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="FAQ Categories"
          className="w-full sm:w-auto flex sm:inline-flex overflow-x-auto sm:flex-wrap gap-1.5 p-1.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant self-start"
        >
          {FAQ_CATEGORIES.map((cat) => {
            const active = activeTab === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(cat.key)}
                className={`relative min-h-[40px] px-3 py-1.5 rounded-lg font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {active && (
                  <TabHighlight
                    layoutId="faq-page-tab"
                    className="absolute inset-0 rounded-lg bg-light-primary"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-light-on-surface-variant tabular-nums shrink-0">
          Showing {filteredFaqs.length} of {FAQ_ITEMS.length} questions
        </span>
      </div>

      {/* FAQ Accordion List (Single Open) */}
      <div className="flex flex-col gap-2">
        {filteredFaqs.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 text-center flex flex-col items-center gap-2.5">
            <p className="font-body text-xs text-light-on-surface-variant">
              No questions match this category.
            </p>
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className="px-3.5 py-1.5 rounded-md bg-light-primary text-light-on-primary font-body text-xs font-semibold"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`bg-light-surface-container-lowest border rounded-lg overflow-hidden transition-colors ${
                  isOpen ? 'border-light-primary shadow-xs' : 'border-light-outline-variant'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/50 transition-colors"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-mono text-[10.5px] leading-tight text-light-secondary">
                      {item.catLabel}
                    </span>
                    <h2 className="font-headline text-sm sm:text-[15px] leading-snug font-semibold text-light-on-surface">
                      {item.q}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-light-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                      className="px-4 pb-3.5 pt-2.5 border-t border-light-outline-variant"
                    >
                      <p className="font-body text-xs sm:text-[13px] leading-[20px] text-light-on-surface-variant">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })
        )}
      </div>

      {/* Bottom Support Strip */}
      <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-light-secondary-container uppercase">
            DIRECT ARCHITECT DESK
          </span>
          <h3 className="font-headline text-xl font-semibold">Have another technical or contract question?</h3>
          <p className="font-body text-sm text-light-on-primary/80">
            Speak directly with our Principal Architect or request a Mutual US NDA in under 10 minutes.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/contact"
            className="px-5 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Request NDA &amp; Proposal</span>
          </Link>
          <a
            href={whatsappUrl('Hi EliteInfotec, I have a question about hiring a dedicated engineering squad.')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
