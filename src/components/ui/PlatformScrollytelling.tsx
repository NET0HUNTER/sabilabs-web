'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ActionButton } from './ActionButton';
import {
  AgentBotIcon,
  CodeBracketIcon,
  DocumentIcon,
  HumanApproveIcon,
  ShieldCheckIcon,
  WorkflowNodeIcon,
} from './Icons';

type NodeId =
  | 'intake'
  | 'inventory'
  | 'credit'
  | 'erp'
  | 'compliance'
  | 'analytics'
  | 'approval'
  | 'ledger';

type DiagramNode = {
  id: NodeId;
  badge: string;
  title: string;
  stage: string;
  icon: 'agent' | 'doc' | 'api' | 'workflow' | 'human' | 'shield';
};

const WORKFLOW_NODES: DiagramNode[] = [
  { id: 'intake', badge: 'INTAKE', title: 'Order & Request Intake', stage: 'Stage 01 · Capture', icon: 'agent' },
  { id: 'inventory', badge: 'DOCS', title: 'Document & Stock Check', stage: 'Stage 02 · Validation', icon: 'doc' },
  { id: 'credit', badge: 'API', title: 'Credit & Policy Sync', stage: 'Stage 02 · Validation', icon: 'api' },
  { id: 'erp', badge: 'ERP', title: 'Post to Core System', stage: 'Stage 02 · Validation', icon: 'workflow' },
  { id: 'compliance', badge: 'RULES', title: 'Compliance Orchestration', stage: 'Stage 03 · Control', icon: 'shield' },
  { id: 'analytics', badge: 'AI', title: 'Risk & Anomaly Triage', stage: 'Stage 03 · Control', icon: 'agent' },
  { id: 'approval', badge: 'HUMAN', title: 'Multi-Level Approval', stage: 'Stage 04 · Decision', icon: 'human' },
  { id: 'ledger', badge: 'LEDGER', title: 'Xero & Executive Sync', stage: 'Stage 04 · Outcome', icon: 'workflow' },
];

type PillarBlurb = {
  id: string;
  title: string;
  body: string;
  icon: 'workflow' | 'agent' | 'doc' | 'api' | 'human' | 'shield';
  activeNodes: NodeId[];
  statusPills: Partial<Record<NodeId, string>>;
  governanceBanner?: string;
};

type Pillar = {
  number: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  blurbs: PillarBlurb[];
};

