import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';
import { ActionButton } from '@/components/ui/ActionButton';

export const metadata = createPageMetadata({
  title: 'System Architecture | Sabi Labs',
  description:
    'How Sabi Labs structures custom enterprise software across core operations, workflow integrations, and security governance.',
  path: '/architecture',
});

const ARCHITECTURE_LAYERS = [
  {
    number: '01',
    name: 'Core Operations Layer',
    headline: 'Unified web and mobile systems modeled on branch reality',
    summary:
      'Rather than forcing staff to patch gaps with spreadsheets, we build domain-specific modules for inventory, admissions, orders, field capture, and reporting on a shared relational database.',
    points: [
      { title: 'Shared Operational Data', detail: 'Every branch, department, and field team reads and writes against one consistent source of truth.' },
      { title: 'Business Rules in Code', detail: 'Pricing tiers, stock transfers, credit limits, and school calendars enforced directly by the system.' },
      { title: 'Offline-Capable Workflows', detail: 'Local queueing and clean sync for rural schools and field operations with intermittent internet.' },
    ],
  },
  {
    number: '02',
    name: 'Workflow & Integration Layer',
    headline: 'Connected approvals and automated ledger synchronization',
    summary:
      'Operational software should never sit in isolation. We automate repetitive handoffs and connect directly to the accounting and collaboration tools your finance team already uses.',
    points: [
      { title: 'Multi-Level Approvals', detail: 'Configurable approval chains by department, grant code, or disbursement amount with escalation alerts.' },
      { title: 'Accounting & Cloud APIs', detail: 'Production integrations with Xero, Zoho, Microsoft 365, Google Workspace, and mobile payment rails.' },
      { title: 'Structured Document Handling', detail: 'Attach LPOs, invoices, and receipts directly to transactions so finance never chases email threads.' },
    ],
  },
  {
    number: '03',
    name: 'Security & Governance Layer',
    headline: 'Role-based control, immutable history, and regulatory readiness',
    summary:
      'Trust is engineered into the architecture. From granular staff permissions to independent cybersecurity assessments, every deployment is built to stand up to donor and statutory audits.',
    points: [
      { title: 'Granular Access Control', detail: 'Separate maker-checker privileges so staff, managers, and directors act strictly within mandate.' },
      { title: 'Complete Audit History', detail: 'Every approval, edit, and API sync records the user, timestamp, and before/after state.' },
      { title: 'Hardened Infrastructure', detail: 'Encrypted transport, automated offsite backups, and documented remediation for security audits.' },
    ],
  },
];

export default function ArchitecturePage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="SYSTEM ARCHITECTURE"
        title="How we structure reliable enterprise software"
        description="A practical three-layer engineering model covering core operational workflows, accounting and cloud integrations, and audit-grade security."
        dark
        breadcrumb={[{ label: 'Architecture' }]}
        ctaLabel="Discuss your architecture"
        ctaHref="/contact"
      />

      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container space-y-14">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <article
              key={layer.number}
              className="border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] bg-white p-8 lg:p-12"
            >
              <div className="max-w-[780px]">
                <p className="text-[12px] font-mono font-bold tracking-[0.12em] uppercase text-[#1D8552]">
                  LAYER {layer.number} · {layer.name}
                </p>
                <h2 className="heading-3 text-[#121715] mt-2">{layer.headline}</h2>
                <p className="body-lg text-[#525E59] mt-3">{layer.summary}</p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {layer.points.map((pt) => (
                  <div key={pt.title} className="p-6 bg-[#F4F8F6] border border-[#D8E2DD]">
                    <h3 className="heading-6 text-[#121715]">{pt.title}</h3>
                    <p className="body-sm text-[#525E59] mt-2">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <ActionButton href="/case-studies" variant="primary">
              See live systems we built
            </ActionButton>
            <ActionButton href="/methodology" variant="tertiary">
              Review our 6-stage process
            </ActionButton>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
