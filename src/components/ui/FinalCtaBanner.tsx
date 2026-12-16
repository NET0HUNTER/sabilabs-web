import React from 'react';
import { ActionButton } from './ActionButton';

export default function FinalCtaBanner() {
  return (
    <section
      id="cta"
      className="relative w-full min-h-[384px] bg-[#ECF5F0] border-t border-[#D8E2DD] flex items-center justify-center overflow-hidden py-20"
    >
      {/* Left Translucent Architectural Pixel-Grid Flank */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid absolute left-0 top-0 bottom-0 w-[260px] grid-cols-4 grid-rows-5"
      >
        <span className="col-start-1 row-start-1 bg-white/70" />
        <span className="col-start-2 row-start-2 bg-white/55" />
        <span className="col-start-1 row-start-3 bg-white/80" />
        <span className="col-start-3 row-start-4 bg-white/50" />
        <span className="col-start-2 row-start-5 bg-white/75" />
      </div>

      {/* Right Translucent Architectural Pixel-Grid Flank */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid absolute right-0 top-0 bottom-0 w-[260px] grid-cols-4 grid-rows-5"
      >
        <span className="col-start-4 row-start-1 bg-white/75" />
        <span className="col-start-3 row-start-2 bg-white/55" />
        <span className="col-start-4 row-start-3 bg-white/70" />
        <span className="col-start-2 row-start-4 bg-white/50" />
        <span className="col-start-3 row-start-5 bg-white/80" />
      </div>

      {/* Centered 720px Stack (Exact UiPath 18-word conversion banner) */}
      <div className="sabi-container relative z-10 text-center max-w-[720px]">
        <h2 className="display-lg text-[#121715]">Ready to start?</h2>
        <p className="body-lg text-[#394640] mt-4">
          Talk with our engineering team or see how we build tailored enterprise systems.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <ActionButton href="/contact" variant="primary" size="default">
            Book a discovery call
          </ActionButton>
          <ActionButton href="/case-studies" variant="tertiary" size="default">
            View case studies
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
