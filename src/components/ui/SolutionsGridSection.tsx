import React from 'react';
import Link from 'next/link';
import { industries } from '@/lib/siteContent';
import { ActionButton } from './ActionButton';
import {
  ArrowRightIcon,
  BuildingIcon,
  DatabaseIcon,
  GlobePinIcon,
  LayersIcon,
  ShieldCheckIcon,
  WorkflowNodeIcon,
} from './Icons';

function IndustryEmblem({ slug }: { slug: string }) {
  switch (slug) {
    case 'enterprise-distribution':
      return <LayersIcon size={28} />;
    case 'government-public-institutions':
      return <ShieldCheckIcon size={28} />;
    case 'ngos-development':
      return <WorkflowNodeIcon size={28} />;
    case 'education':
      return <BuildingIcon size={28} />;
    case 'data-intensive-organizations':
      return <GlobePinIcon size={28} />;
    default:
      return <DatabaseIcon size={28} />;
  }
}

export default function SolutionsGridSection() {
  return (
    <section
      id="solutions"
      className="w-full bg-white text-[#121715] pt-[88px] lg:pt-[104px] pb-[96px] lg:pb-[112px]"
    >
      <div className="sabi-container">
        {/* Exact UiPath Solutions Header */}
        <div className="max-w-[900px]">
          <h2 className="heading-2 text-[#121715]">
            Sabi Labs Solutions for industries and operations
          </h2>
          <p className="body-lg text-[#525E59] mt-4 max-w-[680px]">
            Purpose-built enterprise systems that unify, automate, and govern mission-critical workflows across sectors—engineered around how your teams work.
          </p>
        </div>

        {/* Exact 3-Column CSS Grid (24px column gap, 60px row gap, sharp 0px cards) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {industries.map((industry) => (
            <article
              key={industry.slug}
              className="group relative bg-[#F4F8F6] sabi-pixel-wash border border-[#D8E2DD] flex flex-col justify-between p-8 transition-colors hover:border-[#1D8552]"
            >
              {/* Subtle Architectural Pixel Blocks (Top-Right Corner Wash) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-28 h-28 grid grid-cols-4 grid-rows-4 opacity-50"
              >
                <span className="col-start-3 row-start-1 bg-[#E8F2ED]" />
                <span className="col-start-4 row-start-1 bg-[#D8E2DD]/70" />
                <span className="col-start-4 row-start-2 bg-[#E8F2ED]" />
                <span className="col-start-2 row-start-1 bg-white/80" />
              </div>

              <div>
                {/* Top Eyebrow + Geometric Emblem */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">
                    {industry.badge}
                  </span>
                  <span className="text-[#121715] group-hover:text-[#1D8552] transition-colors">
                    <IndustryEmblem slug={industry.slug} />
                  </span>
                </div>

                {/* Card H3 + Summary */}
                <h3 className="heading-4 text-[#121715] mt-6 max-w-[350px]">{industry.title}</h3>
                <p className="body-md text-[#525E59] mt-3">{industry.summary}</p>

                {/* Hairline-Separated Sub-Solutions List */}
                <ul className="mt-7 border-t border-[#D8E2DD] divide-y divide-[#D8E2DD]">
                  {industry.systems.slice(0, 3).map((sys) => (
                    <li key={sys}>
                      <Link
                        href={`/industries/${industry.slug}`}
                        className="py-3.5 flex items-center justify-between gap-3 text-[14px] font-medium text-[#121715] hover:text-[#1D8552] transition-colors"
                      >
                        <span>{sys}</span>
                        <ArrowRightIcon size={11} className="shrink-0 text-[#1D8552]" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Sharp Tertiary CTA */}
              <div className="mt-8 pt-2">
                <ActionButton
                  href={`/industries/${industry.slug}`}
                  variant="tertiary"
                  size="sm"
                  className="w-full justify-between"
                >
                  Explore {industry.shortTitle.split('&')[0].trim().toLowerCase()}
                </ActionButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
