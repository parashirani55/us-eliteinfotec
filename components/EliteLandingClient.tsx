'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import SiteHeader from './SiteHeader';
import HeroSection from './HeroSection';

const ReviewsSection = dynamic(() => import('./ReviewsSection'));
const CapabilitiesSection = dynamic(() => import('./CapabilitiesSection'));
const SolutionsComparisonSection = dynamic(() => import('./SolutionsComparisonSection'));
const FollowTheSunSection = dynamic(() => import('./FollowTheSunSection'));
const PricingCalculatorSection = dynamic(() => import('./PricingCalculatorSection'));
const SquadsProjectsSection = dynamic(() => import('./SquadsProjectsSection'));
const TrustAndFormSection = dynamic(() => import('./TrustAndFormSection'));
const FaqAndFooterSection = dynamic(() => import('./FaqAndFooterSection'));

export default function EliteLandingClient() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTopic, setDrawerTopic] = useState('');

  const handleOpenDrawer = (topic: string) => {
    setDrawerTopic(topic);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <div className="cv-auto">
          <ReviewsSection onOpenDrawer={handleOpenDrawer} />
        </div>
        <div className="cv-auto">
          <CapabilitiesSection />
        </div>
        <div className="cv-auto">
          <SolutionsComparisonSection />
        </div>
        <div className="cv-auto">
          <FollowTheSunSection />
        </div>
        <div className="cv-auto">
          <PricingCalculatorSection />
        </div>
        <div className="cv-auto">
          <SquadsProjectsSection />
        </div>
        <div className="cv-auto">
          <TrustAndFormSection />
        </div>
      </main>
      <FaqAndFooterSection
        drawerOpen={drawerOpen}
        drawerTopic={drawerTopic}
        onOpenDrawer={handleOpenDrawer}
        onCloseDrawer={() => setDrawerOpen(false)}
        onSelectDrawerTopic={(topic) => setDrawerTopic(topic)}
      />
    </div>
  );
}
