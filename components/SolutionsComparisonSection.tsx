'use client';

import { useState } from 'react';
import { Info } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPARISON_ROWS, SOLUTION_CARDS, SolutionKey, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { EASE_OUT_EXPO, Reveal, TabHighlight } from './MotionPrimitives';
import TrustTooltip from './TrustTooltip';

const SOLUTION_FILTERS: { key: SolutionKey; label: string }[] = [
  { key: 'all', label: 'All (4)' },
  { key: 'cost', label: 'Cost' },
  { key: 'speed', label: 'Velocity' },
  { key: 'legacy', label: 'Legacy Scale' },
  { key: 'qa', label: 'QA & Bugs' },
];

export default function SolutionsComparisonSection() {
  const [filter, setFilter] = useState<SolutionKey>('all');

  const visibleSolutions =
    filter === 'all' ? SOLUTION_CARDS : SOLUTION_CARDS.filter((c) => c.key === filter);

  return (
    <>
      {/* 5. Tailored Solutions Track (Interactive Challenge-to-Solution Grid) */}
      <section
        id="solutions"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
                CUSTOM SOFTWARE SERVICES
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
                Software Engineering Solutions for Growing Companies
              </h2>
            </div>

            {/* Interactive Challenge Filter Controls */}
            <div
              className="flex sm:inline-flex flex-wrap items-center gap-1 bg-light-surface-container-low p-1 rounded-lg border border-light-outline-variant w-full sm:w-auto"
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
                    onClick={() => setFilter(item.key)}
                    className={`relative min-h-[40px] px-3 py-1.5 rounded-md font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {active && (
                      <TabHighlight
                        layoutId="solutions-filter-tab"
                        className="absolute inset-0 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* 2x2 Challenge -> Solution Cards */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {visibleSolutions.map((card) => (
                <article
                  key={card.key}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-light-primary"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-on-surface-variant">
                        {card.challenge}
                      </span>
                      <TrustTooltip
                        align="right"
                        eyebrow="VERIFIED OUTCOME"
                        content={getVerbalization(card.metric)}
                        className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-light-secondary shrink-0 border-b border-dotted border-light-secondary/60 pb-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" aria-hidden="true" />
                          <span>{card.metric}</span>
                          <Info className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                        </span>
                      </TrustTooltip>
                    </div>
                    <h3 className="font-headline text-xl leading-[28px] font-semibold text-light-on-surface">
                      {card.title}
                    </h3>
                    <p className="font-body text-sm leading-[23px] text-light-on-surface-variant">
                      {card.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-light-primary">
                      {card.stack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-1.5">
                          {idx > 0 && (
                            <span className="text-light-outline" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                    <a
                      href={whatsappUrl(card.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-xs font-semibold text-light-secondary hover:underline shrink-0 whitespace-nowrap"
                    >
                      Solve on WhatsApp →
                    </a>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. Comparative Advantage Matrix */}
      <section
        id="comparison"
        className="py-14 sm:py-20 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
          <Reveal className="flex flex-col gap-1.5">
            <span className="font-mono text-xs font-medium tracking-[0.5px] text-light-secondary uppercase">
              COST &amp; QUALITY COMPARISON
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] sm:text-[36px] sm:leading-[44px] tracking-[-0.6px] font-semibold text-light-on-surface">
              Dedicated Offshore Team vs. Local Agency &amp; Freelancers
            </h2>
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-mono text-light-on-surface-variant md:hidden">
              <span>Swipe horizontally to compare all columns →</span>
            </div>
            <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl shadow-xs">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th className="sticky left-0 z-10 bg-light-surface-container-low py-3.5 px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface border-r border-light-outline-variant md:border-r-0">
                      Feature / Metric
                    </th>
                    <th className="py-3.5 px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      US Domestic Agency
                    </th>
                    <th className="py-3.5 px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      Freelance Platforms
                    </th>
                    <th className="py-3.5 px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      Traditional Offshore
                    </th>
                    <th className="py-3.5 px-4 font-headline text-sm sm:text-base font-semibold text-light-on-primary bg-light-primary">
                      EliteInfotec (US Model)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-light-surface-container-low/50 transition-colors">
                      <td className="sticky left-0 z-10 bg-light-surface-container-lowest py-3.5 px-4 font-title text-sm sm:text-base font-semibold text-light-on-surface border-r border-light-outline-variant md:border-r-0">
                        <TrustTooltip
                          portal
                          align="left"
                          eyebrow="EVALUATION CRITERIA"
                          content={getVerbalization(row.feature)}
                          className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <span className="inline-flex items-center gap-1.5 border-b border-dotted border-light-outline/80">
                            <span>{row.feature}</span>
                            <Info className="w-3.5 h-3.5 text-light-on-surface-variant/70 shrink-0" aria-hidden="true" />
                          </span>
                        </TrustTooltip>
                      </td>
                      <td
                        className={`py-3.5 px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.usAgency}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.freelance}
                      </td>
                      <td
                        className={`py-3.5 px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.offshore}
                      </td>
                      <td
                        className={`py-3.5 px-4 font-label font-semibold text-light-secondary bg-light-secondary-container/20 ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        <TrustTooltip
                          portal
                          align="right"
                          eyebrow={`ELITEINFOTEC · ${row.feature}`}
                          content={`${row.elite}: ${getVerbalization(row.feature)}`}
                          className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <span className="inline-flex items-center gap-1.5 border-b border-dotted border-light-secondary/60">
                            <span>{row.elite}</span>
                            <Info className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                          </span>
                        </TrustTooltip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
