'use client';

import { useState } from 'react';

export default function ClientPortalLoginForm() {
  const [statusMessage, setStatusMessage] = useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setStatusMessage(
          'Please use your assigned organization SSO link or contact your Principal Architect at info@eliteinfotec.in.'
        );
      }}
      className="p-6 sm:p-8 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="portal-email" className="font-mono text-xs text-light-on-surface-variant">
          Organization Email
        </label>
        <input
          id="portal-email"
          type="email"
          required
          placeholder="partner@company.com"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="portal-password" className="font-mono text-xs text-light-on-surface-variant">
          Secure Password
        </label>
        <input
          id="portal-password"
          type="password"
          required
          placeholder="••••••••••••"
          className="px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm font-body text-light-on-surface focus:border-light-primary outline-none"
        />
      </div>
      {statusMessage && (
        <p className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-xs text-light-on-surface-variant">
          {statusMessage}
        </p>
      )}
      <button
        type="submit"
        className="min-h-[44px] px-4 py-2.5 rounded bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity mt-2"
      >
        Sign In to Portal
      </button>
    </form>
  );
}
