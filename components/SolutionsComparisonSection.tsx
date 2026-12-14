'use client';

import { useState } from 'react';
import { COMPARISON_ROWS, SOLUTION_CARDS, SolutionKey, whatsappUrl } from '@/data/eliteData';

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
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
                CUSTOM SOFTWARE SERVICES
              </span>
              <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
                Software Engineering Solutions for Growing Companies
              </h2>
            </div>

            {/* Interactive Challenge Filter Controls */}
            <div
              className="flex sm:inline-flex flex-wrap items-center gap-1 bg-light-surface-container-low p-1 rounded border border-light-outline-variant w-full sm:w-auto"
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
                    className={`min-h-[40px] px-3 py-1.5 rounded-sm font-body text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant'
                        : 'text-light-on-surface-variant hover:text-light-on-surface border border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2x2 Challenge -> Solution Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSolutions.map((card) => (
              <article
                key={card.key}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-light-primary transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-xs font-medium tracking-[0.4px] text-light-on-surface-variant">
                      {card.challenge}
                    </span>
                    <span className="font-mono text-xs font-semibold text-light-secondary shrink-0">
                      {card.metric}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl leading-[28px] font-semibold text-light-on-surface">
                    {card.title}
                  </h3>
                  <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
                    {card.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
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
          </div>
        </div>
      </section>

      {/* 6. Comparative Advantage Matrix */}
      <section
        id="comparison"
        className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium tracking-[0.4px] text-light-primary">
              COST &amp; QUALITY COMPARISON
            </span>
            <h2 className="font-headline text-[24px] leading-[30px] sm:text-[36px] sm:leading-[44px] tracking-[-0.5px] font-semibold text-light-on-surface">
              Dedicated Offshore Team vs. Local Agency &amp; Freelancers
            </h2>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-mono text-light-on-surface-variant md:hidden">
              <span>Swipe horizontally to compare all columns →</span>
            </div>
            <div className="overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-xl">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                    <th className="sticky left-0 z-10 bg-light-surface-container-low py-3 px-3 sm:py-4 sm:px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface border-r border-light-outline-variant md:border-r-0">
                      Feature / Metric
                    </th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      US Domestic Agency
                    </th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      Freelance Platforms
                    </th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 font-headline text-sm sm:text-base font-semibold text-light-on-surface-variant">
                      Traditional Offshore
                    </th>
                    <th className="py-3 px-3 sm:py-4 sm:px-4 font-headline text-sm sm:text-base font-semibold text-light-on-primary bg-light-primary-container">
                      EliteInfotec (US Model)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="sticky left-0 z-10 bg-light-surface-container-lowest py-3 px-3 sm:py-4 sm:px-4 font-title text-sm sm:text-base font-semibold text-light-on-surface border-r border-light-outline-variant md:border-r-0">
                        {row.feature}
                      </td>
                      <td
                        className={`py-3 px-3 sm:py-4 sm:px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.usAgency}
                      </td>
                      <td
                        className={`py-3 px-3 sm:py-4 sm:px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.freelance}
                      </td>
                      <td
                        className={`py-3 px-3 sm:py-4 sm:px-4 text-light-on-surface-variant ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.offshore}
                      </td>
                      <td
                        className={`py-3 px-3 sm:py-4 sm:px-4 font-label font-semibold text-light-secondary bg-light-surface-container-low ${
                          row.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {row.elite}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
