'use client';

import React, { useState } from 'react';
import { ActionButton } from './ActionButton';

type TabKey = 'operations' | 'approvals' | 'governance';

type SystemTab = {
  key: TabKey;
  label: string;
  headline: string;
  description: string;
  bullets: string[];
  linkLabel: string;
  linkHref: string;
};

const SYSTEM_TABS: SystemTab[] = [
  {
    key: 'operations',
    label: 'Core Operations & ERP',
    headline: 'One operational record across branches, stock, and billing.',
    description:
      'Replace fragmented spreadsheets with a single web and mobile platform tailored to how your branches take orders, dispatch inventory, and reconcile invoices.',
    bullets: [
      'Real-time branch stock visibility and transfer tracking',
      'Order-to-delivery workflows with automated invoicing',
      'Offline-capable field and school modules for low-connectivity sites',
    ],
    linkLabel: 'See full architecture',
    linkHref: '/architecture',
  },
  {
    key: 'approvals',
    label: 'Workflows & Integrations',
    headline: 'Structured approvals connected directly to your accounting ledger.',
    description:
      'Route requisitions, disbursements, and purchase orders through clear role-based sign-off tiers, then sync approved entries straight into Xero, Zoho, or Microsoft 365.',
    bullets: [
      'Multi-level financial approval rules by department and threshold',
      'Direct Xero, Zoho, M365, Google Workspace, and mobile money sync',
      'Automated document capture for LPOs, receipts, and field forms',
    ],
    linkLabel: 'Explore automation & integrations',
    linkHref: '/capabilities#automation-ai',
  },
  {
    key: 'governance',
    label: 'Security & Auditability',
    headline: 'Clear permissions and reviewable audit trails built in from day one.',
    description:
      'Every approval, edit, and ledger sync carries a timestamped user record. We pair clean access controls with independent security assessments for regulated teams.',
    bullets: [
      'Role-based access controls aligned to staff and board mandates',
      'Complete decision history ready for donor and statutory audits',
      'Independent vulnerability assessments and remediation roadmaps',
    ],
    linkLabel: 'View security case study',
    linkHref: '/case-studies/sacco-security-assessment',
  },
];

