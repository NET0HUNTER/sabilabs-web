'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/lib/siteContent';
import { ActionButton } from './ActionButton';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

export default function CaseStudiesCarousel() {
  const [index, setIndex] = useState(0);
  const total = caseStudies.length;

  const prev = () => setIndex((i) => (i === 0 ? total - 1 : i - 1));
  const next = () => setIndex((i) => (i === total - 1 ? 0 : i + 1));

  const formatNum = (n: number) => String(n + 1).padStart(2, '0');
  const progressPct = ((index + 1) / total) * 100;

  return (
    <section
      id="outcomes"
      aria-label="Customer case studies"
      className="w-full bg-white text-[#121715] py-[88px] lg:py-[112px] overflow-hidden border-t border-[#EDF3F0]"
    >
      <div className="sabi-container">
        {/* Exact UiPath Header Row: Left H2+Sub, Right Tertiary CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="heading-2 text-[#121715]">Proven outcomes across every sector</h2>
            <p className="body-lg text-[#525E59] mt-3 max-w-[640px]">
              See how organizations put custom software, automation, and security governance to work.
            </p>
          </div>
          <div className="shrink-0">
            <ActionButton href="/case-studies" variant="tertiary" size="default">
              See all case studies
            </ActionButton>
          </div>
        </div>

        {/* Horizontal Track (446×560px desktop cards, 24px gap, 3px solid emerald top accent bar) */}
        <div className="mt-14 overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(calc(-${index} * (min(446px, 84vw) + 24px)))`,
            }}
          >
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                className="group shrink-0 w-[min(446px,84vw)] h-[520px] sm:h-[560px] bg-gradient-to-b from-[#EFF6F3] to-[#E6F0EC] border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] p-9 sm:p-11 flex flex-col justify-between transition-all hover:border-[#1D8552] hover:shadow-[0_20px_44px_rgba(11,15,14,0.08)]"
              >
                {/* Top Sector Emblem / Monogram */}
                <div className="text-center pt-2">
                  <span className="inline-block px-3 py-1 bg-white border border-[#D8E2DD] text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#121715]">
                    {study.monogram}
                  </span>
                  <p className="text-[13px] font-medium text-[#525E59] mt-3">{study.industry}</p>
                </div>

                {/* Center Big Metric Flanked by Hairline Dividers (Exact UiPath Card Core) */}
                <div className="py-10 border-y border-[#B8C4BE]/70 text-center">
                  <p
                    className="text-[44px] sm:text-[54px] font-extrabold leading-none tracking-[-0.04em] text-[#121715] group-hover:text-[#1D8552] transition-colors"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {study.impactMetric}
                  </p>
                  <p className="body-md text-[#394640] mt-4 max-w-[320px] mx-auto">
                    {study.impactCaption}
                  </p>
                </div>

                {/* Bottom Title + Read Case Study Link */}
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="text-[16px] font-semibold text-[#121715]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {study.title}
                  </span>
                  <span className="w-9 h-9 border border-[#121715] group-hover:bg-[#1D8552] group-hover:border-[#1D8552] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRightIcon size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Carousel Controls: Circular ← / → Flanking Animated 01 ————— 06 Progress Track */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous case study"
            className="w-11 h-11 rounded-full border border-[#121715] text-[#121715] hover:bg-[#121715] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowLeftIcon size={15} />
          </button>

          <div className="flex items-center gap-3.5 w-[200px] sm:w-[260px]">
            <span className="text-[13px] font-mono font-bold text-[#121715]">{formatNum(index)}</span>
            <div className="flex-1 h-[2px] bg-[#D8E2DD] relative overflow-hidden">
              <div
                className="absolute left-0 top-0 bottom-0 bg-[#1D8552] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[13px] font-mono text-[#72807A]">{String(total).padStart(2, '0')}</span>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next case study"
            className="w-11 h-11 rounded-full border border-[#121715] text-[#121715] hover:bg-[#121715] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ArrowRightIcon size={13} />
          </button>
        </div>
      </div>
    </section>
  );
}
