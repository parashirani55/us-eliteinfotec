import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import { BLOG_POSTS } from '@/data/blogPosts';
import { whatsappUrl } from '@/data/eliteData';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Engineering Blog & Insights | US SaaS & Software Development | EliteInfotec US',
  description:
    'Expert engineering insights on scaling SaaS applications, hiring dedicated developer squads, maintaining US IP ownership, and optimizing cloud architecture.',
  alternates: {
    canonical: `${siteUrl}/blog`,
    languages: {
      'en-US': `${siteUrl}/blog`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

export default function BlogPageIndex() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-1">
                <div className="flex flex-col gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                    <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                      EXPERT INSIGHTS · ENGINEERING &amp; ARCHITECTURE
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Engineering Blog &amp; Whitepapers
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Technical guides, architecture deep-dives, and best practices for US founders and
                    CTOs scaling SaaS, FinTech, HealthTech, and dedicated engineering squads.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <span>Discuss Your Architecture</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I read your engineering briefs and would like to scope a project.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="blog" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Blog Articles Grid */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3 font-mono text-xs text-light-secondary">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="font-headline text-xl font-semibold hover:text-light-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-light-primary hover:underline self-start pt-2"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
