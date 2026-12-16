import React from 'react';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { caseStudies } from '@/lib/siteContent';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';
import { ArrowRightIcon } from '@/components/ui/Icons';

export const metadata = createPageMetadata({
  title: 'Case Studies | Sabi Labs',
  description:
    'Proven enterprise systems, approval workflows, offline-first school platforms, and security audits delivered by Sabi Labs.',
  path: '/case-studies',
});

export default function CaseStudiesPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="PROVEN OUTCOMES"
        title="Systems engineered for real operational scale"
        description="Every engagement starts with operational clarity and ends with measurable control, reliability, and auditability."
        breadcrumb={[{ label: 'Case Studies' }]}
      />

      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group bg-[#F4F8F6] border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] p-8 flex flex-col justify-between transition-all hover:border-[#1D8552] hover:shadow-[0_16px_36px_rgba(11,15,14,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 bg-white border border-[#D8E2DD] text-[10px] font-mono font-bold tracking-[0.14em] uppercase text-[#121715]">
                    {study.monogram}
                  </span>
                  <span className="text-[12px] font-medium text-[#525E59]">{study.industry}</span>
                </div>

                <div className="my-7 py-6 border-y border-[#D8E2DD]">
                  <p
                    className="text-[36px] font-extrabold leading-none tracking-[-0.04em] text-[#121715] group-hover:text-[#1D8552] transition-colors"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {study.impactMetric}
                  </p>
                  <p className="body-sm text-[#394640] mt-2">{study.impactCaption}</p>
                </div>

                <h2 className="heading-5 text-[#121715]">{study.title}</h2>
                <p className="body-sm text-[#525E59] mt-2">{study.challenge}</p>
              </div>

              <div className="mt-8 pt-4 flex items-center justify-between text-[14px] font-semibold text-[#1D8552]">
                <span>Read full case study</span>
                <ArrowRightIcon size={12} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
