'use client';

import { useState } from 'react';

export default function ClientOnboardingForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="p-4 rounded-lg bg-light-secondary-container text-light-on-secondary-container font-body text-sm leading-relaxed">
        Onboarding submission received. Our Principal Architect will provision your GitHub, Jira, and Slack workspace access.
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
        <label htmlFor="onboard-company" className="font-mono text-xs text-light-on-surface-variant">
          Company / Corporation Name
        </label>
        <input
          id="onboard-company"
          type="text"
          required
          placeholder="Acme Software Inc."
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboard-repo" className="font-mono text-xs text-light-on-surface-variant">
          GitHub / GitLab Organization URL
        </label>
        <input
          id="onboard-repo"
          type="text"
          required
          placeholder="https://github.com/mycompany"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="onboard-standup" className="font-mono text-xs text-light-on-surface-variant">
          Preferred Daily Standup Time (EST/PST)
        </label>
        <input
          id="onboard-standup"
          type="text"
          required
          placeholder="9:00 AM EST"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <button
        type="submit"
        className="min-h-[44px] px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity mt-2"
      >
        Submit Onboarding Details
      </button>
    </form>
  );
}
