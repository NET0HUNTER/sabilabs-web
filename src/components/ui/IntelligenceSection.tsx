'use client';

import React, { useState } from 'react';
import { ActionButton } from './ActionButton';

type FlowId = 'erp' | 'field' | 'finance';

const FLOW_METRICS: Record<
  FlowId,
  { label: string; volume: string; latency: string; status: string }
> = {
  erp: {
    label: 'Branch ERP & Stock Streams',
    volume: '14,820 records / day',
    latency: '180ms sync',
    status: 'Validated & Reconciled',
  },
  field: {
    label: 'Geospatial & Mobile Field Inputs',
    volume: '3,410 spatial points',
    latency: 'Offline-first queue',
    status: 'GPS & Evidence Tagged',
  },
  finance: {
    label: 'Approvals & Xero Ledger Feed',
    volume: '100% audit coverage',
    latency: 'Real-time webhook',
    status: 'Zero-Leak Verified',
  },
};

export default function IntelligenceSection() {
  const [hovered, setHovered] = useState<FlowId>('erp');
  const active = FLOW_METRICS[hovered];

  return (
    <section
      id="intelligence"
      className="w-full bg-white text-[#121715] py-[80px] lg:py-[104px] border-t border-[#EDF3F0]"
    >
      <div className="sabi-container">
        <div className="grid grid-cols-1 lg:grid-cols-[648px_1fr] gap-12 lg:gap-16 items-center">
          {/* Left Column: 16:9 Interactive Sankey & Operational Analytics Dashboard (matching UiPath's Testing visual) */}
          <div className="w-full bg-[#F6FAF8] border border-[#D8E2DD] shadow-[0_24px_52px_rgba(11,15,14,0.08)] overflow-hidden">
            {/* Dashboard Top Bar */}
            <div className="px-5 py-3 bg-white border-b border-[#D8E2DD] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 bg-[#1D8552]" />
                <span className="text-[12px] font-mono font-bold tracking-[0.1em] uppercase text-[#121715]">
                  SABI INTELLIGENCE · LIVE PIPELINE
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#1D8552] font-semibold">
                HOVER STREAMS TO INSPECT
              </span>
            </div>

            {/* Interactive SVG Sankey Flow */}
            <div className="p-5 sm:p-6">
              <svg
                viewBox="0 0 600 230"
                className="w-full h-auto block"
                fill="none"
                role="img"
                aria-label="Interactive Sankey data pipeline diagram"
              >
                {/* Column Headers */}
                <text x="12" y="16" fill="#525E59" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
                  01 · SOURCES
                </text>
                <text x="235" y="16" fill="#525E59" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
                  02 · PIPELINES
                </text>
                <text x="458" y="16" fill="#525E59" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
                  03 · DECISIONS
                </text>

                {/* Stream 1: ERP */}
                <path
                  d="M 136 56 C 195 56, 195 66, 236 66 M 364 66 C 410 66, 410 56, 458 56"
                  stroke={hovered === 'erp' ? '#1D8552' : '#B8C4BE'}
                  strokeWidth={hovered === 'erp' ? '14' : '10'}
                  strokeOpacity={hovered === 'erp' ? '0.85' : '0.45'}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHovered('erp')}
                />

                {/* Stream 2: Field / GIS */}
                <path
                  d="M 136 122 C 195 122, 195 122, 236 122 M 364 122 C 410 122, 410 122, 458 122"
                  stroke={hovered === 'field' ? '#1D8552' : '#B8C4BE'}
                  strokeWidth={hovered === 'field' ? '14' : '10'}
                  strokeOpacity={hovered === 'field' ? '0.85' : '0.45'}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHovered('field')}
                />

                {/* Stream 3: Finance */}
                <path
                  d="M 136 186 C 195 186, 195 178, 236 178 M 364 178 C 410 178, 410 186, 458 186"
                  stroke={hovered === 'finance' ? '#1D8552' : '#B8C4BE'}
                  strokeWidth={hovered === 'finance' ? '14' : '10'}
                  strokeOpacity={hovered === 'finance' ? '0.85' : '0.45'}
                  className="cursor-pointer transition-all duration-200"
                  onMouseEnter={() => setHovered('finance')}
                />

                {/* Source Nodes */}
                {[
                  { id: 'erp' as FlowId, y: 34, label: 'Branch ERPs' },
                  { id: 'field' as FlowId, y: 100, label: 'Field & GIS' },
                  { id: 'finance' as FlowId, y: 164, label: 'Approvals' },
                ].map((n) => (
                  <g
                    key={n.id}
                    onMouseEnter={() => setHovered(n.id)}
                    onClick={() => setHovered(n.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="12"
                      y={n.y}
                      width="124"
                      height="44"
                      fill={hovered === n.id ? '#121715' : '#FFFFFF'}
                      stroke={hovered === n.id ? '#1D8552' : '#B8C4BE'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="24"
                      y={n.y + 26}
                      fill={hovered === n.id ? '#FFFFFF' : '#121715'}
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-display)"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}

                {/* Middle Pipeline Nodes */}
                {[
                  { id: 'erp' as FlowId, y: 44, label: 'ETL & Clean' },
                  { id: 'field' as FlowId, y: 100, label: 'Spatial Join' },
                  { id: 'finance' as FlowId, y: 156, label: 'Xero Sync' },
                ].map((n) => (
                  <g
                    key={n.label}
                    onMouseEnter={() => setHovered(n.id)}
                    onClick={() => setHovered(n.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="236"
                      y={n.y}
                      width="128"
                      height="44"
                      fill={hovered === n.id ? '#1D8552' : '#FFFFFF'}
                      stroke={hovered === n.id ? '#14663E' : '#B8C4BE'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="250"
                      y={n.y + 26}
                      fill={hovered === n.id ? '#FFFFFF' : '#121715'}
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-display)"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}

                {/* Outcome Nodes */}
                {[
                  { id: 'erp' as FlowId, y: 34, label: 'Stock BI' },
                  { id: 'field' as FlowId, y: 100, label: 'GIS Maps' },
                  { id: 'finance' as FlowId, y: 164, label: 'Audit Trail' },
                ].map((n) => (
                  <g
                    key={n.label}
                    onMouseEnter={() => setHovered(n.id)}
                    onClick={() => setHovered(n.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="458"
                      y={n.y}
                      width="130"
                      height="44"
                      fill={hovered === n.id ? '#121715' : '#FFFFFF'}
                      stroke={hovered === n.id ? '#1D8552' : '#B8C4BE'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="472"
                      y={n.y + 26}
                      fill={hovered === n.id ? '#FFFFFF' : '#121715'}
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-display)"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Live Hover Telemetry Readout Bar */}
              <div className="mt-4 p-4 bg-[#121715] text-white grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12px] font-mono">
                <div>
                  <span className="text-[#72807A] block text-[10px]">ACTIVE STREAM</span>
                  <span className="text-[#4ADE9B] font-semibold">{active.label}</span>
                </div>
                <div>
                  <span className="text-[#72807A] block text-[10px]">THROUGHPUT</span>
                  <span>{active.volume}</span>
                </div>
                <div>
                  <span className="text-[#72807A] block text-[10px]">STATUS</span>
                  <span>{active.status}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Accent Rule + H2 + Body + Link CTA (Exact 43-word budget) */}
          <div className="max-w-[620px]">
            <div className="sabi-accent-rule mb-6" />
            <h2 className="heading-2 text-[#121715]">Intelligence that runs itself</h2>
            <p className="body-lg text-[#525E59] mt-5">
              Turn scattered operational records and field location data into trustworthy executive intelligence. Sabi Labs designs automated data pipelines, management dashboards, and geospatial GIS platforms so leadership acts on live evidence instead of manual spreadsheets.
            </p>
            <div className="mt-7">
              <ActionButton href="/capabilities#data-intelligence" variant="link">
                Explore data &amp; geospatial intelligence
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
