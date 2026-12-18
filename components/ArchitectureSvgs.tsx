'use client';

import type { ProjectField } from '@/data/eliteData';

interface CapabilitySvgProps {
  tabKey: 'saas' | 'mobile' | 'uiux' | 'qa';
}

export function CapabilitySvgIllustration({ tabKey }: CapabilitySvgProps) {
  if (tabKey === 'saas') {
    return (
      <svg
        viewBox="0 0 480 340"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
        role="img"
        aria-label="Multi-tenant SaaS architecture and React TypeScript dashboard schematic"
      >
        <rect width="480" height="340" fill="#00112D" />
        {/* Subtle blueprint grid */}
        <path
          d="M0 40 H480 M0 80 H480 M0 120 H480 M0 160 H480 M0 200 H480 M0 240 H480 M0 280 H480 M60 0 V340 M120 0 V340 M180 0 V340 M240 0 V340 M300 0 V340 M360 0 V340 M420 0 V340"
          stroke="#7FF5F4"
          strokeOpacity="0.06"
          strokeWidth="1"
        />

        {/* Top Chrome Bar */}
        <rect x="24" y="22" width="432" height="34" rx="8" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.25" />
        <circle cx="40" cy="39" r="3.5" fill="#7FF5F4" />
        <circle cx="52" cy="39" r="3.5" fill="#798EB8" fillOpacity="0.5" />
        <circle cx="64" cy="39" r="3.5" fill="#798EB8" fillOpacity="0.3" />
        <text x="80" y="42.5" className="font-body" fontSize="9.5" fill="#7FF5F4">
          SAAS-CORE · MULTI-TENANT ARCH
        </text>
        <rect x="356" y="30" width="88" height="18" rx="4" fill="#006A6A" />
        <text x="400" y="42" textAnchor="middle" className="font-body" fontSize="8.8" fill="#FFFFFF" fontWeight="600">
          99.98% SLA
        </text>

        {/* Left Layer: Edge & Next.js Frontend */}
        <rect x="24" y="72" width="136" height="156" rx="10" fill="#0E264A" stroke="#7FF5F4" strokeOpacity="0.3" />
        <text x="38" y="96" className="font-body" fontSize="9.5" fill="#7FF5F4">
          01 / FRONTEND
        </text>
        <text x="38" y="116" className="font-headline" fontSize="12" fill="#FFFFFF" fontWeight="600">
          Next.js + React
        </text>
        <rect x="38" y="132" width="108" height="22" rx="4" fill="#00112D" />
        <text x="92" y="146" textAnchor="middle" className="font-body" fontSize="8.8" fill="#B2C7F4">
          SSR / App Router
        </text>
        <rect x="38" y="160" width="108" height="22" rx="4" fill="#00112D" />
        <text x="92" y="174" textAnchor="middle" className="font-body" fontSize="8.8" fill="#B2C7F4">
          Tenant RBAC UI
        </text>
        <rect x="38" y="188" width="108" height="22" rx="4" fill="#00112D" />
        <text x="92" y="202" textAnchor="middle" className="font-body" fontSize="8.8" fill="#7FF5F4">
          Sub-100ms Edge
        </text>

        {/* Connectors */}
        <path d="M160 150 H188" stroke="#7FF5F4" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M320 150 H348" stroke="#7FF5F4" strokeWidth="2" strokeDasharray="4 4" />

        {/* Center Layer: API & Billing */}
        <rect x="188" y="72" width="132" height="156" rx="10" fill="#006A6A" />
        <text x="202" y="96" className="font-body" fontSize="9.5" fill="#7FF5F4">
          02 / API POD
        </text>
        <text x="202" y="116" className="font-headline" fontSize="12" fill="#FFFFFF" fontWeight="600">
          Node &amp; Python
        </text>
        <rect x="202" y="132" width="104" height="22" rx="4" fill="#004D4D" />
        <text x="254" y="146" textAnchor="middle" className="font-body" fontSize="8.8" fill="#FFFFFF">
          Stripe Billing
        </text>
        <rect x="202" y="160" width="104" height="22" rx="4" fill="#004D4D" />
        <text x="254" y="174" textAnchor="middle" className="font-body" fontSize="8.8" fill="#FFFFFF">
          Idempotent Queue
        </text>
        <rect x="202" y="188" width="104" height="22" rx="4" fill="#7FF5F4" />
        <text x="254" y="202" textAnchor="middle" className="font-body" fontSize="8.8" fill="#00112D" fontWeight="600">
          SOC2 Audit Log
        </text>

        {/* Right Layer: Data & Cloud */}
        <rect x="348" y="72" width="108" height="156" rx="10" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.35" />
        <text x="360" y="96" className="font-body" fontSize="9.5" fill="#7FF5F4">
          03 / DATA
        </text>
        <text x="360" y="116" className="font-headline" fontSize="12" fill="#FFFFFF" fontWeight="600">
          AWS + PG
        </text>
        <rect x="360" y="132" width="84" height="22" rx="4" fill="#00112D" />
        <text x="402" y="146" textAnchor="middle" className="font-body" fontSize="8.8" fill="#B2C7F4">
          PostgreSQL
        </text>
        <rect x="360" y="160" width="84" height="22" rx="4" fill="#00112D" />
        <text x="402" y="174" textAnchor="middle" className="font-body" fontSize="8.8" fill="#B2C7F4">
          Redis Cache
        </text>
        <rect x="360" y="188" width="84" height="22" rx="4" fill="#00112D" />
        <text x="402" y="202" textAnchor="middle" className="font-body" fontSize="8.8" fill="#7FF5F4">
          CI/CD ECS
        </text>

        {/* Bottom Live Telemetry Strip */}
        <rect x="24" y="246" width="432" height="70" rx="10" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.25" />
        <line x1="168" y1="258" x2="168" y2="304" stroke="#798EB8" strokeOpacity="0.22" strokeWidth="1" />
        <line x1="312" y1="258" x2="312" y2="304" stroke="#798EB8" strokeOpacity="0.22" strokeWidth="1" />
        <text x="96" y="272" textAnchor="middle" className="font-body" fontSize="9.5" fill="#B2C7F4">
          MONTHLY RATE
        </text>
        <text x="96" y="295" textAnchor="middle" className="font-headline" fontSize="13.5" fill="#FFFFFF" fontWeight="700">
          $15–$20 / hr
        </text>
        <text x="240" y="272" textAnchor="middle" className="font-body" fontSize="9.5" fill="#B2C7F4">
          SHIP CADENCE
        </text>
        <text x="240" y="295" textAnchor="middle" className="font-headline" fontSize="13.5" fill="#7FF5F4" fontWeight="700">
          48-Hr Kickoff
        </text>
        <text x="384" y="272" textAnchor="middle" className="font-body" fontSize="9.5" fill="#B2C7F4">
          OWNERSHIP
        </text>
        <text x="384" y="295" textAnchor="middle" className="font-headline" fontSize="13.5" fill="#FFFFFF" fontWeight="700">
          100% US IP
        </text>
      </svg>
    );
  }

  if (tabKey === 'mobile') {
    return (
      <svg
        viewBox="0 0 480 340"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
        role="img"
        aria-label="Cross-platform Flutter and React Native mobile app architecture schematic"
      >
        <rect width="480" height="340" fill="#00112D" />
        <path
          d="M0 40 H480 M0 80 H480 M0 120 H480 M0 160 H480 M0 200 H480 M0 240 H480 M0 280 H480 M60 0 V340 M120 0 V340 M180 0 V340 M240 0 V340 M300 0 V340 M360 0 V340 M420 0 V340"
          stroke="#7FF5F4"
          strokeOpacity="0.06"
          strokeWidth="1"
        />

        {/* iOS Frame */}
        <rect x="34" y="28" width="136" height="284" rx="18" fill="#0E264A" stroke="#7FF5F4" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="78" y="40" width="48" height="6" rx="3" fill="#00112D" />
        <text x="102" y="70" textAnchor="middle" className="font-body" fontSize="8.2" fill="#7FF5F4">
          iOS · SWIFT / FLUTTER
        </text>
        <rect x="48" y="84" width="108" height="58" rx="8" fill="#006A6A" />
        <text x="102" y="108" textAnchor="middle" className="font-headline" fontSize="11" fill="#FFFFFF" fontWeight="600">
          60fps Native UI
        </text>
        <text x="102" y="126" textAnchor="middle" className="font-body" fontSize="8.5" fill="#7FF5F4">
          FaceID Auth Ready
        </text>
        <rect x="48" y="156" width="108" height="36" rx="6" fill="#00112D" />
        <text x="102" y="177.5" textAnchor="middle" className="font-body" fontSize="8.5" fill="#B2C7F4">
          Offline SQLite Sync
        </text>
        <rect x="48" y="202" width="108" height="36" rx="6" fill="#00112D" />
        <text x="102" y="223.5" textAnchor="middle" className="font-body" fontSize="8.5" fill="#B2C7F4">
          Apple Pay / Push
        </text>
        <rect x="48" y="254" width="108" height="36" rx="8" fill="#7FF5F4" />
        <text x="102" y="275.5" textAnchor="middle" className="font-body" fontSize="9.5" fill="#00112D" fontWeight="700">
          APP STORE OK
        </text>

        {/* Sync Core */}
        <path d="M170 120 H206" stroke="#7FF5F4" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M274 120 H310" stroke="#7FF5F4" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="206" y="72" width="68" height="196" rx="10" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.35" />
        <text x="240" y="106" textAnchor="middle" className="font-body" fontSize="8.5" fill="#7FF5F4">
          SHARED
        </text>
        <text x="240" y="122" textAnchor="middle" className="font-headline" fontSize="10.5" fill="#FFFFFF" fontWeight="600">
          95% Code
        </text>
        <text x="240" y="138" textAnchor="middle" className="font-body" fontSize="8.5" fill="#B2C7F4">
          Reuse
        </text>
        <circle cx="240" cy="176" r="18" fill="#006A6A" />
        <text x="240" y="180" textAnchor="middle" className="font-body" fontSize="9.5" fill="#FFFFFF" fontWeight="700">
          API
        </text>
        <text x="240" y="220" textAnchor="middle" className="font-body" fontSize="8.8" fill="#B2C7F4">
          GraphQL
        </text>
        <text x="240" y="238" textAnchor="middle" className="font-body" fontSize="8.8" fill="#7FF5F4">
          REST
        </text>

        {/* Android Frame */}
        <rect x="310" y="28" width="136" height="284" rx="18" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="378" cy="43" r="3" fill="#00112D" />
        <text x="378" y="70" textAnchor="middle" className="font-body" fontSize="8.2" fill="#7FF5F4">
          ANDROID · KOTLIN
        </text>
        <rect x="324" y="84" width="108" height="58" rx="8" fill="#00112D" stroke="#006A6A" />
        <text x="378" y="108" textAnchor="middle" className="font-headline" fontSize="11" fill="#FFFFFF" fontWeight="600">
          Unified Build
        </text>
        <text x="378" y="126" textAnchor="middle" className="font-body" fontSize="8.5" fill="#7FF5F4">
          BLE &amp; GPS Ready
        </text>
        <rect x="324" y="156" width="108" height="36" rx="6" fill="#00112D" />
        <text x="378" y="177.5" textAnchor="middle" className="font-body" fontSize="8.5" fill="#B2C7F4">
          Background Jobs
        </text>
        <rect x="324" y="202" width="108" height="36" rx="6" fill="#00112D" />
        <text x="378" y="223.5" textAnchor="middle" className="font-body" fontSize="8.5" fill="#B2C7F4">
          Fastlane CI/CD
        </text>
        <rect x="324" y="254" width="108" height="36" rx="8" fill="#006A6A" />
        <text x="378" y="275.5" textAnchor="middle" className="font-body" fontSize="9.5" fill="#FFFFFF" fontWeight="700">
          PLAY STORE OK
        </text>
      </svg>
    );
  }

  if (tabKey === 'uiux') {
    return (
      <svg
        viewBox="0 0 480 340"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full block"
        role="img"
        aria-label="Enterprise UI UX design system Figma tokens and accessibility schematic"
      >
        <rect width="480" height="340" fill="#FAF9FC" />
        <path
          d="M0 40 H480 M0 80 H480 M0 120 H480 M0 160 H480 M0 200 H480 M0 240 H480 M0 280 H480 M60 0 V340 M120 0 V340 M180 0 V340 M240 0 V340 M300 0 V340 M360 0 V340 M420 0 V340"
          stroke="#0E264A"
          strokeOpacity="0.05"
          strokeWidth="1"
        />

        {/* Header Strip */}
        <rect x="24" y="22" width="432" height="36" rx="8" fill="#00112D" />
        <text x="38" y="44" className="font-body" fontSize="9.5" fill="#7FF5F4">
          DESIGN TOKENS · FIGMA TO REACT KIT
        </text>
        <text x="442" y="44" textAnchor="end" className="font-body" fontSize="9.2" fill="#FFFFFF" fontWeight="600">
          WCAG AA
        </text>

        {/* Left Token Swatches */}
        <rect x="24" y="74" width="206" height="148" rx="10" fill="#FFFFFF" stroke="#C4C6CF" />
        <text x="40" y="98" className="font-body" fontSize="9.5" fill="#006A6A" fontWeight="600">
          COLOR &amp; TYPE TOKENS
        </text>
        <rect x="40" y="112" width="38" height="38" rx="6" fill="#00112D" />
        <rect x="86" y="112" width="38" height="38" rx="6" fill="#006A6A" />
        <rect x="132" y="112" width="38" height="38" rx="6" fill="#7FF5F4" />
        <rect x="178" y="112" width="38" height="38" rx="6" fill="#F5F3F7" stroke="#C4C6CF" />
        <text x="40" y="176" className="font-headline" fontSize="12.5" fill="#1B1B1E" fontWeight="700">
          Aa Bb · Montserrat
        </text>
        <text x="40" y="198" className="font-body" fontSize="9.5" fill="#44474E">
          Body: Poppins · Token Set
        </text>

        {/* Right Interactive Component Preview */}
        <rect x="246" y="74" width="210" height="148" rx="10" fill="#0E264A" />
        <text x="262" y="98" className="font-body" fontSize="9.5" fill="#7FF5F4">
          STORYBOOK SPECS
        </text>
        <rect x="262" y="112" width="178" height="34" rx="6" fill="#006A6A" />
        <text x="351" y="133" textAnchor="middle" className="font-headline" fontSize="11.5" fill="#FFFFFF" fontWeight="600">
          Primary CTA · 44px Hit
        </text>
        <rect x="262" y="156" width="178" height="48" rx="6" fill="#00112D" stroke="#798EB8" strokeOpacity="0.4" />
        <text x="274" y="176" className="font-body" fontSize="9.5" fill="#7FF5F4">
          12-Col Responsive Grid
        </text>
        <text x="274" y="193" className="font-body" fontSize="9" fill="#B2C7F4">
          Zero Layout Shift (CLS 0.0)
        </text>

        {/* Bottom Metric Card */}
        <rect x="24" y="238" width="432" height="78" rx="10" fill="#FFFFFF" stroke="#C4C6CF" />
        <line x1="240" y1="252" x2="240" y2="302" stroke="#C4C6CF" strokeOpacity="0.8" strokeWidth="1" />
        <text x="132" y="266" textAnchor="middle" className="font-body" fontSize="9.5" fill="#44474E">
          DELIVERY SPEEDUP
        </text>
        <text x="132" y="291" textAnchor="middle" className="font-headline" fontSize="14" fill="#00112D" fontWeight="700">
          40% Faster Handoff
        </text>
        <text x="348" y="266" textAnchor="middle" className="font-body" fontSize="9.5" fill="#44474E">
          ACCESSIBILITY
        </text>
        <text x="348" y="291" textAnchor="middle" className="font-headline" fontSize="14" fill="#006A6A" fontWeight="700">
          WCAG 2.1 AA Passed
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 340"
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-full block"
      role="img"
      aria-label="Automated QA testing and OWASP security hardening pipeline schematic"
    >
      <rect width="480" height="340" fill="#00112D" />
      <path
        d="M0 40 H480 M0 80 H480 M0 120 H480 M0 160 H480 M0 200 H480 M0 240 H480 M0 280 H480 M60 0 V340 M120 0 V340 M180 0 V340 M240 0 V340 M300 0 V340 M360 0 V340 M420 0 V340"
        stroke="#7FF5F4"
        strokeOpacity="0.06"
        strokeWidth="1"
      />
      <rect x="24" y="22" width="432" height="36" rx="8" fill="#0E264A" />
      <text x="40" y="44" className="font-body" fontSize="10" fill="#7FF5F4">
        CI/CD QUALITY GATE · ZERO REGRESSION DEPLOY
      </text>

      {[
        ['01 · PLAYWRIGHT E2E SUITE', '412 / 412 PASSED', 76],
        ['02 · JEST & API CONTRACT TESTS', '98.4% COVERAGE', 136],
        ['03 · OWASP & CVE DEPENDENCY SCAN', '0 CRITICAL ALERTS', 196],
        ['04 · SOC2 & HIPAA AUDIT LOGS', 'VERIFIED READY', 256],
      ].map(([label, badge, y]) => (
        <g key={String(label)}>
          <rect x="24" y={Number(y)} width="432" height="46" rx="8" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.28" />
          <circle cx="42" cy={Number(y) + 23} r="4.5" fill="#7FF5F4" />
          <text x="56" y={Number(y) + 26.5} className="font-body" fontSize="9.6" fill="#FFFFFF" fontWeight="600">
            {label}
          </text>
          <rect x="314" y={Number(y) + 12} width="128" height="22" rx="4" fill="#006A6A" />
          <text x="378" y={Number(y) + 26.5} textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4" fontWeight="600">
            {badge}
          </text>
        </g>
      ))}
    </svg>
  );
}

interface CaseStudySvgProps {
  field: ProjectField;
  title: string;
  region: string;
  metric: string;
  stack: string[];
  screenIndex?: number;
  caption?: string;
}

const FIELD_ACCENTS: Record<ProjectField, { subtitle: string; codeLabel: string }> = {
  fintech: { subtitle: 'LEDGER & SETTLEMENT FLOW', codeLabel: 'FINTECH ENGINE' },
  healthcare: { subtitle: 'HIPAA CLINICAL WORKFLOW', codeLabel: 'HEALTHTECH CORE' },
  saas: { subtitle: 'MULTI-TENANT WORKSPACE', codeLabel: 'SAAS PLATFORM' },
  logistics: { subtitle: 'REAL-TIME DISPATCH BUS', codeLabel: 'LOGISTICS HUB' },
  ai: { subtitle: 'HIGH-THROUGHPUT PIPELINE', codeLabel: 'DATA ORCHESTRATION' },
  proptech: { subtitle: 'PORTFOLIO & LEASE SYNC', codeLabel: 'PROPTECH SUITE' },
  edtech: { subtitle: 'CONCURRENT EXAM CDN', codeLabel: 'EDTECH ENGINE' },
  legaltech: { subtitle: 'IMMUTABLE AUDIT TRAIL', codeLabel: 'LEGAL COMPLIANCE' },
};

function trimSvgText(val: string, max: number) {
  return val.length > max ? `${val.slice(0, max - 1)}…` : val;
}

export function CaseStudySvgGraphic({
  field,
  title,
  region,
  metric,
  stack,
  screenIndex = 0,
  caption,
}: CaseStudySvgProps) {
  const meta = FIELD_ACCENTS[field];
  const isLightMode = screenIndex === 2;
  const barHeights =
    screenIndex === 0 ? [38, 62, 54, 82, 74, 96] : screenIndex === 1 ? [48, 70, 88, 68, 92, 99] : [60, 72, 78, 86, 94, 100];

  const displayHeader = trimSvgText(`${region} · ${meta.codeLabel}`, 25);
  const displayMetric = trimSvgText(metric, 18);
  const displayTitle = trimSvgText(title, 26);
  const displayCaption = trimSvgText(caption || meta.subtitle, 34);
  const displayStack = trimSvgText(stack.slice(0, 3).join(' · '), 28);

  return (
    <svg
      viewBox="0 0 480 270"
      preserveAspectRatio="xMidYMid meet"
      className="w-full aspect-[480/270] h-auto block shrink-0"
      role="img"
      aria-label={`${title} ${meta.codeLabel} architectural SVG visual`}
    >
      <rect width="480" height="270" fill={isLightMode ? '#FAF9FC' : '#00112D'} />
      <path
        d="M0 45 H480 M0 90 H480 M0 135 H480 M0 180 H480 M0 225 H480 M80 0 V270 M160 0 V270 M240 0 V270 M320 0 V270 M400 0 V270"
        stroke={isLightMode ? '#0E264A' : '#7FF5F4'}
        strokeOpacity={isLightMode ? '0.05' : '0.06'}
        strokeWidth="1"
      />

      {/* Top Browser/System Header */}
      <rect
        x="18"
        y="16"
        width="444"
        height="34"
        rx="8"
        fill={isLightMode ? '#00112D' : '#0E264A'}
        stroke="#798EB8"
        strokeOpacity="0.25"
      />
      <circle cx="34" cy="33" r="3.5" fill="#7FF5F4" />
      <circle cx="46" cy="33" r="3.5" fill="#798EB8" fillOpacity="0.55" />
      <text x="54" y="36" className="font-body" fontSize="8.8" fill="#7FF5F4">
        {displayHeader}
      </text>
      <rect x="306" y="23" width="146" height="20" rx="4" fill="#006A6A" />
      <text x="379" y="36" textAnchor="middle" className="font-body" fontSize="8.5" fill="#FFFFFF" fontWeight="600">
        {displayMetric}
      </text>

      {/* Main Content Split */}
      <rect
        x="18"
        y="62"
        width="268"
        height="148"
        rx="10"
        fill={isLightMode ? '#FFFFFF' : '#0E264A'}
        stroke={isLightMode ? '#C4C6CF' : '#798EB8'}
        strokeOpacity={isLightMode ? '1' : '0.3'}
      />
      <text
        x="28"
        y="83"
        className="font-body"
        fontSize="8.5"
        fill={isLightMode ? '#006A6A' : '#7FF5F4'}
        fontWeight="600"
      >
        {displayCaption}
      </text>
      <text
        x="28"
        y="105"
        className="font-headline"
        fontSize="11.5"
        fill={isLightMode ? '#1B1B1E' : '#FFFFFF'}
        fontWeight="700"
      >
        {displayTitle}
      </text>

      {/* Architectural Flow Nodes inside Left Panel */}
      <rect
        x="26"
        y="122"
        width="74"
        height="34"
        rx="6"
        fill={isLightMode ? '#F5F3F7' : '#00112D'}
        stroke="#006A6A"
      />
      <text x="63" y="142" textAnchor="middle" className="font-body" fontSize="8" fill={isLightMode ? '#00112D' : '#FFFFFF'}>
        {trimSvgText(stack[0] || 'Client UI', 11)}
      </text>
      <path d="M100 139 H112" stroke="#7FF5F4" strokeWidth="1.8" strokeDasharray="3 3" />

      <rect
        x="112"
        y="122"
        width="74"
        height="34"
        rx="6"
        fill="#006A6A"
      />
      <text x="149" y="142" textAnchor="middle" className="font-body" fontSize="8" fill="#FFFFFF" fontWeight="600">
        {trimSvgText(stack[1] || 'Core API', 11)}
      </text>
      <path d="M186 139 H198" stroke="#7FF5F4" strokeWidth="1.8" strokeDasharray="3 3" />

      <rect
        x="198"
        y="122"
        width="74"
        height="34"
        rx="6"
        fill={isLightMode ? '#F5F3F7' : '#00112D'}
        stroke="#798EB8"
        strokeOpacity="0.4"
      />
      <text x="235" y="142" textAnchor="middle" className="font-body" fontSize="8" fill={isLightMode ? '#00112D' : '#7FF5F4'}>
        {trimSvgText(stack[2] || 'Cloud DB', 11)}
      </text>

      {/* Bottom status row inside left panel */}
      <rect
        x="26"
        y="170"
        width="250"
        height="26"
        rx="5"
        fill={isLightMode ? '#F5F3F7' : '#00112D'}
      />
      <circle cx="39" cy="183" r="3.5" fill="#006A6A" />
      <text x="48" y="186" className="font-body" fontSize="8.2" fill={isLightMode ? '#44474E' : '#B2C7F4'}>
        ARCHITECT REVIEWED · ZERO DOWNTIME
      </text>

      {/* Right Panel: Telemetry Chart */}
      <rect
        x="298"
        y="62"
        width="164"
        height="148"
        rx="10"
        fill="#0E264A"
        stroke="#7FF5F4"
        strokeOpacity="0.28"
      />
      <text x="312" y="84" className="font-body" fontSize="9.2" fill="#7FF5F4">
        SPRINT VELOCITY
      </text>
      <text x="312" y="104" className="font-headline" fontSize="13.5" fill="#FFFFFF" fontWeight="700">
        2.0x Faster
      </text>

      {/* Bar chart */}
      {barHeights.map((h, i) => {
        const barH = Math.round((h / 100) * 72);
        const x = 318 + i * 22;
        const y = 194 - barH;
        const isLast = i === barHeights.length - 1;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="14"
            height={barH}
            rx="3"
            fill={isLast ? '#7FF5F4' : '#006A6A'}
            fillOpacity={isLast ? 1 : 0.75}
          />
        );
      })}

      {/* Bottom Footer Bar */}
      <rect
        x="18"
        y="222"
        width="444"
        height="32"
        rx="7"
        fill={isLightMode ? '#FFFFFF' : '#0E264A'}
        stroke={isLightMode ? '#C4C6CF' : '#798EB8'}
        strokeOpacity={isLightMode ? '1' : '0.25'}
      />
      <text x="30" y="241" className="font-body" fontSize="8.5" fill={isLightMode ? '#00112D' : '#B2C7F4'}>
        STACK: {displayStack}
      </text>
      <text x="448" y="241" textAnchor="end" className="font-body" fontSize="8.8" fill={isLightMode ? '#006A6A' : '#7FF5F4'} fontWeight="600">
        VIEW CASE STUDY →
      </text>
    </svg>
  );
}

