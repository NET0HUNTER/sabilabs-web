import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { methodologyStages } from '@/lib/siteContent';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export const metadata = createPageMetadata({
  title: 'Methodology | Sabi Labs',
  description:
    'Our 6-stage disciplined engineering approach: Discover, Analyze, Design, Engineer, Implement, and Improve.',
  path: '/methodology',
});

export default function MethodologyPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="DELIVERY METHODOLOGY"
        title="Six disciplined stages from operational audit to production scale"
        description="We never force off-the-shelf software onto complex operations. Every engagement moves through verifiable engineering milestones."
        dark
        breadcrumb={[{ label: 'Methodology' }]}
      />

      <section data-nav-surface="dark" className="w-full bg-[#0B0F0E] text-white py-20 lg:py-28">
        <div className="sabi-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {methodologyStages.map((stage) => (
            <article
              key={stage.step}
              className="p-8 bg-[#121715] border border-white/12 hover:border-[#22C57A] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className="text-[48px] font-extrabold leading-none text-white/15"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {stage.step}
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#22C57A]">
                    {stage.tag}
                  </span>
                </div>

                <h2 className="heading-4 text-white mt-5">{stage.title}</h2>
                <p className="body-md text-[#A3B3AC] mt-3">{stage.summary}</p>
              </div>

              <ul className="mt-7 pt-5 border-t border-white/10 space-y-2 text-[13px] font-mono text-[#D8E2DD]">
                {stage.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#22C57A]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
