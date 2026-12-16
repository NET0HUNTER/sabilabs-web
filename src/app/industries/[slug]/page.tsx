import React from 'react';
import { notFound } from 'next/navigation';
import { createPageMetadata } from '@/lib/seo';
import { getIndustry, industries } from '@/lib/siteContent';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return createPageMetadata({
    title: `${industry.title} | Sabi Labs`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  return (
    <main>
      <SubpageHeader
        eyebrow={industry.badge}
        title={industry.title}
        description={industry.operationalContext}
        breadcrumb={[{ label: 'Industries', href: '/industries' }, { label: industry.shortTitle }]}
        ctaLabel="Discuss your sector needs"
        ctaHref="/contact"
      />

      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 border border-[#D8E2DD] bg-white">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#525E59] mb-5">
              COMMON BOTTLENECKS
            </p>
            <ul className="space-y-3 body-md text-[#394640]">
              {industry.challenges.map((c) => (
                <li key={c} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#121715] shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 border border-[#D8E2DD] bg-[#F4F8F6]">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552] mb-5">
              WHAT WE STUDY FIRST
            </p>
            <ul className="space-y-3 body-md text-[#121715]">
              {industry.studies.map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 bg-[#1D8552] shrink-0" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] bg-white">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552] mb-5">
              SYSTEMS WE DELIVER
            </p>
            <ul className="space-y-3 body-md text-[#121715] font-medium">
              {industry.systems.map((sys) => (
                <li key={sys} className="flex items-start gap-3">
                  <span className="text-[#1D8552] font-bold">→</span>
                  <span>{sys}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-[#0B0F0E] text-white">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#22C57A] mb-5">
              OPERATIONAL OUTCOMES
            </p>
            <ul className="space-y-3 body-md text-[#D8E2DD]">
              {industry.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3">
                  <span className="text-[#22C57A] font-bold">✓</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