export type BannerSvgVariant =
  | 'services'
  | 'pricing'
  | 'about'
  | 'case-studies'
  | 'reviews'
  | 'security'
  | 'process'
  | 'delivery'
  | 'faq'
  | 'contact'
  | 'blog'
  | 'dedicated'
  | 'saas'
  | 'custom'
  | 'fintech'
  | 'healthtech'
  | 'mobile'
  | 'react-node'
  | 'python'
  | 'uiux'
  | 'qa'
  | 'legacy'
  | 'cloud'
  | 'staff'
  | 'mvp'
  | 'squads';

interface BannerMeta {
  layout: 'pipeline' | 'shield' | 'orbit' | 'chart';
  eyebrow: string;
  badge: string;
  heading: string;
  nodes: [string, string, string];
  bars: [string, string, number][];
  footer: [string, string, string];
}

const BANNER_META: Record<BannerSvgVariant, BannerMeta> = {
  services: {
    layout: 'pipeline',
    eyebrow: 'FULL-LIFECYCLE STACK',
    badge: '6 TRACKS',
    heading: 'Architecture, Build & QA',
    nodes: ['Next.js / UI', 'Node / Python', 'AWS / CI'],
    bars: [
      ['SAAS & WEB APPS', '$16–$20/hr', 94],
      ['MOBILE FLUTTER', '$16–$20/hr', 88],
      ['QA AUTOMATION', '98.4% PASS', 98],
    ],
    footer: ['48-HR START', '4+ HR OVERLAP', '100% US IP'],
  },
  pricing: {
    layout: 'chart',
    eyebrow: 'CAPITAL EFFICIENCY MATRIX',
    badge: '50–70% SAVED',
    heading: 'Dedicated Pod vs US Agency',
    nodes: ['US ($150/hr)', 'Elite ($18/hr)', 'Zero Fees'],
    bars: [
      ['US AGENCY BURN', '$24K / mo', 96],
      ['ELITEINFOTEC POD', '$2.88K / mo', 28],
      ['CAPITAL SAVED', '$253K / yr', 88],
    ],
    footer: ['NO BENCH FEE', '14-DAY TRIAL', 'ACH / WIRE'],
  },
  about: {
    layout: 'orbit',
    eyebrow: 'TOP 3% VETTING PIPELINE',
    badge: '50+ BRANDS',
    heading: 'Founder & CTO Led Squads',
    nodes: ['18% Screen', 'Arch Review', 'US Overlap'],
    bars: [
      ['CLIENT RATING', '4.9 / 5.0', 98],
      ['VETTED SENIORITY', '5–10+ Yrs', 92],
      ['PR TURNAROUND', '24-Hr Cycle', 95],
    ],
    footer: ['DIRECT CTO', 'EST / PST SYNC', 'ZERO MIDDLEMEN'],
  },
  'case-studies': {
    layout: 'chart',
    eyebrow: 'VERIFIED OUTCOMES · 8 INDUSTRIES',
    badge: '24 STUDIES',
    heading: 'Production Latency & Scale',
    nodes: ['FinTech -62%', 'HIPAA 5W Early', 'SaaS 45K+ MAU'],
    bars: [
      ['SETTLEMENT LATENCY', '-62% P99', 92],
      ['QUOTE TURNAROUND', '18m → 12s', 96],
      ['COST SAVINGS YR 1', '$140K+ Saved', 89],
    ],
    footer: ['0 DOWNTIME', 'SOC2 PASSED', '8 VERTICALS'],
  },
  reviews: {
    layout: 'orbit',
    eyebrow: 'GLOBAL CLIENT FEEDBACK',
    badge: '104+ REVIEWS',
    heading: 'Verified Executive Ratings',
    nodes: ['42+ US CTOs', '34+ UK & EU', '28+ UAE'],
    bars: [
      ['CODE QUALITY', '4.9 / 5.0', 98],
      ['OVERLAP SYNC', '4.9 / 5.0', 97],
      ['ON-TIME SHIPS', '98.4% PRs', 98],
    ],
    footer: ['NYC & AUSTIN', 'LONDON & BERLIN', 'DUBAI'],
  },
  security: {
    layout: 'shield',
    eyebrow: 'ZERO-TRUST ARCHITECTURE',
    badge: 'SOC2 / HIPAA',
    heading: 'IP Ownership & Mutual NDA',
    nodes: ['US Mutual NDA', 'Hardware MFA', 'AES-256 KMS'],
    bars: [
      ['WORK-FOR-HIRE IP', '100% US LAW', 100],
      ['OWASP & CVE GATE', '0 ALERTS', 99],
      ['HIPAA / GDPR BAA', 'DAY 1 SIGNED', 96],
    ],
    footer: ['NO LOCAL SRC', 'LEAST IAM', 'NDA < 2 HRS'],
  },
  process: {
    layout: 'pipeline',
    eyebrow: '4-STEP LAUNCH ENGINE',
    badge: '48-HR START',
    heading: 'Contact to Sprint 1 PRs',
    nodes: ['Day 1 NDA', 'Day 2 Plan', 'Day 3+ Code'],
    bars: [
      ['MUTUAL NDA EXEC', '2 Hours', 100],
      ['ARCHITECT CALL', '24 Hours', 94],
      ['REPO & SLACK LIVE', '48 Hours', 98],
    ],
    footer: ['JIRA READY', 'CI/CD ACTIVE', '14-DAY TRIAL'],
  },
  delivery: {
    layout: 'orbit',
    eyebrow: 'FOLLOW-THE-SUN TOPOLOGY',
    badge: '2.0X VELOCITY',
    heading: 'Synchronized Global Hubs',
    nodes: ['US EST / PST', 'UK / EU CET', 'UAE GST'],
    bars: [
      ['LIVE OVERLAP SYNC', '4+ Hrs/Day', 90],
      ['OVERNIGHT BUILD', '8+ Hrs/Day', 96],
      ['ACTIVE OUTPUT', '16+ Hrs/Day', 98],
    ],
    footer: ['8 AM PRS READY', 'LOOM DEMOS', 'LIVE SLACK'],
  },
  faq: {
    layout: 'shield',
    eyebrow: 'CTO KNOWLEDGE MATRIX',
    badge: 'TRANSPARENT',
    heading: 'Hiring, Legal & Tech Answers',
    nodes: ['48-Hr Start', 'US IP & NDA', 'SOC2 Stack'],
    bars: [
      ['RATE CLARITY', '$15–$20/hr', 100],
      ['RISK PROTECTION', '14-Day Trial', 100],
      ['TIMEZONE SYNC', 'EST / PST', 95],
    ],
    footer: ['ZERO HIDDEN FEE', 'DIRECT DEVS', 'OWN REPOS'],
  },
  contact: {
    layout: 'shield',
    eyebrow: 'DIRECT ENGINEERING DESK',
    badge: 'REPLY < 2 HRS',
    heading: 'NDA & Discovery Dispatch',
    nodes: ['Mutual NDA', 'CTO Scoping', 'Pod Match'],
    bars: [
      ['WHATSAPP DESK', '< 10 Mins', 99],
      ['NDA SIGNED COPY', '< 2 Hours', 96],
      ['POD SPRINT START', '48 Hours', 94],
    ],
    footer: ['ZERO GATEKEEPERS', 'PARAS HIRANI', 'EST / PST'],
  },
  blog: {
    layout: 'pipeline',
    eyebrow: 'ENGINEERING PLAYBOOKS',
    badge: 'DEEP GUIDES',
    heading: 'SaaS Scale & IP Standards',
    nodes: ['US Staffing', 'Microservices', 'SOC2 Ops'],
    bars: [
      ['SYSTEM DESIGN', 'Zero Downtime', 95],
      ['IP CONTRACTS', 'US Copyright', 98],
      ['REMOTE OVERLAP', '4+ Hrs/Day', 92],
    ],
    footer: ['ARCHITECT NOTES', 'CHECKLISTS', 'REAL METRICS'],
  },
  dedicated: {
    layout: 'pipeline',
    eyebrow: 'DEDICATED DEVELOPERS US',
    badge: '$15–$20/HR',
    heading: 'Embedded Top 3% Engineers',
    nodes: ['React / Next', 'Node / Python', 'Your Slack'],
    bars: [
      ['ONBOARDING SPEED', '48 Hours', 98],
      ['US RATE SAVINGS', '50–70% Off', 95],
      ['RETENTION RATE', '96% Annual', 96],
    ],
    footer: ['100% US IP', '14-DAY TRIAL', 'NO LOCK-IN'],
  },
  saas: {
    layout: 'pipeline',
    eyebrow: 'SAAS PRODUCT ENGINEERING',
    badge: 'MULTI-TENANT',
    heading: 'Cloud SaaS & Stripe Core',
    nodes: ['Tenant RBAC', 'Stripe Meter', 'Edge SSR'],
    bars: [
      ['MVP LAUNCH', '3–4 Weeks', 94],
      ['API P99 SPEED', '< 120ms', 96],
      ['UPTIME SLA', '99.98%', 99],
    ],
    footer: ['NEXT.JS 15', 'POSTGRESQL', 'AWS / GCP'],
  },
  custom: {
    layout: 'pipeline',
    eyebrow: 'BESPOKE SYSTEMS US',
    badge: 'ENTERPRISE',
    heading: 'Custom Architecture Pods',
    nodes: ['Domain APIs', 'Clean Schemas', 'CI/CD Gate'],
    bars: [
      ['TEST COVERAGE', '98.4% E2E', 98],
      ['DEPLOY FREQUENCY', 'Daily PRs', 94],
      ['CODE OWNERSHIP', '100% Yours', 100],
    ],
    footer: ['NO TEMPLATES', 'TYPED APIS', 'OBSERVABLE'],
  },
  fintech: {
    layout: 'shield',
    eyebrow: 'FINTECH LEDGER SYSTEMS',
    badge: 'SOC2 TYPE II',
    heading: 'Idempotent Payment Cores',
    nodes: ['Stripe / ACH', 'Audit Vault', 'KYC Flows'],
    bars: [
      ['LATENCY DROP', '-62% P99', 96],
      ['LEDGER INTEGRITY', '100% ACID', 100],
      ['SECURITY AUDIT', 'SOC2 Clean', 98],
    ],
    footer: ['AES-256 KMS', 'NODE / GO', 'POSTGRES'],
  },
  healthtech: {
    layout: 'shield',
    eyebrow: 'HIPAA HEALTHCARE PODS',
    badge: 'BAA SIGNED',
    heading: 'Encrypted Clinical Portals',
    nodes: ['HL7 / FHIR', 'Telehealth UI', 'PHI Vault'],
    bars: [
      ['HIPAA CONTROLS', 'BAA + MFA', 100],
      ['PATIENT INTAKE', 'WCAG AA', 96],
      ['LAUNCH SPEED', '5 Wks Early', 92],
    ],
    footer: ['ENCRYPTED PHI', 'AUDIT LOGS', 'US-EAST VPC'],
  },
  mobile: {
    layout: 'pipeline',
    eyebrow: 'FLUTTER & REACT NATIVE',
    badge: '60FPS NATIVE',
    heading: 'iOS & Android Single Code',
    nodes: ['Flutter UI', 'Offline Sync', 'Fastlane CI'],
    bars: [
      ['CODE SHARING', '95% Unified', 95],
      ['FRAME BUDGET', '60fps Lock', 98],
      ['STORE APPROVAL', 'Dual OS', 96],
    ],
    footer: ['FACEID AUTH', 'SQLITE CACHE', 'PUSH ALERTS'],
  },
  'react-node': {
    layout: 'pipeline',
    eyebrow: 'FULL-STACK JAVASCRIPT',
    badge: 'TYPESCRIPT',
    heading: 'React, Next.js & Node.js',
    nodes: ['Next App UI', 'Node / tRPC', 'Redis + PG'],
    bars: [
      ['SHARED TYPES', 'End-to-End', 100],
      ['SSR CORE VITALS', '99 / 100', 99],
      ['UNIT + E2E QA', 'Playwright', 97],
    ],
    footer: ['STRICT TS', 'ZOD SCHEMAS', 'ZERO BLOAT'],
  },
  python: {
    layout: 'chart',
    eyebrow: 'BACKEND & DATA PIPELINES',
    badge: 'FASTAPI / ETL',
    heading: 'High-Throughput Python Core',
    nodes: ['FastAPI Async', 'Worker Queue', 'Vector / SQL'],
    bars: [
      ['OCR ACCURACY', '99.1% Match', 99],
      ['THROUGHPUT', '3.4x Output', 94],
      ['TASK LATENCY', '< 120ms', 96],
    ],
    footer: ['PYDANTIC V2', 'CELERY / REDIS', 'DOCKER'],
  },
  uiux: {
    layout: 'chart',
    eyebrow: 'PRODUCT DESIGN SYSTEMS',
    badge: 'WCAG 2.1 AA',
    heading: 'Figma Tokens to React UI',
    nodes: ['Figma Tokens', 'Storybook', 'A11y Audit'],
    bars: [
      ['DEV HANDOFF', '40% Faster', 94],
      ['CONTRAST PASS', '4.5:1+ AA', 100],
      ['CONVERSION LIFT', '+34% Flow', 91],
    ],
    footer: ['TAILWIND V4', 'FIGMA VARS', 'CLS 0.0'],
  },
  qa: {
    layout: 'shield',
    eyebrow: 'SHIFT-LEFT QA ENGINEERING',
    badge: '98.4% PASS',
    heading: 'Automated Regression Gates',
    nodes: ['Playwright', 'k6 Load Test', 'OWASP Gate'],
    bars: [
      ['E2E SUITE PASS', '412 / 412', 99],
      ['CVE BLOCKING', '0 Critical', 100],
      ['PR GATE SPEED', '< 4 Min CI', 95],
    ],
    footer: ['CYPRESS', 'JEST', 'GITHUB ACTIONS'],
  },
  legacy: {
    layout: 'pipeline',
    eyebrow: 'STRANGLER MODERNIZATION',
    badge: 'ZERO DOWNTIME',
    heading: 'Monolith to Microservices',
    nodes: ['Legacy SQL', 'Dual Sync', 'Edge Cloud'],
    bars: [
      ['RECORDS MOVED', '1.8M+ Rows', 97],
      ['DOWNTIME', '0 Seconds', 100],
      ['QUERY SPEEDUP', '4.2x Faster', 94],
    ],
    footer: ['CANARY CUTOVER', 'ROLLBACK SAFE', 'AWS / GCP'],
  },
  cloud: {
    layout: 'orbit',
    eyebrow: 'CLOUD INFRA & TERRAFORM',
    badge: 'IAC READY',
    heading: 'Resilient AWS & GCP DevOps',
    nodes: ['Terraform IaC', 'K8s / ECS', 'Observability'],
    bars: [
      ['INFRA DRIFT', '0% Managed', 100],
      ['UPTIME SLA', '99.98%', 99],
      ['DEPLOY TIME', '< 3 Mins', 95],
    ],
    footer: ['SENTRY ALERTS', 'BLUE / GREEN', 'AUTO-SCALE'],
  },
  staff: {
    layout: 'orbit',
    eyebrow: 'US IT STAFF AUGMENTATION',
    badge: '48-HR MATCH',
    heading: 'Instant Senior Bandwidth',
    nodes: ['Top 3% Pool', 'Your Standup', 'CTO Review'],
    bars: [
      ['CANDIDATE MATCH', '24–36 Hrs', 96],
      ['EST/PST OVERLAP', '4+ Hrs/Day', 95],
      ['COST VS US', '60% Saved', 92],
    ],
    footer: ['ZERO RECRUIT', '14-DAY TRIAL', 'FLEX SCALE'],
  },
  mvp: {
    layout: 'pipeline',
    eyebrow: 'RAPID STARTUP LAUNCH',
    badge: '$3.5K – $6K',
    heading: 'Investor-Ready MVP in 4 Wks',
    nodes: ['Figma Flow', 'Core SaaS', 'Live Launch'],
    bars: [
      ['SPRINT DELIVERY', '3–4 Weeks', 96],
      ['FIXED BUDGET', '$3.5K–$6K', 94],
      ['IP OWNERSHIP', '100% Yours', 100],
    ],
    footer: ['STRIPE BILLING', 'AUTH READY', 'CLEAN REPO'],
  },
  squads: {
    layout: 'orbit',
    eyebrow: 'DEDICATED POD TOPOLOGY',
    badge: 'POD READY',
    heading: 'Architect + Devs + QA Pod',
    nodes: ['Tech Lead', '2× Sr Devs', 'QA Auto'],
    bars: [
      ['POD SYNERGY', 'Full-Cycle', 97],
      ['SPRINT OUTPUT', '2.0x Faster', 96],
      ['MONTHLY BURN', '65% Saved', 94],
    ],
    footer: ['WEEKLY DEMOS', 'SLACK SYNC', 'ZERO HR'],
  },
};

