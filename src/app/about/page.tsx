import React from 'react';
import { createPageMetadata } from '@/lib/seo';
import { SubpageHeader } from '@/components/ui/SubpageHeader';
import FinalCtaBanner from '@/components/ui/FinalCtaBanner';

export const metadata = createPageMetadata({
  title: 'About Sabi Labs | Business Technology & Intelligence',
  description:
    'Learn about Sabi Labs Limited—our mission, core values, and multidisciplinary engineering team in Nairobi, Kenya.',
  path: '/about',
});

const CORE_VALUES = [
  { title: 'Excellence', desc: 'We architect production systems with clear specifications, clean code, and operational durability.' },
  { title: 'Integrity', desc: 'Honest scoping, transparent technical trade-offs, and accountable delivery from day one.' },
  { title: 'Collaboration', desc: 'We work directly alongside operations, finance, and leadership teams to model real workflows.' },
  { title: 'Innovation', desc: 'Practical application of automation, AI, and spatial intelligence where it creates measurable value.' },
  { title: 'Security & Trust', desc: 'Role-based controls, audit logging, and cybersecurity rigor built into every layer.' },
  { title: 'Client-Centered Thinking', desc: 'Technology adapts to your organization—never forcing your business into rigid templates.' },
];

const DISCIPLINES = [
  'Business Development & Strategy',
  'Finance & Accounting Controls',
  'Business-Process Analysis',
  'Cybersecurity & Governance',
  'Full-Stack Software Engineering',
  'Data, Analytics & Geospatial GIS',
];

export default function AboutPage() {
  return (
    <main>
      <SubpageHeader
        eyebrow="ABOUT SABI LABS LIMITED"
        title="Understanding businesses. Engineering intelligent solutions."
        description="Based in Nairobi and serving organizations across East Africa and beyond, Sabi Labs combines business analysis, custom software engineering, automation, and data intelligence."
        breadcrumb={[{ label: 'About' }]}
      />

      {/* Vision & Mission Split */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-[#D8E2DD]">
        <div className="sabi-container grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-10 bg-[#0B0F0E] text-white">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#22C57A]">OUR VISION</p>
            <h2 className="heading-4 text-white mt-4">
              To be a trusted global partner in business technology and intelligence, empowering organizations through secure, adaptable digital systems.
            </h2>
          </div>

          <div className="p-10 bg-[#F4F8F6] border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552]">
            <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">OUR MISSION</p>
            <h2 className="heading-4 text-[#121715] mt-4">
              To understand unique operational needs and translate them into secure, tailored digital solutions that improve efficiency, strengthen decision-making, and enable sustainable growth.
            </h2>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-white py-16 lg:py-24 border-b border-[#D8E2DD]">
        <div className="sabi-container">
          <div className="sabi-accent-rule mb-5" />
          <h2 className="heading-2 text-[#121715]">Core values</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((v, idx) => (
              <div key={v.title} className="p-8 border border-[#D8E2DD] bg-white">
                <span className="text-[12px] font-mono font-bold text-[#1D8552]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-5 text-[#121715] mt-3">{v.title}</h3>
                <p className="body-md text-[#525E59] mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Practices */}
      <section data-nav-surface="dark" className="w-full bg-[#0B0F0E] text-white py-16 lg:py-24">
        <div className="sabi-container">
          <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#22C57A]">
            MULTIDISCIPLINARY PRACTICE
          </p>
          <h2 className="heading-2 text-white mt-3 max-w-[760px]">
            Six integrated disciplines working under one roof
          </h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DISCIPLINES.map((d) => (
              <div key={d} className="p-6 bg-[#121715] border border-white/12 flex items-center gap-3">
                <span className="w-2 h-2 bg-[#22C57A] shrink-0" />
                <span className="text-[16px] font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
                  {d}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </main>
  );
}
