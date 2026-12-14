export const US_SITE_ORIGIN = 'https://us.eliteinfotec.in';
export const MAIN_SITE_ORIGIN = 'https://eliteinfotec.in';

export function resolveUsSiteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (explicit) {
    try {
      return new URL(explicit).origin;
    } catch {
      // Fallback to canonical US subdomain
    }
  }

  const appUrl = process.env.APP_URL?.trim();
  if (
    appUrl &&
    appUrl !== 'MY_APP_URL' &&
    !appUrl.includes('.run.app') &&
    !appUrl.includes('localhost')
  ) {
    try {
      return new URL(appUrl).origin;
    } catch {
      // Fallback to canonical US subdomain
    }
  }

  return US_SITE_ORIGIN;
}
