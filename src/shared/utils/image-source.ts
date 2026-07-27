const LOCAL_MEDIA_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  '[::1]',
]);

const LOCAL_MEDIA_PORT = '9000';
const LOCAL_MEDIA_BASE_PATH = '/ctg-media';

export function getRenderableImageSource(
  candidate: string | null | undefined,
): string | null {
  const source = candidate?.trim();

  if (!source) {
    return null;
  }

  if (source.startsWith('/') && !source.startsWith('//')) {
    return source;
  }

  try {
    const sourceUrl = new URL(source);

    // Already-public HTTPS URLs do not need rewriting.
    if (sourceUrl.protocol === 'https:') {
      return source;
    }

    const isLocalMinioSource =
      sourceUrl.protocol === 'http:' &&
      LOCAL_MEDIA_HOSTS.has(sourceUrl.hostname) &&
      sourceUrl.port === LOCAL_MEDIA_PORT &&
      (sourceUrl.pathname === LOCAL_MEDIA_BASE_PATH ||
        sourceUrl.pathname.startsWith(`${LOCAL_MEDIA_BASE_PATH}/`));

    if (!isLocalMinioSource) {
      return null;
    }

    const configuredBaseUrl =
      process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL?.trim();

    // Keeps local development working when no public replacement exists.
    if (!configuredBaseUrl) {
      return source;
    }

    const publicMediaBaseUrl = new URL(configuredBaseUrl);
    const publicBasePath = publicMediaBaseUrl.pathname.replace(/\/+$/, '');

    const relativeMediaPath = sourceUrl.pathname
      .slice(LOCAL_MEDIA_BASE_PATH.length)
      .replace(/^\/+/, '');

    return [
      `${publicMediaBaseUrl.origin}${publicBasePath}`,
      relativeMediaPath,
    ]
      .filter(Boolean)
      .join('/');
  } catch {
    return null;
  }
}

export function isNextImageCompatibleSource(source: string): boolean {
  const renderableSource = getRenderableImageSource(source);

  if (!renderableSource) {
    return false;
  }

  if (
    renderableSource.startsWith('/') &&
    !renderableSource.startsWith('//')
  ) {
    return true;
  }

  const configuredBaseUrl =
    process.env.NEXT_PUBLIC_MEDIA_PUBLIC_BASE_URL?.trim();

  if (!configuredBaseUrl) {
    return false;
  }

  try {
    const sourceUrl = new URL(renderableSource);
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