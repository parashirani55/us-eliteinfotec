'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GsapScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-light-secondary origin-left"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