const PILLARS: Pillar[] = [
  {
    number: '01',
    eyebrow: 'ARCHITECTURE',
    heading: 'Where operations get unified',
    description:
      'Coordinate work across teams, software, and branches—keeping every process moving with visibility, durability, and control.',
    ctaLabel: 'Explore enterprise systems',
    ctaHref: '/capabilities#enterprise-systems',
    blurbs: [
      {
        id: 'p1-b1',
        title: 'One process, end to end',
        body: 'Connect intake, inventory, approvals, and accounting in one continuous operational backbone instead of disconnected spreadsheets.',
        icon: 'workflow',
        activeNodes: ['intake', 'inventory', 'credit', 'erp'],
        statusPills: { intake: 'Captured', erp: 'Synced' },
      },
      {
        id: 'p1-b2',
        title: 'Built around your rules',
        body: 'Software modeled on how your branches, roles, and statutory controls actually operate—not rigid off-the-shelf templates.',
        icon: 'api',
        activeNodes: ['credit', 'erp', 'compliance'],
        statusPills: { compliance: 'Rules verified' },
      },
      {
        id: 'p1-b3',
        title: 'Exceptions, handled cleanly',
        body: 'When stock variances, low-connectivity syncs, or budget thresholds trigger, exceptions route automatically to the right owner.',
        icon: 'human',
        activeNodes: ['compliance', 'approval'],
        statusPills: { approval: 'Escalated' },
      },
      {
        id: 'p1-b4',
        title: 'Outcomes you can measure',
        body: 'Every transaction updates management dashboards and accounting ledgers in real time with zero manual reconciliation.',
        icon: 'doc',
        activeNodes: ['analytics', 'approval', 'ledger'],
        statusPills: { ledger: 'Reconciled' },
      },
    ],
  },
  {
    number: '02',
    eyebrow: 'AUTOMATION & AI',
    heading: 'Where the work gets done',
    description:
      'AI assists triage, workflows execute reliably, and people step in where judgment matters—across every application your teams rely on.',
    ctaLabel: 'Explore automation & AI',
    ctaHref: '/capabilities#automation-ai',
    blurbs: [
      {
        id: 'p2-b1',
        title: 'AI-assisted triage',
        body: 'Automate high-volume classification, anomaly detection, and request routing while staying strictly within defined business controls.',
        icon: 'agent',
        activeNodes: ['intake', 'analytics'],
        statusPills: { intake: 'Triaged', analytics: 'Scored' },
      },
      {
        id: 'p2-b2',
        title: 'Documents, understood',
        body: 'Extract structured data from invoices, LPOs, and field forms directly into your ERP without manual re-keying.',
        icon: 'doc',
        activeNodes: ['intake', 'inventory'],
        statusPills: { inventory: 'Extracted' },
      },
      {
        id: 'p2-b3',
        title: 'APIs & workflows act',
        body: 'Deterministic integrations connect Xero, Zoho, Microsoft 365, Google Workspace, and mobile payments automatically.',
        icon: 'api',
        activeNodes: ['credit', 'erp', 'ledger'],
        statusPills: { credit: 'API 200 OK', ledger: 'Xero synced' },
      },
      {
        id: 'p2-b4',
        title: 'People decide',
        body: 'Human judgment stays a first-class workflow step. Multi-level financial and operational approvals happen exactly where they matter.',
        icon: 'human',
        activeNodes: ['compliance', 'approval'],
        statusPills: { approval: 'Director sign-off' },
      },
    ],
  },
  {
    number: '03',
    eyebrow: 'GOVERNANCE & SECURITY',
    heading: 'Where trust gets enforced',
    description:
      'Every action, permission, and decision is captured in a complete business record so leadership can scale systems with confidence.',
    ctaLabel: 'Explore security & audits',
    ctaHref: '/case-studies/sacco-security-assessment',
    blurbs: [
      {
        id: 'p3-b1',
        title: 'Data, protected',
        body: 'End-to-end encryption, strict tenant isolation, and clean data validation safeguard sensitive financial and institutional records.',
        icon: 'shield',
        activeNodes: ['intake', 'inventory', 'erp'],
        statusPills: { erp: 'AES-256 encrypted' },
        governanceBanner: 'DATA PROTECTION: End-to-end encryption & input sanitization active',
      },
      {
        id: 'p3-b2',
        title: 'Access, controlled',
        body: 'Granular role-based access control ensures staff, branch managers, and executives see and approve only what their mandate allows.',
        icon: 'human',
        activeNodes: ['compliance', 'approval'],
        statusPills: { approval: '4-tier RBAC' },
        governanceBanner: 'ACCESS GOVERNANCE: Least-privilege roles & approval limits enforced',
      },
      {
        id: 'p3-b3',
        title: 'Compliance, verified',
        body: 'Independent cybersecurity assessments and prioritized remediation plans keep SACCOs, NGOs, and enterprises audit-ready.',
        icon: 'api',
        activeNodes: ['credit', 'compliance', 'analytics'],
        statusPills: { compliance: 'Policy passed' },
        governanceBanner: 'SECURITY AUDIT: Regulatory readiness & vulnerability controls verified',
      },
      {
        id: 'p3-b4',
        title: 'Proof, on record',
        body: 'Immutable timestamped decision histories and ledger synchronization give donors, auditors, and boards complete traceability.',
        icon: 'doc',
        activeNodes: ['approval', 'ledger'],
        statusPills: { ledger: 'Audit trail locked' },
        governanceBanner: 'AUDIT LOGGING: 100% of approvals & API transactions recorded',
      },
    ],
  },
];

function RenderIcon({ type, size = 18 }: { type: DiagramNode['icon']; size?: number }) {
  switch (type) {
    case 'agent':
      return <AgentBotIcon size={size} />;
    case 'doc':
      return <DocumentIcon size={size} />;
    case 'api':
      return <CodeBracketIcon size={size} />;
    case 'human':
      return <HumanApproveIcon size={size} />;
    case 'shield':
      return <ShieldCheckIcon size={size} />;
    default:
      return <WorkflowNodeIcon size={size} />;
  }
}

