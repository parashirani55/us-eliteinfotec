'use client';

import { useState } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { IMAGES } from '@/data/eliteData';
import SafeImage from './SafeImage';

const NAV_LINKS = [
  { href: '#identity', label: 'Services' },
  { href: '#engagement', label: '48-Hr Kickoff' },
  { href: '#comparison', label: 'Comparison' },
  { href: '#calculator', label: 'Pricing' },
  { href: '#projects', label: 'Case Studies' },
  { href: '#reviews', label: 'Reviews' },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Header Announcement Banner */}
      <div className="bg-light-primary-container text-light-on-primary py-2 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-4 h-4 text-light-secondary-container shrink-0" aria-hidden="true" />
          <span className="font-label text-[11px] sm:text-xs font-medium tracking-[0.3px] sm:tracking-[0.4px] leading-snug">
            Dedicated Software Engineering Partner for USA, UK, Germany &amp; UAE | SOC2 &amp; GDPR Compliant
          </span>
        </div>
      </div>

      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          <a href="#" className="flex items-center shrink-0 min-w-0" aria-label="EliteInfotec Home">
            <div className="relative h-6 w-28 sm:w-36 flex items-center">
              <SafeImage
                src={IMAGES.logo}
                alt="EliteInfotec"
                width={144}
                height={24}
                priority
                isLogo
                className="h-5 sm:h-6 w-auto object-contain object-left"
              />
            </div>
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#discovery-form"
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 min-h-[40px] sm:min-h-[42px] rounded bg-light-primary text-light-on-primary font-body text-xs sm:text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 hover:bg-light-primary-container whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Book NDA</span>
              <span className="hidden sm:inline">Book NDA &amp; Discovery</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-light-on-surface hover:border-light-primary shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 grid grid-cols-2 gap-1.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded font-body text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
