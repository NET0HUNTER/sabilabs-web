'use client';

import React, { useState } from 'react';
import { ActionButton } from './ActionButton';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || 'YOUR_ACCESS_KEY_HERE';
    formData.append('access_key', accessKey);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setMessage('Thank you. Our Nairobi engineering team has received your inquiry and will respond within one business day.');
        form.reset();
      } else {
        setStatus('error');
        setMessage('Unable to submit automatically right now. Please email info@sabilabs.co.ke directly.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error submitting form. Please email info@sabilabs.co.ke or call +254 757 041 695.');
    }
  }

  return (
    <section className="w-full bg-white py-16 lg:py-24">
      <div className="sabi-container grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Direct Contact Details */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="sabi-accent-rule mb-5" />
            <h2 className="heading-3 text-[#121715]">Direct delivery desk</h2>
            <p className="body-md text-[#525E59] mt-3">
              Share your operational goals, integration requirements, or audit scope. Every inquiry is reviewed directly by our technical leads.
            </p>
          </div>

          <div className="space-y-5 border-t border-[#D8E2DD] pt-6">
            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">EMAIL</p>
              <a href="mailto:info@sabilabs.co.ke" className="heading-6 text-[#121715] hover:text-[#1D8552]">
                info@sabilabs.co.ke
              </a>
            </div>
            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">TELEPHONE</p>
              <p className="body-md font-semibold text-[#121715] mt-1">
                <a href="tel:+254757041695" className="hover:text-[#1D8552]">+254 757 041 695</a>
                {' · '}
                <a href="tel:+254792322034" className="hover:text-[#1D8552]">+254 792 322 034</a>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">LOCATION</p>
              <p className="body-md text-[#394640] mt-1">
                Nairobi, Kenya (Serving East Africa &amp; Beyond)<br />
                P.O. Box 79170 – 00400, Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sharp Enterprise Inquiry Form */}
        <div className="lg:col-span-7 bg-[#F4F8F6] border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-[13px] font-semibold text-[#121715] mb-2">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Jane Mwangi"
                  className="w-full h-[48px] px-4 bg-white border border-[#B8C4BE] text-[15px] text-[#121715] focus:outline-none focus:border-[#1D8552]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-[13px] font-semibold text-[#121715] mb-2">
                  Work Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@organization.co.ke"
                  className="w-full h-[48px] px-4 bg-white border border-[#B8C4BE] text-[15px] text-[#121715] focus:outline-none focus:border-[#1D8552]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="organization" className="block text-[13px] font-semibold text-[#121715] mb-2">
                  Organization
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  placeholder="Company or Institution"
                  className="w-full h-[48px] px-4 bg-white border border-[#B8C4BE] text-[15px] text-[#121715] focus:outline-none focus:border-[#1D8552]"
                />
              </div>
              <div>
                <label htmlFor="capability" className="block text-[13px] font-semibold text-[#121715] mb-2">
                  Primary Area of Interest
                </label>
                <select
                  id="capability"
                  name="capability"
                  className="w-full h-[48px] px-4 bg-white border border-[#B8C4BE] text-[15px] text-[#121715] focus:outline-none focus:border-[#1D8552]"
                >
                  <option value="Custom Software & ERP">Custom Software &amp; Enterprise ERP</option>
                  <option value="Process Automation & AI">Business Process Automation &amp; AI</option>
                  <option value="Data & Analytics">Data Engineering &amp; Analytics</option>
                  <option value="Systems & Cloud Integration">Systems Integration &amp; Cloud</option>
                  <option value="Geospatial Intelligence">Geospatial &amp; GIS Platforms</option>
                  <option value="Cybersecurity Audit">Cybersecurity Assessment</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-[13px] font-semibold text-[#121715] mb-2">
                Project Scope &amp; Operational Goals *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell us about your current workflows, systems you need connected, and your target timeline..."
                className="w-full p-4 bg-white border border-[#B8C4BE] text-[15px] text-[#121715] focus:outline-none focus:border-[#1D8552]"
              />
            </div>

            {message && (
              <div
                className={`p-4 text-[14px] border ${
                  status === 'success'
                    ? 'bg-[#E6F4EC] border-[#1D8552] text-[#0C4529]'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {message}
              </div>
            )}

            <ActionButton type="submit" variant="primary" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Sending inquiry...' : 'Submit project inquiry'}
            </ActionButton>
          </form>
        </div>
      </div>
    </section>
  );
}
