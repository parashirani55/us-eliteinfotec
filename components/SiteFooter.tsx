import Link from 'next/link';
import { Mail, MessageCircle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { IMAGES, whatsappUrl } from '@/data/eliteData';
import SafeImage from './SafeImage';

const COMPACT_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/hire', label: 'Hire Stacks' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-light-surface-container-lowest text-light-on-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-light-outline-variant">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
              aria-label="EliteInfotec Home"
            >
              <SafeImage
                src={IMAGES.logo}
                alt="EliteInfotec"
                width={130}
                height={24}
                isLogo
                className="h-5 sm:h-6 w-auto object-contain object-left"
              />
            </Link>
            <span className="hidden sm:inline text-light-outline" aria-hidden="true">·</span>
            <span className="font-mono text-xs text-light-on-surface-variant">
              Dedicated Software Engineers for US Teams ($15–$20/hr)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={whatsappUrl('Hi EliteInfotec, I would like to discuss a software project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-light-primary font-semibold hover:underline tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp: +91 812 823 4673</span>
            </a>
            <a
              href="mailto:info@eliteinfotec.in"
              className="inline-flex items-center gap-1.5 text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>info@eliteinfotec.in</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-xs sm:text-sm font-semibold text-light-on-surface-variant">
            {COMPACT_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-light-primary transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#discovery-form"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-xs font-semibold hover:opacity-95 transition-opacity"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Book NDA &amp; Discovery</span>
            </Link>
          </div>
        </div>

        <div className="pt-4 border-t border-light-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-body text-xs text-light-on-surface-variant">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© 2026 EliteInfotec US. All rights reserved.</span>
            <span className="text-light-outline hidden sm:inline" aria-hidden="true">·</span>
            <span>100% US IP Ownership · Mutual US NDA · USD Billing · EST/PST Overlap</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <Link href="/privacy-policy" className="hover:text-light-primary transition-colors">
              Privacy
            </Link>
            <span>·</span>
            <Link href="/terms-of-service" className="hover:text-light-primary transition-colors">
              Terms
            </Link>
            <span>·</span>
            <a
              href="https://eliteinfotec.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 hover:text-light-primary transition-colors"
            >
              <span>Global HQ</span>
              <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
