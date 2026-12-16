import React from 'react';
import Link from 'next/link';
import { ActionButton } from './ActionButton';

type SubpageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
  breadcrumb?: { label: string; href?: string }[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function SubpageHeader({
  eyebrow,
  title,
  description,
  dark = false,
  breadcrumb,
  ctaLabel,
  ctaHref,
}: SubpageHeaderProps) {
  return (
    <section
      data-nav-surface={dark ? 'dark' : 'light'}
      className={`relative w-full overflow-hidden border-b py-[72px] lg:py-[96px] ${
        dark
          ? 'bg-[#0B0F0E] text-white border-white/10'
          : 'bg-[#F4F8F6] sabi-pixel-wash text-[#121715] border-[#D8E2DD]'
      }`}
    >
      <div className="sabi-container relative z-10">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] font-mono">
            <Link href="/" className={dark ? 'text-white/60 hover:text-[#22C57A]' : 'text-[#525E59] hover:text-[#1D8552]'}>
              Home
            </Link>
            {breadcrumb.map((item) => (
              <React.Fragment key={item.label}>
                <span className={dark ? 'text-white/30' : 'text-[#B8C4BE]'}>/</span>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={dark ? 'text-white/60 hover:text-[#22C57A]' : 'text-[#525E59] hover:text-[#1D8552]'}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={dark ? 'text-[#4ADE9B]' : 'text-[#1D8552]'}>{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <p
          className={`text-[12px] font-mono font-bold tracking-[0.14em] uppercase ${
            dark ? 'text-[#22C57A]' : 'text-[#1D8552]'
          }`}
        >
          {eyebrow}
        </p>

        <h1 className={`heading-1 mt-4 max-w-[920px] ${dark ? 'text-white' : 'text-[#121715]'}`}>{title}</h1>
        <p className={`body-lg mt-5 max-w-[680px] ${dark ? 'text-[#A3B3AC]' : 'text-[#525E59]'}`}>{description}</p>

        {ctaLabel && ctaHref && (
          <div className="mt-8">
            <ActionButton href={ctaHref} variant="primary">
              {ctaLabel}
            </ActionButton>
          </div>
        )}
      </div>
    </section>
  );
}
