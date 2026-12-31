import type { Metadata } from 'next';
import { Montserrat, Poppins } from 'next/font/google';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';
import './globals.css';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = resolveUsSiteOrigin();
const canonicalUrl = `${siteUrl}/`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Dedicated Software Engineers for US Teams ($15–$20/hr) | EliteInfotec',
  description:
    'Hire top 3% vetted dedicated developers, custom software teams, and SaaS engineers in 48 hours at $15–$20/hr USD. US EST/PST overlap, Mutual NDA & 100% IP ownership.',
  alternates: {
    canonical: canonicalUrl,
    languages: {
      'en-US': canonicalUrl,
      'x-default': canonicalUrl,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '1e0AAIF7Ox_6VSFuSChw7b2fj_fY3_FNwk0Sph9CbIE',
  },
  keywords: [
    'hire dedicated software developers USA',
    'custom software development company US',
    'SaaS development agency United States',
    'dedicated developers $15-$20/hr USD',
    'US IT staff augmentation',
    'React Node Python Flutter engineers',
  ],
  icons: {
    icon: '/assets/aistudio/favicon-300x300_525d4220.jpg',
    shortcut: '/assets/aistudio/favicon-300x300_525d4220.jpg',
    apple: '/assets/aistudio/favicon-300x300_525d4220.jpg',
  },
  openGraph: {
    title: 'Dedicated Software Engineers for US Teams ($15–$20/hr) | EliteInfotec',
    description:
      'Custom software development, dedicated developers, and SaaS engineering for US founders and CTOs, with EST/PST overlap and 100% IP ownership.',
    url: canonicalUrl,
    siteName: 'EliteInfotec US',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dedicated Software Engineers for US Teams ($15–$20/hr) | EliteInfotec',
    description:
      'Custom software development, dedicated developers, and SaaS engineering for US founders and CTOs, with EST/PST overlap and 100% IP ownership.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'EliteInfotec US',
  url: canonicalUrl,
  sameAs: [`${MAIN_SITE_ORIGIN}/`],
  inLanguage: 'en-US',
  description:
    'Custom software development, dedicated senior developers, and SaaS engineering teams for United States founders, CTOs, and growing businesses.',
  priceRange: '$15-$25/hr USD',
  areaServed: {
    '@type': 'Country',
    name: 'United States',
  },
  availableLanguage: 'English',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '104',
    bestRating: '5',
    worstRating: '1',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-US"
      suppressHydrationWarning
      className={`${montserrat.variable} ${poppins.variable}`}
    >
      <head>
        <link rel="dns-prefetch" href="https://lh3.googleusercontent.com" />
        <link
          rel="preconnect"
          href="https://lh3.googleusercontent.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
