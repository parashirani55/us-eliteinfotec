import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

function resolveSiteUrl(): string {
  const raw = process.env.APP_URL?.trim();
  if (raw && raw !== 'MY_APP_URL') {
    try {
      return new URL(raw).toString().replace(/\/$/, '');
    } catch {
      // Fall back to canonical US domain when APP_URL is not a valid URL
    }
  }
  return 'https://eliteinfotec.us';
}

const siteUrl = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Hire Dedicated Senior Software Engineers ($15–$20/hr) | EliteInfotec',
  description:
    'Hire top 3% vetted full-stack, mobile, and AI software engineers in 48 hours at $15–$20/hr. Serving USA, UK, Germany, and UAE teams with 100% IP ownership and a signed NDA.',
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/',
      'x-default': '/',
    },
  },
  keywords: [
    'hire dedicated software developers USA',
    'custom software development company',
    'offshore software development team',
    'SaaS development agency',
    'IT staff augmentation',
    'React Node Python Flutter developers',
  ],
  openGraph: {
    title: 'Hire Dedicated Senior Software Engineers ($15–$20/hr) | EliteInfotec',
    description:
      'Scale your engineering team in 48 hours with top 3% vetted full-stack, mobile, and AI developers working in your time zone.',
    url: '/',
    siteName: 'EliteInfotec',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Dedicated Senior Software Engineers ($15–$20/hr) | EliteInfotec',
    description:
      'Scale your engineering team in 48 hours with top 3% vetted full-stack, mobile, and AI developers working in your time zone.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'EliteInfotec',
  url: siteUrl,
  inLanguage: 'en-US',
  description:
    'Dedicated senior software engineering teams and custom SaaS, mobile, and AI development for businesses in the USA, UK, Germany, and UAE.',
  priceRange: '$15-$25/hr',
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'Germany' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '104',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-US"
      suppressHydrationWarning
      className={`${outfit.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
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
