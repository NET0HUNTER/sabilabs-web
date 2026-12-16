import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';
import { ActionButton } from '@/components/ui/ActionButton';

export const metadata = createPageMetadata({
  title: 'Custom Systems vs Off-the-Shelf | Sabi Labs',
  description:
    'Sabi Labs builds custom client-engineered enterprise systems rather than generic off-the-shelf software packages.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="DELIBERATELY TAILORED"
        title="Engineered for your business, not off-the-shelf templates"
        description="Sabi Labs does not sell generic boxed software. We architect, build, and integrate systems modeled directly on your operational rules and growth roadmap."
        breadcrumb={[{ label: 'Systems Philosophy' }]}
      />

      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container max-w-[920px] space-y-6">
          <div className="sabi-accent-rule" />
          <h2 className="heading-3 text-[#121715]">Why organizations choose custom-engineered systems</h2>
          <p className="body-lg text-[#525E59]">
            Off-the-shelf tools frequently force growing enterprises, NGOs, and institutions into awkward workarounds, spreadsheet patches, and rigid licensing costs. Every system Sabi Labs delivers is scoped through operational analysis and built to integrate cleanly with your existing accounting, cloud, and field tools.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <ActionButton href="/case-studies" variant="primary">
              Explore systems we have built
            </ActionButton>
            <ActionButton href="/capabilities" variant="tertiary">
              View all capabilities
            </ActionButton>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
