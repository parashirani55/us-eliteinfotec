'use client';

import { Info } from 'lucide-react';
import { COMPARISON_ROWS } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { Reveal } from './MotionPrimitives';
import SolutionsCarousel from './SolutionsCarousel';
import TrustTooltip from './TrustTooltip';

export default function SolutionsComparisonSection() {
  return (
    <>
      {/* 5. Tailored Solutions Track (Redesigned 6-Card GSAP Image Carousel) */}
      <SolutionsCarousel />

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
