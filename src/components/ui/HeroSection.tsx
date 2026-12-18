import React from 'react';
import Image from 'next/image';
import { ActionButton } from './ActionButton';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[760px] lg:h-[817px] overflow-hidden bg-white flex items-center"
    >
      {/* Full-bleed Isometric 3D Architectural Background */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <Image
          src="/images/hero-architecture.jpg"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover object-right"
        />
        {/* Clean left-to-right atmospheric white gradient so left typography has 100% contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0.35) 62%, rgba(255,255,255,0) 82%)',
          }}
        />
      </div>

      {/* Left-aligned Editorial Content (exact UiPath Hero geometry: x=52px, H1 max-w 760px, body max-w 536px) */}
      <div className="sabi-container relative z-10 pt-[148px] pb-[88px] lg:pt-[152px] lg:pb-[72px]">
        <div className="max-w-[760px]">
          <h1 className="display-xl text-[#121715]">
            Your clear path to intelligent systems
          </h1>

          <p className="body-lg text-[#394640] mt-6 max-w-[536px]">
            Break through operational complexity with custom software, automation, and data intelligence. Built for your workflows. Connected across your systems. Engineered to deliver measurable results.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ActionButton href="#platform-overview" variant="primary" size="default">
              See how it works
            </ActionButton>
            <ActionButton href="/capabilities" variant="tertiary" size="default">
              Explore capabilities
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
