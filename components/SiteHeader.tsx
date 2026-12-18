'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES } from '@/data/eliteData';
import SafeImage from './SafeImage';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Header Announcement Banner */}
      <div className="bg-light-primary text-light-on-primary py-2 px-4 sm:px-6 border-b border-light-primary-container">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-light-secondary-container shrink-0" aria-hidden="true" />
          <span className="font-label text-[11px] sm:text-xs font-medium tracking-[0.3px] sm:tracking-[0.4px] leading-snug">
            Dedicated Software Engineers for US Founders &amp; CTOs · EST &amp; PST Overlap · Mutual US NDA
          </span>
        </div>
      </div>

      {/* Top Site Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          <Link
            href="/"
            className="flex items-center shrink-0 min-w-0 transition-opacity hover:opacity-85"
            aria-label="EliteInfotec Home"
          >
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
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative py-1 font-body text-sm font-semibold text-light-on-surface-variant hover:text-light-primary transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-0.5 bg-light-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/#discovery-form"
              className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 min-h-[40px] sm:min-h-[42px] rounded-md bg-light-primary text-light-on-primary font-body text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-light-primary-container shadow-xs whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Book NDA</span>
              <span className="hidden sm:inline">Book NDA &amp; Discovery</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-light-outline-variant text-light-on-surface hover:border-light-primary shrink-0 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 grid grid-cols-2 gap-1.5"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] flex items-center px-3 rounded-md font-body text-sm font-semibold text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
