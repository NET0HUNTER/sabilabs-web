import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import SolutionsGridSection from '@/components/ui/SolutionsGridSection';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export const metadata = createPageMetadata({
  title: 'Industries & Solutions | Sabi Labs',
  description:
    'Tailored enterprise systems, automation, and data intelligence for distribution, government, NGOs, education, SMEs, and data-intensive organizations.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="INDUSTRIES & SECTORS"
        title="Domain-specific systems built for real operational complexity"
        description="We study sector regulations, branch structures, connectivity realities, and reporting obligations before writing a single line of code."
        breadcrumb={[{ label: 'Industries' }]}
      />
      <SolutionsGridSection />
      <FinalCtaBanner />
    </main>
  );
}
