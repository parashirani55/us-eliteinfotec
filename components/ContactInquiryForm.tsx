'use client';

import { FormEvent, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/data/eliteData';

export default function ContactInquiryForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('');
  const [attachNda, setAttachNda] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const waDispatchRef = useRef<HTMLAnchorElement>(null);

  const messageText = useMemo(() => {
    const lines = [
      'Hi EliteInfotec, I would like to discuss a project and Mutual US NDA.',
      '',
      `Name: ${name.trim() || '[Name]'}`,
      `Work Email: ${email.trim() || '[Work Email]'}`,
      `Mutual US NDA: ${attachNda ? 'Yes — please pre-attach NDA' : 'Optional'}`,
      `Project Scope: ${scope.trim() || '[Scope details]'}`,
    ];
    return lines.join('\n');
  }, [name, email, scope, attachNda]);

  const waHref = useMemo(() => whatsappUrl(messageText), [messageText]);
  const mailtoHref = useMemo(() => {
    return `mailto:info@eliteinfotec.in?subject=${encodeURIComponent(
      `Project & NDA Inquiry — ${name.trim() || 'US Team'}`
    )}&body=${encodeURIComponent(messageText)}`;
  }, [name, messageText]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (!scope.trim()) {
      setError('Please share a brief note about your scope or engineering needs.');
      return;
    }

    setError(null);
    setSubmitted(true);
    waDispatchRef.current?.click();
  };

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="font-mono text-xs text-light-on-surface-variant">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Jordan Ellis"
            className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="font-mono text-xs text-light-on-surface-variant">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            placeholder="jordan@company.com"
            className="min-h-[44px] px-3.5 py-2.5 rounded-lg bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-scope" className="font-mono text-xs text-light-on-surface-variant">
            Project Scope &amp; Tech Stack *
          </label>
          <textarea
            id="contact-scope"
            rows={3}
            required
            value={scope}
            onChange={(e) => {
              setScope(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Tell us about your SaaS, web app, or dedicated developer needs..."
            className="px-3.5 py-2.5 rounded-lg bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
          />
        </div>

        <label
          htmlFor="contact-nda-check"
          className="flex items-center gap-2.5 font-body text-xs sm:text-sm text-light-on-surface-variant cursor-pointer"
        >
          <input
            id="contact-nda-check"
            type="checkbox"
            checked={attachNda}
            onChange={(e) => setAttachNda(e.target.checked)}
            className="w-4 h-4 rounded border-light-outline-variant text-light-secondary focus:ring-light-secondary shrink-0"
          />
          <span>Pre-attach a Mutual US-Standard NDA before our call</span>
        </label>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-lg bg-light-error-container text-light-on-error-container font-body text-sm"
          >
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="submit"
            className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-light-secondary text-light-on-secondary font-body text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send Enquiry via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
          <a
            href={mailtoHref}
            className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-xs sm:text-sm font-semibold hover:border-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
            <span>Email Brief</span>
          </a>
        </div>

        <a
          ref={waDispatchRef}
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden"
          tabIndex={-1}
          aria-hidden="true"
        >
          Open WhatsApp Chat
        </a>
      </form>

      {submitted && (
        <div
          role="status"
          className="p-4 rounded-xl bg-light-secondary-container text-light-on-secondary-container font-body text-sm flex flex-col gap-2.5"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              Your WhatsApp brief is ready for <strong>{name.trim()}</strong>. If WhatsApp did not
              open automatically, click below to send directly to{' '}
              <span className="font-mono">+91 812 823 4673</span>.
            </p>
          </div>
          <div>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-body text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open WhatsApp Chat Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
