'use client';

import React, { useState } from 'react';
import { ActionButton } from './ActionButton';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Official Web3Forms honeypot check
    if (formData.get('botcheck')) {
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!accessKey || accessKey === 'YOUR_ACCESS_KEY_HERE') {
      setStatus('error');
      setFeedback(
        'Form delivery is not configured on this environment yet. Please email info@sabilabs.co.ke directly.'
      );
      return;
    }

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const organization = String(formData.get('organization') ?? '').trim() || 'Independent Inquiry';
    const capability = String(formData.get('capability') ?? '').trim();
    const scope = String(formData.get('message') ?? '').trim();

    setStatus('submitting');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Sabi Labs Inquiry] ${organization} (${capability})`,
          from_name: 'Sabi Labs Website',
          replyto: email,
          botcheck: false,
          Name: name,
          'Work Email': email,
          Organization: organization,
          'Area of Interest': capability,
          'Project Scope': scope,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setFeedback(
          'Thank you. Your inquiry has been received by our Nairobi engineering team. We will respond within one business day.'
        );
        form.reset();
      } else {
        setStatus('error');
        setFeedback(
          data.message || 'Unable to send your inquiry right now. Please email info@sabilabs.co.ke directly.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Network error submitting form. Please email info@sabilabs.co.ke or call +254 792 322 034.');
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
                <a href="tel:+254792322034" className="hover:text-[#1D8552]">
                  +254 792 322 034
                </a>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono font-bold tracking-[0.14em] uppercase text-[#1D8552]">LOCATION</p>
              <p className="body-md text-[#394640] mt-1">
                Nairobi, Kenya (Serving East Africa &amp; Beyond)
                <br />
                P.O. Box 79170 – 00400, Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sharp Enterprise Inquiry Form (Official Web3Forms Integration) */}
        <div className="lg:col-span-7 bg-[#F4F8F6] border border-[#D8E2DD] border-t-[3px] border-t-[#1D8552] p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Hidden spam protection field per official Web3Forms guide */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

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

            {feedback && (
              <div
                className={`p-4 text-[14px] border ${
                  status === 'success'
                    ? 'bg-[#E6F4EC] border-[#1D8552] text-[#0C4529]'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {feedback}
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
