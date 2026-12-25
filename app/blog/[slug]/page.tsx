import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Info, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import TrustTooltip from '@/components/TrustTooltip';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blogPosts';
import { getVerbalization } from '@/data/verbalizations';
import { resolveUsSiteOrigin } from '@/lib/site';
import { whatsappUrl } from '@/data/eliteData';

const siteUrl = resolveUsSiteOrigin();

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: 'Article Not Found | EliteInfotec US',
    };
  }

  return {
    title: `${post.metaTitle}`,
    description: post.description,
    keywords: [post.category, 'EliteInfotec US', 'software engineering blog', 'dedicated developers US'],
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
      languages: {
        'en-US': `${siteUrl}/blog/${post.slug}`,
        'x-default': `${siteUrl}/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: 'EliteInfotec US',
      locale: 'en_US',
      type: 'article',
      publishedTime: post.date,
      authors: ['EliteInfotec US Engineering Team'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      '@type': 'Organization',
      name: 'EliteInfotec US Engineering Team',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'EliteInfotec US',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/assets/aistudio/E-1.1_2cf10262.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
    articleSection: post.category,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Engineering Blog',
        item: `${siteUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `${siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SiteHeader />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-xs text-light-on-surface-variant">
          <Link href="/" className="hover:text-light-primary transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className="hover:text-light-primary transition-colors">Engineering Blog</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-primary truncate max-w-[220px] sm:max-w-xs">{post.category}</span>
        </nav>

        {/* Article Header */}
        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-4 border-b border-light-outline-variant pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-light-secondary font-medium uppercase tracking-wider">
              <time dateTime={post.date}>{post.date}</time>
              <span>·</span>
              <span>{post.readTime}</span>
              <span>·</span>
              <span className="px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                {post.category}
              </span>
            </div>

            <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-light-on-surface text-balance">
              {post.title}
            </h1>

            <p className="font-body text-lg sm:text-xl text-light-on-surface-variant leading-relaxed">
              {post.intro}
            </p>
          </header>

          {/* Article Body Sections */}
          <div className="flex flex-col gap-8 font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
            {post.sections.map((section, sIdx) => (
              <section key={sIdx} className="flex flex-col gap-4">
                <h2 className="font-headline text-2xl sm:text-3xl font-semibold text-light-on-surface pt-2">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((para, pIdx) => (
                  <p key={pIdx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="flex flex-col gap-3 pt-2">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>
                        <TrustTooltip
                          fullWidth
                          align="left"
                          eyebrow={post.category}
                          content={getVerbalization(bullet, `${section.heading}: ${bullet}`)}
                          className="group cursor-help rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <div className="flex items-start justify-between gap-3 w-full p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/70 group-hover:border-light-primary transition-colors shadow-sm">
                            <div className="flex items-start gap-3 text-base sm:text-base text-light-on-surface">
                              <CheckCircle2
                                className="w-5 h-5 text-light-secondary shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                {bullet}
                              </span>
                            </div>
                            <Info
                              className="w-4 h-4 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-1 transition-colors"
                              aria-hidden="true"
                            />
                          </div>
                        </TrustTooltip>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Author & Share Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-light-surface-container-low border border-light-outline-variant mt-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary font-headline font-bold flex items-center justify-center text-lg">
                EI
              </div>
              <div className="flex flex-col">
                <span className="font-headline font-semibold text-light-on-surface">EliteInfotec US Engineering Pod</span>
                <span className="font-mono text-xs text-light-on-surface-variant">Vetted Senior Tech Leads & Architects (EST/PST)</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl(`Hi EliteInfotec, I read your article "${post.title}" and would like to discuss our engineering needs.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span>Discuss on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Call To Action Box */}
          <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-light-surface-container-lowest to-light-surface-container-low border border-light-outline-variant flex flex-col gap-6 text-center sm:text-left">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs text-light-primary uppercase tracking-wider font-semibold">
                ELITEINFOTEC US ACCELERATOR
              </span>
              <h3 className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-light-on-surface">
                {post.ctaTitle}
              </h3>
              <p className="font-body text-base text-light-on-surface-variant max-w-2xl">
                {post.ctaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm"
              >
                <span>Request Vetted Profiles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>More Engineering Articles</span>
              </Link>
            </div>
          </div>
        </article>
      </main>

      <SubpageFooter />
    </div>
  );
}
