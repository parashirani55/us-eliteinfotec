import Link from 'next/link';
import { ArrowUpRight, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { ALL_PROJECT_CASES, IMAGES, whatsappUrl } from '@/data/eliteData';
import { BLOG_POSTS } from '@/data/blogPosts';
import { HIRE_ROLES } from '@/data/hireRoles';
import { SOLUTIONS_PAGES } from '@/data/solutionsData';
import SafeImage from './SafeImage';

interface FooterLinkItem {
  href: string;
  label: string;
  external?: boolean;
}

const FOOTER_COLUMNS: {
  index: string;
  heading: string;
  links: FooterLinkItem[];
}[] = [
  {
    index: '01',
    heading: 'Services & Engineering',
    links: [
      { href: '/services', label: 'Services Overview' },
      { href: '/custom-software-development-us', label: 'Custom Software Development US' },
      { href: '/saas-development-agency-us', label: 'SaaS Development Agency US' },
      { href: '/startup-mvp-development-us', label: 'Startup MVP Development US' },
      { href: '/legacy-software-modernization-us', label: 'Legacy Software Modernization' },
      { href: '/ui-ux-design-agency-us', label: 'UI/UX Design Systems' },
      { href: '/qa-automation-testing-us', label: 'QA & Test Automation US' },
      { href: '/cloud-migration-devops-us', label: 'Cloud Migration & DevOps US' },
    ],
  },
  {
    index: '02',
    heading: 'Hire Talent & Industries',
    links: [
      { href: '/hire', label: 'All 20 Developer Stacks' },
      { href: '/dedicated-developers-us', label: 'Hire Dedicated Developers US' },
      { href: '/it-staff-augmentation-us', label: 'IT Staff Augmentation US' },
      { href: '/dedicated-engineering-squads-us', label: 'Dedicated Engineering Squads' },
      { href: '/react-node-developers-us', label: 'React & Node.js Developers' },
      { href: '/python-developers-us', label: 'Python & Data Developers' },
      { href: '/flutter-mobile-developers-us', label: 'Flutter Mobile Developers' },
      { href: '/solutions', label: 'All 20 US Cities & Industries' },
      { href: '/fintech-software-development-us', label: 'FinTech Software US' },
      { href: '/healthtech-software-development-us', label: 'HealthTech Software US' },
    ],
  },
  {
    index: '03',
    heading: 'Proof, Security & Pricing',
    links: [
      { href: '/case-studies', label: 'Case Studies Directory' },
      { href: '/case-studies-gallery', label: 'Case Studies Visual Gallery' },
      { href: '/reviews', label: 'Verified Client Reviews' },
      { href: '/engineering-process', label: 'Engineering Process & SLA' },
      { href: '/enterprise-security', label: 'Enterprise Security & US IP' },
      { href: '/global-delivery-centers', label: 'Global Delivery Centers' },
      { href: '/pricing', label: 'USD Pricing & Rate Cards' },
      { href: '/#calculator', label: 'Team Cost Calculator' },
    ],
  },
  {
    index: '04',
    heading: 'Company, Portals & Legal',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About EliteInfotec US' },
      { href: '/faq', label: 'Frequently Asked Questions' },
      { href: '/client-onboarding', label: 'Client Onboarding (48-Hr)' },
      { href: '/client-portal', label: 'Client Portal Login' },
      { href: '/contact', label: 'Contact US Desk' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms-of-service', label: 'Terms of Service' },
      { href: 'https://eliteinfotec.in/', label: 'Global Website (eliteinfotec.in)', external: true },
    ],
  },
];

const QUICK_JUMP_LINKS: FooterLinkItem[] = [
  { href: '/#solutions', label: 'Solutions' },
  { href: '/#comparison', label: 'Model Comparison' },
  { href: '/#identity', label: 'Who We Are' },
  { href: '/#engagement', label: 'Engagement Models' },
  { href: '/#follow-the-sun', label: 'US Timezone Overlap' },
  { href: '/#calculator', label: 'ROI Calculator' },
  { href: '/#squads', label: 'Vetted Squads' },
  { href: '/#projects', label: 'Industry Projects' },
  { href: '/#trust', label: 'IP & Legal Guarantees' },
  { href: '/#reviews', label: 'Client Reviews' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#discovery-form', label: 'NDA Form' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-light-surface-container-lowest text-light-on-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20 sm:pt-14 sm:pb-16 flex flex-col gap-10">
        {/* Top Architectural Identity & Conversion Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-light-outline-variant items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded"
                aria-label="EliteInfotec Home"
              >
                <SafeImage
                  src={IMAGES.logo}
                  alt="EliteInfotec"
                  width={140}
                  height={26}
                  isLogo
                  className="h-6 w-auto object-contain object-left"
                />
              </Link>
              <span className="font-mono text-xs text-light-on-surface-variant">
                US Engineering &amp; SaaS Delivery Partner
              </span>
            </div>

            <p className="font-body text-sm leading-[22px] text-light-on-surface-variant max-w-2xl">
              Dedicated senior software developers, full-cycle SaaS architecture squads, and IT staff
              augmentation for US startups and enterprise CTOs with guaranteed EST/PST workday
              overlap and Mutual US NDA protection.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 font-mono text-xs">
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
              <a
                href="https://eliteinfotec.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-light-on-surface-variant hover:text-light-primary transition-colors"
              >
                <span>Global HQ: eliteinfotec.in</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end justify-between">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto lg:justify-end">
              <Link
                href="/#discovery-form"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:-translate-y-0.5 hover:opacity-95 transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book NDA &amp; Discovery</span>
              </Link>
              <Link
                href="/pricing"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-sm font-semibold hover:border-light-primary hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
              >
                Estimate Squad Cost
              </Link>
            </div>

            <nav aria-label="Homepage Section Shortcuts" className="lg:text-right">
              <span className="font-mono text-[11px] uppercase tracking-[0.4px] text-light-on-surface-variant block mb-1.5">
                Quick Page Sections
              </span>
              <div className="flex flex-wrap lg:justify-end items-center gap-x-2 gap-y-1 font-body text-xs text-light-on-surface-variant">
                {QUICK_JUMP_LINKS.map((item, idx) => (
                  <span key={item.href} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-light-outline" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <Link href={item.href} className="hover:text-light-primary transition-colors">
                      {item.label}
                    </Link>
                  </span>
                ))}
              </div>
            </nav>
          </div>
        </div>

        {/* Main 5-Column Full Site Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.index} aria-label={col.heading} className="flex flex-col gap-3">
              <div className="flex items-center gap-2 pb-2 border-b border-light-outline-variant/80">
                <span className="font-mono text-[11px] text-light-secondary tabular-nums">
                  {col.index}.
                </span>
                <h2 className="font-headline text-sm font-semibold text-light-on-surface">
                  {col.heading}
                </h2>
              </div>
              <ul className="flex flex-col gap-2 font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                {col.links.map((item) => (
                  <li key={item.href}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-light-primary hover:underline transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-3 h-3 shrink-0 opacity-70" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="hover:text-light-primary hover:underline transition-colors"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Column 05: Engineering Journal (All Blog Guides) */}
          <nav aria-label="Engineering Journal" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-outline-variant/80">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-light-secondary tabular-nums">05.</span>
                <h2 className="font-headline text-sm font-semibold text-light-on-surface">
                  Engineering Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="font-mono text-[11px] text-light-primary hover:underline whitespace-nowrap"
              >
                View all
              </Link>
            </div>
            <ul className="flex flex-col gap-2 font-body text-[13px] leading-[19px] text-light-on-surface-variant">
              <li>
                <Link
                  href="/blog"
                  className="font-semibold text-light-on-surface hover:text-light-primary hover:underline transition-colors"
                >
                  All Technical Playbooks
                </Link>
              </li>
              {BLOG_POSTS.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-light-primary hover:underline transition-colors line-clamp-2"
                    title={post.title}
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* All 24 Delivered Case Studies Index */}
        <div className="pt-7 border-t border-light-outline-variant flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.4px] tabular-nums">
                COMPLETE CASE STUDY ARCHIVE ({ALL_PROJECT_CASES.length})
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <Link href="/case-studies" className="text-light-primary hover:underline">
                Case Studies Index
              </Link>
              <span className="text-light-outline" aria-hidden="true">
                ·
              </span>
              <Link href="/case-studies-gallery" className="text-light-primary hover:underline">
                Visual Gallery
              </Link>
            </div>
          </div>

          <nav aria-label="All Case Studies">
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2.5">
              {ALL_PROJECT_CASES.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/case-studies/${item.slug}`}
                    className="group flex flex-col gap-0.5 py-0.5"
                  >
                    <span className="font-body text-[13px] font-medium text-light-on-surface group-hover:text-light-primary group-hover:underline transition-colors">
                      {item.title}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant tabular-nums">
                      {item.region} · {item.metric}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* US Tech Roles & Regional Solutions Crawl Directory */}
        <div className="pt-7 border-t border-light-outline-variant grid grid-cols-1 lg:grid-cols-2 gap-8">
          <nav aria-label="Dedicated Tech Stacks Directory" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.4px] tabular-nums">
                HIRE BY SPECIALIZED STACK ({HIRE_ROLES.length})
              </span>
              <Link href="/hire" className="font-mono text-xs text-light-primary hover:underline">
                View All Stacks →
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-body text-xs text-light-on-surface-variant">
              {HIRE_ROLES.map((role) => (
                <li key={role.slug}>
                  <Link
                    href={`/hire/${role.slug}`}
                    className="hover:text-light-primary hover:underline transition-colors"
                  >
                    {role.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="US Cities & Industries Directory" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.4px] tabular-nums">
                US TECH HUBS &amp; INDUSTRIES ({SOLUTIONS_PAGES.length})
              </span>
              <Link href="/solutions" className="font-mono text-xs text-light-primary hover:underline">
                View All Solutions →
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 font-body text-xs text-light-on-surface-variant">
              {SOLUTIONS_PAGES.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/solutions/${item.slug}`}
                    className="hover:text-light-primary hover:underline transition-colors"
                  >
                    {item.shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Copyright & Compliance Strip */}
        <div className="pt-6 border-t border-light-outline-variant flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3 font-body text-xs text-light-on-surface-variant">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 EliteInfotec US. All rights reserved.</span>
            <span className="text-light-outline hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>
              100% US IP Ownership · Mutual US NDA · USD Billing · 14-Day Risk-Free Trial
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
            <Link href="/privacy-policy" className="hover:text-light-primary transition-colors">
              Privacy Policy
            </Link>
            <span className="text-light-outline" aria-hidden="true">
              ·
            </span>
            <Link href="/terms-of-service" className="hover:text-light-primary transition-colors">
              Terms of Service
            </Link>
            <span className="text-light-outline" aria-hidden="true">
              ·
            </span>
            <Link href="/contact" className="hover:text-light-primary transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
