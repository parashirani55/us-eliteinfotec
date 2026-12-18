'use client';

import { useMemo, useState } from 'react';
import {
  ChevronDown,
  FileText,
  Filter,
  MessageCircle,
  MessagesSquare,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  FAQ_KEYWORDS,
  FaqCategory,
  whatsappUrl,
} from '@/data/eliteData';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import SiteFooter from './SiteFooter';

interface FaqAndFooterSectionProps {
  drawerOpen: boolean;
  drawerTopic: string;
  onOpenDrawer: (topic: string) => void;
  onCloseDrawer: () => void;
  onSelectDrawerTopic: (topic: string) => void;
}

export default function FaqAndFooterSection({
  drawerOpen,
  drawerTopic,
  onOpenDrawer,
  onCloseDrawer,
  onSelectDrawerTopic,
}: FaqAndFooterSectionProps) {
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
    <>
      {/* 13. FAQ WITH CATEGORY TABS & MULTI-KEYWORD FILTERS */}
      <section
        id="faq"
        className="py-14 sm:py-20 bg-light-surface-container-low border-t border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-7">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                FREQUENTLY ASKED QUESTIONS · SEARCH BY TOPIC OR KEYWORD
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                Everything US Founders &amp; CTOs Ask Before Starting
              </h2>
            </div>
            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-md">
              Switch tabs or combine multiple keywords below to explore answers on dedicated
              developers, USD pricing, US IP protection, and 48-hour onboarding.
            </p>
          </Reveal>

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
                      layoutId="faq-cat-tab"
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

          {/* FAQ Accordion List (Single Open at a Time) */}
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
                        <span className="font-mono text-xs text-light-secondary">
                          {item.catLabel}
                        </span>
                        <h3 className="font-headline text-base font-semibold text-light-on-surface">
                          {item.q}
                        </h3>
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
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-base font-semibold text-light-on-surface">
                Need a custom technical, legal, or pricing breakdown?
              </span>
              <span className="font-body text-sm text-light-on-surface-variant">
                Speak directly with our Principal Architect or request our standard US Mutual NDA in
                under 10 minutes.
              </span>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 shrink-0 w-full md:w-auto">
              <a
                href="#discovery-form"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Request NDA &amp; Proposal</span>
              </a>
              <a
                href={whatsappUrl(
                  'Hi EliteInfotec, I have a question about hiring a dedicated engineering squad.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />

      {/* Floating Conversation Launcher */}
      <button
        type="button"
        onClick={() =>
          drawerOpen ? onCloseDrawer() : onOpenDrawer('Quick Consultation')
        }
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-full bg-light-secondary text-light-on-secondary font-body text-xs sm:text-sm font-semibold shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl whitespace-nowrap"
      >
        <MessagesSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Start Conversation</span>
      </button>

      {/* Interactive Live Conversation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            role="dialog"
            aria-label="US Engineering Desk Conversation"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="fixed bottom-16 sm:bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] max-w-sm bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-xl"
          >
            <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
              <span className="font-headline text-base font-semibold text-light-on-surface">
                US Engineering Desk
              </span>
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close conversation"
                className="w-10 h-10 -mr-2 inline-flex items-center justify-center rounded text-light-on-surface-variant hover:text-light-on-surface"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-sm text-light-on-surface-variant">
              {drawerTopic
                ? `Topic: ${drawerTopic} · Avg reply under 10 minutes.`
                : 'Choose a quick topic or message our solutions lead directly:'}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {[
                ['Estimate my SaaS build', 'Estimate my SaaS build'],
                ['Request US NDA & contract', 'Request US NDA'],
                ['Check developer availability', 'Developer availability'],
              ].map(([topic, label]) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => onSelectDrawerTopic(topic)}
                  className="min-h-[36px] px-3 py-1.5 rounded-md bg-light-surface-container-low border border-light-outline-variant font-body text-xs text-light-on-surface hover:border-light-primary transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            <a
              href={whatsappUrl(
                drawerTopic
                  ? `Hi EliteInfotec, I'd like help with: ${drawerTopic}`
                  : 'Hi EliteInfotec, I would like to discuss a dedicated engineering squad.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 text-center whitespace-normal sm:whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Continue on WhatsApp (+91 812 823 4673)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
