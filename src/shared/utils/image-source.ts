export function getRenderableImageSource(
  candidate: string | null,
): string | null {
  const source = candidate?.trim();

  if (!source) {
    return null;
  }

  if (source.startsWith('/') && !source.startsWith('//')) {
    return source;
  }

  try {
    const url = new URL(source);

    if (url.protocol === 'https:') {
      return source;
    }

    return url.protocol === 'http:' && url.hostname === 'localhost'
      ? source
      : null;
  } catch {
    return null;
  }
}

export function isNextImageCompatibleSource(source: string): boolean {
  if (source.startsWith('/') && !source.startsWith('//')) {
    return true;
  }

  const configuredBaseUrl =
    process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL?.trim();

  if (!configuredBaseUrl) {
    return false;
  }

  try {
    const sourceUrl = new URL(source);
    const mediaBaseUrl = new URL(configuredBaseUrl);
    const mediaBasePath = mediaBaseUrl.pathname.replace(/\/+$/, '');

    return (
      sourceUrl.origin === mediaBaseUrl.origin &&
      sourceUrl.pathname.startsWith(`${mediaBasePath}/images/`)
    );
  } catch {
    return false;
  }
}
