'use client';

import React, { useEffect, useState } from 'react';
import { ActionButton } from './ActionButton';

type ScriptPreset = {
  id: string;
  label: string;
  command: string;
  outputs: { tag: string; text: string }[];
};

const CLI_PRESETS: ScriptPreset[] = [
  {
    id: 'erp',
    label: 'ERP Sync',
    command: 'sabi deploy --module distribution-erp --sync xero,mpesa --env production',
    outputs: [
      { tag: 'OK', text: 'Mapped 6 branch warehouses & role-based approval tiers' },
      { tag: 'OK', text: 'Connected Xero ledger webhook + automated invoicing' },
      { tag: 'LIVE', text: 'Zero-downtime cutover verified (audit trail active)' },
    ],
  },
  {
    id: 'ngo',
    label: 'Approval Engine',
    command: 'sabi workflow init --template ngo-grants --tiers 4 --audit immutable',
    outputs: [
      { tag: 'OK', text: 'Provisioned 4-stage disbursement sign-off matrix' },
      { tag: 'OK', text: 'Synced budget codes & donor evidence vault to Xero' },
      { tag: 'LIVE', text: 'Compliance audit log streaming to executive portal' },
    ],
  },
  {
    id: 'gis',
    label: 'GIS Pipeline',
    command: 'sabi spatial bind --source field-collectors --layer regional-assets',
    outputs: [
      { tag: 'OK', text: 'Ingested offline-first field coordinates & photo evidence' },
      { tag: 'OK', text: 'Validated spatial boundaries across East Africa coverage' },
      { tag: 'LIVE', text: 'Location intelligence dashboard updated in real time' },
    ],
  },
];

export default function EngineeringSection() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [typedLen, setTypedLen] = useState(0);

  const current = CLI_PRESETS[presetIdx];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= current.command.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 2;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [presetIdx, current.command.length]);

  const isComplete = typedLen >= current.command.length;

  return (
    <section
      id="engineering"
      className="w-full bg-white text-[#121715] py-[80px] lg:py-[104px] border-t border-[#EDF3F0]"
    >
      <div className="sabi-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_648px] gap-12 lg:gap-16 items-center">
          {/* Left Column: Accent Rule + H2 + Body + Link CTA (Exact 34-word budget) */}
          <div className="max-w-[620px]">
            <div className="sabi-accent-rule mb-6" />
            <h2 className="heading-2 text-[#121715]">Engineered for your stack</h2>
            <p className="body-lg text-[#525E59] mt-5">
              Connect Microsoft 365, Google Workspace, Xero, Zoho, and custom ERPs into one reliable operational layer. You define the business rules—we engineer the integrations, security, and production resilience.
            </p>
            <div className="mt-7">
              <ActionButton href="/methodology" variant="link">
                Explore our methodology
              </ActionButton>
            </div>
          </div>

          {/* Right Column: Interactive Dark CLI Terminal (1:1 UiPath .p-dev__term) */}
          <div className="w-full bg-[#0B0F0E] text-white border border-[#1C2421] shadow-[0_24px_56px_rgba(11,15,14,0.16)] overflow-hidden">
            {/* Terminal Chrome Header */}
            <div className="px-5 py-3.5 bg-[#121715] border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#26312C]" />
                <span className="w-3 h-3 rounded-full bg-[#26312C]" />
                <span className="w-3 h-3 rounded-full bg-[#22C57A]" />
              </div>
              <span className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#8A9992]">
                SABILABS CLI — SYSTEM ORCHESTRATION
              </span>
              <div className="w-10" />
            </div>

            {/* Interactive Script Switcher Tabs */}
            <div className="flex border-b border-white/10 bg-[#0D1311]">
              {CLI_PRESETS.map((preset, idx) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setPresetIdx(idx);
                    setTypedLen(0);
                  }}
                  className={`px-4 py-2.5 text-[12px] font-mono font-semibold cursor-pointer border-r border-white/10 transition-colors ${
                    idx === presetIdx
                      ? 'bg-[#1D8552] text-white'
                      : 'text-[#8A9992] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Terminal Viewport */}
            <div className="p-6 sm:p-7 min-h-[250px] font-mono text-[13px] leading-relaxed">
              <p className="text-[#72807A]"># Provisioning tailored workflow module</p>
              <p className="mt-2 text-white break-all">
                <span className="text-[#22C57A] font-bold">PS sabi&gt; </span>
                <span>{current.command.slice(0, typedLen)}</span>
                <span className="inline-block w-2 h-4 bg-[#22C57A] align-middle ml-1 sabi-cursor-blink" />
              </p>

              <div
                className={`mt-5 space-y-2.5 transition-opacity duration-300 ${
                  isComplete ? 'opacity-100' : 'opacity-20'
                }`}
              >
                {current.outputs.map((line) => (
                  <p key={line.text} className="flex items-start gap-2.5 text-[#D8E2DD]">
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#1D8552]/30 text-[#4ADE9B] border border-[#22C57A]/40 shrink-0">
                      {line.tag}
                    </span>
                    <span>{line.text}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
