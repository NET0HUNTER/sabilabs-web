'use client';

import React, { useEffect, useRef, useState } from 'react';

const CAPABILITY_STEPS = [
  { label: 'Business Rules', detail: 'Role-based policies & approval logic' },
  { label: 'Live Context', detail: 'Unified ERP, stock & ledger state' },
  { label: 'API Integrations', detail: 'Xero, M365, Zoho & mobile money' },
  { label: 'Audit Memory', detail: 'Immutable decision & compliance logs' },
];

export default function PathInActionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0.35);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height * 0.55);
      setProgress(Math.max(0.08, Math.min(1, raw)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dashOffset = Math.round(1380 * (1 - progress));
  const activeCount = Math.min(4, Math.max(1, Math.ceil(progress * 4)));

  return (
    <section
      id="path-in-action"
      ref={sectionRef}
      data-nav-surface="dark"
      className="w-full bg-[#0B0F0E] text-white pt-[104px] lg:pt-[118px] pb-[72px] lg:pb-[88px] overflow-hidden"
    >
      <div className="sabi-container">
        {/* Exact UiPath Section 2 Header (20 words) */}
        <h2 className="heading-2 text-white">See the path in action</h2>
        <p className="body-lg text-[#A3B3AC] mt-4 max-w-[680px]">
          Follow one business operation from intake to outcome, orchestrated across software, automation, and people.
        </p>

        {/* Full-Width Perspective Wireframe SVG (1584×560 aspect, 1:1 UiPath visual geometry) */}
        <div className="relative mt-14 w-full border border-white/10 bg-[#0D1311] overflow-hidden">
          <svg
            viewBox="0 0 1584 560"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            role="img"
            aria-label="Interactive workflow diagram showing an operation moving from intake to outcome across rules, context, integrations, and audit memory"
          >
            <defs>
              <linearGradient id="emeraldSpine" x1="160" y1="430" x2="1460" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1D8552" />
                <stop offset="55%" stopColor="#22C57A" />
                <stop offset="100%" stopColor="#4ADE9B" />
              </linearGradient>
              <filter id="emeraldGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <radialGradient id="floorHorizon" cx="55%" cy="35%" r="60%">
                <stop offset="0%" stopColor="rgba(34,197,122,0.14)" />
                <stop offset="100%" stopColor="rgba(11,15,14,0)" />
              </radialGradient>
            </defs>

            {/* Atmospheric Horizon Glow */}
            <rect width="1584" height="560" fill="url(#floorHorizon)" />

            {/* Perspective Wireframe Floor Grid */}
            <g stroke="rgba(255,255,255,0.08)" strokeWidth="1">
              {[180, 230, 285, 345, 410, 480, 550].map((y) => (
                <line key={y} x1="0" y1={y} x2="1584" y2={y} />
              ))}
              {[-240, 0, 220, 440, 660, 880, 1100, 1320, 1540, 1780].map((x) => (
                <line key={x} x1={792 + (x - 792) * 0.25} y1="180" x2={x} y2="560" />
              ))}
            </g>

            {/* Top Stage Labels */}
            <text
              x="74"
              y="78"
              fill="#72807A"
              fontSize="13"
              fontWeight="700"
              letterSpacing="2.4"
              fontFamily="var(--font-mono)"
            >
              ORCHESTRATION FLOW · LIVE TELEMETRY
            </text>
            <text
              x="74"
              y="124"
              fill="#FFFFFF"
              fontSize="32"
              fontWeight="600"
              letterSpacing="-0.8"
              fontFamily="var(--font-display)"
            >
              From intake to audited outcome
            </text>

            {/* Base Idle Path Track */}
            <path
              d="M 140 440 L 420 440 L 540 330 L 880 330 L 1010 215 L 1430 215"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="4"
              strokeLinejoin="miter"
            />

            {/* Scroll-Driven Glowing Emerald Spine */}
            <path
              d="M 140 440 L 420 440 L 540 330 L 880 330 L 1010 215 L 1430 215"
              stroke="url(#emeraldSpine)"
              strokeWidth="5"
              strokeLinejoin="miter"
              strokeDasharray="1380"
              strokeDashoffset={dashOffset}
              filter="url(#emeraldGlowFilter)"
              style={{ transition: 'stroke-dashoffset 140ms linear' }}
            />

            {/* Architectural Milestone Nodes along the Spine */}
            {[
              { x: 140, y: 440, code: '01', title: 'INTAKE', sub: 'Request / Order' },
              { x: 540, y: 330, code: '02', title: 'VALIDATE', sub: 'Rules & AI Triage' },
              { x: 1010, y: 215, code: '03', title: 'EXECUTE', sub: 'ERP & API Sync' },
              { x: 1430, y: 215, code: '04', title: 'OUTCOME', sub: 'Audited Ledger' },
            ].map((node, idx) => {
              const isLit = idx < activeCount;
              return (
                <g key={node.code}>
                  <rect
                    x={node.x - 16}
                    y={node.y - 16}
                    width="32"
                    height="32"
                    fill={isLit ? '#1D8552' : '#121715'}
                    stroke={isLit ? '#4ADE9B' : 'rgba(255,255,255,0.25)'}
                    strokeWidth="2"
                  />
                  <circle cx={node.x} cy={node.y} r="5" fill={isLit ? '#FFFFFF' : '#525E59'} />
                  <text
                    x={node.x}
                    y={node.y + 42}
                    textAnchor="middle"
                    fill={isLit ? '#22C57A' : '#72807A'}
                    fontSize="12"
                    fontWeight="700"
                    letterSpacing="1.6"
                    fontFamily="var(--font-mono)"
                  >
                    {node.code} · {node.title}
                  </text>
                  <text
                    x={node.x}
                    y={node.y + 62}
                    textAnchor="middle"
                    fill={isLit ? '#FFFFFF' : '#72807A'}
                    fontSize="15"
                    fontWeight="500"
                    fontFamily="var(--font-body)"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Left-Side Emerald-Bulleted Capability Strip (matching UiPath's Rules/Context/Tools/Memory) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10 bg-[#0B0F0E]/90">
            {CAPABILITY_STEPS.map((step, idx) => {
              const active = idx < activeCount;
              return (
                <div
                  key={step.label}
                  className={`px-6 py-5 border-r border-white/10 last:border-r-0 transition-colors ${
                    active ? 'bg-[#121715]' : 'opacity-55'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2 h-2 inline-block ${
                        active ? 'bg-[#22C57A] shadow-[0_0_10px_#22C57A]' : 'bg-white/25'
                      }`}
                    />
                    <span
                      className="text-[14px] font-semibold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {step.label}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#8A9992] mt-1.5">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