function OperationsPreview() {
  const rows = [
    { id: 'ORD-4821', branch: 'Nairobi Central', item: 'Bulk Distribution Batch', status: 'Dispatched', amount: 'KES 482,000' },
    { id: 'ORD-4822', branch: 'Mombasa Depot', item: 'Warehouse Replenishment', status: 'Invoiced', amount: 'KES 315,400' },
    { id: 'ORD-4823', branch: 'Kisumu Branch', item: 'Direct Retail Fulfilment', status: 'In Transit', amount: 'KES 194,800' },
    { id: 'ORD-4824', branch: 'Eldoret Hub', item: 'Regional Stock Transfer', status: 'Verified', amount: 'KES 268,500' },
  ];

  return (
    <div className="bg-white text-[#121715] border border-[#D8E2DD] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
      <div className="px-6 py-4 border-b border-[#D8E2DD] flex items-center justify-between bg-[#F4F8F6]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525E59]">
            Distribution Management Workspace
          </p>
          <p className="text-[15px] font-bold text-[#121715] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            Active Branch Orders &amp; Stock Sync
          </p>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#E6F4EC] text-[#14663E] border border-[#A7E8C8]">
          4 Branches Connected
        </span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-[#D8E2DD] border-b border-[#D8E2DD]">
        <div className="p-4">
          <p className="text-[11px] text-[#525E59]">Fulfilment Queue</p>
          <p className="text-[20px] font-bold text-[#121715] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            128
          </p>
        </div>
        <div className="p-4">
          <p className="text-[11px] text-[#525E59]">Reconciled Today</p>
          <p className="text-[20px] font-bold text-[#1D8552] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            99.4%
          </p>
        </div>
        <div className="p-4">
          <p className="text-[11px] text-[#525E59]">Xero Sync Status</p>
          <p className="text-[20px] font-bold text-[#121715] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            Current
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-[#D8E2DD] text-[11px] uppercase tracking-wider text-[#525E59] bg-[#FAFDFB]">
              <th className="py-3 px-5 font-semibold">Ref</th>
              <th className="py-3 px-4 font-semibold">Branch</th>
              <th className="py-3 px-4 font-semibold">Status</th>
              <th className="py-3 px-5 font-semibold text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDF3F0]">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-[#F4F8F6] transition-colors">
                <td className="py-3.5 px-5 font-mono text-[12px] font-semibold text-[#121715]">{r.id}</td>
                <td className="py-3.5 px-4 text-[#394640]">
                  <span className="font-medium text-[#121715] block">{r.branch}</span>
                  <span className="text-[11px] text-[#72807A]">{r.item}</span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[#E6F4EC] text-[#14663E]">
                    {r.status}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right font-medium text-[#121715]">{r.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ApprovalsPreview() {
  const steps = [
    { role: 'Program Officer', action: 'Submitted grant disbursement #GR-204', time: '09:14 EAT', done: true },
    { role: 'Finance Controller', action: 'Verified budget line & supporting LPO', time: '09:42 EAT', done: true },
    { role: 'Executive Director', action: 'Approved release (Tier 3 threshold)', time: '10:05 EAT', done: true },
    { role: 'Xero Accounting API', action: 'Posted bill & attached audit PDF', time: '10:06 EAT', done: true },
  ];

  return (
    <div className="bg-white text-[#121715] border border-[#D8E2DD] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
      <div className="px-6 py-4 border-b border-[#D8E2DD] flex items-center justify-between bg-[#F4F8F6]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525E59]">
            Financial Approval Workflow
          </p>
          <p className="text-[15px] font-bold text-[#121715] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            Requisition #GR-204 · Donor Grant Disbursement
          </p>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#1D8552] text-white">
          Synced to Xero
        </span>
      </div>

      <div className="p-6 space-y-4">
        {steps.map((step, i) => (
          <div key={step.role} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <span className="w-7 h-7 bg-[#1D8552] text-white text-[12px] font-bold flex items-center justify-center">
                {i + 1}
              </span>
              {i < steps.length - 1 && <span className="w-px h-7 bg-[#D8E2DD] mt-1" />}
            </div>
            <div className="flex-1 pb-1 border-b border-[#EDF3F0] last:border-b-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14px] font-semibold text-[#121715]">{step.role}</p>
                <span className="text-[11px] font-mono text-[#72807A]">{step.time}</span>
              </div>
              <p className="text-[13px] text-[#525E59] mt-0.5">{step.action}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GovernancePreview() {
  const checks = [
    { control: 'Role-Based Access Matrix', scope: '4 approval tiers · least privilege', state: 'Enforced' },
    { control: 'Decision & Ledger Audit Trail', scope: 'Timestamped user sign-offs', state: 'Active' },
    { control: 'Transport & Storage Security', scope: 'TLS 1.3 + encrypted backups', state: 'Verified' },
    { control: 'Independent Security Review', scope: 'SACCO & regulatory readiness', state: 'Documented' },
  ];

  return (
    <div className="bg-white text-[#121715] border border-[#D8E2DD] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
      <div className="px-6 py-4 border-b border-[#D8E2DD] flex items-center justify-between bg-[#F4F8F6]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#525E59]">
            Governance &amp; Compliance Register
          </p>
          <p className="text-[15px] font-bold text-[#121715] mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            Access Controls &amp; Audit Readiness
          </p>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#121715] text-white">
          Audit Ready
        </span>
      </div>

      <div className="divide-y divide-[#EDF3F0]">
        {checks.map((item) => (
          <div key={item.control} className="px-6 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-[14px] font-semibold text-[#121715]">{item.control}</p>
              <p className="text-[12px] text-[#525E59] mt-0.5">{item.scope}</p>
            </div>
            <span className="px-2.5 py-1 text-[11px] font-semibold bg-[#E6F4EC] text-[#14663E] shrink-0">
              {item.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PlatformOverviewSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('operations');
  const current = SYSTEM_TABS.find((t) => t.key === activeTab) ?? SYSTEM_TABS[0];

  return (
    <section
      id="platform-overview"
      data-nav-surface="dark"
      className="w-full bg-[#0B0F0E] text-white py-[88px] lg:py-[112px]"
    >
      <div className="sabi-container">
        {/* Concise Section Header + Horizontal Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/12">
          <div className="max-w-[660px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#22C57A]">
              How Our Systems Work
            </p>
            <h2 className="heading-2 text-white mt-3">
              Software structured around real operations
            </h2>
          </div>

          <div role="tablist" aria-label="System architecture layers" className="flex flex-wrap gap-2">
            {SYSTEM_TABS.map((tab) => {
              const active = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-4 py-2.5 text-[14px] font-semibold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1D8552] border-[#22C57A] text-white'
                      : 'bg-[#121715] border-white/15 text-white/75 hover:text-white hover:border-white/35'
                  }`}
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single Compact 2-Column Interactive Split (fits cleanly within 1 viewport) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <h3 className="heading-3 text-white">{current.headline}</h3>
            <p className="body-lg text-[#A3B3AC] mt-4">{current.description}</p>

            <ul className="mt-7 space-y-3 text-[15px] text-[#D8E2DD]">
              {current.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#22C57A] shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ActionButton href={current.linkHref} variant="link-dark">
                {current.linkLabel}
              </ActionButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            {activeTab === 'operations' && <OperationsPreview />}
            {activeTab === 'approvals' && <ApprovalsPreview />}
            {activeTab === 'governance' && <GovernancePreview />}
          </div>
        </div>
      </div>
    </section>
  );
}
