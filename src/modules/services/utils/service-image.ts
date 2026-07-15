export function getRenderableServiceImageSource(
  imageUrl: string | null,
): string | null {
  const source = imageUrl?.trim();

  if (!source) {
    return null;
  }

  if (source.startsWith('/')) {
    return source;
  }

  try {
    const url = new URL(source);
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? source
      : null;
  } catch {
    return null;
  }
}
