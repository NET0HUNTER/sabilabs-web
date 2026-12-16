import React from 'react';
import Link from 'next/link';
import { BrandLogo } from './BrandLogo';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, XSocialIcon } from './Icons';

export default function FooterSection() {
  return (
    <footer className="w-full bg-white text-[#121715] border-t border-[#D8E2DD]">
      <div className="sabi-container">
        {/* Row 1: Top Utility Bar (~136px) */}
        <div className="min-h-[120px] py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-[#D8E2DD]">
          <Link href="/" aria-label="Sabi Labs Home">
            <BrandLogo theme="light" size="footer" />
          </Link>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[14px] font-medium text-[#121715]">
            <Link href="/contact" className="inline-flex items-center gap-2 hover:text-[#1D8552] transition-colors">
              <MailIcon size={16} />
              <span>Contact Us</span>
            </Link>
            <a href="tel:+254757041695" className="inline-flex items-center gap-2 hover:text-[#1D8552] transition-colors">
              <PhoneIcon size={16} />
              <span>+254 757 041 695</span>
            </a>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#D8E2DD] text-[13px] text-[#525E59]">
              Nairobi, Kenya (EAT)
            </span>
          </div>
        </div>

        {/* Row 2: 5-Group / 6-Visual-Column Directory Grid (24px gaps, 1:1 UiPath hierarchy) */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-12">
          {/* Col 1: Capabilities */}
          <div>
            <h3 className="text-[15px] font-bold text-[#121715] mb-5" style={{ fontFamily: 'var(--font-display)' }}>
              Capabilities
            </h3>
            <ul className="space-y-3 text-[14px] text-[#525E59]">
              <li><Link href="/capabilities" className="hover:text-[#1D8552] transition-colors">Explore capabilities</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">6-Stage Methodology</Link></li>
              <li><Link href="/contact" className="hover:text-[#1D8552] transition-colors">Request a Discovery Call</Link></li>
            </ul>
            <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1D8552] mt-7 mb-4">
              PRACTICE AREAS
            </p>
            <ul className="space-y-3 text-[14px] text-[#525E59]">
              <li><Link href="/capabilities#business-technology-advisory" className="hover:text-[#1D8552] transition-colors">Technology Advisory</Link></li>
              <li><Link href="/capabilities#enterprise-systems" className="hover:text-[#1D8552] transition-colors">Custom Enterprise ERPs</Link></li>
              <li><Link href="/capabilities#automation-ai" className="hover:text-[#1D8552] transition-colors">Process Automation &amp; AI</Link></li>
              <li><Link href="/capabilities#data-intelligence" className="hover:text-[#1D8552] transition-colors">Data Engineering &amp; BI</Link></li>
              <li><Link href="/capabilities#integration-cloud" className="hover:text-[#1D8552] transition-colors">Systems &amp; Cloud Integration</Link></li>
              <li><Link href="/capabilities#geospatial-intelligence" className="hover:text-[#1D8552] transition-colors">Geospatial Intelligence</Link></li>
            </ul>
          </div>

          {/* Col 2: Systems & Platforms */}
          <div>
            <h3 className="text-[15px] font-bold text-[#121715] mb-5" style={{ fontFamily: 'var(--font-display)' }}>
              Systems Built
            </h3>
            <ul className="space-y-3 text-[14px] text-[#525E59]">
              <li><Link href="/case-studies/distribution-management-system" className="hover:text-[#1D8552] transition-colors">Distribution Management (DMS)</Link></li>
              <li><Link href="/case-studies/school-information-management-system" className="hover:text-[#1D8552] transition-colors">School Information Suite</Link></li>
              <li><Link href="/case-studies/ngo-approval-workflow" className="hover:text-[#1D8552] transition-colors">NGO Approval &amp; Xero Sync</Link></li>
              <li><Link href="/case-studies/restaurant-operations-system" className="hover:text-[#1D8552] transition-colors">Multi-Site Hospitality POS</Link></li>
              <li><Link href="/case-studies/commercial-laundry-operations" className="hover:text-[#1D8552] transition-colors">Commercial Laundry Ops</Link></li>
              <li><Link href="/case-studies/sacco-security-assessment" className="hover:text-[#1D8552] transition-colors">SACCO Security Audit</Link></li>
              <li><Link href="/products" className="hover:text-[#1D8552] transition-colors">Custom vs Off-the-Shelf</Link></li>
            </ul>
          </div>

          {/* Col 3 & 4: Solutions & Resources (Spans 2 columns like UiPath) */}
          <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            <div>
              <h3 className="text-[15px] font-bold text-[#121715] mb-5" style={{ fontFamily: 'var(--font-display)' }}>
                Solutions &amp; Sectors
              </h3>
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1D8552] mb-4">
                INDUSTRIES
              </p>
              <ul className="space-y-3 text-[14px] text-[#525E59]">
                <li><Link href="/industries/enterprise-distribution" className="hover:text-[#1D8552] transition-colors">Enterprises &amp; Distributors</Link></li>
                <li><Link href="/industries/government-public-institutions" className="hover:text-[#1D8552] transition-colors">Government &amp; Public Sector</Link></li>
                <li><Link href="/industries/ngos-development" className="hover:text-[#1D8552] transition-colors">NGOs &amp; Development</Link></li>
                <li><Link href="/industries/education" className="hover:text-[#1D8552] transition-colors">Education Institutions</Link></li>
                <li><Link href="/industries/smes" className="hover:text-[#1D8552] transition-colors">Small &amp; Medium Enterprises</Link></li>
                <li><Link href="/industries/data-intensive-organizations" className="hover:text-[#1D8552] transition-colors">Data-Intensive Teams</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-[15px] font-bold text-transparent select-none mb-5 hidden sm:block" aria-hidden="true">
                Resources
              </h3>
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#1D8552] mb-4">
                INTEGRATIONS
              </p>
              <ul className="space-y-3 text-[14px] text-[#525E59]">
                <li><Link href="/capabilities#integration-cloud" className="hover:text-[#1D8552] transition-colors">Xero Accounting API</Link></li>
                <li><Link href="/capabilities#integration-cloud" className="hover:text-[#1D8552] transition-colors">Microsoft 365 &amp; Azure</Link></li>
                <li><Link href="/capabilities#integration-cloud" className="hover:text-[#1D8552] transition-colors">Google Workspace</Link></li>
                <li><Link href="/capabilities#integration-cloud" className="hover:text-[#1D8552] transition-colors">Zoho Enterprise Suite</Link></li>
                <li><Link href="/capabilities#geospatial-intelligence" className="hover:text-[#1D8552] transition-colors">GIS &amp; Spatial Data</Link></li>
              </ul>
            </div>
          </div>

          {/* Col 5: Delivery */}
          <div>
            <h3 className="text-[15px] font-bold text-[#121715] mb-5" style={{ fontFamily: 'var(--font-display)' }}>
              Delivery
            </h3>
            <ul className="space-y-3 text-[14px] text-[#525E59]">
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">01 Discover</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">02 Analyze</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">03 Design</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">04 Engineer</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">05 Implement</Link></li>
              <li><Link href="/methodology" className="hover:text-[#1D8552] transition-colors">06 Improve</Link></li>
            </ul>
          </div>

          {/* Col 6: Company */}
          <div>
            <h3 className="text-[15px] font-bold text-[#121715] mb-5" style={{ fontFamily: 'var(--font-display)' }}>
              Company
            </h3>
            <ul className="space-y-3 text-[14px] text-[#525E59]">
              <li><Link href="/about" className="hover:text-[#1D8552] transition-colors">About Sabi Labs</Link></li>
              <li><Link href="/case-studies" className="hover:text-[#1D8552] transition-colors">Customer Outcomes</Link></li>
              <li><Link href="/contact" className="hover:text-[#1D8552] transition-colors">Contact Nairobi Office</Link></li>
              <li><a href="mailto:info@sabilabs.co.ke" className="hover:text-[#1D8552] transition-colors">info@sabilabs.co.ke</a></li>
              <li><a href="tel:+254792322034" className="hover:text-[#1D8552] transition-colors">+254 792 322 034</a></li>
              <li className="text-[13px] text-[#72807A] pt-2 leading-relaxed">
                P.O. Box 79170 – 00400<br />Nairobi, Kenya
              </li>
            </ul>
          </div>
        </div>

        {/* Row 3: Social Bar (~58px) */}
        <div className="py-6 border-t border-[#D8E2DD] flex flex-col sm:flex-row items-center justify-center gap-6">
          <span className="text-[14px] font-semibold text-[#121715]" style={{ fontFamily: 'var(--font-display)' }}>
            Let&apos;s connect
          </span>
          <div className="flex items-center gap-7 text-[#121715]">
            <Link href="/contact" aria-label="LinkedIn" className="hover:text-[#1D8552] transition-colors">
              <LinkedInIcon size={20} />
            </Link>
            <Link href="/contact" aria-label="GitHub" className="hover:text-[#1D8552] transition-colors">
              <GitHubIcon size={20} />
            </Link>
            <Link href="/contact" aria-label="X" className="hover:text-[#1D8552] transition-colors">
              <XSocialIcon size={18} />
            </Link>
            <a href="mailto:info@sabilabs.co.ke" aria-label="Email Sabi Labs" className="hover:text-[#1D8552] transition-colors">
              <MailIcon size={20} />
            </a>
            <a href="tel:+254757041695" aria-label="Call Sabi Labs" className="hover:text-[#1D8552] transition-colors">
              <PhoneIcon size={19} />
            </a>
          </div>
        </div>

        {/* Row 4: Legal Bar (~121px) */}
        <div className="py-8 border-t border-[#D8E2DD] text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-2 text-[13px] text-[#525E59]">
            <Link href="/case-studies/sacco-security-assessment" className="hover:text-[#1D8552] transition-colors">
              Trust &amp; Security
            </Link>
            <Link href="/terms" className="hover:text-[#1D8552] transition-colors">
              Terms of Use
            </Link>
            <Link href="/privacy" className="hover:text-[#1D8552] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-[#1D8552] transition-colors">
              East Africa Delivery Desk
            </Link>
          </div>
          <p className="text-[12px] text-[#72807A]">
            © {new Date().getFullYear()} Sabi Labs Limited. All rights reserved. Business Technology &amp; Intelligence — Nairobi, Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
}
