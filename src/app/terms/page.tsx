import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';

export const metadata = createPageMetadata({
  title: 'Terms of Use | Sabi Labs',
  description: 'Website terms of use for Sabi Labs Limited.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="LEGAL & GOVERNANCE"
        title="Terms of Use"
        description="Terms governing the use of the Sabi Labs Limited website."
        breadcrumb={[{ label: 'Terms of Use' }]}
      />
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container max-w-[820px] space-y-6 body-md text-[#394640]">
          <p>
            All content, architectural descriptions, and visual assets published on this website are the intellectual property of Sabi Labs Limited and are provided for informational purposes.
          </p>
          <p>
            Software engineering, advisory, integration, and security audit engagements are governed by separate written master services agreements executed between Sabi Labs Limited and the client.
          </p>
        </div>
      </section>
    </main>
  );
}
