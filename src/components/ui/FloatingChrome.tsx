'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon, CloseIcon, SparkleIcon } from './Icons';

type QaItem = {
  question: string;
  answer: string;
  ctaLabel: string;
  ctaHref: string;
};

const QUICK_QA: QaItem[] = [
  {
    question: 'What systems does Sabi Labs build?',
    answer:
      'We engineer custom enterprise ERPs, distribution management platforms, multi-level approval workflows, school information suites, data pipelines, and geospatial GIS applications tailored to your exact operations.',
    ctaLabel: 'Explore capabilities',
    ctaHref: '/capabilities',
  },
  {
    question: 'Do you integrate with Xero, Zoho & Microsoft 365?',
    answer:
      'Yes. We build production-grade API integrations connecting Xero, Zoho, Microsoft 365, Google Workspace, mobile money payments, and legacy databases into a single audited source of truth.',
    ctaLabel: 'View integration stack',
    ctaHref: '/capabilities#integration-cloud',
  },
  {
    question: 'How does an engagement start?',
    answer:
      'Every project begins with Stage 01 Discover: we map your operational bottlenecks, data flows, and security controls before producing a clear architectural specification and delivery timeline.',
    ctaLabel: 'See 6-stage methodology',
    ctaHref: '/methodology',
  },
  {
    question: 'Do you work with NGOs and public institutions?',
    answer:
      'Yes. We design audit-traceable approval workflows, donor reporting dashboards, and independent cybersecurity assessments for NGOs, SACCOs, schools, and public-sector teams across East Africa.',
    ctaLabel: 'Read case studies',
    ctaHref: '/case-studies',
  },
];

export default function FloatingChrome() {
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedQa, setSelectedQa] = useState<QaItem>(QUICK_QA[0]);
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <>
      {/* Right-Edge Vertical Tab (Exact 38×136px UiPath Feedback Tab in SabiLabs Emerald) */}
      <button
        type="button"
        onClick={() => {
          setAiOpen(false);
          setBriefOpen(true);
        }}
        aria-label="Open Project Brief"
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 w-[38px] h-[136px] bg-[#1D8552] hover:bg-[#14663E] text-white items-center justify-center cursor-pointer transition-colors shadow-[0_8px_24px_rgba(11,15,14,0.2)]"
      >
        <span
          className="text-[13px] font-semibold tracking-[0.04em] whitespace-nowrap"
          style={{
            fontFamily: 'var(--font-display)',
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          Quick Brief
        </span>
      </button>

      {/* Bottom-Right AI Assistant Pill (Exact 256×64px UiPath Pill in Obsidian + Emerald Sparkle) */}
      <button
        type="button"
        onClick={() => {
          setBriefOpen(false);
          setAiOpen((prev) => !prev);
        }}
        aria-label="Ask SabiLabs AI"
        className="fixed right-5 bottom-5 z-40 h-[56px] sm:h-[64px] w-[220px] sm:w-[256px] px-5 rounded-full bg-[#0B0F0E] hover:bg-[#121715] text-white border border-white/15 shadow-[0_14px_36px_rgba(11,15,14,0.35)] flex items-center justify-center gap-3 cursor-pointer transition-all"
      >
        <SparkleIcon size={18} className="text-[#22C57A] shrink-0" />
        <span className="text-[15px] font-semibold tracking-[-0.015em]" style={{ fontFamily: 'var(--font-display)' }}>
          Ask SabiLabs AI...
        </span>
      </button>

      {/* Ask SabiLabs AI Panel */}
      {aiOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="SabiLabs Architecture Assistant"
          className="fixed right-5 bottom-24 z-50 w-[min(400px,calc(100vw-2.5rem))] bg-[#0B0F0E] text-white border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <SparkleIcon size={16} className="text-[#22C57A]" />
              <span className="text-[14px] font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                SabiLabs Architecture Assistant
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAiOpen(false)}
              aria-label="Close assistant"
              className="text-white/70 hover:text-white cursor-pointer"
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <p className="text-[12px] uppercase tracking-[0.1em] text-[#22C57A] font-semibold">
              Common Engineering Questions
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_QA.map((item) => {
                const active = selectedQa.question === item.question;
                return (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => setSelectedQa(item)}
                    className={`text-left text-[12px] px-3 py-1.5 border cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#1D8552] border-[#22C57A] text-white'
                        : 'bg-[#121715] border-white/15 text-white/80 hover:border-[#22C57A]'
                    }`}
                  >
                    {item.question}
                  </button>
                );
              })}
            </div>

            <div className="p-4 bg-[#121715] border border-white/10 space-y-3">
              <p className="text-[14px] leading-relaxed text-white/90">{selectedQa.answer}</p>
              <Link
                href={selectedQa.ctaHref}
                onClick={() => setAiOpen(false)}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#22C57A] hover:text-[#4ADE9B]"
              >
                <span>{selectedQa.ctaLabel}</span>
                <ArrowRightIcon size={11} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Right-Edge Quick Brief Slide-Over */}
      {briefOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sabi Labs Quick Brief"
          className="fixed inset-0 z-50 bg-black/50 flex justify-end"
        >
          <div className="w-full max-w-[420px] bg-white text-[#121715] h-full p-8 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#D8E2DD]">
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#1D8552]">
                  Sabi Labs Delivery Desk
                </span>
                <button
                  type="button"
                  onClick={() => setBriefOpen(false)}
                  aria-label="Close drawer"
                  className="text-[#121715] hover:text-[#1D8552] cursor-pointer"
                >
                  <CloseIcon size={20} />
                </button>
              </div>

              <h3 className="heading-4 mt-6 text-[#121715]">Start with a structured operational audit.</h3>
              <p className="body-md text-[#525E59] mt-3">
                Tell us what workflows, integrations, or systems are slowing your teams down. Our Nairobi engineering team responds within one business day.
              </p>

              <div className="mt-8 space-y-4 border-t border-[#D8E2DD] pt-6 text-[14px]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D8552]">Direct Email</p>
                  <a href="mailto:info@sabilabs.co.ke" className="font-semibold text-[#121715] hover:text-[#1D8552]">
                    info@sabilabs.co.ke
                  </a>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D8552]">Phone (East Africa)</p>
                  <p className="font-semibold text-[#121715]">+254 757 041 695 · +254 792 322 034</p>
                </div>
              </div>
            </div>

            <div className="pt-8 space-y-3">
              <Link
                href="/contact"
                onClick={() => setBriefOpen(false)}
                className="sabi-btn sabi-btn-primary w-full"
              >
                <span>Open full inquiry form</span>
                <span className="btn-arrow">
                  <ArrowRightIcon size={12} />
                </span>
              </Link>
              <Link
                href="/case-studies"
                onClick={() => setBriefOpen(false)}
                className="sabi-btn sabi-btn-tertiary w-full"
              >
                <span>Review proven case studies</span>
                <span className="btn-arrow">
                  <ArrowRightIcon size={12} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
