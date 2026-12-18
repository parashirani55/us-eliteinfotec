'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, FileText, Filter, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FAQ_KEYWORDS,
  FaqCategory,
  whatsappUrl,
} from '@/data/eliteData';
import { EASE_OUT_EXPO, TabHighlight } from './MotionPrimitives';

export default function FaqExplorer() {
  const [activeTab, setActiveTab] = useState<FaqCategory>('all');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const catMatch = activeTab === 'all' || item.cat === activeTab;
      if (!catMatch) return false;
      if (selectedKeywords.length === 0) return true;
      return selectedKeywords.some((kw) => item.keywords.includes(kw));
    });
  }, [activeTab, selectedKeywords]);

  const toggleKeyword = (kw: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(kw) ? prev.filter((item) => item !== kw) : [...prev, kw]
    );
  };

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-7">
      {/* Category Tabs */}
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

      {/* Multi-Keyword Filter Bar */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span className="font-mono text-xs text-light-on-surface uppercase">
              Filter by Keywords (Select Multiple)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              Showing {filteredFaqs.length} of {FAQ_ITEMS.length} questions
            </span>
            {selectedKeywords.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedKeywords([])}
                className="font-mono text-xs text-light-secondary hover:underline"
              >
                Clear keywords
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {FAQ_KEYWORDS.map((kw) => {
            const active = selectedKeywords.includes(kw);
            return (
              <button
                key={kw}
                type="button"
                onClick={() => toggleKeyword(kw)}
                className={`min-h-[36px] px-3 py-1.5 rounded-md border font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-on-surface'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {kw}
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Accordion List (Single Open) */}
      <div className="flex flex-col gap-3 sm:gap-4">
        {filteredFaqs.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 text-center flex flex-col items-center gap-3">
            <p className="font-body text-sm text-light-on-surface-variant">
              No questions match this tab and keyword combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setSelectedKeywords([]);
              }}
              className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-sm font-semibold"
            >
              Reset Keyword Filters
            </button>
          </div>
        ) : (
          filteredFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`bg-light-surface-container-lowest border rounded-xl overflow-hidden transition-colors ${
                  isOpen ? 'border-light-primary shadow-xs' : 'border-light-outline-variant'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-light-surface-container-low/50 transition-colors"
                >
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-xs text-light-secondary">{item.catLabel}</span>
                    <h2 className="font-headline text-base font-semibold text-light-on-surface">
                      {item.q}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-light-primary shrink-0 mt-0.5 transition-transform duration-200 ${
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
                      className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-light-outline-variant flex flex-col gap-3"
                    >
                      <p className="font-body text-sm leading-[23px] text-light-on-surface-variant">
                        {item.a}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        {item.keywords.map((k, kIdx) => {
                          const matched = selectedKeywords.includes(k);
                          return (
                            <span
                              key={k}
                              className={
                                matched
                                  ? 'font-semibold text-light-secondary'
                                  : 'text-light-on-surface-variant'
                              }
                            >
                              {kIdx > 0 ? '· ' : ''}
                              {k}
                            </span>
                          );
                        })}
                      </div>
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
