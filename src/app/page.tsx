import React from 'react';
import HeroSection from '@/components/ui/HeroSection';
import PlatformOverviewSection from '@/components/ui/PlatformOverviewSection';
import SolutionsGridSection from '@/components/ui/SolutionsGridSection';
import CaseStudiesCarousel from '@/components/ui/CaseStudiesCarousel';
import EngineeringSection from '@/components/ui/EngineeringSection';
import IntelligenceSection from '@/components/ui/IntelligenceSection';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PlatformOverviewSection />
      <SolutionsGridSection />
      <CaseStudiesCarousel />
      <EngineeringSection />
      <IntelligenceSection />
      <FinalCtaBanner />
    </main>
  );
}
