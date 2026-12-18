'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectField } from '@/data/eliteData';
import { CaseStudySvgGraphic } from './ArchitectureSvgs';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface CaseStudyDetailGalleryProps {
  field: ProjectField;
  title: string;
  region: string;
  metric: string;
  stack: string[];
  gallery: [string, string][];
}

export default function CaseStudyDetailGallery({
  field,
  title,
  region,
  metric,
  stack,
  gallery,
}: CaseStudyDetailGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentPair = gallery[activeIdx] || gallery[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[480/270] rounded-2xl overflow-hidden border border-light-outline-variant bg-light-primary">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="w-full h-full"
          >
            <CaseStudySvgGraphic
              field={field}
              title={title}
              region={region}
              metric={metric}
              stack={stack}
              screenIndex={activeIdx}
              caption={currentPair?.[1]}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {gallery.map(([, caption], idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={`${caption}-${idx}`}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 flex flex-col bg-light-surface-container-lowest ${
                isSelected
                  ? 'border-2 border-light-primary shadow-xs'
                  : 'border-light-outline-variant opacity-80 hover:opacity-100 hover:border-light-primary'
              }`}
            >
              <div className="aspect-[480/270] w-full shrink-0 overflow-hidden bg-light-primary">
                <CaseStudySvgGraphic
                  field={field}
                  title={title}
                  region={region}
                  metric={metric}
                  stack={stack}
                  screenIndex={idx}
                  caption={caption}
                />
              </div>
              <div className="px-3 py-2 border-t border-light-outline-variant">
                <span className="font-mono text-[11px] font-medium text-light-on-surface line-clamp-1">
                  {caption}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
