'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'motion/react';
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
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col overflow-x-clip bg-light-surface">
        <SiteHeader />
        <main className="flex-1">
          <HeroSection />
          <ReviewsSection onOpenDrawer={handleOpenDrawer} />
          <CapabilitiesSection />
          <SolutionsComparisonSection />
          <FollowTheSunSection />
          <PricingCalculatorSection />
          <SquadsProjectsSection />
          <TrustAndFormSection />
        </main>
        <FaqAndFooterSection
          drawerOpen={drawerOpen}
          drawerTopic={drawerTopic}
          onOpenDrawer={handleOpenDrawer}
          onCloseDrawer={() => setDrawerOpen(false)}
          onSelectDrawerTopic={(topic) => setDrawerTopic(topic)}
        />
      </div>
    </MotionConfig>
  );
}
