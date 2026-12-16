import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import ContactSection from '@/components/ui/ContactSection';

export const metadata = createPageMetadata({
  title: 'Contact Sabi Labs | Book a Discovery Call',
  description:
    'Contact Sabi Labs Limited in Nairobi, Kenya to scope custom enterprise software, workflow automation, data pipelines, or cybersecurity audits.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="CONTACT SABI LABS"
        title="Let's engineer the right system for your operations"
        description="Book a technical discovery session with our Nairobi team to map your requirements, integrations, and delivery roadmap."
        breadcrumb={[{ label: 'Contact' }]}
      />
      <ContactSection />
    </main>
  );
}
