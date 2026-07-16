export function getRenderableImageSource(
  imageUrl: string | null,
): string | null {
  const source = imageUrl?.trim();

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
