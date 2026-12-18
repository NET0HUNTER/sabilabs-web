'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandLogo } from './BrandLogo';
import { ActionButton } from './ActionButton';
import {
  ArrowRightIcon,
  CloseIcon,
  CodeBracketIcon,
  MailIcon,
  MenuIcon,
  SearchIcon,
} from './Icons';
import { capabilities, caseStudies, industries } from '@/lib/siteContent';

type MenuKey = 'capabilities' | 'solutions' | 'resources' | 'engineering' | 'security' | null;

type NavLinkItem = {
  label: string;
  href: string;
  badge?: string;
};

type MegaColumn = {
  sections: {
    heading: string;
    items: NavLinkItem[];
  }[];
};

const MEGA_MENUS: Record<Exclude<MenuKey, null>, { cols: MegaColumn[]; widthClass: string }> = {
  capabilities: {
    widthClass: 'max-w-[1205px]',
    cols: [
      {
        sections: [
          {
            heading: 'PLATFORM OVERVIEW',
            items: [
              { label: 'Explore all capabilities', href: '/capabilities' },
              { label: 'System architecture', href: '/architecture' },
              { label: 'Our 6-stage methodology', href: '/methodology' },
              { label: 'Book a discovery call', href: '/contact' },
            ],
          },
          {
            heading: 'ARCHITECTURE',
            items: [
              { label: 'Business & Technology Advisory', href: '/capabilities#business-technology-advisory' },
              { label: 'Custom Software & Enterprise ERPs', href: '/capabilities#enterprise-systems' },
              { label: 'Systems Integration & Cloud', href: '/capabilities#integration-cloud' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'AUTOMATION & DATA',
            items: [
              { label: 'Business Process Automation & AI', href: '/capabilities#automation-ai', badge: 'NEW' },
              { label: 'Data Engineering & Analytics', href: '/capabilities#data-intelligence' },
              { label: 'Geospatial & Spatial Intelligence', href: '/capabilities#geospatial-intelligence' },
              { label: 'Approval & Rules Engines', href: '/capabilities#automation-ai' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'FEATURED SYSTEMS',
            items: [
              { label: 'Distribution Management (DMS)', href: '/case-studies/distribution-management-system', badge: 'PROVEN' },
              { label: 'School Information Suite (SIMS)', href: '/case-studies/school-information-management-system' },
              { label: 'NGO Financial Workflows + Xero', href: '/case-studies/ngo-approval-workflow' },
              { label: 'Multi-Site Hospitality POS', href: '/case-studies/restaurant-operations-system' },
              { label: 'View all case studies →', href: '/case-studies' },
            ],
          },
        ],
      },
    ],
  },
  solutions: {
    widthClass: 'max-w-[1156px]',
    cols: [
      {
        sections: [
          {
            heading: 'INDUSTRIES',
            items: [
              { label: 'Enterprises & Distributors', href: '/industries/enterprise-distribution' },
              { label: 'Government & Public Institutions', href: '/industries/government-public-institutions' },
              { label: 'NGOs & Development Organizations', href: '/industries/ngos-development' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'SECTORS',
            items: [
              { label: 'Education Institutions', href: '/industries/education' },
              { label: 'Small & Medium Enterprises', href: '/industries/smes' },
              { label: 'Data-Intensive Organizations', href: '/industries/data-intensive-organizations' },
              { label: 'All industries →', href: '/industries' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'OPERATIONAL DOMAINS',
            items: [
              { label: 'Order-to-Cash & Inventory', href: '/case-studies/distribution-management-system' },
              { label: 'Finance & Multi-Level Approvals', href: '/case-studies/ngo-approval-workflow' },
              { label: 'Field Data & GIS Mapping', href: '/capabilities#geospatial-intelligence' },
              { label: 'Cybersecurity & Regulatory Readiness', href: '/case-studies/sacco-security-assessment' },
            ],
          },
        ],
      },
    ],
  },
  resources: {
    widthClass: 'max-w-[1156px]',
    cols: [
      {
        sections: [
          {
            heading: 'PROVEN OUTCOMES',
            items: [
              { label: 'All Case Studies', href: '/case-studies' },
              { label: 'Distribution Management System', href: '/case-studies/distribution-management-system' },
              { label: 'NGO Financial Approval Workflow', href: '/case-studies/ngo-approval-workflow' },
              { label: 'SACCO Security Assessment', href: '/case-studies/sacco-security-assessment' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'HOW WE WORK',
            items: [
              { label: '6-Stage Delivery Methodology', href: '/methodology' },
              { label: 'Why Custom Systems Over Off-the-Shelf', href: '/products' },
              { label: 'About Sabi Labs', href: '/about' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'ENGAGE',
            items: [
              { label: 'Request a Consultation', href: '/contact' },
              { label: 'info@sabilabs.co.ke', href: 'mailto:info@sabilabs.co.ke' },
              { label: '+254 792 322 034', href: 'tel:+254792322034' },
            ],
          },
        ],
      },
    ],
  },
  engineering: {
    widthClass: 'max-w-[820px]',
    cols: [
      {
        sections: [
          {
            heading: 'ENGINEERING PRACTICE',
            items: [
              { label: 'Custom Web & Mobile Platforms', href: '/capabilities#enterprise-systems' },
              { label: 'API & Legacy System Modernization', href: '/capabilities#integration-cloud' },
              { label: 'Data Pipelines & Warehouses', href: '/capabilities#data-intelligence' },
              { label: 'Offline-First Architecture', href: '/case-studies/school-information-management-system' },
            ],
          },
        ],
      },
      {
        sections: [
          {
            heading: 'ECOSYSTEM INTEGRATIONS',
            items: [
              { label: 'Xero & Accounting Sync', href: '/capabilities#integration-cloud' },
              { label: 'Microsoft 365 & Google Workspace', href: '/capabilities#integration-cloud' },
              { label: 'Zoho & CRM Workflows', href: '/capabilities#integration-cloud' },
              { label: 'GIS & Location Intelligence', href: '/capabilities#geospatial-intelligence' },
            ],
          },
        ],
      },
    ],
  },
  security: {
    widthClass: 'max-w-[780px]',
    cols: [
      {
        sections: [
          {
            heading: 'SECURITY & GOVERNANCE',
            items: [
              { label: 'Independent Cybersecurity Audits', href: '/case-studies/sacco-security-assessment' },
              { label: 'Role-Based Access & Audit Trails', href: '/case-studies/ngo-approval-workflow' },
              { label: 'Cloud Infrastructure Hardening', href: '/capabilities#integration-cloud' },
              { label: 'Privacy & Compliance Standards', href: '/privacy' },
            ],
          },
        ],
      },
    ],
  },
};

const SEARCH_INDEX = [
  ...capabilities.map((c) => ({ title: c.title, category: 'Capability', href: `/capabilities#${c.id}` })),
  ...industries.map((i) => ({ title: i.title, category: 'Industry', href: `/industries/${i.slug}` })),
  ...caseStudies.map((s) => ({ title: s.title, category: 'Case Study', href: `/case-studies/${s.slug}` })),
  { title: '6-Stage Delivery Methodology', category: 'Methodology', href: '/methodology' },
  { title: 'About Sabi Labs Limited', category: 'Company', href: '/about' },
  { title: 'Contact Sabi Labs Nairobi', category: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navTheme, setNavTheme] = useState<'transparent' | 'dark' | 'light'>(isHome ? 'transparent' : 'light');

  const navWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);

      if (!isHome) {
        setNavTheme('light');
        return;
      }

      if (y <= 60) {
        setNavTheme('transparent');
        return;
      }

      const darkSections = document.querySelectorAll<HTMLElement>('[data-nav-surface="dark"]');
      const probeY = 48; // mid-height of fixed 96px navbar
      let overDark = false;
      darkSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overDark = true;
        }
      });

      setNavTheme(overDark ? 'dark' : 'light');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navWrapperRef.current && !navWrapperRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isDarkVisual = navTheme === 'dark' && !openMenu && !searchOpen;
  const headerBg = openMenu || searchOpen
    ? 'bg-[#F6FAF8] border-b border-[#D8E2DD]'
    : navTheme === 'dark'
    ? 'bg-[#0B0F0E]/95 backdrop-blur-md border-b border-white/10'
    : navTheme === 'light'
    ? 'bg-white/95 backdrop-blur-md border-b border-[#D8E2DD] shadow-[0_2px_16px_rgba(11,15,14,0.05)]'
    : 'bg-transparent';

  const linkColor = isDarkVisual ? 'text-white hover:text-[#22C57A]' : 'text-[#121715] hover:text-[#1D8552]';

  const filteredSearch = searchQuery.trim()
    ? SEARCH_INDEX.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : SEARCH_INDEX.slice(0, 5);

  const navItems: { key: Exclude<MenuKey, null>; label: string; icon?: React.ReactNode }[] = [
    { key: 'capabilities', label: 'Capabilities' },
    { key: 'solutions', label: 'Solutions' },
    { key: 'resources', label: 'Resources' },
    { key: 'engineering', label: 'Engineering', icon: <CodeBracketIcon size={16} /> },
    { key: 'security', label: 'Security' },
  ];

  return (
    <div ref={navWrapperRef} className="relative z-50">
      {/* Band 0: Exact 62px Top Announcement Butterbar (scrolls away naturally) */}
      <div
        className="w-full h-[62px] flex items-center justify-center px-4 text-center border-b border-[#D8E2DD]/70"
        style={{
          background: 'linear-gradient(90deg, #F6FAF8 0%, #FFFFFF 45%, #E8F2ED 100%)',
        }}
      >
        <p className="body-sm text-[#121715] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-0.5">
          <span className="font-medium">
            Custom enterprise software, AI workflow automation &amp; geospatial intelligence
          </span>
          <Link
            href="/capabilities"
            className="inline-flex items-center gap-1.5 font-semibold text-[#1D8552] hover:text-[#14663E] transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span>Explore capabilities</span>
            <ArrowRightIcon size={11} />
          </Link>
        </p>
      </div>

      {/* Band 1: Exact 96px Adaptive Sticky Primary Navbar */}
      <header
        className={`w-full h-[96px] transition-colors duration-200 ${
          scrolled || !isHome ? 'fixed top-0 left-0 right-0' : 'absolute top-[62px] left-0 right-0'
        } ${headerBg}`}
      >
        <div className="sabi-nav-container h-full flex items-center justify-between gap-4">
          {/* Left: Logo + 5 Top-Level Links */}
          <div className="flex items-center gap-10">
            <Link href="/" aria-label="Sabi Labs Home" className="shrink-0">
              <BrandLogo theme={isDarkVisual ? 'dark' : 'light'} size="nav" />
            </Link>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-[22px]">
              {navItems.map((item) => {
                const isActive = openMenu === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setOpenMenu(isActive ? null : item.key);
                    }}
                    aria-expanded={isActive}
                    className={`relative h-[96px] inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-0.015em] cursor-pointer transition-colors ${
                      isActive ? 'text-[#1D8552]' : linkColor
                    }`}
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.icon && <span className="opacity-85">{item.icon}</span>}
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[7px] border-b-[#121715]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right Utilities */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Open search"
              className={`p-1.5 cursor-pointer transition-colors ${linkColor}`}
            >
              <SearchIcon size={20} />
            </button>

            <span className={`h-5 w-px ${isDarkVisual ? 'bg-white/20' : 'bg-[#D8E2DD]'}`} aria-hidden="true" />

            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 text-[14px] font-medium transition-colors ${linkColor}`}
            >
              <MailIcon size={17} />
              <span>Contact us</span>
            </Link>

            <ActionButton href="/contact" variant="primary" size="sm" showArrow={false}>
              Start a project
            </ActionButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`lg:hidden p-2 cursor-pointer ${linkColor}`}
          >
            {mobileOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mega-Menu Dropdown Panel */}
        {openMenu && (
          <div className="hidden lg:block w-full bg-[#F6FAF8] border-b border-[#D8E2DD] shadow-[0_24px_48px_rgba(11,15,14,0.12)]">
            <div className={`sabi-nav-container py-10`}>
              <div
                className={`grid gap-10 ${
                  MEGA_MENUS[openMenu].cols.length === 3
                    ? 'grid-cols-3'
                    : MEGA_MENUS[openMenu].cols.length === 2
                    ? 'grid-cols-2 max-w-[820px]'
                    : 'grid-cols-1 max-w-[440px]'
                }`}
              >
                {MEGA_MENUS[openMenu].cols.map((col, colIdx) => (
                  <div
                    key={colIdx}
                    className={`space-y-8 ${
                      colIdx > 0 ? 'border-l border-[#D8E2DD] pl-10' : ''
                    }`}
                  >
                    {col.sections.map((section) => (
                      <div key={section.heading}>
                        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1D8552] mb-4">
                          {section.heading}
                        </p>
                        <ul className="space-y-3">
                          {section.items.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                onClick={() => setOpenMenu(null)}
                                className="group inline-flex items-center gap-2 text-[15px] font-medium text-[#121715] hover:text-[#1D8552] transition-colors"
                              >
                                <span>{link.label}</span>
                                {link.badge && (
                                  <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-[#1D8552] text-white">
                                    {link.badge}
                                  </span>
                                )}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="hidden lg:block w-full bg-[#F6FAF8] border-b border-[#D8E2DD] shadow-[0_20px_40px_rgba(11,15,14,0.1)]">
            <div className="sabi-nav-container py-8 max-w-[960px]">
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#525E59]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search capabilities, industries, ERP systems, case studies..."
                    autoFocus
                    className="w-full h-[48px] pl-11 pr-4 bg-white border border-[#121715] text-[15px] text-[#121715] placeholder:text-[#72807A] focus:outline-none focus:border-[#1D8552]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="h-[48px] px-5 bg-[#121715] text-white text-[14px] font-semibold cursor-pointer hover:bg-[#1D8552] transition-colors"
                >
                  Close
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {filteredSearch.map((item) => (
                  <Link
                    key={item.href + item.title}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between p-3.5 bg-white border border-[#D8E2DD] hover:border-[#1D8552] transition-colors"
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#1D8552]">{item.category}</p>
                      <p className="text-[15px] font-semibold text-[#121715] mt-0.5">{item.title}</p>
                    </div>
                    <ArrowRightIcon size={12} className="text-[#1D8552]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[96px] bottom-0 bg-white overflow-y-auto border-t border-[#D8E2DD] px-6 py-8">
            <div className="space-y-6">
              {[
                { label: 'Capabilities', href: '/capabilities' },
                { label: 'Solutions & Industries', href: '/industries' },
                { label: 'Case Studies', href: '/case-studies' },
                { label: 'Methodology', href: '/methodology' },
                { label: 'About Sabi Labs', href: '/about' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 border-b border-[#D8E2DD] heading-5 text-[#121715] hover:text-[#1D8552]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <ActionButton href="/contact" variant="primary" className="w-full">
                  Start a project
                </ActionButton>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for subpages where navbar is fixed from y=0 */}
      {!isHome && <div className="h-[96px]" aria-hidden="true" />}
    </div>
  );
}
