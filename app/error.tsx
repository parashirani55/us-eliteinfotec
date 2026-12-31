'use client';

import { useEffect } from 'react';

const CHUNK_RETRY_STORAGE_KEY = 'elite_chunk_reload_at';

function isChunkLoadError(error: Error & { digest?: string }): boolean {
  const name = error?.name || '';
  const message = error?.message || '';
  return (
    name === 'ChunkLoadError' ||
    /Loading chunk [\w/-]+ failed/i.test(message) ||
    /Failed to fetch dynamically imported module/i.test(message)
  );
}

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const chunkError = isChunkLoadError(error);

  useEffect(() => {
    if (!chunkError) return;
    try {
      const lastAttempt = Number(window.sessionStorage.getItem(CHUNK_RETRY_STORAGE_KEY) || '0');
      const now = Date.now();
      if (!Number.isFinite(lastAttempt) || now - lastAttempt > 15_000) {
        window.sessionStorage.setItem(CHUNK_RETRY_STORAGE_KEY, String(now));
        window.location.reload();
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [chunkError]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 text-center flex flex-col items-center gap-4">
        <span className="font-mono text-xs font-semibold text-light-secondary uppercase tracking-wider">
          {chunkError ? 'APP UPDATE READY' : 'UNEXPECTED ERROR'}
        </span>
        <h1 className="font-headline text-2xl font-bold text-light-on-surface">
          {chunkError ? 'Refreshing latest view' : 'Something went wrong'}
        </h1>
        <p className="font-body text-sm leading-[22px] text-light-on-surface-variant">
          {chunkError
            ? 'A page asset finished updating while this view was open. Reload to load the latest bundle.'
            : 'An unexpected error interrupted this page. You can retry rendering or reload the page.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-body text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            Reload Page
          </button>
          {!chunkError && (
            <button
              type="button"
              onClick={() => reset()}
              className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-sm font-semibold hover:border-light-primary transition-colors"
            >
              Try Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
