import React from 'react';
import { notFound } from 'next/navigation';
import { createPageMetadata } from '@/lib/seo';
import { caseStudies, getCaseStudy } from '@/lib/siteContent';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return createPageMetadata({
    title: `${study.title} | Sabi Labs`,
    description: study.solution,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <main>
      <SubpageHeader
        eyebrow={`${study.industry} · ${study.monogram}`}
        title={study.title}
        description={study.clientContext}
        dark
        breadcrumb={[{ label: 'Case Studies', href: '/case-studies' }, { label: study.title }]}
      />

      {/* KPI Impact Strip */}
      <section className="w-full bg-[#F4F8F6] border-b border-[#D8E2DD]">
        <div className="sabi-container py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
              HEADLINE IMPACT
            </p>
            <p className="heading-2 text-[#121715] mt-1">{study.impactMetric}</p>
          </div>
          <p className="body-lg text-[#394640] max-w-[600px]">{study.impactCaption}</p>
        </div>
      </section>

      {/* Structured Architecture Breakdown */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
                01 · THE CHALLENGE
              </p>
              <p className="body-lg text-[#394640] mt-3">{study.challenge}</p>
            </div>

            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
                02 · ANALYSIS &amp; APPROACH
              </p>
              <p className="body-lg text-[#394640] mt-3">{study.approach}</p>
            </div>

            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
                03 · ENGINEERED SOLUTION
              </p>
              <p className="body-lg text-[#394640] mt-3">{study.solution}</p>
            </div>

            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
                04 · IMPLEMENTATION
              </p>
              <p className="body-lg text-[#394640] mt-3">{study.implementation}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 border border-[#D8E2DD] bg-[#F4F8F6]">
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#121715] mb-4">
                CORE REQUIREMENTS
              </p>
              <ul className="space-y-3 body-md text-[#394640]">
                {study.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#1D8552] shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 bg-[#0B0F0E] text-white">
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#22C57A] mb-4">
                VERIFIED RESULTS
              </p>
              <ul className="space-y-3 body-md text-[#D8E2DD]">
                {study.results.map((res) => (
                  <li key={res} className="flex items-start gap-2.5">
                    <span className="text-[#22C57A] font-bold">✓</span>
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
