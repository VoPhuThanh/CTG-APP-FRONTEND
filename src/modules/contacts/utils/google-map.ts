export function getSafeGoogleMapEmbedUrl(value?: string | null): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);
    const isGoogleEmbed =
      (url.hostname === 'www.google.com' &&
        (url.pathname === '/maps/embed' ||
          url.pathname.startsWith('/maps/embed/'))) ||
      url.hostname === 'maps.google.com';

    return url.protocol === 'https:' && isGoogleEmbed ? url.href : null;
  } catch {
    return null;
  }
}