export function BannerArchitectureSvg({
  variant,
  className = '',
}: {
  variant: BannerSvgVariant;
  className?: string;
}) {
  const m = BANNER_META[variant];

  return (
    <div
      className={`bg-light-surface-container-lowest border border-light-outline-variant rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-light-outline-variant/70">
        <span className="font-mono text-xs font-medium tracking-[0.4px] text-light-secondary">
          {m.eyebrow}
        </span>
        <span className="font-mono text-xs font-semibold text-light-primary tabular-nums">
          {m.badge}
        </span>
      </div>

      <svg
        viewBox="0 0 420 220"
        preserveAspectRatio="xMidYMid meet"
        className="w-full aspect-[420/220] h-auto block shrink-0 my-auto"
        role="img"
        aria-label={`${m.heading} architectural SVG schematic`}
      >
        <rect width="420" height="220" rx="10" fill="#00112D" />
        <path
          d="M0 36 H420 M0 72 H420 M0 108 H420 M0 144 H420 M0 180 H420 M60 0 V220 M120 0 V220 M180 0 V220 M240 0 V220 M300 0 V220 M360 0 V220"
          stroke="#7FF5F4"
          strokeOpacity="0.07"
          strokeWidth="1"
        />

        {/* Top Title Strip inside SVG */}
        <rect x="14" y="12" width="392" height="28" rx="6" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.25" />
        <circle cx="27" cy="26" r="3.5" fill="#7FF5F4" />
        <text x="38" y="29.5" className="font-headline" fontSize="10.5" fontWeight="600" fill="#FFFFFF">
          {m.heading}
        </text>
        <rect x="294" y="17" width="104" height="18" rx="4" fill="#006A6A" />
        <text x="346" y="28.5" textAnchor="middle" className="font-body" fontSize="8.2" fontWeight="700" fill="#7FF5F4">
          {m.badge}
        </text>

        {/* Layout Variant Middle Section */}
        {m.layout === 'pipeline' && (
          <g>
            <path d="M130 70 H152 M268 70 H290" stroke="#7FF5F4" strokeWidth="2" strokeDasharray="4 4" />
            {m.nodes.map((node, i) => {
              const x = 14 + i * 138;
              const isMid = i === 1;
              return (
                <g key={node}>
                  <rect
                    x={x}
                    y="48"
                    width="116"
                    height="44"
                    rx="8"
                    fill={isMid ? '#006A6A' : '#0E264A'}
                    stroke={isMid ? '#7FF5F4' : '#798EB8'}
                    strokeOpacity={isMid ? '0.9' : '0.35'}
                  />
                  <text
                    x={x + 58}
                    y="66"
                    textAnchor="middle"
                    className="font-body"
                    fontSize="8.2"
                    fill="#7FF5F4"
                  >
                    0{i + 1} · NODE
                  </text>
                  <text
                    x={x + 58}
                    y="81.5"
                    textAnchor="middle"
                    className="font-headline"
                    fontSize="9.8"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {node}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {m.layout === 'shield' && (
          <g>
            <path d="M124 70 H140 M280 70 H296" stroke="#7FF5F4" strokeWidth="1.8" strokeDasharray="3 3" />
            <rect x="14" y="50" width="110" height="40" rx="7" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.35" />
            <text x="69" y="73" textAnchor="middle" className="font-body" fontSize="9" fill="#FFFFFF" fontWeight="600">
              {m.nodes[0]}
            </text>

            {/* Center Shield Hexagon/Badge */}
            <rect x="140" y="46" width="140" height="48" rx="10" fill="#006A6A" stroke="#7FF5F4" strokeWidth="1.5" />
            <circle cx="157" cy="70" r="8" fill="#00112D" />
            <path d="M153 70 L156 73 L162 67" fill="none" stroke="#7FF5F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <text x="222" y="66.5" textAnchor="middle" className="font-headline" fontSize="9.2" fontWeight="700" fill="#FFFFFF">
              {m.nodes[1]}
            </text>
            <text x="222" y="80.5" textAnchor="middle" className="font-body" fontSize="8" fill="#7FF5F4">
              VERIFIED
            </text>

            <rect x="296" y="50" width="110" height="40" rx="7" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.35" />
            <text x="351" y="73" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4" fontWeight="600">
              {m.nodes[2]}
            </text>
          </g>
        )}

        {m.layout === 'orbit' && (
          <g>
            <ellipse cx="210" cy="70" rx="166" ry="22" fill="none" stroke="#7FF5F4" strokeOpacity="0.3" strokeDasharray="4 4" />
            {m.nodes.map((node, i) => {
              const cx = i === 0 ? 74 : i === 1 ? 210 : 346;
              const isMid = i === 1;
              return (
                <g key={node}>
                  <rect
                    x={cx - 60}
                    y="52"
                    width="120"
                    height="36"
                    rx="12"
                    fill={isMid ? '#006A6A' : '#0E264A'}
                    stroke={isMid ? '#7FF5F4' : '#798EB8'}
                    strokeOpacity={isMid ? '0.9' : '0.4'}
                  />
                  <text
                    x={cx}
                    y="73"
                    textAnchor="middle"
                    className="font-body"
                    fontSize="9"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {node}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {m.layout === 'chart' && (
          <g>
            {m.nodes.map((node, i) => {
              const x = 14 + i * 134;
              return (
                <rect
                  key={node}
                  x={x}
                  y="48"
                  width="124"
                  height="42"
                  rx="7"
                  fill={i === 1 ? '#006A6A' : '#0E264A'}
                  stroke="#798EB8"
                  strokeOpacity="0.35"
                />
              );
            })}
            {m.nodes.map((node, i) => {
              const x = 14 + i * 134;
              return (
                <text
                  key={node}
                  x={x + 62}
                  y="72.5"
                  textAnchor="middle"
                  className="font-body"
                  fontSize="9"
                  fontWeight="600"
                  fill={i === 2 ? '#7FF5F4' : '#FFFFFF'}
                >
                  {node}
                </text>
              );
            })}
          </g>
        )}

        {/* Bottom Telemetry Bars */}
        <rect x="14" y="102" width="392" height="104" rx="8" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.22" />
        {m.bars.map(([label, val, pct], idx) => {
          const y = 114 + idx * 30;
          const barWidth = Math.round((pct / 100) * 144);
          return (
            <g key={label}>
              <text x="24" y={y + 13} className="font-body" fontSize="8.2" fill="#B2C7F4">
                {label}
              </text>
              <rect x="154" y={y + 5} width="144" height="8" rx="4" fill="#00112D" />
              <rect x="154" y={y + 5} width={barWidth} height="8" rx="4" fill={idx === 2 ? '#7FF5F4' : '#006A6A'} />
              <text x="396" y={y + 13} textAnchor="end" className="font-body" fontSize="8.8" fontWeight="700" fill="#7FF5F4">
                {val}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="pt-2 border-t border-light-outline-variant/80 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-light-on-surface-variant">
        {m.footer.map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-light-secondary" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

type SplitWorkflowProps =
  | { variant: 'engagement'; step: number }
  | { variant: 'sun'; phase: number; tzLabel: string }
  | { variant: 'pricing'; devs: number; rate: number; pct: number }
  | { variant: 'security' }
  | { variant: 'org' };

export function SplitWorkflowSvg(props: SplitWorkflowProps) {
  if (props.variant === 'engagement') {
    const steps = ['01 NDA', '02 Plan', '03 Repo', '04 Ship'];
    return (
      <svg
        viewBox="0 0 380 84"
        preserveAspectRatio="xMidYMid meet"
        className="w-full aspect-[380/84] h-auto block shrink-0 rounded-lg"
        role="img"
        aria-label={`4-step onboarding workflow diagram highlighting step ${props.step}`}
      >
        <rect width="380" height="84" rx="8" fill="#00112D" />
        <path d="M56 42 H324" stroke="#7FF5F4" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 4" />
        {steps.map((label, idx) => {
          const x = 14 + idx * 92;
          const active = props.step === idx + 1;
          const done = props.step > idx + 1;
          return (
            <g key={label}>
              <rect
                x={x}
                y="20"
                width="76"
                height="44"
                rx="7"
                fill={active ? '#006A6A' : done ? '#0E264A' : '#061936'}
                stroke={active ? '#7FF5F4' : '#798EB8'}
                strokeWidth={active ? '1.5' : '1'}
                strokeOpacity={active ? '1' : '0.35'}
              />
              <circle cx={x + 14} cy="34" r="3" fill={active || done ? '#7FF5F4' : '#798EB8'} />
              <text
                x={x + 38}
                y="50"
                textAnchor="middle"
                className="font-body"
                fontSize="10"
                fontWeight={active ? '700' : '500'}
                fill={active ? '#FFFFFF' : '#B2C7F4'}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (props.variant === 'sun') {
    const labels = ['SYNC', 'SPECS', 'BUILD', 'MERGE'];
    return (
      <svg
        viewBox="0 0 380 86"
        preserveAspectRatio="xMidYMid meet"
        className="w-full aspect-[380/86] h-auto block shrink-0 rounded-lg"
        role="img"
        aria-label={`24-hour development orbit for ${props.tzLabel} showing phase ${props.phase}`}
      >
        <rect width="380" height="86" rx="8" fill="#00112D" />
        <path d="M24 26 H356" stroke="#798EB8" strokeOpacity="0.25" strokeWidth="1" />
        <text x="16" y="18" className="font-body" fontSize="9" fill="#7FF5F4">
          24-HR CYCLE · {props.tzLabel.toUpperCase()}
        </text>
        <text x="364" y="18" textAnchor="end" className="font-body" fontSize="9" fill="#B2C7F4">
          PHASE 0{props.phase} ACTIVE
        </text>
        {labels.map((lbl, idx) => {
          const x = 14 + idx * 90;
          const active = props.phase === idx + 1;
          return (
            <g key={lbl}>
              <rect
                x={x}
                y="34"
                width="82"
                height="40"
                rx="6"
                fill={active ? '#006A6A' : '#0E264A'}
                stroke={active ? '#7FF5F4' : '#798EB8'}
                strokeOpacity={active ? '1' : '0.3'}
              />
              <text
                x={x + 41}
                y="51"
                textAnchor="middle"
                className="font-body"
                fontSize="8.5"
                fill="#7FF5F4"
              >
                0{idx + 1}
              </text>
              <text
                x={x + 41}
                y="65"
                textAnchor="middle"
                className="font-headline"
                fontSize="10.5"
                fontWeight="700"
                fill="#FFFFFF"
              >
                {lbl}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  if (props.variant === 'pricing') {
    const eliteBar = Math.max(18, Math.round(((100 - props.pct) / 100) * 156));
    return (
      <svg
        viewBox="0 0 420 96"
        preserveAspectRatio="xMidYMid meet"
        className="w-full aspect-[420/96] h-auto block shrink-0 rounded-xl border border-light-outline-variant"
        role="img"
        aria-label={`Cost comparison chart showing ${props.pct}% savings for ${props.devs} engineers at ${props.rate} dollars per hour`}
      >
        <rect width="420" height="96" fill="#00112D" />
        <text x="16" y="24" className="font-body" fontSize="9.2" fill="#7FF5F4">
          MONTHLY BURN COMPARISON · {props.devs} SENIOR ENGINEER{props.devs > 1 ? 'S' : ''}
        </text>
        <text x="16" y="50" className="font-body" fontSize="9.2" fill="#B2C7F4">
          US AGENCY
        </text>
        <rect x="104" y="40" width="156" height="12" rx="4" fill="#798EB8" fillOpacity="0.45" />
        <text x="404" y="50" textAnchor="end" className="font-body" fontSize="9.2" fill="#FFFFFF">
          ${(props.devs * 150 * 160).toLocaleString('en-US')}/mo
        </text>

        <text x="16" y="76" className="font-body" fontSize="9.2" fill="#7FF5F4" fontWeight="600">
          ELITE POD
        </text>
        <rect x="104" y="66" width={eliteBar} height="12" rx="4" fill="#7FF5F4" />
        <text x="404" y="76" textAnchor="end" className="font-body" fontSize="9.2" fontWeight="700" fill="#7FF5F4">
          ${(props.devs * props.rate * 160).toLocaleString('en-US')}/mo (-{props.pct}%)
        </text>
      </svg>
    );
  }

  if (props.variant === 'org') {
    return (
      <svg
        viewBox="0 0 380 110"
        preserveAspectRatio="xMidYMid meet"
        className="w-full aspect-[380/110] h-auto block shrink-0 rounded-xl"
        role="img"
        aria-label="Direct executive accountability topology from US CTO to Founder and Principal Architect"
      >
        <rect width="380" height="110" rx="10" fill="#00112D" />
        <path d="M106 55 H128 M252 55 H274" stroke="#7FF5F4" strokeWidth="1.8" strokeDasharray="3 3" />
        <rect x="12" y="28" width="94" height="54" rx="8" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.4" />
        <text x="59" y="50" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
          US TEAM
        </text>
        <text x="59" y="68" textAnchor="middle" className="font-headline" fontSize="10" fontWeight="600" fill="#FFFFFF">
          Founder / CTO
        </text>

        <rect x="128" y="22" width="124" height="66" rx="8" fill="#006A6A" stroke="#7FF5F4" />
        <text x="190" y="44" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
          DIRECT LEAD
        </text>
        <text x="190" y="61" textAnchor="middle" className="font-headline" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
          Paras &amp; Dhrumil
        </text>
        <text x="190" y="77" textAnchor="middle" className="font-body" fontSize="8.5" fill="#FFFFFF">
          Zero Gatekeepers
        </text>

        <rect x="274" y="28" width="94" height="54" rx="8" fill="#0E264A" stroke="#7FF5F4" strokeOpacity="0.45" />
        <text x="321" y="50" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
          TOP 3%
        </text>
        <text x="321" y="68" textAnchor="middle" className="font-headline" fontSize="10" fontWeight="600" fill="#FFFFFF">
          Senior Squad
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 380 96"
      preserveAspectRatio="xMidYMid meet"
      className="w-full aspect-[380/96] h-auto block shrink-0 rounded-xl"
      role="img"
      aria-label="Mutual US NDA and IP ownership verification pipeline"
    >
      <rect width="380" height="96" rx="10" fill="#00112D" />
      <path d="M118 48 H144 M236 48 H262" stroke="#7FF5F4" strokeWidth="1.8" strokeDasharray="3 3" />
      <rect x="14" y="22" width="104" height="52" rx="7" fill="#0E264A" stroke="#798EB8" strokeOpacity="0.35" />
      <text x="66" y="44" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
        2 HOURS
      </text>
      <text x="66" y="61" textAnchor="middle" className="font-headline" fontSize="11" fontWeight="600" fill="#FFFFFF">
        Mutual NDA
      </text>

      <rect x="144" y="18" width="92" height="60" rx="8" fill="#006A6A" stroke="#7FF5F4" />
      <text x="190" y="43" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
        US LAW
      </text>
      <text x="190" y="60" textAnchor="middle" className="font-headline" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
        100% IP Lock
      </text>

      <rect x="262" y="22" width="104" height="52" rx="7" fill="#0E264A" stroke="#7FF5F4" strokeOpacity="0.4" />
      <text x="314" y="44" textAnchor="middle" className="font-body" fontSize="9" fill="#7FF5F4">
        48 HOURS
      </text>
      <text x="314" y="61" textAnchor="middle" className="font-headline" fontSize="11" fontWeight="600" fill="#FFFFFF">
        Sprint 1 PRs
      </text>
    </svg>
  );
}

