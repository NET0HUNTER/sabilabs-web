import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';

export const metadata = createPageMetadata({
  title: 'Privacy Policy | Sabi Labs',
  description: 'Privacy notice for Sabi Labs Limited.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="LEGAL & GOVERNANCE"
        title="Privacy Policy"
        description="How Sabi Labs Limited handles inquiry data and protects client confidentiality."
        breadcrumb={[{ label: 'Privacy Policy' }]}
      />
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container max-w-[820px] space-y-6 body-md text-[#394640]">
          <p>
            Sabi Labs Limited collects only the contact and project-scoping details you voluntarily submit through our inquiry forms or direct email communications.
          </p>
          <p>
            We use this information solely to respond to your inquiry, scope technical engagements, and communicate regarding active projects. We never sell or share client information with third-party marketers.
          </p>
          <p>
            For privacy or data-handling requests, contact{' '}
            <a href="mailto:info@sabilabs.co.ke" className="text-[#1D8552] font-semibold underline">
              info@sabilabs.co.ke
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