function StickyWorkflowDiagram({ blurb }: { blurb: PillarBlurb }) {
  const rows: [DiagramNode, DiagramNode][] = [
    [WORKFLOW_NODES[0], WORKFLOW_NODES[1]],
    [WORKFLOW_NODES[2], WORKFLOW_NODES[3]],
    [WORKFLOW_NODES[4], WORKFLOW_NODES[5]],
    [WORKFLOW_NODES[6], WORKFLOW_NODES[7]],
  ];

  return (
    <div className="sabi-dotted-canvas relative w-full border border-white/10 bg-[#0D1311]/90 p-6 sm:p-8">
      {/* Optional Governance Callout Banner (Pillar 3) */}
      {blurb.governanceBanner && (
        <div className="mb-6 px-4 py-2.5 bg-[#1D8552]/20 border border-[#22C57A]/60 text-[12px] font-mono text-[#4ADE9B] flex items-center gap-2.5">
          <ShieldCheckIcon size={16} className="shrink-0 text-[#22C57A]" />
          <span>{blurb.governanceBanner}</span>
        </div>
      )}

      {/* 4-Row × 2-Column Serpentine Workflow Graph (1:1 UiPath visual geometry) */}
      <div className="space-y-5">
        {rows.map(([leftNode, rightNode], rowIdx) => {
          const leftActive = blurb.activeNodes.includes(leftNode.id);
          const rightActive = blurb.activeNodes.includes(rightNode.id);
          const rowConnectorActive = leftActive && rightActive;

          return (
            <div key={rowIdx} className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_28px_1fr] items-center gap-y-3">
                {/* Left Node */}
                <NodeCard
                  node={leftNode}
                  active={leftActive}
                  pill={blurb.statusPills[leftNode.id]}
                />

                {/* Horizontal Connector Arrow */}
                <div className="hidden sm:flex items-center justify-center">
                  <div
                    className={`w-full h-[2px] relative transition-colors duration-300 ${
                      rowConnectorActive ? 'bg-[#22C57A]' : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] ${
                        rowConnectorActive ? 'border-l-[#22C57A]' : 'border-l-white/25'
                      }`}
                    />
                  </div>
                </div>

                {/* Right Node */}
                <NodeCard
                  node={rightNode}
                  active={rightActive}
                  pill={blurb.statusPills[rightNode.id]}
                />
              </div>

              {/* Serpentine Drop Connector to Next Row */}
              {rowIdx < rows.length - 1 && (
                <div className="hidden sm:block h-5 relative my-0.5" aria-hidden="true">
                  <svg viewBox="0 0 600 24" className="w-full h-full overflow-visible" fill="none">
                    <path
                      d="M 450 0 V 10 H 150 V 22"
                      stroke={rightActive ? '#22C57A' : 'rgba(255,255,255,0.16)'}
                      strokeWidth="1.75"
                    />
                    <path
                      d="M 145 17 L 150 23 L 155 17"
                      stroke={rightActive ? '#22C57A' : 'rgba(255,255,255,0.22)'}
                      strokeWidth="1.75"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NodeCard({
  node,
  active,
  pill,
}: {
  node: DiagramNode;
  active: boolean;
  pill?: string;
}) {
  return (
    <div
      className={`relative rounded-[10px] px-4 py-3.5 border transition-all duration-300 flex items-center gap-3.5 ${
        active
          ? 'bg-[#121D18] border-[#22C57A] shadow-[0_0_24px_rgba(34,197,122,0.16)]'
          : 'bg-[#121715]/80 border-white/12 opacity-60'
      }`}
    >
      {/* Floating Status Pill */}
      {pill && (
        <span className="absolute -top-2.5 right-3 px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#1D8552] text-white border border-[#4ADE9B]/60">
          {pill}
        </span>
      )}

      {/* Square Icon Tile (Exact UiPath glowing tile in SabiLabs Emerald) */}
      <div
        className={`w-10 h-10 rounded-[8px] shrink-0 flex items-center justify-center transition-colors duration-300 ${
          active ? 'bg-[#22C57A] text-[#0B0F0E]' : 'bg-[#1C2421] text-white/60'
        }`}
      >
        <RenderIcon type={node.icon} size={19} />
      </div>

      <div className="min-w-0">
        <p
          className={`text-[10px] font-mono font-bold tracking-[0.12em] uppercase ${
            active ? 'text-[#4ADE9B]' : 'text-[#72807A]'
          }`}
        >
          {node.badge}
        </p>
        <p className="text-[14px] font-semibold text-white truncate mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
          {node.title}
        </p>
        <p className="text-[11px] text-[#8A9992] truncate">{node.stage}</p>
      </div>
    </div>
  );
}

function PillarBand({ pillar }: { pillar: Pillar }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const blurbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-blurb-idx'));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    blurbRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentBlurb = pillar.blurbs[activeIdx] ?? pillar.blurbs[0];

  return (
    <div className="py-20 lg:py-28 border-t border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-[540px_1fr] gap-12 lg:gap-16 items-start">
        {/* Left Column: Pillar Numeral + Header + 4 Scroll-Activated Blurbs */}
        <div>
          <div className="flex items-baseline gap-4">
            <span
              className="text-[64px] lg:text-[78px] font-extrabold leading-none tracking-[-0.05em] text-white/12 select-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pillar.number}
            </span>
            <span className="text-[12px] font-mono font-bold tracking-[0.16em] uppercase text-[#22C57A]">
              {pillar.eyebrow}
            </span>
          </div>

          <h3 className="heading-3 text-white mt-4 max-w-[440px]">{pillar.heading}</h3>
          <p className="body-lg text-[#A3B3AC] mt-4 max-w-[464px]">{pillar.description}</p>

          <div className="mt-6">
            <ActionButton href={pillar.ctaHref} variant="link-dark">
              {pillar.ctaLabel}
            </ActionButton>
          </div>

          {/* 4 Interactive Scroll-Synced Blurbs */}
          <div className="mt-12 space-y-4">
            {pillar.blurbs.map((blurb, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={blurb.id}
                  ref={(el) => {
                    blurbRefs.current[idx] = el;
                  }}
                  data-blurb-idx={idx}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-[8px] border transition-all duration-300 flex items-start gap-4 cursor-pointer ${
                    isCurrent
                      ? 'bg-white/[0.06] border-white/15 opacity-100'
                      : 'bg-transparent border-transparent opacity-45 hover:opacity-75'
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 transition-colors ${
                      isCurrent ? 'text-[#22C57A]' : 'text-white/60'
                    }`}
                  >
                    <RenderIcon type={blurb.icon} size={20} />
                  </span>
                  <div>
                    <p
                      className="text-[16px] font-semibold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {blurb.title}
                    </p>
                    <p className="body-sm text-[#B4C2BC] mt-1.5 leading-relaxed">{blurb.body}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Sticky Interactive Workflow Diagram */}
        <div className="lg:sticky lg:top-[132px]">
          <StickyWorkflowDiagram blurb={currentBlurb} />
        </div>
      </div>
    </div>
  );
}

export default function PlatformScrollytelling() {
  return (
    <section
      id="platform"
      data-nav-surface="dark"
      className="w-full bg-[#0B0F0E] text-white pt-[112px] lg:pt-[128px] pb-[96px]"
    >
      <div className="sabi-container">
        {/* Intro Block */}
        <div className="max-w-[872px] mb-12 lg:mb-16">
          <h2 className="heading-2 text-white">
            One partner. Three layers. Every outcome traceable.
          </h2>
          <p className="body-lg text-[#A3B3AC] mt-6">
            Sabi Labs brings together business analysis, custom software, automation, and security governance on one unified architecture—so work moves faster, stays audited, and delivers outcomes leadership can measure.
          </p>
        </div>

        {/* 3 Sticky Scrollytelling Pillars */}
        {PILLARS.map((pillar) => (
          <PillarBand key={pillar.number} pillar={pillar} />
        ))}
      </div>
    </section>
  );
}
