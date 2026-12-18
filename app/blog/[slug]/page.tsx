import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Info } from 'lucide-react';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import TrustTooltip from '@/components/TrustTooltip';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blogPosts';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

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
    title: post.metaTitle,
    description: post.description,
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
      languages: {
        'en-US': `${siteUrl}/blog/${post.slug}`,
        'x-default': `${MAIN_SITE_ORIGIN}/`,
      },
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

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 flex flex-col gap-8">
        <div>
          <Link href="/blog" className="font-mono text-xs text-light-primary hover:underline">
            ← Back to Engineering Blog
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs text-light-primary uppercase tracking-wider">
            {post.date.toUpperCase()} · {post.readTime.toUpperCase()} · {post.category}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            {post.title}
          </h1>
          <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
            {post.intro}
          </p>
        </div>

        <div className="flex flex-col gap-6 font-body text-base text-light-on-surface-variant leading-relaxed">
          {post.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="font-headline text-2xl font-semibold text-light-on-surface pt-2">
                {section.heading}
              </h2>
              {section.paragraphs?.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              {section.bullets && (
                <ul className="flex flex-col gap-2.5 pt-1">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>
                      <TrustTooltip
                        fullWidth
                        align="left"
                        eyebrow={post.category}
                        content={getVerbalization(bullet, `${section.heading}: ${bullet}`)}
                        className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <div className="flex items-start justify-between gap-2.5 w-full p-2.5 rounded-lg bg-light-surface-container-low/70 border border-light-outline-variant/60 group-hover:border-light-primary transition-colors">
                          <div className="flex items-start gap-2.5 text-sm sm:text-base text-light-on-surface">
                            <CheckCircle2
                              className="w-4 h-4 text-light-secondary shrink-0 mt-1"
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

        <div className="p-6 sm:p-8 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4 my-4">
          <h3 className="font-headline text-xl font-semibold">{post.ctaTitle}</h3>
          <p className="font-body text-sm text-light-on-surface-variant">{post.ctaSubtitle}</p>
          <Link
            href="/contact"
            className="px-6 py-3 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 self-start"
          >
            Request Vetted Profiles
          </Link>
        </div>
      </main>

      <SubpageFooter />
    </div>
  );
}
