import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, FileKey2, Info, Lock, MessageCircle, Server, ShieldAlert } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SubpageFooter from '@/components/SubpageFooter';
import { BannerArchitectureSvg } from '@/components/ArchitectureSvgs';
import TrustTooltip from '@/components/TrustTooltip';
import { LEGAL_CARDS, whatsappUrl } from '@/data/eliteData';
import { getVerbalization } from '@/data/verbalizations';
import { MAIN_SITE_ORIGIN, resolveUsSiteOrigin } from '@/lib/site';

const siteUrl = resolveUsSiteOrigin();

export const metadata: Metadata = {
  title: 'Enterprise Security & Compliance | EliteInfotec US',
  description:
    'Enterprise security standards, SOC2 Type II alignment, HIPAA compliance, and data encryption protocols for US partners.',
  alternates: {
    canonical: `${siteUrl}/enterprise-security`,
    languages: {
      'en-US': `${siteUrl}/enterprise-security`,
      'x-default': `${MAIN_SITE_ORIGIN}/`,
    },
  },
};

const SECURITY_CONTROLS = [
  {
    icon: Lock,
    code: 'CTRL 01 · ACCESS & IDENTITY',
    title: 'Zero-Trust IAM & SSO',
    points: [
      'Hardware MFA enforced on GitHub, AWS/GCP, and Jira',
      'Least-privilege IAM roles scoped per environment',
      'Automated key rotation and secret vault management',
    ],
  },
  {
    icon: Server,
    code: 'CTRL 02 · INFRASTRUCTURE',
    title: 'Zero Local Source Storage',
    points: [
      'Encrypted VDI / managed workstation development environments',
      'Static code analysis and branch protection before merge',
      'Automated daily encrypted backups with isolated staging data',
    ],
  },
  {
    icon: FileKey2,
    code: 'CTRL 03 · REGULATORY',
    title: 'SOC2 Type II & HIPAA BAA',
    points: [
      'Signed Business Associate Agreements (BAAs) for HealthTech',
      'Immutable audit logs and AES-256 data-at-rest encryption',
      'GDPR & CCPA data residency segmentation controls',
    ],
  },
  {
    icon: ShieldAlert,
    code: 'CTRL 04 · APPLICATION QA',
    title: 'OWASP & Dependency Scanning',
    points: [
      'Automated Snyk / Dependabot CVE scans in CI pipelines',
      'Pre-release OWASP Top 10 API security verification',
      'Strict CORS, CSP, and rate-limiting middleware patterns',
    ],
  },
];

export default function EnterpriseSecurityPage() {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-surface-container-low bg-arch-grid border-b border-light-outline-variant py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between gap-4 py-1">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-light-secondary" aria-hidden="true" />
                  <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px] font-medium">
                    SECURITY &amp; COMPLIANCE · SOC2 TYPE II &amp; HIPAA
                  </span>
                </div>
                <h1 className="font-headline text-3xl sm:text-5xl font-bold tracking-tight text-balance">
                  Enterprise Security, US IP Protection &amp; Compliance Standards
                </h1>
                <p className="font-body text-base sm:text-lg text-light-on-surface-variant leading-relaxed">
                  Protecting US client source code, customer records, and intellectual property with
                  least-privilege IAM access controls, Mutual US NDAs, SOC2 Type II workflows, and
                  HIPAA compliance protocols from Day 1.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col">
                <BannerArchitectureSvg variant="security" className="h-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
              {LEGAL_CARDS.map((card, idx) => (
                <TrustTooltip
                  key={card.title}
                  fullWidth
                  align={idx === 0 ? 'left' : idx === LEGAL_CARDS.length - 1 ? 'right' : 'center'}
                  eyebrow={`VERIFIED GUARANTEE · ${card.tag}`}
                  content={card.tooltip}
                  className="h-full group cursor-help rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="w-full h-full p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant group-hover:border-light-primary transition-colors flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-light-secondary">
                        {card.tag}
                      </span>
                      <Info
                        className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="font-headline text-base font-semibold">{card.title}</h2>
                    <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </TrustTooltip>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Security Matrix */}
        <section className="py-14 sm:py-20 bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-9">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-mono text-xs text-light-secondary uppercase tracking-[0.5px]">
                TECHNICAL GOVERNANCE
              </span>
              <h2 className="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
                Four Layers of Infrastructure &amp; Code Security
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SECURITY_CONTROLS.map((ctrl) => {
                const Icon = ctrl.icon;
                return (
                  <div
                    key={ctrl.code}
                    className="p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-light-primary">{ctrl.code}</span>
                      <Icon className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-xl font-semibold">{ctrl.title}</h3>
                    <ul className="flex flex-col gap-2">
                      {ctrl.points.map((pt) => (
                        <li key={pt}>
                          <TrustTooltip
                            fullWidth
                            align="left"
                            eyebrow={ctrl.code}
                            content={getVerbalization(pt)}
                            className="group cursor-help rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                          >
                            <div className="flex items-start justify-between gap-2 w-full py-0.5 rounded-lg hover:bg-light-surface-container-low/60 transition-colors">
                              <div className="flex items-start gap-2 font-body text-sm text-light-on-surface-variant">
                                <CheckCircle2
                                  className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span className="border-b border-dotted border-light-outline/70 group-hover:text-light-primary transition-colors">
                                  {pt}
                                </span>
                              </div>
                              <Info
                                className="w-3.5 h-3.5 text-light-on-surface-variant/65 group-hover:text-light-secondary shrink-0 mt-0.5 transition-colors"
                                aria-hidden="true"
                              />
                            </div>
                          </TrustTooltip>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-light-primary bg-arch-grid-dark text-light-on-primary flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-light-secondary-container uppercase">
                  COMPLIANCE PACKET READY
                </span>
                <h3 className="font-headline text-xl sm:text-2xl font-semibold">
                  Need our Mutual US NDA or security compliance packet?
                </h3>
                <p className="font-body text-sm text-light-on-primary/80">
                  Receive our counter-signed Mutual NDA, IP assignment clause, and BAA template within 2 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="px-6 min-h-[46px] inline-flex items-center justify-center rounded-md bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 whitespace-nowrap"
                >
                  Request Security Packet
                </Link>
                <a
                  href={whatsappUrl('Hi EliteInfotec, please share your Mutual US NDA and security compliance overview.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-md bg-light-surface-container-lowest text-light-primary font-body text-sm font-semibold hover:bg-light-surface-container-low whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SubpageFooter />
    </div>
  );
}
