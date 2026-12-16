import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { capabilities } from '@/lib/siteContent';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';
import { ActionButton } from '@/components/ui/ActionButton';

export const metadata = createPageMetadata({
  title: 'Capabilities | Sabi Labs',
  description:
    'Explore Sabi Labs capabilities across technology advisory, custom enterprise software, process automation, data intelligence, cloud integration, and geospatial GIS.',
  path: '/capabilities',
});

export default function CapabilitiesPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="CAPABILITIES & PRACTICE AREAS"
        title="Engineered around how your organization actually works"
        description="Six integrated engineering practices—from operational analysis and custom ERPs to AI workflow automation, cloud APIs, and spatial intelligence."
        breadcrumb={[{ label: 'Capabilities' }]}
        ctaLabel="Start a discovery call"
        ctaHref="/contact"
      />

      {/* Quick Anchor Bar */}
      <div className="w-full bg-white border-b border-[#D8E2DD]">
        <div className="sabi-container py-5 flex flex-wrap gap-3">
          {capabilities.map((cap) => (
            <a
              key={cap.id}
              href={`#${cap.id}`}
              className="px-4 py-2 text-[13px] font-semibold bg-[#F4F8F6] border border-[#D8E2DD] text-[#121715] hover:border-[#1D8552] hover:text-[#1D8552] transition-colors"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {cap.number} · {cap.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* 6 Capability Deep-Dive Bands */}
      <section className="w-full bg-white py-16 lg:py-24">
        <div className="sabi-container space-y-16">
          {capabilities.map((cap) => (
            <article
              key={cap.id}
              id={cap.id}
              className="scroll-mt-32 border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] bg-white p-8 lg:p-12"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D8E2DD]">
                <div>
                  <span className="text-[12px] font-mono font-bold tracking-[0.14em] text-[#1D8552]">
                    PRACTICE {cap.number}
                  </span>
                  <h2 className="heading-3 text-[#121715] mt-2">{cap.title}</h2>
                  <p className="body-lg text-[#525E59] mt-3 max-w-[700px]">{cap.summary}</p>
                </div>
                <ActionButton href="/contact" variant="tertiary" size="sm">
                  Scope this capability
                </ActionButton>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <p className="text-[11px] font-mono font-bold tracking-[0.12em] uppercase text-[#525E59] mb-4">
                    OPERATIONAL CHALLENGES
                  </p>
                  <ul className="space-y-2.5 text-[14px] text-[#394640]">
                    {cap.businessProblems.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-[#121715] shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-mono font-bold tracking-[0.12em] uppercase text-[#1D8552] mb-4">
                    WHAT WE ENGINEER
                  </p>
                  <ul className="space-y-2.5 text-[14px] text-[#121715] font-medium">
                    {cap.services.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-[#1D8552] shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F4F8F6] p-6 border border-[#D8E2DD]">
                  <p className="text-[11px] font-mono font-bold tracking-[0.12em] uppercase text-[#1D8552] mb-4">
                    MEASURABLE OUTCOMES
                  </p>
                  <ul className="space-y-2.5 text-[14px] text-[#121715]">
                    {cap.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5">
                        <span className="text-[#1D8552] font-bold">✓</span>
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
