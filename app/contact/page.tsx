import type { Metadata } from 'next';
import { CheckCircle2, Clock, Info, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import ContactInquiryForm from '@/components/ContactInquiryForm';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { LEGAL_CARDS, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Contact Us | Hire Dedicated US Developers | EliteInfotec US',
  description:
    'Contact EliteInfotec US engineering desk for custom software quotes, Mutual US NDA signing, and vetted developer availability within 2 business hours.',
  alternates: {
    canonical: `${siteUrl}/contact`,
    languages: {
      'en-US': `${siteUrl}/contact`,
      'x-default': `${siteUrl}/contact`,
    },
  },
};

const NEXT_STEPS = [
  ['01 · 2 HRS', 'Counter-signed Mutual US NDA sent to your inbox'],
  ['02 · 24 HRS', '30-minute discovery call with CTO Paras Hirani or Principal Architect'],
  ['03 · 36 HRS', 'Matched senior engineer profiles, architecture notes & fixed USD breakdown'],
  ['04 · 48 HRS', 'Slack, GitHub, and Jira access provisioned for Sprint 1 kickoff'],
];

export default function ContactUsPage() {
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
                      GET IN TOUCH · 2-HOUR RESPONSE TIME
                    </span>
                  </div>
                  <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                    Contact Our US Engineering Desk
                  </h1>
                  <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                    Ready to scale your software engineering capacity? Speak directly with our Principal
                    Architect or request a Mutual US NDA before sharing a single line of code.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={whatsappUrl('Hi EliteInfotec, I would like to schedule a discovery call and NDA.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Desk (&lt;10m Reply)</span>
                  </a>
                  <a
                    href="mailto:info@eliteinfotec.in"
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
                  >
                    <Mail className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                    <span>info@eliteinfotec.in</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="contact" className="h-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Main Split Channels & Inquiry Form */}
        <section className="py-12 sm:py-16 border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Direct Channels + Onboarding Timeline */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 h-full">
              <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col justify-between gap-6 flex-1">
                <div>
                  <span className="font-mono text-xs text-light-secondary-container uppercase">
                    DIRECT ACCESS · ZERO GATEKEEPERS
                  </span>
                  <h2 className="font-headline text-2xl font-semibold mt-1">Direct Channels</h2>
                </div>

                <div className="flex flex-col gap-2.5 font-body text-xs sm:text-sm">
                  <div className="p-3 rounded-lg bg-light-primary-container border border-light-on-primary/10">
                    <div className="flex items-center gap-2 font-semibold text-light-on-primary mb-0.5">
                      <MessageCircle className="w-3.5 h-3.5 text-light-secondary-container" aria-hidden="true" />
                      <span>WhatsApp Solutions Desk</span>
                    </div>
                    <a
                      href={whatsappUrl('Hi EliteInfotec, I would like to schedule a discovery call and NDA.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-light-secondary-container hover:underline tabular-nums"
                    >
                      +91 812 823 4673
                    </a>
                    <p className="text-[11px] text-light-on-primary/75 mt-0.5">
                      Average live response under 10 minutes
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-light-primary-container border border-light-on-primary/10">
                    <div className="flex items-center gap-2 font-semibold text-light-on-primary mb-0.5">
                      <Mail className="w-3.5 h-3.5 text-light-secondary-container" aria-hidden="true" />
                      <span>Direct Engineering Email</span>
                    </div>
                    <a
                      href="mailto:info@eliteinfotec.in"
                      className="font-mono text-xs text-light-secondary-container hover:underline"
                    >
                      info@eliteinfotec.in
                    </a>
                    <p className="text-[11px] text-light-on-primary/75 mt-0.5">
                      Proposals, NDAs &amp; technical architecture briefs
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-light-primary-container border border-light-on-primary/10">
                    <div className="flex items-center gap-2 font-semibold text-light-on-primary mb-0.5">
                      <Clock className="w-3.5 h-3.5 text-light-secondary-container" aria-hidden="true" />
                      <span>US Timezone Availability</span>
                    </div>
                    <p className="text-[11px] text-light-on-primary/85 leading-snug">
                      Monday – Friday · Guaranteed live overlap across EST, CST, MST &amp; PST hours
                    </p>
                  </div>
                </div>
              </div>

              {/* What Happens After You Submit */}
              <div className="p-4 sm:p-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5">
                <h3 className="font-headline text-base font-semibold">
                  What Happens Next (48-Hour SLA)
                </h3>
                <div className="flex flex-col gap-1.5">
                  {NEXT_STEPS.map(([time, step]) => (
                    <TrustTooltip
                      key={time}
                      fullWidth
                      align="left"
                      eyebrow="ONBOARDING SLA"
                      content={getVerbalization(time)}
                      className="group cursor-help rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="w-full flex items-start justify-between gap-2 px-2 py-1.5 rounded-md hover:bg-light-surface-container-lowest transition-colors">
                        <div className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-light-secondary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="text-[11px] leading-snug font-body">
                            <span className="font-mono font-semibold text-light-primary block border-b border-dotted border-light-outline/60 w-fit">
                              {time}
                            </span>
                            <span className="text-light-on-surface-variant">{step}</span>
                          </div>
                        </div>
                        <Info
                          className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-0.5 transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                    </TrustTooltip>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Discovery Form + Guarantees */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6 h-full">
              <div className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-6 shadow-xs flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                  <div>
                    <span className="font-mono text-xs text-light-secondary uppercase">
                      SCHEDULE DISCOVERY &amp; MUTUAL NDA
                    </span>
                    <h2 className="font-headline text-2xl font-semibold mt-0.5">
                      Tell Us About Your Roadmap
                    </h2>
                  </div>
                  <TrustTooltip
                    align="right"
                    eyebrow="DIRECT DESK SLA"
                    content="Our founding delivery team replies directly within 2 business hours with a Mutual NDA and Principal Architect calendar link."
                    className="cursor-help rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-light-secondary font-medium border-b border-dotted border-light-secondary/60 pb-0.5">
                      <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                      <span>REPLY &lt; 2 HRS</span>
                      <Info className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    </span>
                  </TrustTooltip>
                </div>

                <ContactInquiryForm />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {LEGAL_CARDS.map((card, idx) => (
                  <TrustTooltip
                    key={card.title}
                    fullWidth
                    align={idx % 2 === 0 ? 'left' : 'right'}
                    eyebrow={`VERIFIED GUARANTEE · ${card.tag}`}
                    content={card.tooltip}
                    className="h-full group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <div className="w-full h-full p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant group-hover:border-light-primary transition-colors flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <ShieldCheck
                          className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <div className="font-headline text-[13px] font-semibold">{card.title}</div>
                          <p className="font-body text-[11px] leading-snug text-light-on-surface-variant mt-0.5">
                            {card.desc}
                          </p>
                        </div>
                      </div>
                      <Info
                        className="w-3 h-3 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-0.5 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </TrustTooltip>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
