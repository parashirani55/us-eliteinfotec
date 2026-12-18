'use client';

import { useState } from 'react';

export default function ContactInquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="p-4 rounded-lg bg-light-secondary-container text-light-on-secondary-container font-body text-sm leading-relaxed">
        Inquiry received. Our Principal Architect will reach out within 2 business hours with your Mutual US NDA and proposal details.
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="font-mono text-xs text-light-on-surface-variant">
          Your Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          placeholder="John Doe"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="font-mono text-xs text-light-on-surface-variant">
          Work Email
        </label>
        <input
          id="contact-email"
          type="email"
          required
          placeholder="john@company.com"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-scope" className="font-mono text-xs text-light-on-surface-variant">
          Project Scope &amp; Tech Stack
        </label>
        <textarea
          id="contact-scope"
          rows={3}
          required
          placeholder="Tell us about your SaaS, web app, or team augmentation needs..."
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <button
        type="submit"
        className="min-h-[44px] px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
      >
        Request Proposal &amp; NDA
      </button>
    </form>
  );
}
